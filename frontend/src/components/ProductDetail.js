import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../auth/axios';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Using shared axios baseURL '/api'

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch product details. Please try again.');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleDelete = async () => {
    try {
      await api.delete(`/products/${id}`);
      navigate('/', { 
        state: { message: 'Product deleted successfully!', type: 'success' }
      });
    } catch (err) {
      setError('Failed to delete product. Please try again.');
      console.error('Error deleting product:', err);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getProductIcon = (name) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('laptop')) return '';
    if (lowerName.includes('phone') || lowerName.includes('smartphone')) return '📱';
    if (lowerName.includes('headphone')) return '';
    if (lowerName.includes('tablet')) return '';
    if (lowerName.includes('watch')) return '';
    if (lowerName.includes('mouse')) return '';
    if (lowerName.includes('keyboard')) return '';
    if (lowerName.includes('monitor')) return '';
    return '📦';
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading product details...</h2>
        <p>Please wait while we fetch the product information.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <h3>Error</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={fetchProduct}>
          Try Again
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="empty-state">
        <h3>Product not found</h3>
        <p>The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="btn btn-primary">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="card">
        <div className="row">
          <div className="col">
            <h1> Product Details</h1>
            <p>View detailed information about this product</p>
          </div>
          <div className="col" style={{ textAlign: 'right' }}>
            <Link to="/" className="btn btn-secondary">
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>

      {/* Product Information */}
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="product-image" style={{ height: '300px' }}>
              {getProductIcon(product.name)}
            </div>
            <div className="product-content">
              <h2 className="product-title">{product.name}</h2>
              <div className="product-price" style={{ fontSize: '2rem' }}>
                {formatPrice(product.price)}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card">
            <h3> Description</h3>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              {product.description || 'No description available for this product.'}
            </p>
          </div>

          <div className="card">
            <h3>Product Information</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label className="form-label">Product ID</label>
                  <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>#{product.id}</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <p style={{ fontSize: '1.1rem', fontWeight: '500', color: '#28a745' }}>
                     Active
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3> Timestamps</h3>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label className="form-label">Created</label>
                  <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>
                    {formatDate(product.createdAt)}
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label className="form-label">Last Updated</label>
                  <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>
                    {formatDate(product.updatedAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="card">
        <h3>🔧 Actions</h3>
        <div className="row">
          <div className="col-md-4">
            <Link 
              to={`/edit/${product.id}`} 
              className="btn btn-warning"
              style={{ width: '100%' }}
            >
               Edit Product
            </Link>
          </div>
          <div className="col-md-4">
            <button 
              className="btn btn-danger"
              style={{ width: '100%' }}
              onClick={() => setShowDeleteConfirm(true)}
            >
               Delete Product
            </button>
          </div>
          <div className="col-md-4">
            <Link 
              to="/" 
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
               View All Products
            </Link>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="card" style={{ border: '2px solid #dc3545' }}>
          <h3 style={{ color: '#dc3545' }}>⚠️ Confirm Deletion</h3>
          <p>
            Are you sure you want to delete <strong>{product.name}</strong>? 
            This action cannot be undone.
          </p>
          <div className="row">
            <div className="col-md-6">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowDeleteConfirm(false)}
                style={{ width: '100%' }}
              >
               Cancel
              </button>
            </div>
            <div className="col-md-6">
              <button 
                className="btn btn-danger"
                onClick={handleDelete}
                style={{ width: '100%' }}
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
