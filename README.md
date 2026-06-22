# Playwright TypeScript E2E Framework

![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![Playwright](https://img.shields.io/badge/Playwright-1.44-green)
![Browsers](https://img.shields.io/badge/Browsers-Chrome%20|%20Firefox%20|%20Safari%20|%20Mobile-orange)
![CI](https://img.shields.io/badge/CI-GitHub_Actions-blue)

A modern **end-to-end test automation framework** using **Playwright and TypeScript**, testing [saucedemo.com](https://www.saucedemo.com/) across **Chromium, Firefox, WebKit, and mobile viewports** in parallel. Uses Playwright's native test runner (`@playwright/test`) with **custom Fixtures** for clean Page Object setup and built-in **trace/screenshot/video** capture on failure.

## Why Playwright over Selenium?

| Concern | Selenium | Playwright |
|---|---|---|
| Auto-waiting | Manual WebDriverWait | Built-in on every action |
| Cross-browser | Separate driver per browser | Single API, multiple engines |
| Debugging | Screenshots only | Traces (replay step-by-step) |
| Setup | ChromeDriver management | `playwright install` |
| Flakiness | Higher (timing issues) | Lower (smart waiting) |

## Architecture

```
src/pages/       → POM classes: BasePage, LoginPage, InventoryPage, CartAndCheckout
tests/
├── fixtures.ts       → Playwright Fixture extensions (typed POM injection)
├── login.spec.ts     → login positive + negative tests
└── cart-checkout.spec.ts → cart and full E2E checkout
playwright.config.ts  → 4 browser projects, retries, trace/screenshot config
```

## Running Tests

```bash
npm install
npx playwright install

# All tests, all browsers
npm test

# Smoke only
npm run test:smoke

# Specific browser
npx playwright test --project=firefox

# Open interactive UI mode
npm run test:ui

# Show last report
npm run report
```

## Tech Stack

TypeScript · Playwright 1.44 · Node.js · GitHub Actions
