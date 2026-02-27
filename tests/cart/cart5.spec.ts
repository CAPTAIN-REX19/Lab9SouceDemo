import { test } from "../../src/fixtures/baseTest";
import { CartPage } from "../../src/pages/CartPage";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { Header } from "../../src/pages/components/Header";

test("5) Continue Shopping returns to Inventory", async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const header = new Header(page);

    await inventory.open();
    await inventory.addItem("Sauce Labs Backpack");

    await header.openCart();
    await cart.expectOpened();

    await cart.continueShopping();

    await inventory.expectOpened();
    await header.expectBadgeCount(1);
});