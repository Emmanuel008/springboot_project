import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../auth/axios';

const ProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('');

  // Using shared axios baseURL '/api'

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      const product = response.data;
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price.toString()
      });
    } catch (err) {
      showAlertMessage('Failed to fetch product details. Please try again.', 'error');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (isEditing) {
      fetchProduct();
    }
  }, [isEditing, fetchProduct]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Product name must be at least 2 characters long';
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setSubmitLoading(true);
      
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price)
      };

      if (isEditing) {
        await api.put(`/products/${id}`, productData);
        showAlertMessage('Product updated successfully!', 'success');
      } else {
        await api.post('/products', productData);
        showAlertMessage('Product created successfully!', 'success');
      }

      // Redirect to product list after a short delay
      setTimeout(() => {
        navigate('/');
      }, 1500);

    } catch (err) {
      const errorMessage = err.response?.data?.error || 
                          err.response?.data?.message || 
                          'An error occurred. Please try again.';
      showAlertMessage(errorMessage, 'error');
      console.error('Error submitting form:', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const showAlertMessage = (message, type) => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000);
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading product details...</h2>
        <p>Please wait while we fetch the product information.</p>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="card">
        <h1>{isEditing ? '✏️ Edit Product' : '➕ Add New Product'}</h1>
        <p>
          {isEditing 
            ? 'Update the product information below. All fields marked with * are required.'
            : 'Fill in the product details below to add a new product to your inventory.'
          }
        </p>
      </div>

      {/* Alert Messages */}
      {showAlert && (
        <div className={`alert alert-${alertType}`}>
          {alertMessage}
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label className="form-label">
                  Product Name *
                </label>
                <input
                  type="text"
                  name="name"
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  placeholder="Enter product name..."
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={submitLoading}
                />
                {errors.name && (
                  <div className="error-message">{errors.name}</div>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-group">
                <label className="form-label">
                  Price *
                </label>
                <input
                  type="number"
                  name="price"
                  className={`form-control ${errors.price ? 'error' : ''}`}
                  placeholder="0.00"
                  value={formData.price}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  disabled={submitLoading}
                />
                {errors.price && (
                  <div className="error-message">{errors.price}</div>
                )}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Description
            </label>
            <textarea
              name="description"
              className="form-control"
              placeholder="Enter product description (optional)..."
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              disabled={submitLoading}
            />
          </div>

          <div className="form-group" style={{ marginTop: '2rem' }}>
            <div className="row">
              <div className="col-md-6">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancel}
                  disabled={submitLoading}
                  style={{ width: '100%' }}
                >
                  ❌ Cancel
                </button>
              </div>
              <div className="col-md-6">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitLoading}
                  style={{ width: '100%' }}
                >
                  {submitLoading ? (
                    '⏳ Processing...'
                  ) : (
                    isEditing ? '💾 Update Product' : '➕ Create Product'
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Form Tips */}
      <div className="card">
        <h3>💡 Tips</h3>
        <ul style={{ marginLeft: '1.5rem', lineHeight: '1.6' }}>
          <li>Product names should be descriptive and unique</li>
          <li>Prices should be positive numbers (e.g., 29.99)</li>
          <li>Descriptions are optional but help customers understand your products</li>
          <li>All changes are saved automatically when you submit the form</li>
        </ul>
      </div>
    </div>
  );
};

export default ProductForm;
