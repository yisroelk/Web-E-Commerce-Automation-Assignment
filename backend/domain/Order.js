export class Order {
  constructor({ requestId, products, shippingDetails, status = 'pending' }) {
    this.requestId = requestId;
    this.products = products;
    this.shippingDetails = shippingDetails;
    this.status = status;
    this.createdAt = new Date();
    this.screenshot = null;
  }

  setScreenshot(screenshotPath) {
    this.screenshot = screenshotPath;
  }

  complete() {
    this.status = 'completed';
    this.completedAt = new Date();
  }

  fail(error) {
    this.status = 'failed';
    this.error = error;
    this.failedAt = new Date();
  }
}
