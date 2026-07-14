import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useShop();
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent navigation on button click
    addToCart(product, 1);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <svg key={i} className="star-icon" viewBox="0 0 24 24" fill="var(--color-warning)">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <svg key={i} className="star-icon" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="halfStarGrad">
                <stop offset="50%" stopColor="var(--color-warning)" />
                <stop offset="50%" stopColor="var(--color-border)" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="url(#halfStarGrad)" />
          </svg>
        );
      } else {
        stars.push(
          <svg key={i} className="star-icon" viewBox="0 0 24 24" fill="var(--color-border)">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        );
      }
    }
    return stars;
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="product-card" onClick={handleCardClick}>
      {isOutOfStock && <span className="product-card-badge">SOLD OUT</span>}
      {product.newArrival && !isOutOfStock && <span className="product-card-badge" style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-primary)' }}>NEW</span>}
      
      <div className="product-card-img-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-card-img"
          loading="lazy"
        />
      </div>

      <div className="product-card-info">
        <span className="product-card-category">{product.category}</span>
        <h4 className="product-card-title">{product.name}</h4>
        
        <div className="product-card-rating">
          {renderStars(product.rating)}
          <span className="product-card-reviews">({product.reviews})</span>
        </div>

        <div className="product-card-footer">
          <span className="product-card-price">₹{product.price.toFixed(2)}</span>
          <button
            className="product-card-add-btn"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            title={isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
