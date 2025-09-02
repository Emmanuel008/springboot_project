import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Header = () => {
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
           Product Manager
        </Link>
        <nav className="nav-links">
          {isAuthenticated && (
            <>
              <Link 
                to="/" 
                className={isActive('/') ? 'active' : ''}
              >
                Products
              </Link>
              <Link 
                to="/add" 
                className={isActive('/add') ? 'active' : ''}
              >
                ➕ Add Product
              </Link>
            </>
          )}
          {!isAuthenticated ? (
            <Link to="/login" className={isActive('/login') ? 'active' : ''}>Sign in</Link>
          ) : (
            <a href="#logout" onClick={(e) => { e.preventDefault(); logout(); }}>
              Logout{user?.username ? ` (${user.username})` : ''}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
