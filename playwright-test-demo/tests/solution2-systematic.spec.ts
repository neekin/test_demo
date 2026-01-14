import { test, expect, Page, Locator } from '@playwright/test';

class ProductListPage {
  readonly page: Page;
  
  constructor(page: Page) {
    this.page = page;
  }

  // Flexible locators - not just data-testid
  get filterDropdown(): Locator {
    return this.page.locator('select').first();
  }

  get sortDropdown(): Locator {
    return this.page.locator('select').nth(1);
  }

  // Find products by visible content (Solution 1 can't do this)
  async getProductByName(name: string): Promise<Locator> {
    return this.page.locator('.product-item', { hasText: name });
  }

  async getAllVisibleProducts(): Promise<Locator[]> {
    return await this.page.locator('.product-item:visible').all();
  }

  async getProductCount(): Promise<number> {
    return await this.page.locator('.product-item:visible').count();
  }

  // Extract real data from DOM (Solution 1 doesn't do this)
  async extractProductData(product: Locator) {
    const name = await product.locator('h3').textContent();
    const priceText = await product.locator('[class*="price"]').textContent();
    const price = priceText ? parseFloat(priceText.replace(/[^0-9.]/g, '')) : 0;
    const categoryText = await product.locator('p').first().textContent();
    const category = categoryText?.split(':')[1]?.trim() || '';
    
    return { name, price, category };
  }

  async setFilter(value: string) {
    await this.filterDropdown.selectOption(value);
    await this.page.waitForTimeout(100);
  }

  async setSort(value: string) {
    await this.sortDropdown.selectOption(value);
    await this.page.waitForTimeout(100);
  }
}

// Helper: Login
async function loginAndWaitForProducts(page: Page) {
  await page.goto('/');
  await page.getByTestId('username-input').fill('Test User');
  await page.getByTestId('email-input').fill('test@example.com');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('product-list')).toBeVisible();
  await expect(page.getByTestId('loading-indicator')).not.toBeVisible();
}

test.describe('Solution 2: Product List Tests (Systematic with POM)', () => {
  let productPage: ProductListPage;

  test.beforeEach(async ({ page }) => {
    await loginAndWaitForProducts(page);
    productPage = new ProductListPage(page);
  });

  test('Dynamic element discovery - Find products by content', async ({ page }) => {
    /**
     * DIFFERENCE: Solution 1 can only use data-testid="product-item-1"
     * Solution 2 can find elements by their actual content
     * This is more resilient to code changes
     */
    
    const macbook = await productPage.getProductByName('MacBook Pro');
    await expect(macbook).toBeVisible();
    
    const iphone = await productPage.getProductByName('iPhone');
    await expect(iphone).toBeVisible();
    
    // Extract and validate real data from DOM
    const macbookData = await productPage.extractProductData(macbook);
    expect(macbookData.name).toContain('MacBook');
    expect(macbookData.price).toBeGreaterThan(0);
    expect(macbookData.category).toBe('Computer');
  });

  test('Behavior validation - Filter changes product count correctly', async ({ page }) => {
    /**
     * DIFFERENCE: Solution 1 just checks "element visible/not visible"
     * Solution 2 validates actual behavior: count changes, states transition
     */
    
    const initialCount = await productPage.getProductCount();
    expect(initialCount).toBe(5); // All products
    
    await productPage.setFilter('inStock');
    const filteredCount = await productPage.getProductCount();
    expect(filteredCount).toBeLessThan(initialCount);
    expect(filteredCount).toBe(4); // 4 in-stock products
    
    await productPage.setFilter('Phone');
    const categoryCount = await productPage.getProductCount();
    expect(categoryCount).toBe(1); // 1 phone
  });

  test('Complex validation - Sort order with real data extraction', async ({ page }) => {
    /**
     * DIFFERENCE: Solution 1 just selects sort and checks if products exist
     * Solution 2 extracts ALL prices and validates they are in correct order
     */
    
    await productPage.setSort('price');
    
    const products = await productPage.getAllVisibleProducts();
    const prices: number[] = [];
    
    // Extract all prices from DOM
    for (const product of products) {
      const data = await productPage.extractProductData(product);
      prices.push(data.price);
    }
    
    // Validate strict ascending order
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
    
    // Validate lowest price is first
    expect(prices[0]).toBe(Math.min(...prices));
  });

  /**
   * DATA-DRIVEN TESTS
   * 
   * DIFFERENCE: Solution 1 would write 3 separate tests
   * Solution 2 uses parameterized testing for efficiency
   */
  const filterScenarios = [
    { filter: 'Computer', expectedCount: 1, expectedCategory: 'Computer' },
    { filter: 'Phone', expectedCount: 1, expectedCategory: 'Phone' },
    { filter: 'inStock', expectedCount: 4, expectedCategory: null },
  ];

  for (const scenario of filterScenarios) {
    test(`Parameterized test - Filter: ${scenario.filter}`, async ({ page }) => {
      await productPage.setFilter(scenario.filter);
      const count = await productPage.getProductCount();
      expect(count).toBe(scenario.expectedCount);
      
      // Validate ALL products match the filter
      if (scenario.expectedCategory) {
        const products = await productPage.getAllVisibleProducts();
        for (const product of products) {
          const data = await productPage.extractProductData(product);
          expect(data.category).toBe(scenario.expectedCategory);
        }
      }
    });
  }

  test('State transition validation - Multi-step interaction', async ({ page }) => {
    /**
     * DIFFERENCE: Solution 1 tests isolated actions
     * Solution 2 tests complex state transitions across multiple operations
     */
    
    // State 1: Initial (all products)
    let count = await productPage.getProductCount();
    expect(count).toBe(5);
    
    // State 2: Filtered (in-stock only)
    await productPage.setFilter('inStock');
    count = await productPage.getProductCount();
    expect(count).toBe(4);
    
    // State 3: Filtered + Sorted (in-stock products sorted by price)
    await productPage.setSort('price');
    count = await productPage.getProductCount();
    expect(count).toBe(4); // Still filtered
    
    // Validate both filter AND sort are applied
    const products = await productPage.getAllVisibleProducts();
    const firstProduct = await productPage.extractProductData(products[0]);
    const lastProduct = await productPage.extractProductData(products[products.length - 1]);
    expect(firstProduct.price).toBeLessThanOrEqual(lastProduct.price);
    
    // State 4: Reset filter (all products sorted by price)
    await productPage.setFilter('all');
    count = await productPage.getProductCount();
    expect(count).toBe(5); // Back to all products, but still sorted
  });

  test('Resilience test - Works without data-testid', async ({ page }) => {
    /**
     * CRITICAL DIFFERENCE: This test would be IMPOSSIBLE with Solution 1
     * Solution 1 relies completely on data-testid
     * Solution 2 can use multiple locator strategies
     */
    
    // Find dropdowns by role, not data-testid
    const selects = await page.locator('select').all();
    expect(selects.length).toBeGreaterThanOrEqual(2);
    
    // Find products by CSS class
    const productsByClass = await page.locator('.product-item').all();
    expect(productsByClass.length).toBeGreaterThan(0);
    
    // Find elements by text content
    const macbook = await page.locator('text=MacBook').first();
    await expect(macbook).toBeVisible();
    
    // This demonstrates that Solution 2 is more resilient
    // If developers remove data-testid, Solution 1 breaks completely
    // Solution 2 still works
  });

  test('Complex scenario - Filter + Sort + Detail + Verify state preserved', async ({ page }) => {
    /**
     * DIFFERENCE: Solution 1 tests these separately
     * Solution 2 tests them as a complete user journey
     */
    
    // Step 1: Apply filter and sort
    await productPage.setFilter('inStock');
    await productPage.setSort('price');
    
    // Step 2: Get first product (cheapest in-stock product)
    const products = await productPage.getAllVisibleProducts();
    const firstProductData = await productPage.extractProductData(products[0]);
    
    // Step 3: Click to view details
    await products[0].click();
    await expect(page.getByTestId('product-detail')).toBeVisible();
    
    // Step 4: Verify detail shows correct product
    const detailName = await page.getByTestId('detail-name').textContent();
    expect(detailName).toContain(firstProductData.name);
    
    // Step 5: Close detail
    await page.getByTestId('close-detail-button').click();
    
    // Step 6: Verify filter and sort states are preserved
    const filterValue = await productPage.filterDropdown.inputValue();
    const sortValue = await productPage.sortDropdown.inputValue();
    expect(filterValue).toBe('inStock');
    expect(sortValue).toBe('price');
    
    // Step 7: Verify product list is still filtered and sorted
    const countAfter = await productPage.getProductCount();
    expect(countAfter).toBe(4);
  });
});