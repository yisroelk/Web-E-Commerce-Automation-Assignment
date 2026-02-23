export class Cart {
  constructor() {
    this.items = [];
    this.total = 0;
  }

  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
    
    this.calculateTotal();
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.product.id !== productId);
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.items.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);
  }

  clear() {
    this.items = [];
    this.total = 0;
  }
}
