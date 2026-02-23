import React from 'react';

const ResultsScreen = ({ products, onSelectProduct, isLoading }) => {
  return (
    <div className="results-screen">
      <h2 className="screen-title">Product Results</h2>
      
      {products.length === 0 ? (
        <p>No products found matching your criteria.</p>
      ) : (
        <>
          <p>Found {products.length} product(s). Select one to continue:</p>
          
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="product-image"
                />
                <h3 className="product-title">{product.title}</h3>
                <p className="product-price">
                  ${product.price.toFixed(2)} {product.currency}
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => onSelectProduct(product)}
                  disabled={isLoading}
                  style={{ width: '100%' }}
                >
                  {isLoading ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ResultsScreen;
