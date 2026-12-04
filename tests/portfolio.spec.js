const { test, expect } = require('@playwright/test');

test.describe('Portfolio – Page Load', () => {
  test('page loads with correct title', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto('/');
    await expect(page).toHaveTitle(/Software Engineer, SharePoint/);
    expect(errors).toHaveLength(0);
  });
});

test.describe('Portfolio – Work', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('lists 3 featured case studies and 5 more projects', async ({ page }) => {
    await expect(page.locator('.case-row')).toHaveCount(3);
    await expect(page.locator('.more-row')).toHaveCount(5);
  });

  test('every case study has a client, title and description', async ({ page }) => {
    const rows = page.locator('.case-row');
    for (let i = 0; i < 3; i++) {
      for (const part of ['.case-client', '.case-title', '.case-desc']) {
        await expect(rows.nth(i).locator(part)).not.toBeEmpty();
      }
    }
  });

  test('the image band shows three real screens', async ({ page }) => {
    const imgs = page.locator('.work-band .work-tile img');
    await expect(imgs).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(imgs.nth(i)).toBeVisible();
      const loaded = await imgs.nth(i).evaluate((img) => img.complete && img.naturalWidth > 0);
      expect(loaded).toBe(true);
    }
  });

  test('Flight booking case is present', async ({ page }) => {
    await expect(page.locator('#project8-title')).toContainText('Flight Booking');
  });

  test('Future You case is present', async ({ page }) => {
    await expect(page.locator('#project6-title')).toContainText('Future You');
  });

  test('Self Nomination case is present', async ({ page }) => {
    await expect(page.locator('#project7-title')).toContainText('Self Nomination');
  });

  test('the filter bar is gone', async ({ page }) => {
    await expect(page.locator('.filter-btn')).toHaveCount(0);
  });
});

test.describe('Portfolio – Modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(400);
  });

  test('clicking a card opens the modal', async ({ page }) => {
    await page.locator('.case-row').first().click();
    const modal = page.locator('#modal');
    await expect(modal).toBeVisible();
  });

  test('modal contains at least one image', async ({ page }) => {
    await page.locator('.case-row').first().click();
    await page.waitForTimeout(200);
    const imgs = page.locator('#modal-content img');
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);
  });

  test('close button hides the modal', async ({ page }) => {
    await page.locator('.case-row').first().click();
    await page.waitForTimeout(200);
    await page.locator('.close').click();
    const modal = page.locator('#modal');
    await expect(modal).toBeHidden();
  });

  test('Escape key closes the modal', async ({ page }) => {
    await page.locator('.case-row').first().click();
    await page.waitForTimeout(200);
    await page.keyboard.press('Escape');
    const modal = page.locator('#modal');
    await expect(modal).toBeHidden();
  });
});

test.describe('Portfolio – Language Toggle', () => {
  test('toggles project title from English to Spanish', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(400);
    const title = page.locator('#project1-title');
    const enText = await title.textContent();
    await page.click('#languageToggle');
    await page.waitForTimeout(200);
    const esText = await title.textContent();
    expect(enText).not.toEqual(esText);
    expect(esText).toContain('Operaciones');
  });

  test('toggles back to English', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(400);
    const title = page.locator('#project1-title');
    const enText = await title.textContent();
    await page.click('#languageToggle');
    await page.waitForTimeout(200);
    await page.click('#languageToggle');
    await page.waitForTimeout(200);
    const backToEn = await title.textContent();
    expect(backToEn).toEqual(enText);
  });
});

test.describe('Portfolio – Responsive', () => {
  test('work section stacks to a single column at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const cols = await page.locator('.work-inner').evaluate((el) =>
      getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length
    );
    expect(cols).toBe(1);
    const sticky = await page.locator('.work-title').evaluate((el) => getComputedStyle(el).position);
    expect(sticky).toBe('static');
  });
});
