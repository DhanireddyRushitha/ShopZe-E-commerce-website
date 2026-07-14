import React, { useState } from 'react';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import { useShop } from '../../context/ShopContext';
import './Home.css';

const Home = () => {
  const { products, categories } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  // Filter products by states
  const trendingProducts = products.filter((p) => p.trending).slice(0, 8);
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div className="home-page">
      {/* 1. Hero Banner */}
      <HeroBanner />

      {/* 2. Categories Grid */}
      <section className="container">
        <h2 className="home-section-title">Shop by Category</h2>
        <p className="home-section-subtitle">Curated categories for everyday aesthetics</p>
        <div className="category-grid">
          {categories.map((cat) => (
            <CategoryCard key={cat} name={cat} />
          ))}
        </div>
      </section>

      {/* 3. Trending Products (8 items) */}
      <section className="container">
        <h2 className="home-section-title">Trending Now</h2>
        <p className="home-section-subtitle">Most wanted pieces of the season</p>
        <div className="products-grid">
          {trendingProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* 4. Featured Banner/Products */}
      {featuredProducts.length > 0 && (
        <section className="container">
          <h2 className="home-section-title">Featured Highlights</h2>
          <p className="home-section-subtitle">Exquisite design and craftsmanship</p>
          <div className="products-grid">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

      {/* 5. New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="container">
          <h2 className="home-section-title">New Arrivals</h2>
          <p className="home-section-subtitle">Just landed in our inventory</p>
          <div className="products-grid">
            {newArrivals.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

      {/* 6. Why ShopZe (Trust Cards) */}
      <section className="container">
        <h2 className="home-section-title">Why ShopZe?</h2>
        <p className="home-section-subtitle">Built on trust, quality, and service</p>
        
        <div className="trust-grid">
          {/* Free Shipping */}
          <div className="trust-card">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <h4 className="trust-title">Free Shipping</h4>
            <p className="trust-desc">Complimentary shipping on all premium orders over $150.</p>
          </div>

          {/* Easy Returns */}
          <div className="trust-card">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
            </div>
            <h4 className="trust-title">Easy Returns</h4>
            <p className="trust-desc">Stress-free 30-day return policy for unmatched satisfaction.</p>
          </div>

          {/* Secure Checkout */}
          <div className="trust-card">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h4 className="trust-title">Secure Checkout</h4>
            <p className="trust-desc">Fully encrypted SSL transactions protecting your credentials.</p>
          </div>

          {/* Premium Quality */}
          <div className="trust-card">
            <div className="trust-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h4 className="trust-title">Premium Quality</h4>
            <p className="trust-desc">Only authenticated, ethically sourced goods of highest caliber.</p>
          </div>
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section className="container" style={{ marginBottom: '6rem' }}>
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h2 className="newsletter-title">Stay in the Loop</h2>
            <p className="newsletter-desc">Subscribe to receive exclusive collection updates, aesthetic inspiration, and seasonal releases.</p>
            
            {subscribed ? (
              <div className="animate-fade-in" style={{ color: 'var(--color-accent)', fontWeight: '600', fontSize: '1.1rem' }}>
                Thank you for subscribing to ShopZe! Check your inbox soon.
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn">Subscribe</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
