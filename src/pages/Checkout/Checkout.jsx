import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, getCartSubtotal, placeOrder } = useShop();
  const navigate = useNavigate();

  // Form states
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [phone, setPhone] = useState('');
  
  // Checkout flow states
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderDetails, setPlacedOrderDetails] = useState(null);

  const subtotal = getCartSubtotal();
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = parseFloat((subtotal * 0.08).toFixed(2));
  const total = subtotal + shipping + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address || !city || !zip || !phone) {
      alert('Please fill in all shipping details.');
      return;
    }

    setIsProcessing(true);

    // Simulate Payment Gateway loader (2 seconds delay)
    setTimeout(async () => {
      try {
        const shippingDetails = { address, city, zip, phone };
        const order = await placeOrder(shippingDetails);
        setPlacedOrderDetails(order);
        setIsSuccess(true);
      } catch (err) {
        alert(err.message || 'Failed to place order');
      } finally {
        setIsProcessing(false);
      }
    }, 2000);
  };

  if (isProcessing) {
    return <LoadingSpinner fullPage message="Securely processing your payment..." />;
  }

  if (isSuccess && placedOrderDetails) {
    return (
      <div className="container" style={{ padding: '6rem 0' }}>
        <div className="checkout-success-view animate-fade-in">
          <div className="success-icon-wrapper">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 style={{ fontFamily: 'var(--font-headings)', color: 'var(--color-primary)' }}>Order Placed Successfully!</h2>
          <p style={{ color: 'var(--color-text-light)', fontSize: '0.95rem' }}>
            Thank you for shopping with ShopZe. Your order number is <strong>{placedOrderDetails.id}</strong>.
          </p>
          <div style={{ display: 'flex', gap: '1rem', width: '100%', marginTop: '1rem' }}>
            <Link to="/orders" style={{ flex: 1 }}>
              <Button variant="primary" fullWidth>Track Order</Button>
            </Link>
            <Link to="/shop" style={{ flex: 1 }}>
              <Button variant="outline" fullWidth>Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-layout">
        {/* Left Side: Form Details */}
        <form onSubmit={handleSubmit} className="checkout-form-panel animate-fade-in">
          <div>
            <h3 className="checkout-section-heading">Shipping Address</h3>
            <InputField
              label="Street Address"
              name="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. 123 Luxury Lane"
              required
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <InputField
                label="City"
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="New York"
                required
              />
              <InputField
                label="ZIP / Postal Code"
                name="zip"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                placeholder="10001"
                required
              />
            </div>
            <InputField
              label="Contact Phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              required
            />
          </div>

          <div>
            <h3 className="checkout-section-heading">Mock Payment</h3>
            <div className="checkout-payment-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-accent)' }}>
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
              <span style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--color-primary)' }}>
                Sandbox Mode - No real card required.
              </span>
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Place Order (₹{total.toFixed(2)})
          </Button>
        </form>

        {/* Right Side: Summary */}
        <aside className="checkout-summary-panel animate-fade-in">
          <h3 style={{ fontFamily: 'var(--font-headings)', fontSize: '1.25rem', color: 'var(--color-primary)', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
            Review Items
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cartItems.map((item) => (
              <div className="checkout-product-row" key={item.product.id}>
                <div>
                  <div className="checkout-product-name">{item.product.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
                    Qty: {item.quantity}
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--font-headings)', fontWeight: '600' }}>
                  ₹{(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Tax (8%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-headings)', fontWeight: '700', fontSize: '1.15rem', color: 'var(--color-primary)', borderTop: '1px solid rgba(229, 231, 235, 0.5)', paddingTop: '0.75rem' }}>
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
