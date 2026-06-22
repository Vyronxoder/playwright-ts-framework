import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly cartBadge: Locator;
  readonly cartIcon:  Locator;
  private readonly sortDropdown:  Locator;
  private readonly productNames:  Locator;

  constructor(page: Page) {
    super(page);
    this.cartBadge    = page.locator('.shopping_cart_badge');
    this.cartIcon     = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('.product_sort_container');
    this.productNames = page.locator('.inventory_item_name');
  }

  private addButtonFor(productName: string): Locator {
    return this.page.locator(
      `//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button[contains(@id,'add-to-cart')]`
    );
  }

  private removeButtonFor(productName: string): Locator {
    return this.page.locator(
      `//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button[contains(@id,'remove')]`
    );
  }

  async addToCart(productName: string): Promise<void> {
    await this.addButtonFor(productName).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    await this.removeButtonFor(productName).click();
  }

  async getCartCount(): Promise<number> {
    const visible = await this.cartBadge.isVisible();
    if (!visible) return 0;
    return parseInt(await this.cartBadge.innerText(), 10);
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }

  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption({ label: option });
  }

  async getProductNames(): Promise<string[]> {
    return this.productNames.allInnerTexts();
  }
}
