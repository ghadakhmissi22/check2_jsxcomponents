import React from 'react';
import product from '../product';

function Description() {
  return (
    <p style={{ color: '#45B7D1', fontStyle: 'italic', lineHeight: '1.6' }}>
      {product.description}
    </p>
  );
}

export default Description;