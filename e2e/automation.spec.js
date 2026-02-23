import { test, expect } from '@playwright/test';

test.describe('E2E: Full Automation Flow', () => {
  test('should complete full checkout flow', async ({ page }) => {
    // Navigate to the app
    await page.goto('http://localhost:3000');

    // Step 1: Search Screen
    await expect(page.locator('h2:has-text("Search E-Commerce Products")')).toBeVisible();
    
    // Fill search form (searching for "backpack")
    await page.fill('#searchQuery', 'backpack');
    await page.fill('#maxPrice', '50');
    
    // Start automation
    await page.click('button:has-text("Start Automation")');

    // Step 2: Results Screen
    await expect(page.locator('h2:has-text("Product Results")')).toBeVisible({ timeout: 30000 });
    
    // Wait for products to load
    await expect(page.locator('.product-card')).toBeVisible({ timeout: 10000 });
    
    // Click first "Add to Cart" button
    await page.locator('.product-card button:has-text("Add to Cart")').first().click();

    // Step 3: Shipping Screen
    await expect(page.locator('h2:has-text("Shipping Details")')).toBeVisible({ timeout: 30000 });
    
    // Fill shipping form
    await page.fill('#firstName', 'John');
    await page.fill('#lastName', 'Doe');
    await page.fill('#address', '123 Main Street');
    await page.fill('#city', 'New York');
    await page.fill('#state', 'NY');
    await page.fill('#zipCode', '10001');
    
    // Complete checkout
    await page.click('button:has-text("Complete Checkout")');

    // Step 4: Final Screen
    await expect(page.locator('h2:has-text("Checkout Complete")')).toBeVisible({ timeout: 60000 });
    
    // Verify screenshot is displayed
    await expect(page.locator('.screenshot-container img')).toBeVisible({ timeout: 5000 });
    
    // Verify order details are shown
    await expect(page.locator('text=/Order ID:/')).toBeVisible();
    await expect(page.locator('text=/Status:/')).toBeVisible();
    
    console.log('✅ E2E test completed successfully');
  });

  test('should show error for invalid shipping details', async ({ page }) => {
    await page.goto('http://localhost:3000');

    // Start search without filters
    await page.click('button:has-text("Start Automation")');
    
    // Wait for results
    await expect(page.locator('.product-card')).toBeVisible({ timeout: 30000 });
    
    // Select product
    await page.locator('.product-card button').first().click();
    
    // Wait for shipping form
    await expect(page.locator('#firstName')).toBeVisible({ timeout: 30000 });
    
    // Submit empty form (should fail validation in browser)
    await page.click('button:has-text("Complete Checkout")');
    
    // Form should still be visible (browser validation prevents submission)
    await expect(page.locator('#firstName')).toBeVisible();
  });
});
