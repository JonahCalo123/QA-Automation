# QA-Automation

Playwright automation framework for Green Ripes login and authenticated dashboard flows.

## Tech Stack

- JavaScript
- Playwright Test
- Dotenv (`.env` support for secrets)
- Otplib (MFA TOTP generation)

## Project Structure

```text
QA-Automation/
├── tests/
├── pages/
├── test-data/
├── utils/
├── playwright.config.js
└── package.json
```

## Prerequisites

- Node.js 18+
- npm

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` in the project root:

   ```env
   GREEN_RIPES_MFA_SECRET=YOUR_BASE32_MFA_SECRET
   ```

   Optional one-time override:

   ```env
   GREEN_RIPES_OTP=123456
   ```

## Run Tests

- Run all tests:

  ```bash
  npm test
  ```

- Run one-time authentication setup (saves storage state):

  ```bash
  npm run test:setup-auth
  ```

- Run authenticated suite (reuses saved auth state):

  ```bash
  npm run test:auth
  ```

- Run a specific login spec:

  ```bash
  npx playwright test tests/login.spec.js --project=chromium
  ```

## Reports and Artifacts

- HTML report:

  ```bash
  npx playwright show-report
  ```

- Screenshots/videos/traces are generated based on `playwright.config.js` settings.

## Notes

- `.env` is gitignored and should never be committed.
- `playwright/.auth/user.json` is gitignored and generated after setup auth runs.
