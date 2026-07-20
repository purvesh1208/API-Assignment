import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="spinner-container">
      <div className="spinner-element animate-spin"></div>
    </div>
  );
};

export default Spinner;