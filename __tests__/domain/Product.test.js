import { Product } from '../../../backend/domain/Product.js';

describe('Product', () => {
  describe('normalize', () => {
    test('should normalize product with all fields', () => {
      const rawProduct = {
        id: 'test-123',
        title: 'Test Product',
        price: '29.99',
        currency: 'USD',
        url: 'https://example.com/product',
        image: 'https://example.com/image.jpg'
      };

      const product = Product.normalize(rawProduct);

      expect(product.id).toBe('test-123');
      expect(product.title).toBe('Test Product');
      expect(product.price).toBe(29.99);
      expect(product.currency).toBe('USD');
      expect(product.url).toBe('https://example.com/product');
      expect(product.image).toBe('https://example.com/image.jpg');
    });

    test('should handle missing optional fields', () => {
      const rawProduct = {
        title: 'Test Product',
        price: '19.99'
      };

      const product = Product.normalize(rawProduct);

      expect(product.title).toBe('Test Product');
      expect(product.price).toBe(19.99);
      expect(product.currency).toBe('USD'); // default
      expect(product.url).toBe('');
      expect(product.image).toBe('');
    });

    test('should handle alternative field names', () => {
      const rawProduct = {
        productId: 'alt-123',
        name: 'Alternative Product',
        price: 45.50,
        link: 'https://example.com/alt',
        imageUrl: 'https://example.com/alt.jpg'
      };

      const product = Product.normalize(rawProduct);

      expect(product.id).toBe('alt-123');
      expect(product.title).toBe('Alternative Product');
      expect(product.price).toBe(45.50);
    });
  });

  describe('matchesFilter', () => {
    test('should filter by max price', () => {
      const product = new Product({
        id: '1',
        title: 'Product',
        price: 50,
        currency: 'USD',
        url: '',
        image: ''
      });

      expect(product.matchesFilter({ maxPrice: 60 })).toBe(true);
      expect(product.matchesFilter({ maxPrice: 40 })).toBe(false);
      expect(product.matchesFilter({ maxPrice: 50 })).toBe(false);
    });

    test('should filter by min price', () => {
      const product = new Product({
        id: '1',
        title: 'Product',
        price: 50,
        currency: 'USD',
        url: '',
        image: ''
      });

      expect(product.matchesFilter({ minPrice: 40 })).toBe(true);
      expect(product.matchesFilter({ minPrice: 60 })).toBe(false);
      expect(product.matchesFilter({ minPrice: 50 })).toBe(false);
    });

    test('should pass with no filters', () => {
      const product = new Product({
        id: '1',
        title: 'Product',
        price: 50,
        currency: 'USD',
        url: '',
        image: ''
      });

      expect(product.matchesFilter({})).toBe(true);
    });
  });
});
