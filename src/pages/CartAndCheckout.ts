import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly itemNames:     Locator;
  private readonly checkoutBtn:   Locator;

  constructor(page: Page) {
    super(page);
    this.itemNames   = page.locator('.inventory_item_name');
    this.checkoutBtn = page.locator('#checkout');
  }

  async getItemNames(): Promise<string[]> {
    return this.itemNames.allInnerTexts();
  }

  async checkout(): Promise<CheckoutPage> {
    await this.checkoutBtn.click();
    return new CheckoutPage(this.page);
  }
}

export class CheckoutPage extends BasePage {
  private readonly firstNameInput:  Locator;
  private readonly lastNameInput:   Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueBtn:     Locator;
  private readonly finishBtn:       Locator;
  readonly confirmationHeader:      Locator;
  private readonly errorMessage:    Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput  = page.locator('#first-name');
    this.lastNameInput   = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueBtn     = page.locator('#continue');
    this.finishBtn       = page.locator('#finish');
    this.confirmationHeader = page.locator('.complete-header');
    this.errorMessage    = page.locator('h3[data-test="error"]');
  }

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fill(this.firstNameInput, firstName);
    await this.fill(this.lastNameInput, lastName);
    await this.fill(this.postalCodeInput, postalCode);
    await this.continueBtn.click();
  }

  async finish(): Promise<void> {
    await this.finishBtn.click();
  }

  async getConfirmationText(): Promise<string> {
    return this.getText(this.confirmationHeader);
  }

  async isErrorVisible(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }
}
