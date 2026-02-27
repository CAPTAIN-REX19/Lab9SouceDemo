import { test } from "../../src/fixtures/baseTest";
import { CartPage } from "../../src/pages/CartPage";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { Header } from "../../src/pages/components/Header";

test("2) Add two items → badge = 2 -> both in cart", async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const header = new Header(page);

    await inventory.open();
    await inventory.addItem("Sauce Labs Backpack");
    await inventory.addItem("Sauce Labs Bike Light");

    await header.expectBadgeCount(2);

    await header.openCart();
    await cart.expectItemVisible("Sauce Labs Backpack");
    await cart.expectItemVisible("Sauce Labs Bike Light");
});