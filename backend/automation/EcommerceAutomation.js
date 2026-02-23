import { chromium } from 'playwright';
import { Logger } from './Logger.js';
import { RetryHelper } from './RetryHelper.js';
import { Product } from '../domain/Product.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class EcommerceAutomation {
  constructor(requestId, config) {
    this.requestId = requestId;
    this.config = config;
    this.logger = new Logger(requestId);
    this.browser = null;
    this.page = null;
    this.context = null;
  }

  async initialize() {
    const startTime = this.logger.stepStart('initialize_browser');
    
    try {
      this.browser = await chromium.launch({
        headless: process.env.HEADLESS === 'true'
      });
      
      this.context = await this.browser.newContext({
        viewport: { width: 1280, height: 720 }
      });
      
      this.page = await this.context.newPage();
      
      this.logger.stepEnd('initialize_browser', startTime);
    } catch (error) {
      this.logger.error('initialize_browser', error);
      throw error;
    }
  }

  async login() {
    const startTime = this.logger.stepStart('login');
    
    try {
      await this.page.goto(this.config.url);
      
      // Wait for login form
      await this.page.waitForSelector('#user-name', { timeout: 10000 });
      
      // Fill credentials
      await this.page.fill('#user-name', this.config.username);
      await this.page.fill('#password', this.config.password);
      
      // Click login
      await this.page.click('#login-button');
      
      // Wait for successful login
      await this.page.waitForSelector('.inventory_list', { timeout: 10000 });
      
      this.logger.stepEnd('login', startTime, { success: true });
    } catch (error) {
      this.logger.error('login', error);
      throw new Error('Login failed: ' + error.message);
    }
  }

  async searchProducts(query, filters = {}) {
    const startTime = this.logger.stepStart('search_products');
    
    try {
      // Navigate to catalog (already there after login for SauceDemo)
      await this.page.waitForSelector('.inventory_list', { timeout: 10000 });
      
      // Extract all products from the DOM
      const products = await this.page.evaluate(() => {
        const items = document.querySelectorAll('.inventory_item');
        return Array.from(items).map((item, index) => {
          const title = item.querySelector('.inventory_item_name')?.textContent || '';
          const priceText = item.querySelector('.inventory_item_price')?.textContent || '0';
          const price = parseFloat(priceText.replace('$', ''));
          const image = item.querySelector('.inventory_item_img img')?.src || '';
          
          return {
            id: `product-${index}`,
            title,
            price,
            currency: 'USD',
            url: window.location.href,
            image
          };
        });
      });

      // Normalize and filter products
      const normalizedProducts = products
        .map(p => Product.normalize(p))
        .filter(p => {
          // Filter by search query
          if (query && !p.title.toLowerCase().includes(query.toLowerCase())) {
            return false;
          }
          // Filter by price
          return p.matchesFilter(filters);
        });

      this.logger.stepEnd('search_products', startTime, { 
        totalFound: products.length,
        afterFilter: normalizedProducts.length,
        query,
        filters 
      });
      
      return normalizedProducts;
    } catch (error) {
      this.logger.error('search_products', error);
      throw error;
    }
  }

  async addToCart(product) {
    const startTime = this.logger.stepStart('add_to_cart');
    
    try {
      await RetryHelper.withRetry(async () => {
        // Find the inventory item container that has this product name
        const inventoryItem = this.page.locator('.inventory_item').filter({
          hasText: product.title
        });
        
        // Find the "Add to cart" button within that container
        const addButton = inventoryItem.locator('button:has-text("Add to cart")');
        
        await addButton.click();
        
        // Wait for button text to change to "Remove"
        await this.page.waitForSelector('button:has-text("Remove")', { timeout: 5000 });
      }, {
        maxRetries: 3,
        onRetry: (attempt, error) => {
          this.logger.log('add_to_cart_retry', { attempt, error: error.message });
        }
      });
      
      this.logger.stepEnd('add_to_cart', startTime, { productId: product.id });
    } catch (error) {
      this.logger.error('add_to_cart', error);
      throw error;
    }
  }

  async navigateToCheckout() {
    const startTime = this.logger.stepStart('navigate_to_checkout');
    
    try {
      // Click shopping cart
      await this.page.click('.shopping_cart_link');
      
      // Wait for cart page
      await this.page.waitForSelector('.cart_list', { timeout: 5000 });
      
      // Click checkout button
      await this.page.click('#checkout');
      
      // Wait for checkout form
      await this.page.waitForSelector('.checkout_info', { timeout: 5000 });
      
      this.logger.stepEnd('navigate_to_checkout', startTime);
    } catch (error) {
      this.logger.error('navigate_to_checkout', error);
      throw error;
    }
  }

  async fillShippingDetails(shippingDetails) {
    const startTime = this.logger.stepStart('fill_shipping_details');
    
    try {
      await RetryHelper.withRetry(async () => {
        // Fill form fields
        await this.page.fill('#first-name', shippingDetails.firstName);
        await this.page.fill('#last-name', shippingDetails.lastName);
        await this.page.fill('#postal-code', shippingDetails.zipCode);
        
        // Click continue
        await this.page.click('#continue');
        
        // Wait for overview page
        await this.page.waitForSelector('.checkout_summary_container', { timeout: 5000 });
      }, {
        maxRetries: 3,
        onRetry: (attempt, error) => {
          this.logger.log('fill_shipping_retry', { attempt, error: error.message });
        }
      });
      
      this.logger.stepEnd('fill_shipping_details', startTime);
    } catch (error) {
      this.logger.error('fill_shipping_details', error);
      throw error;
    }
  }

  async completeCheckout() {
    const startTime = this.logger.stepStart('complete_checkout');
    
    try {
      // Click finish button
      await this.page.click('#finish');
      
      // Wait for confirmation
      await this.page.waitForSelector('.complete-header', { timeout: 10000 });
      
      // Take screenshot
      const screenshotPath = path.join(__dirname, '../../screenshots', `checkout-${this.requestId}.png`);
      await this.page.screenshot({ path: screenshotPath, fullPage: true });
      
      this.logger.stepEnd('complete_checkout', startTime, { screenshot: screenshotPath });
      
      return screenshotPath;
    } catch (error) {
      this.logger.error('complete_checkout', error);
      throw error;
    }
  }

  async close() {
    const startTime = this.logger.stepStart('close_browser');
    
    try {
      if (this.browser) {
        await this.browser.close();
      }
      this.logger.stepEnd('close_browser', startTime);
    } catch (error) {
      this.logger.error('close_browser', error);
    }
  }

  async executeFullFlow(searchQuery, filters, product, shippingDetails) {
    try {
      await this.initialize();
      await this.login();
      const products = await this.searchProducts(searchQuery, filters);
      
      if (products.length === 0) {
        throw new Error('No products found matching criteria');
      }
      
      // If no specific product selected, use the first one
      const selectedProduct = product || products[0];
      
      await this.addToCart(selectedProduct);
      await this.navigateToCheckout();
      await this.fillShippingDetails(shippingDetails);
      const screenshotPath = await this.completeCheckout();
      
      return {
        success: true,
        products,
        selectedProduct,
        screenshot: screenshotPath
      };
    } finally {
      await this.close();
    }
  }
}
