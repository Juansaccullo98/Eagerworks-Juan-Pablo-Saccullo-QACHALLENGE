const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');

// Screenshot folder path
const screenshotDir = path.join(__dirname, '../screenshots');
// Create folder if it does not exist
if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

test('Complete checkout process', async ({ page }) => {
  // Navigate to SauceDemo login page
  await page.goto('https://www.saucedemo.com/');

  // Login with valid user
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add first product to the cart
  await page.click('button[id^="add-to-cart"]');
  await page.click('.shopping_cart_link'); // Go to cart
  await page.click('#checkout'); // Start checkout

  // Fill in checkout information
  await page.fill('#first-name', 'Test');
  await page.fill('#last-name', 'Test2');
  await page.fill('#postal-code', '1000');
  await page.click('#continue');

  // Finish checkout
  await page.click('#finish');

  // Validation: confirm order completion
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  // Take a screenshot at the end
  await page.screenshot({ path: path.join(screenshotDir, 'checkout.png'), fullPage: true });
});