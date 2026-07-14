import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import CartItem from '../../components/CartItem/CartItem';
import Button from '../../components/Button/Button';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Cart.css';

const Cart = () => {
  const { cartItems, getCartSubtotal, clearCart } = useShop();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const subtotal = getCartSubtotal();
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = parseFloat((subtotal * 0.08).toFixed(2)); // 8% sales tax
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '6rem 0' }}>
        <EmptyState
          title="Your Cart is Empty"
          description="Looks like you haven't added any luxury pieces to your cart yet."
          actionLabel="Go to Shop"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1 className="cart-title">Your Shopping Cart</h1>

      <div className="cart-layout">
        {/* Left Side: Items List */}
        <div className="cart-items-panel animate-fade-in">
          {/* Header row on desktop */}
          <div className="cart-items-header">
            <span>Product</span>
            <span>Name</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Subtotal</span>
          </div>

          {/* List items */}
          <div className="flex flex-col">
            {cartItems.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>

          {/* Footer controls */}
          <div className="cart-actions-footer">
            <Button variant="outline" onClick={clearCart}>
              Clear Cart
            </Button>
            <Link to="/shop">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
          </div>
        </div>

        {/* Right Side: Totals Summary */}
        <aside className="cart-summary-panel animate-fade-in">
          <h3 className="summary-title">Order Summary</h3>
          
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
          </div>

          <div className="summary-row">
            <span>Estimated Tax (8%)</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>

          <div className="summary-total-row">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <Button variant="primary" size="lg" fullWidth onClick={handleCheckout}>
            Proceed to Checkout
          </Button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
