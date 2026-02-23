export class ShippingDetails {
  constructor({ firstName, lastName, address, city, state, zipCode, country }) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.address = address;
    this.city = city;
    this.state = state;
    this.zipCode = zipCode;
    this.country = country;
  }

  validate() {
    const errors = [];
    
    if (!this.firstName) errors.push('First name is required');
    if (!this.lastName) errors.push('Last name is required');
    if (!this.address) errors.push('Address is required');
    if (!this.city) errors.push('City is required');
    if (!this.zipCode) errors.push('Zip code is required');
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
