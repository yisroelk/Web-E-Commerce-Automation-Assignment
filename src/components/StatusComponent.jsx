import React from 'react';

const StatusComponent = ({ currentStep, steps, error }) => {
  const stepsList = [
    { id: 'search', label: 'Search Products', icon: '🔍' },
    { id: 'results', label: 'Select Product', icon: '🛍️' },
    { id: 'shipping', label: 'Shipping Details', icon: '📦' },
    { id: 'complete', label: 'Checkout Complete', icon: '✅' }
  ];

  const getCurrentStepIndex = () => {
    return stepsList.findIndex(step => step.id === currentStep);
  };

  const currentIndex = getCurrentStepIndex();
  const progress = ((currentIndex + 1) / stepsList.length) * 100;

  return (
    <div className="status-component">
      <h3 className="status-title">Automation Progress</h3>
      
      <div className="status-steps">
        {stepsList.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = index < currentIndex;
          
          return (
            <div
              key={step.id}
              className={`status-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            >
              <span className="status-icon">{step.icon}</span>
              <span>{step.label}</span>
            </div>
          );
        })}
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
};

export default StatusComponent;
