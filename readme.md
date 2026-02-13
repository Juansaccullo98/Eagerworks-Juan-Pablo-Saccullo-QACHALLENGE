# SauceDemo Automation Test Cases

This repository contains Playwright automated tests for the [SauceDemo](https://www.saucedemo.com/) website.

I selected these 3 test cases because I considered them the most basic yet critical to verify that the application works correctly.

---

## Selected Test Cases and Justification

### 1. Log in with valid credentials
- **Objective:** Verify that a user can log in successfully using valid credentials.
- **Justification:** Login is the entry point to the application; if login fails, no other functionality is accessible.
- **Validations included:**
  - The user is redirected to the inventory page.
  - The list of products is visible.
  - No error messages appear.
- **Path:** `tests/login.spec.js`

---

### 2. Add an item to the cart
- **Objective:** Verify that an user can add any item to the shopping cart
- **Justification:** Adding products to the cart is a core e-commerce feature; it ensures users can select and store items correctly.
- **Validations included:**
  - Cart badge updates with the correct number of items.
  - The product added matches the selected product (name verification).
  - The cart page displays the correct product.
- **Path:** `tests/add-to-cart.spec.js`

---

### 3. Complete checkout with valid information
- **Objective:** Verify that the user can successfully complete the checkout process by entering valid shipping and payment information, allowing the order to be processed and confirmed.
- **Justification:** Checkout is a critical business functionality; ensuring it works end-to-end verifies that the application can process orders correctly.
- **Validations included:**
  - Required fields (first name, last name, postal code) are accepted.
  - Confirmation page shows “Thank you for your order!”.
  - Total items and prices match the added products.
- **Path** `tests/checkout.spec.js`

---

## How to Run the Tests

## 1. Install dependencies:
    npm install
    npx playwright install