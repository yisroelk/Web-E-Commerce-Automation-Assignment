import { ShippingDetails } from '../../../backend/domain/ShippingDetails.js';

describe('ShippingDetails', () => {
  describe('validate', () => {
    test('should validate complete shipping details', () => {
      const shipping = new ShippingDetails({
        firstName: 'John',
        lastName: 'Doe',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      });

      const result = shipping.validate();

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    test('should fail validation with missing required fields', () => {
      const shipping = new ShippingDetails({
        firstName: 'John',
        // missing lastName
        address: '123 Main St',
        // missing city
        state: 'NY',
        // missing zipCode
        country: 'USA'
      });

      const result = shipping.validate();

      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Last name is required');
      expect(result.errors).toContain('City is required');
      expect(result.errors).toContain('Zip code is required');
    });

    test('should fail validation with all fields missing', () => {
      const shipping = new ShippingDetails({});

      const result = shipping.validate();

      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });
  });
});
