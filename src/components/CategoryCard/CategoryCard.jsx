import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CategoryCard.css';

// Mock images mapping for categories
const CATEGORY_IMAGES = {
  Fashion: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=400',
  Electronics: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
  Shoes: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=400',
  Accessories: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400',
  Beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=400',
  Home: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400',
};

const CategoryCard = ({ name }) => {
  const navigate = useNavigate();
  const imageUrl = CATEGORY_IMAGES[name] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400';

  const handleClick = () => {
    navigate(`/shop?category=${encodeURIComponent(name)}`);
  };

  return (
    <div className="category-card" onClick={handleClick}>
      <img
        src={imageUrl}
        alt={name}
        className="category-card-img"
        loading="lazy"
      />
      <div className="category-card-overlay">
        <h3 className="category-card-title">{name}</h3>
        <span className="category-card-subtitle">Discover</span>
      </div>
    </div>
  );
};

export default CategoryCard;
