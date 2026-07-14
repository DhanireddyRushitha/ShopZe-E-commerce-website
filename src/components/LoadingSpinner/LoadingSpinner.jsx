import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ fullPage = false, message = 'Loading ShopZe...' }) => {
  return (
    <div className={`spinner-container ${fullPage ? 'spinner-full' : ''}`}>
      <div className="spinner-wrapper">
        <div className="spinner-ring"></div>
        {fullPage && <span className="spinner-text">{message}</span>}
      </div>
    </div>
  );
};

export default LoadingSpinner;
