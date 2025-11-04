import React from 'react';
import product from '../product';

function Name() {
  return (
    <h2 style={{ color: '#FF6B6B', fontWeight: 'bold', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
      {product.name}
    </h2>
  );
}

export default Name;