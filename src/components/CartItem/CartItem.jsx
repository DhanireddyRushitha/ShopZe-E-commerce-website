import React from 'react';
import { useShop } from '../../context/ShopContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateCartQty, removeFromCart } = useShop();
  const { product, quantity } = item;

  const handleIncrement = () => {
    updateCartQty(product.id, quantity + 1);
  };

  const handleDecrement = () => {
    updateCartQty(product.id, quantity - 1);
  };

  const handleRemove = () => {
    removeFromCart(product.id);
  };

  return (
    <div className="cart-item">
      {/* Product Image */}
      <div className="cart-item-img-container">
        <img
          src={product.image}
          alt={product.name}
          className="cart-item-img"
        />
      </div>

      {/* Product Details */}
      <div className="cart-item-info">
        <span className="cart-item-category">{product.category}</span>
        <h4 className="cart-item-name">{product.name}</h4>
      </div>

      {/* Unit Price */}
      <div className="cart-item-price">
        ₹{product.price.toFixed(2)}
      </div>

      {/* Quantity Selector */}
      <div className="cart-item-qty-selector">
        <button className="qty-btn" onClick={handleDecrement} title="Decrease quantity">
          &minus;
        </button>
        <span className="qty-val">{quantity}</span>
        <button className="qty-btn" onClick={handleIncrement} title="Increase quantity">
          &#43;
        </button>
      </div>

      {/* Subtotal & Delete Action */}
      <div className="flex align-center" style={{ gap: '1.5rem' }}>
        <span className="cart-item-subtotal">
          ₹{(product.price * quantity).toFixed(2)}
        </span>
        <button
          className="cart-item-remove-btn"
          onClick={handleRemove}
          title="Remove item"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
