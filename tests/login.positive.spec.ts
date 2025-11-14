import { test, expect } from '@playwright/test';
import credentials from '../testData/credentials.json';

// Filter positive users from json file
const positiveData = credentials.filter(c => c.type === 'positive');

for (const data of positiveData) {
  test(`Positive Login | ${data.email}`, async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/login`);

    const emailInput = page.locator('input[name="email"]');
    const passwordInput = page.locator('input[name="password"]');
    const loginButton = page.locator('button[type="submit"]');

    // Wait for inputs to appear
    await emailInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });

    // Fill login form
    await emailInput.fill(data.email);
    await passwordInput.fill(data.password);
    await loginButton.click();

    // Validate successful login
    await expect(page).toHaveURL(/dashboard|home|welcome/);

    // Print success message 
    const successMessage = page.locator('.welcome-message'); // adjust selector if needed
    if (await successMessage.isVisible()) {
      console.log('Login Success:', await successMessage.textContent());
    }
  });
}