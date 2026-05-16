import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import users from '../test-data/users.json';

test.describe('Login Page Tests', () => {
  test('user can sign in and see dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { email, password } = users.validUser;

    // Step 1: Open login page.
    await loginPage.open();

    // Step 2/3: Enter valid email and password.
    await loginPage.enterEmail(email);
    await loginPage.enterPassword(password);

    // Step 4: Click Sign in.
    await loginPage.clickSignIn();

    // If MFA is shown, use an explicit OTP or generate one from MFA secret.
   // await loginPage.completeTwoFactorIfRequired();

    // Close welcome tour popup when it appears for new stores/users.
   // await loginPage.dismissWelcomeTourIfVisible();

    // Step 5: Verify Dashboard is displayed.
    await expect(page).not.toHaveURL(/\/login\/?$/i);
    await expect(
      loginPage.dashboardHeading.or(loginPage.dashboardNavLink).or(loginPage.welcomeTourHeading).first()
    ).toBeVisible({ timeout: 15000 });
  });

  test('user sees error for invalid username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { email, password } = users.invalidUser;

    // Step 1: Open login page.
    await loginPage.open();

    // Step 2/3/4: Enter invalid credentials and attempt sign in.
    await loginPage.login(email, password);

    // Step 5: Verify invalid credentials error is displayed.
    await loginPage.expectInvalidCredentialsError();
    await expect(page).toHaveURL(/\/login\/?$/i);
  });
});
