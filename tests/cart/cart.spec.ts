import { test } from "../../src/fixtures/baseTest";
import { CartPage } from "../../src/pages/CartPage";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { Header } from "../../src/pages/components/Header";

test("inventory page visual snapshot", async ({ cartPage }) => {
    await cartPage.open();

    await cartPage.expectOpened();
    // await cartPage.checkout();
    await cartPage.continueShopping();

});