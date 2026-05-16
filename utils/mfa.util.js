import { generateSync } from 'otplib';

export function getMfaCode() {
  // Backward-compatible override for local debugging.
  if (process.env.GREEN_RIPES_OTP) {
    return process.env.GREEN_RIPES_OTP.trim();
  }

  const mfaSecret = process.env.GREEN_RIPES_MFA_SECRET;

  if (!mfaSecret) {
    throw new Error(
      'MFA is required but no code source was found. Set GREEN_RIPES_MFA_SECRET once in .env (recommended) or GREEN_RIPES_OTP for ad-hoc runs.'
    );
  }

  // Some apps show spaces in the secret - normalize before generating TOTP.
  const normalizedSecret = mfaSecret.replace(/\s+/g, '');
  return generateSync({ secret: normalizedSecret });
}
