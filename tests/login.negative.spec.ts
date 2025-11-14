import { test, expect } from '@playwright/test';
import credentials from '../testData/credentials.json';

// Filter negative users
const negativeData = credentials.filter(c => c.type === 'negative');

for (const data of negativeData) {
  test(`Negative Login | ${data.email}`, async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/login`);

    const emailInput = page.locator('input[name="email"]');
    const passwordInput = page.locator('input[name="password"]');
    const loginButton = page.locator('button[type="submit"]');

    await emailInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });

    await emailInput.fill(data.email);
    await passwordInput.fill(data.password);
    await loginButton.click();

    const errorMessage = page.locator('.error-message'); 
    await expect(errorMessage).toBeVisible();
    console.log('Login Failed:', data.email);
  });
}