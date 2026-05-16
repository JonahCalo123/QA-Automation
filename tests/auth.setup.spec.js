import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import users from '../test-data/users.json';

const authDir = path.join(process.cwd(), 'playwright', '.auth');
const authFilePath = path.join(authDir, 'user.json');

test('authenticate once and save browser state', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const { email, password } = users.validUser;

  // Open login page and sign in with credentials.
  await loginPage.open();
  await loginPage.enterEmail(email);
  await loginPage.enterPassword(password);
  await loginPage.clickSignIn();

  // Handle MFA (manual OTP override or auto-generated from MFA secret).
  await loginPage.completeTwoFactorIfRequired();

  // Handle first-time welcome modal if it appears.
  await loginPage.dismissWelcomeTourIfVisible();

  // Confirm successful login before saving state.
  await expect(page).not.toHaveURL(/\/login\/?$/i);

  // Ensure the auth folder exists, then persist authenticated session.
  fs.mkdirSync(authDir, { recursive: true });
  await page.context().storageState({ path: authFilePath });
});
