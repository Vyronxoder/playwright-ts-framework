import { test, expect } from './fixtures';

test.describe('Login — Authentication', () => {
  test('@smoke valid user logs in and reaches inventory', async ({ loginPage }) => {
    const inventoryPage = await loginPage.loginAs('standard_user', 'secret_sauce');
    await expect(inventoryPage.cartIcon).toBeVisible();
    await expect(loginPage.page).toHaveURL(/inventory/);
  });

  test('@regression locked-out user is blocked', async ({ loginPage }) => {
    await loginPage.attemptLogin('locked_out_user', 'secret_sauce');
    expect(await loginPage.isErrorVisible()).toBe(true);
    expect(await loginPage.getErrorText()).toContain('Sorry, this user has been locked out');
  });

  const invalidCredentials = [
    { username: 'standard_user', password: 'wrong_pass', fragment: 'do not match' },
    { username: '',              password: 'secret_sauce', fragment: 'Username is required' },
    { username: 'standard_user', password: '',             fragment: 'Password is required' },
  ];

  for (const { username, password, fragment } of invalidCredentials) {
    test(`@regression invalid login: "${username || '<empty>'}/${password || '<empty>'}" shows error`, async ({ loginPage }) => {
      await loginPage.attemptLogin(username, password);
      expect(await loginPage.isErrorVisible()).toBe(true);
      expect(await loginPage.getErrorText()).toContain(fragment);
    });
  }
});
