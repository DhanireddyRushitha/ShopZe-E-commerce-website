import React from 'react';
import './OrderCard.css';

const OrderCard = ({ order }) => {
  const { id, date, status, items, total } = order;

  const getStatusClass = (statusState) => {
    switch (statusState) {
      case 'Pending':
        return 'badge-warning';
      case 'Shipped':
        return 'badge-accent';
      case 'Delivered':
        return 'badge-success';
      default:
        return 'badge-primary';
    }
  };

  return (
    <div className="order-card animate-fade-in">
      {/* Order Header metadata */}
      <div className="order-card-header">
        <div className="order-meta-info">
          <div>
            <div className="order-meta-label">Order Number</div>
            <div className="order-meta-val">{id}</div>
          </div>
          <div>
            <div className="order-meta-label">Date Placed</div>
            <div className="order-meta-val">{date}</div>
          </div>
          <div>
            <div className="order-meta-label">Total Amount</div>
            <div className="order-meta-val">₹{total.toFixed(2)}</div>
          </div>
        </div>
        <div>
          <span className={`badge ${getStatusClass(status)}`} style={{ textTransform: 'uppercase', fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
            {status}
          </span>
        </div>
      </div>

      {/* Order Items List */}
      <div className="order-card-body">
        {items.map((item, index) => (
          <div className="order-product-row" key={`${item.product.id}-${index}`}>
            <div className="order-product-details">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="order-product-thumbnail"
              />
              <div>
                <div className="order-product-name">{item.product.name}</div>
                <div className="order-product-qty">Quantity: {item.quantity}</div>
              </div>
            </div>
            <div className="order-product-subtotal">
              ₹{(item.product.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderCard;
