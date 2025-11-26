import React from 'react';
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-lg border border-green-100 ${className}`}>
      {children}
    </div>
  );
}
export default Card;
