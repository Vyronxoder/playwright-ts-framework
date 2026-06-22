import { test, expect } from './fixtures';

// Log in once per describe block using beforeEach
test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.loginAs('standard_user', 'secret_sauce');
  });

  test('@smoke add product updates cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    expect(await inventoryPage.getCartCount()).toBe(1);
  });

  test('@regression add two products shows count 2', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    expect(await inventoryPage.getCartCount()).toBe(2);
  });

  test('@regression remove product resets badge to zero', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    expect(await inventoryPage.getCartCount()).toBe(0);
  });

  test('@regression cart page lists all added products', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.openCart();
    const names = await cartPage.getItemNames();
    expect(names).toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Fleece Jacket');
  });
});

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAs('standard_user', 'secret_sauce');
    await inventoryPage.addToCart('Sauce Labs Backpack');
  });

  test('@smoke @e2e complete purchase shows confirmation', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.openCart();
    const checkoutPage = await cartPage.checkout();
    await checkoutPage.fillCustomerInfo('Gaurav', 'Chaubey', '110001');
    await checkoutPage.finish();
    await expect(checkoutPage.confirmationHeader).toBeVisible();
    expect(await checkoutPage.getConfirmationText()).toBe('Thank you for your order!');
  });

  test('@regression empty checkout form shows validation error', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.openCart();
    const checkoutPage = await cartPage.checkout();
    await checkoutPage.fillCustomerInfo('', '', '');
    expect(await checkoutPage.isErrorVisible()).toBe(true);
  });
});
