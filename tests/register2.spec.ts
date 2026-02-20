import { test, expect } from '@playwright/test';
import RegisterPage from '../pages/register_page';
import RegisterSuccessPage from '../pages/register_success_page';
import { URLS } from '../utils/urls';
import registrationData from '../test-data/registration-data.json' with { type: 'json' };
import { generateRandomEmail } from '../utils/data-generator';

test('Registration form success', async ({ page }) => {

    // new file
    const registerPage = new RegisterPage(page);
    const testData = registrationData.validUser;

    // Navigate to register page
    await registerPage.goto(URLS.NOP_REGISTER);

    // Verify form is visible
    expect(await registerPage.isFormVisible()).toBe(true);

    // Fill complete form with valid data
    await registerPage.fillCompleteForm(
        testData.gender as 'male' | 'female',
        testData.firstName,
        testData.lastName,
        generateRandomEmail(),
        testData.password,
        testData.dateOfBirth,
        testData.company,
        testData.newsletter
    );

    // Verify password validation passes
    expect(await registerPage.isPasswordValid()).toBe(true);
    expect(await registerPage.doPasswordsMatch()).toBe(true);

    // Submit the form
    await registerPage.submitForm();
    await page.waitForTimeout(2000);

    // Verify success page is displayed with correct message
    const successPage = new RegisterSuccessPage(page);
    expect(await successPage.isSuccessMessageDisplayed()).toBe(true);
    const resultMessage = await successPage.getResultMessage();
    expect(resultMessage).toContain('Your registration completed');

    // Verify Digital downloads menu item is visible
    expect(await registerPage.topMenu.isMenuItemVisible('Digital downloads')).toBe(true);

    // Click on Digital downloads menu item
    await registerPage.topMenu.clickMenuItem('Digital downloads');

    // Verify we navigated to the correct page
    await expect(page.url()).toContain('/digital-downloads');

    await page.waitForTimeout(3000);
});

test('Registration form - successful registration with minimum required fields', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const testData = registrationData.minimumRequiredFields;

    // Navigate to register page
    await registerPage.goto(URLS.NOP_REGISTER);

    // Fill only required fields
    await registerPage.fillRequiredFields(
        testData.firstName,
        testData.lastName,
        generateRandomEmail(),
        testData.password
    );

    // Verify password validation
    expect(await registerPage.isPasswordValid()).toBe(true);
    expect(await registerPage.doPasswordsMatch()).toBe(true);

    // Submit the form
    await registerPage.submitForm();

    // Verify form was properly filled
    expect(await registerPage.getPasswordValue()).toBe(testData.password);
});

test('Registration form - successful registration for female user', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const testData = registrationData.validUserFemale;

    // Navigate to register page
    await registerPage.goto(URLS.NOP_REGISTER);

    // Fill complete form for female user
    await registerPage.fillCompleteForm(
        testData.gender as 'male' | 'female',
        testData.firstName,
        testData.lastName,
        generateRandomEmail(),
        testData.password,
        testData.dateOfBirth,
        testData.company,
        testData.newsletter
    );

    // Verify form completion
    expect(await registerPage.isPasswordValid()).toBe(true);
    expect(await registerPage.doPasswordsMatch()).toBe(true);

    // Submit the form
    await registerPage.submitForm();

});