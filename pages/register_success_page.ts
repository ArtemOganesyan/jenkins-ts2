import { Locator, Page } from "@playwright/test";

export default class RegisterSuccessPage {
    // Locators
    private resultMessage: Locator;
    private continueButton: Locator;
    private pageHeading: Locator;

    // Constructor
    constructor(private page: Page) {
        this.resultMessage = page.locator('div.result');
        this.continueButton = page.locator('a.register-continue-button');
        this.pageHeading = page.locator('h1');
    }

    // Methods
    async goto(url: string) {
        await this.page.goto(url);
    }

    async isPageVisible(): Promise<boolean> {
        return await this.continueButton.isVisible();
    }

    async getResultMessage(): Promise<string> {
        return await this.resultMessage.textContent() || '';
    }

    async isSuccessMessageDisplayed(): Promise<boolean> {
        return await this.resultMessage.isVisible();
    }

    async getPageTitle(): Promise<string> {
        return await this.pageHeading.textContent() || '';
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }
}
