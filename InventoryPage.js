
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.backpack = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    this.bikeLight = page.locator(
      '[data-test="add-to-cart-sauce-labs-bike-light"]'
    );
    this.removeBackpack = page.locator(
      '[data-test="remove-sauce-labs-backpack"]'
    );
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addBackpack() {
    await this.backpack.click();
  }

  async addBikeLight() {
    await this.bikeLight.click();
  }

  async removeBackpackItem() {
    await this.removeBackpack.click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = InventoryPage;
