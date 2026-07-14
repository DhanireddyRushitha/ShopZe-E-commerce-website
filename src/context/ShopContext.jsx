import React, { createContext, useState, useEffect, useContext } from 'react';
import { apiService } from '../services/api';
import { useAuth } from './AuthContext';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Category mapping
  const categories = ['Fashion', 'Electronics', 'Shoes', 'Accessories', 'Beauty', 'Home'];

  // Load initial products and orders
  useEffect(() => {
    const initData = async () => {
      setLoading(true);
      try {
        const prodRes = await apiService.getProducts();
        setProducts(prodRes.data);
        
        const ordRes = await apiService.getOrders();
        setOrders(ordRes.data);
      } catch (err) {
        setError(err.message || 'Failed to load initial data');
      } finally {
        setLoading(false);
      }
    };
    initData();
  }, []);

  // Sync cart with local storage for individual user sessions
  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`shopze_cart_${user.id}`);
      setCartItems(savedCart ? JSON.parse(savedCart) : []);
    } else {
      setCartItems([]);
    }
  }, [user]);

  const saveCartToStorage = (updatedCart) => {
    if (user) {
      localStorage.setItem(`shopze_cart_${user.id}`, JSON.stringify(updatedCart));
    }
  };

  // Cart operations
  const addToCart = (product, quantity = 1) => {
    if (!user) {
      alert('Please log in to add items to your cart.');
      return false;
    }

    const currentQty = cartItems.find((item) => item.product.id === product.id)?.quantity || 0;
    if (currentQty + quantity > product.stock) {
      alert(`Cannot add more items. Only ${product.stock} units in stock.`);
      return false;
    }

    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((item) => item.product.id === product.id);
      let newItems = [...prevItems];

      if (existingItemIndex > -1) {
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems.push({ product, quantity });
      }
      
      saveCartToStorage(newItems);
      return newItems;
    });
    return true;
  };

  const updateCartQty = (productId, quantity) => {
    const product = products.find(p => p.id === productId);
    if (product && quantity > product.stock) {
      alert(`Only ${product.stock} units are available in stock.`);
      return;
    }

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) => {
      const newItems = prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      saveCartToStorage(newItems);
      return newItems;
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => {
      const newItems = prevItems.filter((item) => item.product.id !== productId);
      saveCartToStorage(newItems);
      return newItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    if (user) {
      localStorage.removeItem(`shopze_cart_${user.id}`);
    }
  };

  const getCartSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  };

  // Product CRUD (Admin operations)
  const addProduct = async (productData) => {
    setLoading(true);
    try {
      const res = await apiService.createProduct(productData);
      setProducts((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      setError(err.message || 'Failed to add product');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id, productData) => {
    setLoading(true);
    try {
      const res = await apiService.updateProduct(id, productData);
      setProducts((prev) =>
        prev.map((p) => (p.id === parseInt(id) ? res.data : p))
      );
      return res.data;
    } catch (err) {
      setError(err.message || 'Failed to update product');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    setLoading(true);
    try {
      await apiService.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== parseInt(id)));
    } catch (err) {
      setError(err.message || 'Failed to delete product');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Place Order (User operation)
  const placeOrder = async (shippingDetails) => {
    if (cartItems.length === 0) throw new Error('Cart is empty');
    setLoading(true);
    
    try {
      const subtotal = getCartSubtotal();
      const shipping = subtotal > 150 ? 0 : 15;
      const tax = parseFloat((subtotal * 0.08).toFixed(2)); // 8% sales tax
      const total = parseFloat((subtotal + shipping + tax).toFixed(2));

      const orderData = {
        userId: user.id,
        customerName: user.name,
        customerEmail: user.email,
        items: [...cartItems],
        shippingDetails,
        subtotal,
        shipping,
        tax,
        total,
      };

      const res = await apiService.createOrder(orderData);
      setOrders((prev) => [res.data, ...prev]);
      
      // Update inventory stock levels
      for (const item of cartItems) {
        const prod = products.find(p => p.id === item.product.id);
        if (prod) {
          await apiService.updateProduct(prod.id, {
            ...prod,
            stock: Math.max(0, prod.stock - item.quantity)
          });
        }
      }
      
      // Re-fetch updated products list
      const prodRes = await apiService.getProducts();
      setProducts(prodRes.data);

      clearCart();
      return res.data;
    } catch (err) {
      setError(err.message || 'Failed to place order');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update Order Status (Admin operation)
  const updateOrderStatus = async (orderId, status) => {
    setLoading(true);
    try {
      const res = await apiService.updateOrderStatus(orderId, status);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? res.data : o))
      );
      return res.data;
    } catch (err) {
      setError(err.message || 'Failed to update order status');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        categories,
        orders,
        cartItems,
        loading,
        error,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        getCartSubtotal,
        getCartCount,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
