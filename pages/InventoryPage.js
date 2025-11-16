export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.firstItem = page.locator(".inventory_item").first();
    this.cartLink = page.locator(".shopping_cart_link");
  }

  async addFirstProductToCart() {
    await this.firstItem.locator("button", { hasText: "Add to cart" }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getFirstItemName() {
    const name = await this.firstItem
      .locator(".inventory_item_name")
      .innerText();
    return name.trim();
  }
}
