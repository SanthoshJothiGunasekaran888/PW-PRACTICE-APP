const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { HomePage } = require('../pages/homePage');
const testData = require('../utils/testData');

test.describe('Login Functionality Tests', () => {
    let loginPage;
    let homePage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        homePage = new HomePage(page);
        await loginPage.goto();
    });

    // Test 1: Successful Login
    test('TC-01: User should login successfully with valid credentials', async ({ page }) => {
        // Perform login
        await loginPage.login(testData.validUser.username, testData.validUser.password);
        
        // Verify successful login
        await expect(homePage.isLoggedIn()).resolves.toBeTruthy();
        const welcomeText = await homePage.getWelcomeText();
        expect(welcomeText).toContain(testData.validUser.expectedMessage);
    });

    // Test 2: Failed Login
    test('TC-02: User should see error message with invalid credentials', async () => {
        // Perform login with invalid credentialsss
        await loginPage.login(testData.invalidUser.username, testData.invalidUser.password);
        
        // Verify error message
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toContain(testData.invalidUser.expectedError);
    });
});