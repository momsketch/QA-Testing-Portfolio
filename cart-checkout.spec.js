
const { test, expect } = require('@playwright/test');

const URL = 'https://www.saucedemo.com/';

test.describe('Add to Cart and Checkout Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(URL);

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory.html/);
  });

  // TC_CART_001: Add one product
  test('Add one product to cart', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  // TC_CART_002: Add multiple products
  test('Add multiple products to cart', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toHaveCount(2);
  });

  // TC_CART_003: Remove product
  test('Remove product from cart', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('.shopping_cart_link').click();

    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  // TC_CHECKOUT_001: Successful checkout
  test('Complete checkout successfully', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('.shopping_cart_link').click();

    await page.locator('[data-test="checkout"]').click();

    await page.locator('#first-name').fill('Test');
    await page.locator('#last-name').fill('User');
    await page.locator('#postal-code').fill('380001');

    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('.checkout_summary_container')).toBeVisible();

    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');
  });

  // TC_CHECKOUT_002: Missing checkout information
  test('Checkout with missing information', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('.shopping_cart_link').click();

    await page.locator('[data-test="checkout"]').click();

    await page.locator('#first-name').fill('');
    await page.locator('#last-name').fill('User');
    await page.locator('#postal-code').fill('380001');

    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('First Name is required');
  });

});
