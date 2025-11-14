import { test, expect } from '@playwright/test';

test('Login button disabled with empty email and password', async ({ page, baseURL }) => {
  await page.goto(`${baseURL}/login`);

  const loginButton = page.locator('#loginButton');
  await expect(loginButton).toBeDisabled();
});

test('Login button disabled for invalid email format', async ({ page, baseURL }) => {
  await page.goto(`${baseURL}/login`);

  await page.fill('#email', 'invalidemail');
  await page.fill('#password', 'password123');
  const loginButton = page.locator('#loginButton');
  await expect(loginButton).toBeDisabled();

  const emailError = page.locator('#email-error');
  await expect(emailError).toHaveText('Invalid email');
});

test('Login button enabled only for valid email and password', async ({ page, baseURL }) => {
  await page.goto(`${baseURL}/login`);

  await page.fill('#email', 'valid_user@example.com');
  await page.fill('#password', 'validPass123');
  const loginButton = page.locator('#loginButton');
  await expect(loginButton).toBeEnabled();
});