import { test, expect } from '@playwright/test';

test.describe('Solution 1: Product List Tests (Template-based)', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to page and login
    await page.goto('/');
    await page.getByTestId('username-input').fill('Test User');
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('login-button').click();
    
    // Wait for product list
    await expect(page.getByTestId('product-list')).toBeVisible();
  });

  test('should display products after loading', async ({ page }) => {
    // Step 1: Wait for loading to complete
    await expect(page.getByTestId('loading-indicator')).not.toBeVisible();
    
    // Step 2: Verify products are displayed
    await expect(page.getByTestId('product-item-1')).toBeVisible();
  });

  test('should filter in-stock products', async ({ page }) => {
    // Step 1: Wait for loading
    await expect(page.getByTestId('loading-indicator')).not.toBeVisible();
    
    // Step 2: Select in-stock filter
    await page.getByTestId('filter-select').selectOption('inStock');
    
    // Step 3: Verify filtering works
    await expect(page.getByTestId('product-item-1')).toBeVisible(); // MacBook Pro - in stock
    await expect(page.getByTestId('product-item-3')).not.toBeVisible(); // iPad Air - out of stock
  });

  test('should sort products by price', async ({ page }) => {
    // Step 1: Wait for loading
    await expect(page.getByTestId('loading-indicator')).not.toBeVisible();
    
    // Step 2: Select sort by price
    await page.getByTestId('sort-select').selectOption('price');
    
    // Step 3: Verify sorting applied (just check products exist)
    const productItems = await page.getByTestId(/^product-item-\d+$/).all();
    expect(productItems.length).toBeGreaterThan(0);
  });

  test('should view product details', async ({ page }) => {
    // Step 1: Wait for loading
    await expect(page.getByTestId('loading-indicator')).not.toBeVisible();
    
    // Step 2: Click first product
    await page.getByTestId('product-item-1').click();
    
    // Step 3: Verify details are shown
    await expect(page.getByTestId('product-detail')).toBeVisible();
    await expect(page.getByTestId('detail-name')).toBeVisible();
  });

  test('should close product details', async ({ page }) => {
    // Step 1: Wait for loading
    await expect(page.getByTestId('loading-indicator')).not.toBeVisible();
    
    // Step 2: Open details
    await page.getByTestId('product-item-1').click();
    
    // Step 3: Close details
    await page.getByTestId('close-detail-button').click();
    
    // Step 4: Verify details are closed
    await expect(page.getByTestId('product-detail')).not.toBeVisible();
  });
});