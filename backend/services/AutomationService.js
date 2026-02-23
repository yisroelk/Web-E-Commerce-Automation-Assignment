import { EcommerceAutomation } from '../automation/EcommerceAutomation.js';
import { Order } from '../domain/Order.js';
import { ShippingDetails } from '../domain/ShippingDetails.js';

export class AutomationService {
  constructor() {
    this.sessions = new Map();
  }

  async startSearch(requestId, searchQuery, filters) {
    const config = {
      url: process.env.ECOMMERCE_URL,
      username: process.env.ECOMMERCE_USERNAME,
      password: process.env.ECOMMERCE_PASSWORD
    };

    const automation = new EcommerceAutomation(requestId, config);
    
    try {
      await automation.initialize();
      await automation.login();
      const products = await automation.searchProducts(searchQuery, filters);
      
      // Store session for later steps
      this.sessions.set(requestId, {
        automation,
        searchQuery,
        filters,
        products
      });
      
      return { products };
    } catch (error) {
      await automation.close();
      throw error;
    }
  }

  async selectProduct(requestId, productId) {
    const session = this.sessions.get(requestId);
    
    if (!session) {
      throw new Error('Session not found. Please start a new search.');
    }

    const product = session.products.find(p => p.id === productId);
    
    if (!product) {
      throw new Error('Product not found');
    }

    try {
      await session.automation.addToCart(product);
      await session.automation.navigateToCheckout();
      
      session.selectedProduct = product;
      
      return { success: true };
    } catch (error) {
      await session.automation.close();
      this.sessions.delete(requestId);
      throw error;
    }
  }

  async completeCheckout(requestId, shippingData) {
    const session = this.sessions.get(requestId);
    
    if (!session) {
      throw new Error('Session not found. Please start a new search.');
    }

    const shippingDetails = new ShippingDetails(shippingData);
    const validation = shippingDetails.validate();
    
    if (!validation.isValid) {
      throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
    }

    try {
      await session.automation.fillShippingDetails(shippingDetails);
      const screenshotPath = await session.automation.completeCheckout();
      
      const order = new Order({
        requestId,
        products: [session.selectedProduct],
        shippingDetails
      });
      
      order.setScreenshot(screenshotPath);
      order.complete();
      
      await session.automation.close();
      this.sessions.delete(requestId);
      
      return order;
    } catch (error) {
      await session.automation.close();
      this.sessions.delete(requestId);
      throw error;
    }
  }

  getSessionStatus(requestId) {
    const session = this.sessions.get(requestId);
    
    if (!session) {
      return { exists: false };
    }

    return {
      exists: true,
      hasProducts: session.products?.length > 0,
      hasSelectedProduct: !!session.selectedProduct
    };
  }
}
