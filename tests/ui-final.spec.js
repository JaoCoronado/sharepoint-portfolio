const { test, expect } = require('@playwright/test');

test.describe('UI final pass', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(600);
  });

  test('projects section comes before experience, nav matches', async ({ page }) => {
    const order = await page.evaluate(() =>
      Array.from(document.querySelectorAll('main > section')).map((s) => s.id)
    );
    expect(order).toEqual(['about', 'projects', 'experience', 'skills', 'contact']);
    const navOrder = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.nav-link')).map((a) => a.dataset.section)
    );
    expect(navOrder).toEqual(['about', 'projects', 'experience', 'skills', 'contact']);
  });

  test('skip link is the first focusable element and targets #main', async ({ page }) => {
    await page.keyboard.press('Tab');
    const skip = page.locator('#skip-link');
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute('href', '#main');
    await expect(page.locator('main#main')).toHaveCount(1);
    const box = await skip.boundingBox();
    expect(box.y).toBeGreaterThanOrEqual(0);
  });

  test('document.title and nav label follow the language', async ({ page }) => {
    await expect(page).toHaveTitle(/Software Engineer, SharePoint/);
    await expect(page.locator('#mainNav')).toHaveAttribute('aria-label', 'Primary');
    await page.click('#languageToggle');
    await expect(page).toHaveTitle(/Ingeniero de Software, SharePoint/);
    await expect(page.locator('#mainNav')).toHaveAttribute('aria-label', 'Principal');
    await expect(page.locator('#nav-about')).toHaveText('Sobre mí');
    await page.click('#languageToggle');
    await expect(page).toHaveTitle(/Software Engineer, SharePoint/);
  });

  test('every work row and image tile opens its project', async ({ page }) => {
    const triggers = page.locator('.case-row, .more-row, .work-tile');
    const count = await triggers.count();
    expect(count).toBe(11);
    for (let i = 0; i < count; i++) {
      await triggers.nth(i).click();
      // The .open class lands on the next animation frame; Escape before it is ignored.
      await expect(page.locator('#modal')).toHaveClass(/open/);
      await expect(page.locator('#modal .modal-title')).not.toBeEmpty();
      await page.keyboard.press('Escape');
      await expect(page.locator('#modal')).toBeHidden();
    }
  });

  test('skills category titles are h3', async ({ page }) => {
    await expect(page.locator('h3.skill-cat-title')).toHaveCount(5);
    await expect(page.locator('#skills h4')).toHaveCount(0);
  });
});
