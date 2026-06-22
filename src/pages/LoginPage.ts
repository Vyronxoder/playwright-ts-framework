import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { InventoryPage } from './InventoryPage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton   = page.locator('#login-button');
    this.errorMessage  = page.locator('h3[data-test="error"]');
  }

  /** Happy-path login — returns InventoryPage when successful */
  async loginAs(username: string, password: string): Promise<InventoryPage> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.clickEl(this.loginButton);
    return new InventoryPage(this.page);
  }

  /** Use in negative tests where you need to assert on THIS page after submit */
  async attemptLogin(username: string, password: string): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.clickEl(this.loginButton);
  }

  async getErrorText(): Promise<string> {
    return this.getText(this.errorMessage);
  }

  async isErrorVisible(): Promise<boolean> {
    return this.isVisible(this.errorMessage);
  }
}
