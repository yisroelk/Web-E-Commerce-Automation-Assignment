import express from 'express';
import { v4 as uuidv4 } from 'uuid';

export function createAutomationRoutes(automationService) {
  const router = express.Router();

  // Start search
  router.post('/search', async (req, res) => {
    try {
      const { query, filters } = req.body;
      const requestId = uuidv4();

      const result = await automationService.startSearch(requestId, query, filters);

      res.json({
        success: true,
        requestId,
        products: result.products,
        currentStep: 'results'
      });
    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        currentStep: 'error'
      });
    }
  });

  // Select product and add to cart
  router.post('/select-product', async (req, res) => {
    try {
      const { requestId, productId } = req.body;

      await automationService.selectProduct(requestId, productId);

      res.json({
        success: true,
        currentStep: 'shipping'
      });
    } catch (error) {
      console.error('Product selection error:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        currentStep: 'error'
      });
    }
  });

  // Complete checkout
  router.post('/checkout', async (req, res) => {
    try {
      const { requestId, shippingDetails } = req.body;

      const order = await automationService.completeCheckout(requestId, shippingDetails);

      res.json({
        success: true,
        order: {
          requestId: order.requestId,
          status: order.status,
          screenshot: order.screenshot
        },
        currentStep: 'complete'
      });
    } catch (error) {
      console.error('Checkout error:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        currentStep: 'error'
      });
    }
  });

  // Get session status
  router.get('/status/:requestId', async (req, res) => {
    try {
      const { requestId } = req.params;
      const status = automationService.getSessionStatus(requestId);

      res.json({ success: true, status });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  });

  return router;
}
