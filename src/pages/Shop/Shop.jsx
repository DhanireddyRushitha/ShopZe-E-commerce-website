import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import SearchBar from '../../components/SearchBar/SearchBar';
import ProductCard from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Shop.css';

const Shop = () => {
  const { products, categories } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(300);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);

  // Sync state with URL search params on load
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
    } else {
      setSelectedCategories([]);
    }
  }, [searchParams]);

  // Handle Category check toggle
  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) => {
      const isSelected = prev.includes(category);
      let updated;
      if (isSelected) {
        updated = prev.filter((c) => c !== category);
      } else {
        updated = [...prev, category];
      }

      // Sync param to URL if single category is selected, otherwise clear URL
      if (updated.length === 1) {
        setSearchParams({ category: updated[0] });
      } else {
        setSearchParams({});
      }
      return updated;
    });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setMaxPrice(300);
    setMinRating(0);
    setInStockOnly(false);
    setSearchParams({});
  };

  // Filter Logic
  const filteredProducts = products.filter((prod) => {
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(prod.category);

    const matchesPrice = prod.price <= maxPrice;

    const matchesRating = prod.rating >= minRating;

    const matchesStock = !inStockOnly || prod.stock > 0;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesStock;
  });

  return (
    <div className="container shop-page">
      {/* 1. Header Area */}
      <header className="shop-header">
        <div className="shop-title-wrapper">
          <h1 className="shop-title">Shop Collection</h1>
          <p className="shop-subtitle">Find your aesthetic essentials</p>
        </div>
        
        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, category or description..."
        />
      </header>

      {/* 2. Main Layout Grid */}
      <div className="shop-layout">
        {/* Sidebar Filters */}
        <aside className="shop-sidebar">
          {/* Categories */}
          <div className="filter-group">
            <h4 className="filter-heading">Categories</h4>
            <ul className="filter-list">
              {categories.map((cat) => (
                <li key={cat}>
                  <label className="filter-item">
                    <input
                      type="checkbox"
                      className="filter-checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleCategoryToggle(cat)}
                    />
                    <span>{cat}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <h4 className="filter-heading">Price Range</h4>
            <div className="price-slider-group">
              <input
                type="range"
                min="10"
                max="300"
                step="10"
                className="price-range-slider"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              />
              <div className="price-range-labels">
                <span>$10</span>
                <span>Up to ${maxPrice}</span>
              </div>
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="filter-group">
            <h4 className="filter-heading">Customer Rating</h4>
            <ul className="filter-list">
              {[4, 3, 2].map((starsCount) => (
                <li key={starsCount}>
                  <label className="rating-item" onClick={() => setMinRating(starsCount)}>
                    <input
                      type="radio"
                      name="minRating"
                      checked={minRating === starsCount}
                      onChange={() => setMinRating(starsCount)}
                      style={{ cursor: 'pointer', accentColor: 'var(--color-primary)' }}
                    />
                    <div className="rating-stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill={i < starsCount ? 'var(--color-warning)' : 'var(--color-border)'}
                        >
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      ))}
                    </div>
                    <span>&amp; Up</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Availability */}
          <div className="filter-group">
            <h4 className="filter-heading">Availability</h4>
            <label className="filter-item">
              <input
                type="checkbox"
                className="filter-checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </aside>

        {/* Content Area */}
        <main className="shop-content">
          <div className="shop-results-meta">
            <span>Showing {filteredProducts.length} of {products.length} products</span>
            {(searchQuery || selectedCategories.length > 0 || maxPrice < 300 || minRating > 0 || inStockOnly) && (
              <button className="clear-filters-btn" onClick={handleClearFilters}>
                Clear Filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid animate-fade-in">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No Products Found"
              description="Try adjusting your filters or search keywords to find what you are looking for."
              actionLabel="Reset All Filters"
              onAction={handleClearFilters}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
