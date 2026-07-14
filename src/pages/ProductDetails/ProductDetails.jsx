import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import Button from '../../components/Button/Button';
import ProductCard from '../../components/ProductCard/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useShop();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Find product matching current ID parameter
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setQuantity(1); // Reset quantity on page change
    }
    setLoading(false);
  }, [id, products]);

  if (loading) {
    return <LoadingSpinner fullPage message="Fetching product details..." />;
  }

  if (!product) {
    return (
      <div className="container text-center" style={{ padding: '6rem 0' }}>
        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem' }}>Product Not Found</h2>
        <p style={{ color: 'var(--color-text-light)', marginBottom: '2.5rem' }}>The product you are trying to view does not exist or has been deleted.</p>
        <Link to="/shop">
          <Button variant="primary">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const handleQtyChange = (val) => {
    if (val < 1) return;
    if (val > product.stock) {
      alert(`Only ${product.stock} units are currently in stock.`);
      return;
    }
    setQuantity(val);
  };

  const handleAddToCart = () => {
    const success = addToCart(product, quantity);
    if (success) {
      // Optional: visual notification of success
    }
  };

  const handleBuyNow = () => {
    const success = addToCart(product, quantity);
    if (success) {
      navigate('/cart');
    }
  };

  // Filter Related Products (same category, excluding self)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="container product-details-page animate-fade-in">
      <div className="details-grid">
        {/* Product Image */}
        <div className="details-image-container">
          <img
            src={product.image}
            alt={product.name}
            className="details-img"
          />
        </div>

        {/* Product Details Panel */}
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.name}</h1>

          {/* Rating */}
          <div className="details-rating-row">
            <div className="details-rating-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  style={{ width: '18px', height: '18px' }}
                  viewBox="0 0 24 24"
                  fill={i < Math.floor(product.rating) ? 'var(--color-warning)' : 'var(--color-border)'}
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="details-reviews-count">({product.reviews} customer reviews)</span>
          </div>

          {/* Price */}
          <div className="details-price">₹{product.price.toFixed(2)}</div>

          {/* Description */}
          <p className="details-desc">{product.description}</p>

          {/* Stock Availability */}
          <div className="details-stock-row">
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--color-primary)' }}>Availability:</span>
            {isOutOfStock ? (
              <span className="stock-status-badge stock-status-out">Out of Stock</span>
            ) : isLowStock ? (
              <span className="stock-status-badge stock-status-low">Only {product.stock} units left!</span>
            ) : (
              <span className="stock-status-badge stock-status-in">In Stock ({product.stock} available)</span>
            )}
          </div>

          {/* Actions */}
          {!isOutOfStock && (
            <div className="details-actions-row">
              {/* Quantity */}
              <div className="details-qty-wrapper">
                <button className="details-qty-btn" onClick={() => handleQtyChange(quantity - 1)}>&minus;</button>
                <span className="details-qty-val">{quantity}</span>
                <button className="details-qty-btn" onClick={() => handleQtyChange(quantity + 1)}>&#43;</button>
              </div>

              {/* Action Buttons */}
              <div className="details-btns-group">
                <Button variant="outline" fullWidth onClick={handleAddToCart}>
                  Add to Cart
                </Button>
                <Button variant="primary" fullWidth onClick={handleBuyNow}>
                  Buy Now
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="related-products-section">
          <h3 className="related-title">Related Collections</h3>
          <div className="products-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
