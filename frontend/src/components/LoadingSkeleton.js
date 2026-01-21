import React from 'react';
import './LoadingSkeleton.css';

function LoadingSkeleton({ count = 3 }) {
  return (
    <div className="skeleton-container">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-item">
          <div className="skeleton-checkbox"></div>
          <div className="skeleton-content">
            <div className="skeleton-line"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
