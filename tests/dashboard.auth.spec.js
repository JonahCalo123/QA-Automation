import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';

test.describe('Authenticated dashboard', () => {
  test('user sees dashboard with reused auth state', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // This test uses saved storageState, so no login or MFA step is needed here.
    await page.goto('https://uat.pos.greenripes.com/');
    await loginPage.dismissWelcomeTourIfVisible();

    await expect(page).not.toHaveURL(/\/login\/?$/i);
    await expect(loginPage.dashboardHeading.or(loginPage.dashboardNavLink).first()).toBeVisible();
  });
});
