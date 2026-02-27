import { expect, Page, Locator } from "@playwright/test";

export class CartPage {

    readonly page: Page;
    readonly url = "/cart.html";

    private readonly cartList: Locator;
    private readonly cartItems: Locator;
    private readonly continueShoppingButton: Locator;
    private readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartList = page.locator('[data-test="cart-list"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async open() {
        await this.page.goto(this.url);
    }

    async expectOpened() {
        await expect(this.page).toHaveURL(/cart.html/);
    }

    async expectItemVisible(name: string) {
        const item = this.page.getByTestId("inventory-item-name")
            .filter({ hasText: name });

        await expect(item).toBeVisible();
    }

    async expectItemNotVisible(name: string) {
        const item = this.page.getByTestId("inventory-item-name")
            .filter({ hasText: name });

        await expect(item).toHaveCount(0);
    }

    async expectItemsCount(count: number) {
        await expect(this.cartItems).toHaveCount(count);
    }

    async removeItem(name: string) {
        const item = this.cartItems.filter({
            has: this.page.getByTestId("inventory-item-name").filter({ hasText: name })
        });

        await item.getByRole("button", { name: "Remove" }).click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}