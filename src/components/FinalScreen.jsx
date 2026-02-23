import React from 'react';

const FinalScreen = ({ order, onStartOver }) => {
  return (
    <div className="final-screen">
      <h2 className="screen-title">✅ Checkout Complete!</h2>
      
      <div className="success-message">
        <p><strong>Order ID:</strong> {order.requestId}</p>
        <p><strong>Status:</strong> {order.status}</p>
      </div>

      {order.screenshot && (
        <div className="screenshot-container">
          <h3>Checkout Confirmation Screenshot</h3>
          <img 
            src={`http://localhost:3001${order.screenshot.replace(/.*screenshots/, '/screenshots')}`}
            alt="Checkout confirmation"
          />
        </div>
      )}

      <button 
        className="btn btn-primary"
        onClick={onStartOver}
        style={{ marginTop: '30px' }}
      >
        Start New Order
      </button>
    </div>
  );
};

export default FinalScreen;
