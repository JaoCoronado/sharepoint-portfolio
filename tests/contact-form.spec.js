const { test, expect } = require('@playwright/test');

// The form service is always mocked: these tests must never send a real message.
async function fill(page) {
  const inputs = page.locator('#contactForm input:visible');
  await inputs.nth(0).fill('Test');
  await inputs.nth(1).fill('test@example.com');
  await page.locator('#contactForm textarea').fill('Hello');
}

async function mock(page, { status = 200, delay = 0 } = {}) {
  const calls = [];
  await page.route('**/formspree.io/**', async (route) => {
    calls.push(1);
    if (delay) await new Promise((r) => setTimeout(r, delay));
    await route.fulfill({ status, contentType: 'application/json', body: '{}' });
  });
  return calls;
}

test.describe('Contact form button', () => {
  test('a slow send shows the spinner, then the check, then the label, at one width', async ({ page }) => {
    const calls = await mock(page, { delay: 900 });
    await page.goto('/');
    await fill(page);
    const btn = page.locator('#sendButton');
    const width = (await btn.boundingBox()).width;
    await btn.click();
    await expect(btn).toHaveAttribute('aria-busy', 'true');
    await expect(btn).toHaveAttribute('data-state', 'loading');
    expect((await btn.boundingBox()).width).toBeCloseTo(width, 0);
    await btn.dispatchEvent('click');
    await expect(btn).toHaveAttribute('data-state', 'done');
    await expect(page.locator('#formStatus')).toHaveClass(/success/);
    await expect(btn).toHaveAttribute('data-state', 'idle');
    await expect(btn).not.toHaveAttribute('aria-busy', 'true');
    await expect(btn).toHaveText(/Send Message/);
    expect(calls).toHaveLength(1);
    await expect(page.locator('#contactForm textarea')).toHaveValue('');
  });

  test('a failed send never shows the check and keeps what was typed', async ({ page }) => {
    await mock(page, { status: 500 });
    await page.goto('/');
    await fill(page);
    await page.locator('#sendButton').click();
    await expect(page.locator('#formStatus')).toHaveClass(/error/);
    await expect(page.locator('#sendButton')).toHaveAttribute('data-state', 'idle');
    await expect(page.locator('#contactForm textarea')).toHaveValue('Hello');
  });

  test('the label still translates', async ({ page }) => {
    await page.goto('/');
    await page.click('#languageToggle');
    await expect(page.locator('#sendButton')).toHaveText(/Enviar Mensaje/);
    await expect(page.locator('#sendButton svg')).toHaveCount(2);
  });
});

test('closing a project is quicker than opening it', async ({ page }) => {
  await page.goto('/');
  const length = async (action) => {
    await page.evaluate(() => {
      window.__ms = 0;
      const native = Document.prototype.startViewTransition;
      document.startViewTransition = function (cb) {
        const vt = native.call(document, cb);
        vt.ready.then(() => {
          window.__ms = Math.max(...document.getAnimations()
            .filter((a) => (a.effect.pseudoElement || '').startsWith('::view-transition'))
            .map((a) => a.effect.getComputedTiming().endTime));
        });
        return vt;
      };
    });
    await action();
    await expect.poll(() => page.evaluate(() => window.__ms)).toBeGreaterThan(0);
    const ms = await page.evaluate(() => window.__ms);
    await page.waitForFunction(() => !document.documentElement.dataset.vt);
    return ms;
  };
  const open = await length(() => page.locator('.case-row').first().click());
  const close = await length(() => page.keyboard.press('Escape'));
  expect(open).toBe(700);
  expect(close).toBe(450);
});
