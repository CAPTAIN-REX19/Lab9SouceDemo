import { test, expect } from "@playwright/test";
import { InventoryPage } from "../../src/pages/InventoryPage";

test("Inventory: button changes from 'Add to cart' to 'Remove' after adding item", async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.open();

    const itemName = "Sauce Labs Backpack";

    const button = inventory.itemButton(itemName);

    await expect(button).toHaveText("Add to cart");

    await inventory.addItem(itemName);

    await expect(button).toHaveText("Remove");
});