import { test, expect } from '@playwright/test';


test.describe('Playwright with local Docker', () => {
  
test('Test 01 title validation', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});


})
