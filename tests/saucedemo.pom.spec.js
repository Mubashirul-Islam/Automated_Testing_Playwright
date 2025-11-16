import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { InventoryPage } from "../pages/InventoryPage.js";
import { CartPage } from "../pages/CartPage.js";
import { Menu } from "../pages/Menu.js";

test("login add to cart and logout", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const menu = new Menu(page);

  await loginPage.goto();
  await loginPage.login("standard_user", "secret_sauce");

  const selectedName = await inventoryPage.getFirstItemName();
  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();

  await expect(cartPage.itemNames).toContainText(selectedName);

  await menu.logout();
});
