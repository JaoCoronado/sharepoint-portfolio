const { test, expect } = require('@playwright/test');

test.describe('UI phase 1', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(600);
  });

  test('Escape with the modal closed does not move focus', async ({ page }) => {
    await page.focus('#languageToggle');
    await page.keyboard.press('Escape');
    await expect(page.locator('#languageToggle')).toBeFocused();
  });

  test('keyboard open shows the case title and a description in the modal', async ({ page }) => {
    const card = page.locator('.case-row').first();
    const title = (await card.locator('.case-title').textContent()).trim();
    await card.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#modal')).toBeVisible();
    await expect(page.locator('#modal .modal-title')).toHaveText(title);
    await expect(page.locator('#modal .modal-desc')).toContainText('micro frontends');
  });

  test('Tab stays inside the modal and Escape returns focus to the card', async ({ page }) => {
    const card = page.locator('.case-row').first();
    await card.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#modal .close')).toBeFocused();
    // Close, screenshots, then around to previous, next and close again.
    for (const stop of ['.modal-content', '.modal-prev', '.modal-next', '.close']) {
      await page.keyboard.press('Tab');
      await expect(page.locator('#modal ' + stop)).toBeFocused();
    }
    for (const stop of ['.modal-next', '.modal-prev', '.modal-content', '.close']) {
      await page.keyboard.press('Shift+Tab');
      await expect(page.locator('#modal ' + stop)).toBeFocused();
    }
    const insideModal = await page.evaluate(() => document.getElementById('modal').contains(document.activeElement));
    expect(insideModal).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#modal')).toBeHidden();
    await expect(card).toBeFocused();
    const inert = await page.evaluate(() => document.querySelectorAll('[inert]').length);
    expect(inert).toBe(0);
  });

  test('card cue is localized', async ({ page }) => {
    const cue = page.locator('.case-row .card-cue').first();
    await expect(cue).toContainText('See the screens');
    await page.click('#languageToggle');
    await expect(cue).toContainText('Ver pantallas');
    await expect(cue.locator('.card-cue-arrow')).toHaveCount(1);
  });

  test('theme toggle reflects state in aria-pressed', async ({ page }) => {
    const toggle = page.locator('#themeToggle');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  test('the two side tiles stack to the height of the main tile', async ({ page }) => {
    const [main, a, b] = await page.locator('.work-tile').evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect())
    );
    expect(Math.abs(a.left - b.left)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.top - main.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(b.bottom - main.bottom)).toBeLessThanOrEqual(1);
  });

  test('case rows are named by their title, not their whole content', async ({ page }) => {
    const row = page.locator('.case-row').first();
    await expect(row).toHaveAccessibleName('Flight Booking Platform');
    await expect(row).toHaveAccessibleDescription(/Southwest Airlines.*micro frontends/);
  });

  test('image band alt text follows the language', async ({ page }) => {
    const img = page.locator('#tile7-img');
    await expect(img).toHaveAttribute('alt', 'Self Nomination Portal for AT&T');
    await page.click('#languageToggle');
    await expect(img).toHaveAttribute('alt', 'Portal de Auto-Nominación para AT&T');
  });

  test('the primary action stays on one line between tablet and laptop widths', async ({ page }) => {
    for (const width of [769, 800, 840, 1024, 1100]) {
      await page.setViewportSize({ width, height: 900 });
      const h = await page.locator('.btn-primary').evaluate((el) => el.getBoundingClientRect().height);
      expect(h, `pill height at ${width}px`).toBeLessThanOrEqual(48);
    }
  });
});

test.describe('Print', () => {
  test('the printed page keeps location and prints dark text on white', async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ media: 'print' });
    const loc = await page.locator('#hero-location').boundingBox();
    expect(loc && loc.height).toBeGreaterThan(0);
    await expect(page.locator('.btn-primary')).toBeHidden();
    for (const sel of ['.more-title', '.case-title', '.work-title']) {
      const color = await page.locator(sel).first().evaluate((el) => getComputedStyle(el).color);
      // A colour transition may still be running, so check "dark", not an exact value.
      const channels = color.match(/\d+/g).slice(0, 3).map(Number);
      for (const c of channels) expect(c, `${sel} ${color}`).toBeLessThan(80);
    }
  });
});
