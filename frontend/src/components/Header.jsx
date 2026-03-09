import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, User, LogIn, LogOut, Shield } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1><Shield size={28} /> AuthDemo</h1>
      </Link>
      <nav className="nav-links">
        <Link to="/" className={isActive('/') ? 'active' : ''}>
          <Home size={18} /> Home
        </Link>
        {user ? (
          <>
            <Link to="/account" className={isActive('/account') ? 'active' : ''}>
              <User size={18} /> My Account
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className={isActive('/login') ? 'active' : ''}>
            <LogIn size={18} /> Login
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
