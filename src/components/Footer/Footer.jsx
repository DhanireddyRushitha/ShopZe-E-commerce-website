import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/logo/Logo';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand and Description */}
          <div className="footer-logo-desc">
            <Logo size={46} light />
            <p className="footer-desc">
              ShopZe is a luxury, minimal e-commerce platform curated for Millennials & Gen Z. Experience premium quality lifestyle goods, custom designed apparel, and elegant home essentials.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/shop" className="footer-link">Shop Collection</Link></li>
              <li><Link to="/cart" className="footer-link">My Shopping Cart</Link></li>
              <li><Link to="/orders" className="footer-link">Track Orders</Link></li>
            </ul>
          </div>

          {/* Categories links */}
          <div>
            <h4 className="footer-title">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/shop?category=Fashion" className="footer-link">Fashion</Link></li>
              <li><Link to="/shop?category=Electronics" className="footer-link">Electronics</Link></li>
              <li><Link to="/shop?category=Shoes" className="footer-link">Shoes</Link></li>
              <li><Link to="/shop?category=Accessories" className="footer-link">Accessories</Link></li>
              <li><Link to="/shop?category=Beauty" className="footer-link">Beauty & Cosmetics</Link></li>
              <li><Link to="/shop?category=Home" className="footer-link">Home Decor</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer-title">Get In Touch</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+1 (555) 746-793</span>
              </div>
              <div className="footer-contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>support@shopze.com</span>
              </div>
              <div className="footer-contact-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>742 Premium Way, NY, USA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ShopZe Inc. All rights reserved.</p>
          <div className="footer-socials">
            <a href="#" className="footer-social-btn">
              <span>Fb</span>
            </a>
            <a href="#" className="footer-social-btn">
              <span>Tw</span>
            </a>
            <a href="#" className="footer-social-btn">
              <span>Ig</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
