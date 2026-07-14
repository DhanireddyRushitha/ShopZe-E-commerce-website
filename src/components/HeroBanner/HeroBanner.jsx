import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import './HeroBanner.css';

const HeroBanner = () => {
  const navigate = useNavigate();

  const handleShopNowClick = () => {
    navigate('/shop');
  };

  return (
    <section className="hero-banner">
      <div className="hero-img-container">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1600"
          alt="ShopZe Premium Collection"
          className="hero-img"
        />
      </div>
      <div className="hero-overlay"></div>
      
      <div className="container">
        <div className="hero-content animate-slide-left">
          <span className="hero-subtitle">Premium Collection</span>
          <h1 className="hero-title">Discover Your Personal Style</h1>
          <p className="hero-description">
            Explore our curated collections featuring minimalist designs, premium fabrics, and elegant accents tailored for your daily comfort.
          </p>
          <Button variant="secondary" size="lg" onClick={handleShopNowClick}>
            Shop Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
