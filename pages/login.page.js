import { getMfaCode } from '../utils/mfa.util.js';

export class LoginPage {
  constructor(page) {
    this.page = page;

    // Use accessible locators so tests stay stable and readable.
    this.emailInput = page.getByRole('textbox', { name: /email/i });
    this.passwordInput = page.getByRole('textbox', { name: /password/i });
    this.signInButton = page.getByRole('button', { name: /sign in/i });
    this.dashboardHeading = page.getByRole('heading', { name: /dashboard/i });
    this.dashboardNavLink = page.getByRole('link', { name: /dashboard/i });
    this.welcomeTourHeading = page.getByRole('heading', { name: /welcome to fastpos!/i });
    this.verificationCodeInput = page.getByRole('textbox', { name: /6-digit code/i });
    this.verifyButton = page.getByRole('button', { name: /verify/i });
    this.invalidCredentialsAlert = page.getByText(/invalid credentials/i);
  }

  async open() {
    await this.page.goto('https://uat.pos.greenripes.com/login');
  }

  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickSignIn() {
    await this.signInButton.click();
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickSignIn();
  }

 /* async completeTwoFactorIfRequired(verificationCode) {
    // Some accounts require MFA after sign in. Handle it only when prompted.
    const isMfaPromptVisible = await this.verificationCodeInput
      .waitFor({ state: 'visible', timeout: 7000 })
      .then(() => true)
      .catch(() => false);

    if (!isMfaPromptVisible) {
      return;
    }

    // Prefer explicit code when provided, otherwise generate from MFA secret.
    const resolvedVerificationCode = verificationCode || getMfaCode();

    await this.verificationCodeInput.fill(resolvedVerificationCode);
    await this.verifyButton.click();
  }
*/
  async dismissWelcomeTourIfVisible() {
    const isWelcomeTourVisible = await this.welcomeTourHeading
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (!isWelcomeTourVisible) {
      return;
    }

    // Try closing the modal first. If no close action is exposed, continue with "Let's Go!".
    const closeButton = this.page.getByRole('button', { name: /close|skip/i }).first();
    const hasCloseButton = await closeButton.isVisible().catch(() => false);

    if (hasCloseButton) {
      await closeButton.click();
      return;
    }

    const letsGoButton = this.page.getByRole('button', { name: /let's go!/i });
    const hasLetsGoButton = await letsGoButton.isVisible().catch(() => false);

    if (hasLetsGoButton) {
      await letsGoButton.click();
    }
  }

  async expectInvalidCredentialsError() {
    await this.invalidCredentialsAlert.waitFor({ state: 'visible', timeout: 10000 });
  }
}
