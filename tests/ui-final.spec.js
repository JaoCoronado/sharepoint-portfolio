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
    await expect(page.locator('h3.skill-cat-title')).toHaveCount(6);
    await expect(page.locator('#skills h4')).toHaveCount(0);
  });

  test('featured projects show my part and the result, the others do not', async ({ page }) => {
    await page.locator('.case-row').first().click();
    await expect(page.locator('#modal .modal-case dt')).toHaveText(['My part', 'Result']);
    await page.keyboard.press('Escape');
    await expect(page.locator('#modal')).toBeHidden();
    await page.locator('.more-row').first().click();
    await expect(page.locator('#modal .modal-title')).not.toBeEmpty();
    await expect(page.locator('#modal .modal-case')).toHaveCount(0);
  });

  test('the menu button is hidden while the links fit', async ({ page }) => {
    await expect(page.locator('#menuToggle')).toBeHidden();
    await expect(page.locator('#nav-contact')).toBeVisible();
  });
});

test.describe('Mobile menu', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
  });

  test('opens the links, follows one and closes', async ({ page }) => {
    const toggle = page.locator('#menuToggle');
    await expect(page.locator('#nav-contact')).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAttribute('aria-label', 'Close menu');
    await page.locator('#nav-contact').click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#nav-contact')).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
  });

  test('Escape closes it and returns focus to the button', async ({ page }) => {
    const toggle = page.locator('#menuToggle');
    await toggle.click();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  });

  test('its label follows the language', async ({ page }) => {
    await page.click('#languageToggle');
    await expect(page.locator('#menuToggle')).toHaveAttribute('aria-label', 'Abrir menú');
  });
});
