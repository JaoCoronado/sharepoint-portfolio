const { test, expect } = require('@playwright/test');

// Motion: shared element, crossfade, blurred veil and previous / next.
// The state must be right with animation, without it, and when it is cut short.

const settled = (page) => page.waitForFunction(() => !document.documentElement.dataset.vt);

const names = (page) => page.evaluate(() =>
  Array.from(document.querySelectorAll('[style*="view-transition-name"]'))
    .filter((el) => el.style.viewTransitionName).length
);

// Records which view-transition groups the browser really created.
async function groupsDuring(page, action) {
  await page.evaluate(() => {
    window.__groups = [];
    const native = Document.prototype.startViewTransition;
    document.startViewTransition = function (cb) {
      const vt = native.call(document, cb);
      vt.ready.then(() => {
        window.__groups = [...new Set(document.getAnimations()
          .map((a) => a.effect.pseudoElement || '')
          .filter((p) => p.startsWith('::view-transition-')))];
      }).catch(() => {});
      return vt;
    };
  });
  await action();
  await expect.poll(() => page.evaluate(() => window.__groups.length)).toBeGreaterThan(0);
  return page.evaluate(() => window.__groups.join(' '));
}

test.describe('Motion', () => {
  let errors;
  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
  });
  test.afterEach(() => { expect(errors).toEqual([]); });

  test('the title travels from a row to the modal and back', async ({ page }) => {
    const row = page.locator('.case-row').first();
    await row.scrollIntoViewIfNeeded();
    expect(await groupsDuring(page, () => row.click())).toContain('group(project-title)');
    // It must fly over the panel, not behind it.
    expect(await page.evaluate(() =>
      getComputedStyle(document.documentElement, '::view-transition-group(project-title)').zIndex)).toBe('1');
    await settled(page);
    expect(await groupsDuring(page, () => page.keyboard.press('Escape'))).toContain('group(project-title)');
    await settled(page);
    expect(await names(page)).toBe(0);
  });

  test('the screenshot travels from an image tile to the modal and back', async ({ page }) => {
    const tile = page.locator('.work-tile').first();
    await tile.scrollIntoViewIfNeeded();
    expect(await groupsDuring(page, () => tile.click())).toContain('group(project-media)');
    await settled(page);
    expect(await groupsDuring(page, () => page.keyboard.press('Escape'))).toContain('group(project-media)');
    await expect(tile).toBeFocused();
  });

  for (const height of [600, 660, 768, 1000]) {
    test(`the screenshot reaches the modal on a ${height}px tall window`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height });
      const tile = page.locator('.work-tile').first();
      await tile.scrollIntoViewIfNeeded();
      await tile.click();
      // The name must have moved to the modal's own picture.
      await expect.poll(() => page.evaluate(() => {
        const img = document.querySelector('#modal-content img');
        return img ? img.style.viewTransitionName : '';
      })).toBe('project-media');
      await settled(page);
      const left = await page.locator('#modal-content img').first().getAttribute('style');
      expect(left || '').not.toContain('inset');
    });
  }

  test('the veil is blurred and the page behind does not shift', async ({ page }) => {
    const left = () => page.locator('.nav-logo').evaluate((el) => el.getBoundingClientRect().left);
    const before = await left();
    await page.locator('.case-row').first().click();
    await settled(page);
    expect(await page.locator('#modal').evaluate((el) => getComputedStyle(el).backdropFilter)).toContain('blur');
    expect(Math.abs((await left()) - before)).toBeLessThanOrEqual(0.5);
  });

  test('previous and next walk the whole list and wrap around', async ({ page }) => {
    const order = await page.locator('.work-list [id^="project"]').allTextContents();
    expect(order).toHaveLength(8);
    await page.locator('.case-row').first().click();
    const title = page.locator('#modal .modal-title');
    for (let i = 1; i <= 8; i++) {
      await page.locator('.modal-next').click();
      await expect(title).toHaveText(order[i % 8]);
      await expect(page.locator('#modal-count')).toHaveText(`Project ${(i % 8) + 1} of 8`);
    }
    await page.keyboard.press('ArrowLeft');
    await expect(title).toHaveText(order[7]);
  });

  test('an arrow pressed right after opening is not lost', async ({ page }) => {
    await page.evaluate(() => {
      document.querySelector('.case-row').click();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    });
    await expect(page.locator('#modal-count')).toHaveText('Project 2 of 8');
  });

  test('closing after next returns to the project on screen', async ({ page }) => {
    await page.locator('.case-row').first().click();
    for (let i = 0; i < 7; i++) await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Escape');
    await expect(page.locator('#modal')).toBeHidden();
    const last = page.locator('.more-row').last();
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport({ ratio: 1 });
  });

  test('actions fired back to back never leave a broken state', async ({ page }) => {
    await page.evaluate(() => {
      const rows = document.querySelectorAll('.case-row');
      rows[0].click(); stepModal(1); closeModal();
      rows[1].click(); closeModal(); rows[2].click(); stepModal(-1); stepModal(-1); closeModal();
      document.getElementById('languageToggle').click();
      document.getElementById('themeToggle').click();
      document.getElementById('languageToggle').click();
    });
    await settled(page);
    await expect(page.locator('#modal')).toBeHidden();
    expect(await page.evaluate(() => ({
      inert: document.querySelectorAll('[inert]').length,
      overflow: document.body.style.overflow,
      padding: document.body.style.paddingRight,
      lang: document.documentElement.lang,
      dark: document.body.classList.contains('dark'),
    }))).toEqual({ inert: 0, overflow: '', padding: '', lang: 'en', dark: true });
    expect(await names(page)).toBe(0);
  });

  test('language and theme crossfade the page', async ({ page }) => {
    expect(await groupsDuring(page, () => page.click('#languageToggle'))).toContain('(root)');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    expect(await groupsDuring(page, () => page.click('#themeToggle'))).toContain('(root)');
    await expect(page.locator('body')).toHaveClass(/dark/);
  });

  test('modal controls are localized', async ({ page }) => {
    await page.click('#languageToggle');
    await page.locator('.case-row').first().click();
    await expect(page.locator('#modal-count')).toHaveText('Proyecto 1 de 8');
    await expect(page.locator('.modal-next')).toHaveAttribute('aria-label', /^Proyecto siguiente: /);
    await expect(page.locator('#modal .close')).toHaveAttribute('aria-label', 'Cerrar');
  });

  test('on a phone the modal controls are visible, 44px and inside the panel', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.locator('.case-row').first().click();
    await settled(page);
    const panel = await page.locator('.modal-inner').boundingBox();
    for (const sel of ['.modal-prev', '.modal-next', '.close']) {
      const btn = page.locator('#modal ' + sel);
      const box = await btn.boundingBox();
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x + box.width).toBeLessThanOrEqual(panel.x + panel.width);
      const [ink, ground] = await btn.evaluate((el) => [
        getComputedStyle(el).color,
        getComputedStyle(el.closest('.modal-inner')).backgroundColor,
      ]);
      expect(ink).not.toBe(ground);
    }
  });
});

for (const mode of ['reduced motion', 'no browser support']) {
  test(`Motion: everything works with ${mode}`, async ({ page }) => {
    if (mode === 'reduced motion') await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript((drop) => {
      window.__started = 0;
      if (drop) { Document.prototype.startViewTransition = undefined; return; }
      const native = Document.prototype.startViewTransition;
      Document.prototype.startViewTransition = function (cb) { window.__started++; return native.call(this, cb); };
    }, mode !== 'reduced motion');
    await page.goto('/');
    const row = page.locator('.case-row').first();
    await row.click();
    await expect(page.locator('#modal')).toHaveClass(/open/);
    await page.locator('.modal-next').click();
    await expect(page.locator('#modal .modal-title')).toHaveText('Self Nomination Portal');
    await page.locator('#modal .close').click();
    await expect(page.locator('#modal')).toBeHidden();
    await expect(page.locator('.case-row').nth(1)).toBeFocused();
    await page.click('#languageToggle');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await page.click('#themeToggle');
    await expect(page.locator('body')).toHaveClass(/dark/);
    expect(await page.evaluate(() => window.__started)).toBe(0);
  });
}
