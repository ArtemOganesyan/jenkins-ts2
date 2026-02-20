import { Locator, Page } from "@playwright/test";

export default class QuotePage {
    // Fields / Locators for required elements
    private usernameField: Locator;
    private emailField: Locator;
    private passwordField: Locator;
    private confirmPasswordField: Locator;
    private nameField: Locator;
    private agreedToPrivacyPolicyCheckbox: Locator;
    private submitButton: Locator;

    // Constructor
    constructor(private page: Page) {
        this.usernameField = page.locator('input[name="username"]');
        this.emailField = page.locator('input[name="email"]');
        this.passwordField = page.locator('input[name="password"]');
        this.confirmPasswordField = page.locator('input[name="confirmPassword"]');
        this.nameField = page.locator('input[name="name"]');
        this.agreedToPrivacyPolicyCheckbox = page.locator('input[name="agreedToPrivacyPolicy"]');
        this.submitButton = page.locator('button[type="submit"]');
    }

    // Methods
    async goto() {
        await this.page.goto('https://skryabin.com/market/quote.html');
    }

    async fillRequiredFields(username: string, email: string, password: string, name: string) {
        await this.usernameField.fill(username);
        await this.emailField.fill(email);
        await this.passwordField.pressSequentially(password); // Simulate typing to trigger keypress event and enable confirm password
        await this.confirmPasswordField.fill(password); // Assuming confirm matches password
        await this.nameField.fill(name);
        await this.agreedToPrivacyPolicyCheckbox.check();
    }

    async submitForm() {
        await this.submitButton.click();
    }

    async isResultPageVisible(): Promise<boolean> {
        return await this.page.locator('#quotePageResult').isVisible();
    }
}