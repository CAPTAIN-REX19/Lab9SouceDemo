import { expect, type Locator, type Page } from "@playwright/test";

export class Header {
    readonly page: Page;
    readonly root: Locator;

    constructor(page: Page) {
        this.page = page;
        // SauceDemo top bar container
        this.root = page.locator("#header_container");
    }

    get title(): Locator {
        return this.root.locator(".app_logo");
    }

    get cartLink(): Locator {
        return this.page.locator('[data-test="shopping-cart-link"]');
    }

    get cartBadge(): Locator {
        return this.page.locator('[data-test="shopping-cart-badge"]');
    }

    async expectVisible(): Promise<void> {
        await expect(this.root).toBeVisible();
    }

    async expectTitle(expected: string): Promise<void> {
        await expect(this.title).toHaveText(expected);
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
    }

    async expectBadgeCount(count: number): Promise<void> {
        await expect(this.cartBadge).toHaveText(String(count));
    }

    async getCartBadgeCount(): Promise<number> {
        if (await this.cartBadge.isVisible()) {
            const text = await this.cartBadge.textContent();
            return Number(text);
        }
        return 0; // якщо badge відсутній — кошик порожній
    }
}