import { test } from "../../src/fixtures/baseTest";
import { CartPage } from "../../src/pages/CartPage";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { Header } from "../../src/pages/components/Header";

test("3) Remove item from Inventory -> badge updates", async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const header = new Header(page);

    await inventory.open();
    await inventory.addItem("Sauce Labs Backpack");
    await inventory.addItem("Sauce Labs Bike Light");

    await header.expectBadgeCount(2);

    await inventory.removeItem("Sauce Labs Bike Light");

    await header.expectBadgeCount(1);

    await header.openCart();
    await cart.expectItemVisible("Sauce Labs Backpack");
    await cart.expectItemsCount(1);
});