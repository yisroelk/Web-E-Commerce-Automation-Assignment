import { Cart } from '../../../backend/domain/Cart.js';
import { Product } from '../../../backend/domain/Product.js';

describe('Cart', () => {
  test('should add items to cart', () => {
    const cart = new Cart();
    const product = new Product({
      id: '1',
      title: 'Test Product',
      price: 29.99,
      currency: 'USD',
      url: '',
      image: ''
    });

    cart.addItem(product, 2);

    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(2);
    expect(cart.total).toBeCloseTo(59.98, 2);
  });

  test('should update quantity for existing items', () => {
    const cart = new Cart();
    const product = new Product({
      id: '1',
      title: 'Test Product',
      price: 10,
      currency: 'USD',
      url: '',
      image: ''
    });

    cart.addItem(product, 1);
    cart.addItem(product, 2);

    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(3);
    expect(cart.total).toBe(30);
  });

  test('should remove items from cart', () => {
    const cart = new Cart();
    const product = new Product({
      id: '1',
      title: 'Test Product',
      price: 20,
      currency: 'USD',
      url: '',
      image: ''
    });

    cart.addItem(product, 1);
    cart.removeItem('1');

    expect(cart.items).toHaveLength(0);
    expect(cart.total).toBe(0);
  });

  test('should clear cart', () => {
    const cart = new Cart();
    const product = new Product({
      id: '1',
      title: 'Test Product',
      price: 15,
      currency: 'USD',
      url: '',
      image: ''
    });

    cart.addItem(product, 3);
    cart.clear();

    expect(cart.items).toHaveLength(0);
    expect(cart.total).toBe(0);
  });
});
