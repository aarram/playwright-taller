import { test, expect } from '@playwright/test';

test('launch Google homepage', async ({ page }) => {
  // Navigate to Google
  await page.goto('https://www.google.com');

  // Check that the title contains "Google"
  await expect(page).toHaveTitle(/Google/);

  // Optionally, verify that the search box is visible
  const searchBox = page.locator('input[name="q"]');
  await expect(searchBox).toBeVisible();
});
