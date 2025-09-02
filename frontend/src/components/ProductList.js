import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../auth/axios';
import ProductCard from './ProductCard';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('');

  // Using shared axios baseURL '/api'

  useEffect(() => {
    fetchProducts();
  }, []);

  const filterProducts = useCallback(() => {
    let filtered = [...products];

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (minPrice !== '') {
      filtered = filtered.filter(product => Number(product.price) >= parseFloat(minPrice));
    }
    if (maxPrice !== '') {
      filtered = filtered.filter(product => Number(product.price) <= parseFloat(maxPrice));
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, minPrice, maxPrice]);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products');
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // filterProducts is memoized with useCallback

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${productId}`);
        showAlertMessage('Product deleted successfully!', 'success');
        fetchProducts(); // Refresh the list
      } catch (err) {
        showAlertMessage('Failed to delete product. Please try again.', 'error');
        console.error('Error deleting product:', err);
      }
    }
  };

  const showAlertMessage = (message, type) => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading products...</h2>
        <p>Please wait while we fetch your products.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <h3>Error</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={fetchProducts}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="card">
        <h1>📋 Product Management</h1>
        <p>Manage your product inventory with ease. View, search, and filter products.</p>
      </div>

      {/* Search and Filter Section */}
      <div className="search-section">
        <h3>🔍 Search & Filter</h3>
        <div className="search-form">
          <div className="search-group">
            <label className="form-label">Search by name or description</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter product name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="search-group">
            <label className="form-label">Min Price</label>
            <input
              type="number"
              className="form-control"
              placeholder="0.00"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>
          <div className="search-group">
            <label className="form-label">Max Price</label>
            <input
              type="number"
              className="form-control"
              placeholder="1000.00"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>
          <div className="search-group">
            <button className="btn btn-secondary" onClick={clearFilters}>
              🗑️ Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Alert Messages */}
      {showAlert && (
        <div className={`alert alert-${alertType}`}>
          {alertMessage}
        </div>
      )}

      {/* Results Summary */}
      <div className="card">
        <div className="row">
          <div className="col">
            <h3>Results</h3>
            <p>
              Showing {filteredProducts.length} of {products.length} products
              {searchTerm && ` matching "${searchTerm}"`}
              {(minPrice || maxPrice) && ` in price range $${minPrice || '0'} - $${maxPrice || '∞'}`}
            </p>
          </div>
          <div className="col" style={{ textAlign: 'right' }}>
            <Link to="/add" className="btn btn-primary">
              ➕ Add New Product
            </Link>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>
            {searchTerm || minPrice || maxPrice
              ? 'Try adjusting your search criteria or clear the filters.'
              : 'No products available. Add your first product to get started!'}
          </p>
          {!searchTerm && !minPrice && !maxPrice && (
            <Link to="/add" className="btn btn-primary">
              ➕ Add Your First Product
            </Link>
          )}
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
