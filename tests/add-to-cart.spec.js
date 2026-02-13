const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');

// Screenshot folder path
const screenshotDir = path.join(__dirname, '../screenshots');
// Create folder if it does not exist
if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

test('Add product to cart', async ({ page }) => {
  // Navigate to SauceDemo login page
  await page.goto('https://www.saucedemo.com/');

  // Login with valid user
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add first product to the cart
  await page.click('button[id^="add-to-cart"]');

  // Validations
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1'); // Cart badge shows 1
  await page.click('.shopping_cart_link'); // Navigate to cart page
  await expect(page.locator('.inventory_item_name')).toHaveText(/Sauce/); // Verify product is in cart

  // Take a screenshot at the end
  await page.screenshot({ path: path.join(screenshotDir, 'add-to-cart.png'), fullPage: true });
});