import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage, CheckoutPage } from '../src/pages/CartAndCheckout';

// Extend base test with typed page fixture objects
type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

/**
 * Using Playwright Fixtures is the idiomatic POM pattern.
 * Each fixture initialises its page object and navigates if needed.
 * The `use()` call makes the fixture available to the test function.
 */
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await page.goto('/');
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    // Pre-condition: already logged in (login happens in the test or a dependent fixture)
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect };
