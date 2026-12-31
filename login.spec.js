
const { test, expect } = require('@playwright/test');

// Test data for different login scenarios
const loginData = [
  {
    testCase: 'TC_LOGIN_001',
    description: 'Login with valid credentials',
    username: 'standard_user',
    password: 'secret_sauce',
    expected: 'success'
  },
  {
    testCase: 'TC_LOGIN_002',
    description: 'Login with invalid username',
    username: 'invalid_user',
    password: 'wrong_password',
    expected: 'failure'
  },
  {
    testCase: 'TC_LOGIN_003',
    description: 'Login with incorrect password',
    username: 'standard_user',
    password: 'wrong_password',
    expected: 'failure'
  },
  {
    testCase: 'TC_LOGIN_004',
    description: 'Login with empty credentials',
    username: '',
    password: '',
    expected: 'failure'
  }
];

// Data-driven login tests
for (const data of loginData) {

  test(`${data.testCase} - ${data.description}`, async ({ page }) => {

    // Open SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // Enter login credentials
    await page.locator('#user-name').fill(data.username);
    await page.locator('#password').fill(data.password);

    // Click login button
    await page.locator('#login-button').click();

    // Verify expected result
    if (data.expected === 'success') {

      await expect(page).toHaveURL(/inventory.html/);

      console.log(`${data.testCase}: Login successful`);

    } else {

      await expect(page.locator('[data-test="error"]')).toBeVisible();

      console.log(`${data.testCase}: Error message displayed`);

    }

  });

}
