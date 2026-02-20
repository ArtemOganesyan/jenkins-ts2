import { test, expect } from '@playwright/test';
import QuotePage from '../pages/quote_page';

test('Quote form - fill required fields and submit', async ({ page }) => {
    const quotePage = new QuotePage(page);
    await quotePage.goto();
    await quotePage.fillRequiredFields('testuser', 'test@example.com', 'password123', 'John Doe');
    await quotePage.submitForm();
    // Assert that the result page is visible after submission
    expect(await quotePage.isResultPageVisible()).toBe(true);
});