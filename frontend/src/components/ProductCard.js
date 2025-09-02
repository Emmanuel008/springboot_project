import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onDelete }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getProductIcon = (name) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('laptop')) return 'laptop';
    if (lowerName.includes('phone') || lowerName.includes('smartphone')) return '📱';
    if (lowerName.includes('headphone')) return 'headphone';
    if (lowerName.includes('tablet')) return 'tablet';
    if (lowerName.includes('watch')) return 'watch';
    if (lowerName.includes('mouse')) return 'mouse';
    if (lowerName.includes('keyboard')) return 'keyboard';
    if (lowerName.includes('monitor')) return 'monitor';
    return '📦';
  };

  return (
    <div className="product-card fade-in">
      <div className="product-image">
        {getProductIcon(product.name)}
      </div>
      <div className="product-content">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">
          {product.description || 'No description available'}
        </p>
        <div className="product-price">
          {formatPrice(product.price)}
        </div>
        
        <div className="product-meta">
          <small style={{ color: '#6c757d' }}>
            Created: {formatDate(product.createdAt)}
          </small>
          {product.updatedAt !== product.createdAt && (
            <small style={{ color: '#6c757d', display: 'block' }}>
              Updated: {formatDate(product.updatedAt)}
            </small>
          )}
        </div>

        <div className="product-actions">
          <Link 
            to={`/product/${product.id}`} 
            className="btn btn-primary btn-sm"
          >
             View
          </Link>
          <Link 
            to={`/edit/${product.id}`} 
            className="btn btn-warning btn-sm"
          >
            Edit
          </Link>
          <button 
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(product.id)}
          >
             Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
