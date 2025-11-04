import React from 'react';
import product from '../product';

function Image() {
  return (
    <img 
      src={product.image} 
      alt={product.name} 
      style={{ 
        width: '100%', 
        height: 'auto', 
        borderRadius: '10px', 
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)', 
        transition: 'transform 0.3s' 
      }}
      onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
      onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
    />
  );
}

export default Image;