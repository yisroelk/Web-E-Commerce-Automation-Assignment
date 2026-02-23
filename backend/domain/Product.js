export class Product {
  constructor({ id, title, price, currency, url, image }) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.currency = currency || 'USD';
    this.url = url;
    this.image = image;
  }

  static normalize(rawProduct) {
    // Normalize product data from DOM extraction
    return new Product({
      id: rawProduct.id || rawProduct.productId,
      title: rawProduct.title || rawProduct.name || '',
      price: parseFloat(rawProduct.price) || 0,
      currency: rawProduct.currency || 'USD',
      url: rawProduct.url || rawProduct.link || '',
      image: rawProduct.image || rawProduct.imageUrl || ''
    });
  }

  matchesFilter(filters) {
    if (filters.maxPrice && this.price > filters.maxPrice) {
      return false;
    }
    if (filters.minPrice && this.price < filters.minPrice) {
      return false;
    }
    return true;
  }
}
