import { test } from "../../src/fixtures/baseTest";
import { CartPage } from "../../src/pages/CartPage";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { Header } from "../../src/pages/components/Header";

test("4) Remove item from Cart -> badge updates", async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const header = new Header(page);

    await inventory.open();
    await inventory.addItem("Sauce Labs Backpack");
    await inventory.addItem("Sauce Labs Bike Light");

    await header.openCart();
    await cart.expectOpened();

    await cart.removeItem("Sauce Labs Bike Light");

    await header.expectBadgeCount(1);
    await cart.expectItemNotVisible("Sauce Labs Bike Light");
});