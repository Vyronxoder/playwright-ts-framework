import { Page, Locator } from '@playwright/test';

/**
 * All page objects extend this. It wraps Playwright's Page to centralise
 * navigation and provide a consistent interface — no raw page.locator()
 * calls scattered across test files.
 *
 * Key difference from Selenium: Playwright auto-waits on every action,
 * so there is no equivalent of WebDriverWait here. Timeouts are configured
 * in playwright.config.ts.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path = ''): Promise<void> {
    await this.page.goto(path);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /** Convenience: fill a field identified by a placeholder label */
  protected async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  protected async clickEl(locator: Locator): Promise<void> {
    await locator.click();
  }

  protected async getText(locator: Locator): Promise<string> {
    return locator.innerText();
  }

  protected async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }
}
