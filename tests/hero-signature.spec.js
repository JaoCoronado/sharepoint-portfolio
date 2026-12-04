const { test, expect } = require('@playwright/test');

// The editorial hero has no entrance animation: the type is the first
// impression. These pin that decision and the one serif accent.

test.describe('Hero — editorial', () => {
  test('hero content is visible on first paint, with no entrance animation', async ({ page }) => {
    await page.goto('/');
    const styles = await page.locator('.hero-inner > *').evaluateAll((els) =>
      els.map((el) => ({ anim: getComputedStyle(el).animationName, opacity: getComputedStyle(el).opacity }))
    );
    expect(styles.length).toBe(2);
    for (const s of styles) {
      expect(s.anim).toBe('none');
      expect(Number(s.opacity)).toBe(1);
    }
  });

  test('the accent words are set in the self-hosted serif italic', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const info = await page.locator('#hero-lead-em').evaluate((el) => ({
      family: getComputedStyle(el).fontFamily,
      style: getComputedStyle(el).fontStyle,
      loaded: document.fonts.check('italic 400 32px "Instrument Serif"'),
    }));
    expect(info.family).toContain('Instrument Serif');
    expect(info.style).toBe('italic');
    expect(info.loaded).toBe(true);
  });

  test('the hero offers exactly two actions', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-actions a')).toHaveCount(2);
  });
});

test.describe('Work — scroll moment', () => {
  test('the Work heading pins while the rows scroll on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const position = await page.locator('.work-title').evaluate((el) => getComputedStyle(el).position);
    expect(position).toBe('sticky');
    await page.locator('.more-title').scrollIntoViewIfNeeded();
    const top = await page.locator('.work-title').evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(60);
    expect(top).toBeLessThan(140);
  });
});
