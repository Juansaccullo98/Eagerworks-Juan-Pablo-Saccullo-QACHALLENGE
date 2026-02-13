const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');

// Screenshot folder path
const screenshotDir = path.join(__dirname, '../screenshots');
// Create folder if it does not exist
if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

test('Valid user login', async ({ page }) => {
  // Navigate to SauceDemo login page
  await page.goto('https://www.saucedemo.com/');

  // Fill in username and password
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');

  // Click on login button
  await page.click('#login-button');

  // Validations
  await expect(page).toHaveURL(/.*inventory.html/); // Verify redirect to inventory page
  await expect(page.locator('.inventory_list')).toBeVisible(); // Verify products list is visible

  // Take a screenshot at the end
  await page.screenshot({ path: path.join(screenshotDir, 'login.png'), fullPage: true });
});