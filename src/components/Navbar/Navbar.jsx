import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import Logo from '../../assets/logo/Logo';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { getCartCount } = useShop();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <Logo size={42} />
        </Link>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/shop"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </NavLink>
          </li>
          {isAuthenticated && (
            <li>
              <NavLink
                to="/orders"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                My Orders
              </NavLink>
            </li>
          )}
          {isAdmin && (
            <li>
              <NavLink
                to="/admin"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
                style={{ color: 'var(--color-accent)', fontWeight: '600' }}
              >
                Admin Panel
              </NavLink>
            </li>
          )}
          {/* Mobile visible action buttons */}
          {isAuthenticated && (
            <li className="mobile-only" style={{ display: 'none' }}>
              <button onClick={handleLogout} className="nav-link" style={{ border: 'none', background: 'none' }}>
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Cart Icon */}
          <Link to="/cart" className="nav-action-btn" title="View Cart">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
          </Link>

          {/* User Auth trigger */}
          {isAuthenticated ? (
            <div className="flex align-center" style={{ gap: '15px' }}>
              <div className="user-menu" onClick={() => navigate(isAdmin ? '/admin' : '/orders')}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ color: 'var(--color-primary)' }}
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="user-name desktop-only">{user.name.split(' ')[0]}</span>
              </div>
              <button
                onClick={handleLogout}
                className="desktop-only"
                style={{
                  fontFamily: 'var(--font-headings)',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  color: 'var(--color-text-light)',
                  cursor: 'pointer',
                  border: 'none',
                  background: 'none'
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              style={{
                fontFamily: 'var(--font-headings)',
                fontSize: '0.9rem',
                fontWeight: '600',
                color: 'var(--color-primary)',
                border: '2px solid var(--color-primary)',
                padding: '0.4rem 1.2rem',
                borderRadius: 'var(--radius-md)',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                e.currentTarget.style.color = 'var(--color-white)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--color-primary)';
              }}
            >
              Login
            </Link>
          )}

          {/* Mobile Hamburger toggle */}
          <div className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
