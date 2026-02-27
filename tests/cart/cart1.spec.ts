import { test } from "../../src/fixtures/baseTest";
import { CartPage } from "../../src/pages/CartPage";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { Header } from "../../src/pages/components/Header";

test("1) Add one item → badge = 1 -> item in cart", async ({ page }) => {
    const inventory = new InventoryPage(page);
    const header = new Header(page);

    await inventory.open();
    await inventory.addItem("Sauce Labs Backpack");

    await header.expectBadgeCount(1);

    await header.openCart();
    const cart = new CartPage(page);

    await cart.expectOpened();

    await cart.expectItemVisible("Sauce Labs Backpack");
});