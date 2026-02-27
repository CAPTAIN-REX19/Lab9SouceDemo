import { test, expect } from "@playwright/test";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { CartPage } from "../../src/pages/CartPage";
import { Header } from "../../src/pages/components/Header";

test("Cart: badge disappears after removing last item", async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const header = new Header(page);

    const itemName = "Sauce Labs Backpack";

    await inventory.open();

    // Додаємо 1 товар
    await inventory.addItem(itemName);
    await header.expectBadgeCount(1);

    // Переходимо в кошик
    await header.openCart();
    await cart.expectOpened();

    // Видаляємо останній товар
    await cart.removeItem(itemName);

    // Перевіряємо що бейдж зник
    const count = await header.getCartBadgeCount();
    expect(count).toBe(0);
});