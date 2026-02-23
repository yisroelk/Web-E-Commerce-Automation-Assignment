import React, { useState } from 'react';
import SearchScreen from './components/SearchScreen';
import ResultsScreen from './components/ResultsScreen';
import ShippingScreen from './components/ShippingScreen';
import FinalScreen from './components/FinalScreen';
import StatusComponent from './components/StatusComponent';

function App() {
  const [currentStep, setCurrentStep] = useState('search');
  const [requestId, setRequestId] = useState(null);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE = 'http://localhost:3001/api/automation';

  const handleSearch = async (query, filters) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, filters })
      });

      const data = await response.json();

      if (data.success) {
        setRequestId(data.requestId);
        setProducts(data.products);
        setCurrentStep('results');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to connect to server: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectProduct = async (product) => {
    setIsLoading(true);
    setError(null);
    setSelectedProduct(product);

    try {
      const response = await fetch(`${API_BASE}/select-product`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          requestId, 
          productId: product.id 
        })
      });

      const data = await response.json();

      if (data.success) {
        setCurrentStep('shipping');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to add product to cart: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckout = async (shippingDetails) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          requestId, 
          shippingDetails 
        })
      });

      const data = await response.json();

      if (data.success) {
        setOrder(data.order);
        setCurrentStep('complete');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to complete checkout: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartOver = () => {
    setCurrentStep('search');
    setRequestId(null);
    setProducts([]);
    setSelectedProduct(null);
    setOrder(null);
    setError(null);
  };

  const renderCurrentScreen = () => {
    switch (currentStep) {
      case 'search':
        return <SearchScreen onSearch={handleSearch} isLoading={isLoading} />;
      
      case 'results':
        return (
          <ResultsScreen 
            products={products} 
            onSelectProduct={handleSelectProduct}
            isLoading={isLoading}
          />
        );
      
      case 'shipping':
        return (
          <ShippingScreen 
            onSubmit={handleCheckout}
            isLoading={isLoading}
          />
        );
      
      case 'complete':
        return (
          <FinalScreen 
            order={order}
            onStartOver={handleStartOver}
          />
        );
      
      default:
        return <SearchScreen onSearch={handleSearch} isLoading={isLoading} />;
    }
  };

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>🛒 E-Commerce Automation</h1>
          <p>Automated product search and checkout using Playwright</p>
        </div>

        <div className="content">
          <div className="main-content">
            {renderCurrentScreen()}
          </div>

          <div className="status-sidebar">
            <StatusComponent 
              currentStep={currentStep}
              error={error}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
