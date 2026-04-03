import { test, expect } from '@playwright/test';

test('should open a form', async ({ page }) => {
    // Navigate to the form page
    await page.goto('https://example.com/form');

    // Verify the form is visible
    const form = page.locator('form');
    await expect(form).toBeVisible();

    // Example: Fill in form fields
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'john@example.com');

    // Submit the form
    await page.click('button[type="submit"]');

    // Verify success message or navigation
    await expect(page).toHaveURL(/.*success/);
});