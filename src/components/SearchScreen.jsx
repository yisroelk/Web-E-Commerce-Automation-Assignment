import React, { useState } from 'react';

const SearchScreen = ({ onSearch, isLoading }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const filters = {};
    if (maxPrice) {
      filters.maxPrice = parseFloat(maxPrice);
    }

    onSearch(searchQuery, filters);
  };

  return (
    <div className="search-screen">
      <h2 className="screen-title">Search E-Commerce Products</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="searchQuery">Search Query</label>
          <input
            type="text"
            id="searchQuery"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter product name (leave empty for all products)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="maxPrice">Maximum Price (Optional)</label>
          <input
            type="number"
            id="maxPrice"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="e.g., 50.00"
            step="0.01"
            min="0"
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? 'Searching...' : 'Start Automation'}
        </button>
      </form>
    </div>
  );
};

export default SearchScreen;
