import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import Button from '../../components/Button/Button';
import InputField from '../../components/InputField/InputField';
import './Admin.css';

const Admin = () => {
  const {
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    categories,
  } = useShop();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'products' | 'orders'
  
  // Product CRUD states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null means adding a new product
  
  // Form input fields
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodCategory, setProdCategory] = useState('Fashion');
  const [prodStock, setProdStock] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodImage, setProdImage] = useState('');

  // simulated calculations
  const totalProducts = products.length;
  const totalOrders = orders.length;
  
  // Fetch simulated registered users length
  const users = JSON.parse(localStorage.getItem('shopze_users') || '[]');
  const totalCustomers = users.length > 0 ? users.filter(u => u.role !== 'admin').length + 1 : 1; // Fallback customer count
  
  // Simulated revenue = sum of all placed order totals
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  // Status badge CSS helper
  const getStatusClass = (statusState) => {
    switch (statusState) {
      case 'Pending': return 'badge-warning';
      case 'Shipped': return 'badge-accent';
      case 'Delivered': return 'badge-success';
      default: return 'badge-primary';
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setProdName('');
    setProdPrice('');
    setProdCategory('Fashion');
    setProdStock('');
    setProdDescription('');
    setProdImage('');
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setProdName(product.name);
    setProdPrice(product.price.toString());
    setProdCategory(product.category);
    setProdStock(product.stock.toString());
    setProdDescription(product.description);
    setProdImage(product.image);
    setModalOpen(true);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    if (!prodName || !prodPrice || !prodStock || !prodDescription) {
      alert('Please fill out all fields.');
      return;
    }

    // Default image if empty
    const imgUrl = prodImage.trim() || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400';

    const productData = {
      name: prodName,
      price: parseFloat(prodPrice),
      category: prodCategory,
      stock: parseInt(prodStock),
      description: prodDescription,
      image: imgUrl,
      featured: editingProduct ? editingProduct.featured : false,
      trending: editingProduct ? editingProduct.trending : false,
      newArrival: editingProduct ? editingProduct.newArrival : true,
    };

    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
      } else {
        await addProduct(productData);
      }
      setModalOpen(false);
    } catch (err) {
      alert(err.message || 'Operation failed');
    }
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product from inventory?')) {
      deleteProduct(id);
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <div className="container admin-page">
      <div className="admin-layout">
        {/* Sidebar Nav */}
        <aside className="admin-sidebar">
          <h3 className="admin-sidebar-title">Admin Controls</h3>
          <ul className="admin-menu-list">
            <li
              className={`admin-menu-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </li>
            <li
              className={`admin-menu-item ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Products Inventory
            </li>
            <li
              className={`admin-menu-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Orders Management
            </li>
          </ul>
        </aside>

        {/* Dynamic Sub-tab Panel */}
        <main className="animate-fade-in" style={{ flex: 1 }}>
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'overview' && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-headings)', color: 'var(--color-primary)', marginBottom: '2rem' }}>Dashboard Overview</h2>
              
              <div className="admin-stats-grid">
                <div className="stat-card">
                  <span className="stat-label">Total Revenue</span>
                  <div className="stat-val">${totalRevenue.toFixed(2)}</div>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Orders Placed</span>
                  <div className="stat-val">{totalOrders}</div>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Total Products</span>
                  <div className="stat-val">{totalProducts}</div>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Active Customers</span>
                  <div className="stat-val">{totalCustomers}</div>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="admin-table-container">
                <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)', fontFamily: 'var(--font-headings)', fontWeight: '700', color: 'var(--color-primary)' }}>
                  Recent System Orders
                </div>
                {orders.length > 0 ? (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id}>
                          <td style={{ fontWeight: '600' }}>{order.id}</td>
                          <td>{order.customerName}</td>
                          <td>{order.date}</td>
                          <td>${order.total.toFixed(2)}</td>
                          <td>
                            <span className={`badge ${getStatusClass(order.status)}`}>{order.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div style={{ padding: '2rem', textAlignment: 'center', color: 'var(--color-text-light)' }}>
                    No orders placed in the system yet.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS CRUD TABLE */}
          {activeTab === 'products' && (
            <div>
              <div className="flex justify-between align-center" style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontFamily: 'var(--font-headings)', color: 'var(--color-primary)' }}>Manage Products</h2>
                <Button variant="primary" onClick={openAddModal}>Add Product</Button>
              </div>

              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((prod) => (
                      <tr key={prod.id}>
                        <td>
                          <img src={prod.image} alt={prod.name} className="admin-table-img" />
                        </td>
                        <td style={{ fontWeight: '500', color: 'var(--color-primary)' }}>{prod.name}</td>
                        <td>{prod.category}</td>
                        <td>${prod.price.toFixed(2)}</td>
                        <td>
                          {prod.stock === 0 ? (
                            <span style={{ color: 'var(--color-danger)', fontWeight: '600' }}>Out of Stock</span>
                          ) : (
                            prod.stock
                          )}
                        </td>
                        <td>
                          <div className="admin-action-btn-group">
                            <button className="admin-action-icon-btn" onClick={() => openEditModal(prod)} title="Edit Product">
                              {/* Edit Icon */}
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                              </svg>
                            </button>
                            <button className="admin-action-icon-btn delete" onClick={() => handleDeleteProduct(prod.id)} title="Delete Product">
                              {/* Delete Icon */}
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS MANAGEMENT TABLE */}
          {activeTab === 'orders' && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-headings)', color: 'var(--color-primary)', marginBottom: '2rem' }}>Manage Orders</h2>

              <div className="admin-table-container">
                {orders.length > 0 ? (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Email</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td style={{ fontWeight: '600' }}>{order.id}</td>
                          <td>{order.customerName}</td>
                          <td>{order.customerEmail}</td>
                          <td>{order.date}</td>
                          <td>${order.total.toFixed(2)}</td>
                          <td>
                            <span className={`badge ${getStatusClass(order.status)}`}>{order.status}</span>
                          </td>
                          <td>
                            <select
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.id, e.target.value)}
                              style={{
                                padding: '0.35rem 0.5rem',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-sm)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.85rem',
                                color: 'var(--color-primary)',
                                outline: 'none',
                                cursor: 'pointer',
                              }}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-light)' }}>
                    No customer orders placed yet.
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* CRUD POPUP DIALOG DIALOG MODAL */}
      {modalOpen && (
        <div className="admin-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="admin-modal animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <h3 className="admin-modal-title">
              {editingProduct ? 'Edit Product Details' : 'Add New Inventory Product'}
            </h3>
            
            <form onSubmit={handleModalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <InputField
                label="Product Name"
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="e.g. Silk Linen Shirt"
                required
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <InputField
                  label="Price ($)"
                  type="number"
                  step="0.01"
                  value={prodPrice}
                  onChange={(e) => setProdPrice(e.target.value)}
                  placeholder="e.g. 89.99"
                  required
                />
                
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label className="input-label">Category</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    style={{
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--color-text)',
                      backgroundColor: 'var(--color-white)',
                      outline: 'none',
                      height: '46px',
                    }}
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <InputField
                label="Stock Quantity"
                type="number"
                value={prodStock}
                onChange={(e) => setProdStock(e.target.value)}
                placeholder="e.g. 20"
                required
              />

              <InputField
                label="Product Image URL"
                value={prodImage}
                onChange={(e) => setProdImage(e.target.value)}
                placeholder="Paste high-res Unsplash address..."
              />

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label className="input-label">Description *</label>
                <textarea
                  rows="4"
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  placeholder="Describe your premium item details..."
                  required
                  style={{
                    padding: '0.75rem 1rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    color: 'var(--color-text)',
                    outline: 'none',
                    resize: 'none',
                  }}
                ></textarea>
              </div>

              <div className="admin-modal-actions">
                <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit" variant="primary">
                  {editingProduct ? 'Save Changes' : 'Add to Inventory'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
