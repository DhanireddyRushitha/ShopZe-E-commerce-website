import axios from 'axios';

// Create an Axios instance
const API_BASE_URL = 'https://api.shopze.local/api'; // Mock endpoint (change to real backend API later)
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Seed data helper
const getStoredData = (key, defaultData) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultData));
    return defaultData;
  }
  return JSON.parse(data);
};

// Initial Seed Products
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Classic Navy Blazer',
    category: 'Fashion',
    price: 129.99,
    rating: 4.5,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=600',
    description: 'A premium, tailored blazer in deep navy blue. Features lightweight construction and unstructured shoulders for a modern profile. Perfect for casual meetings and elegant evening wear.',
    stock: 15,
    featured: true,
    trending: true,
    newArrival: false,
  },
  {
    id: 2,
    name: 'Minimalist Beige Trench Coat',
    category: 'Fashion',
    price: 189.99,
    rating: 4.8,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600',
    description: 'Double-breasted trench coat in warm beige. Made from water-resistant gabardine with premium button detailing. A timeless addition to any luxury wardrobe.',
    stock: 8,
    featured: true,
    trending: true,
    newArrival: true,
  },
  {
    id: 3,
    name: 'Active Comfort Knit Sneakers',
    category: 'Shoes',
    price: 89.99,
    rating: 4.2,
    reviews: 215,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
    description: 'Ultra-breathable knit running sneakers. Adapts to your feet like a sock, providing lightweight cushioning and high energy return for all-day comfort.',
    stock: 24,
    featured: false,
    trending: true,
    newArrival: false,
  },
  {
    id: 4,
    name: 'Zephyrus Wireless Earbuds',
    category: 'Electronics',
    price: 149.99,
    rating: 4.7,
    reviews: 310,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600',
    description: 'True wireless audio with custom hybrid active noise cancellation. Crystal-clear call quality, sweat resistance, and up to 30 hours of playback with the charging case.',
    stock: 12,
    featured: true,
    trending: true,
    newArrival: false,
  },
  {
    id: 5,
    name: 'Full-Grain Leather Wallet',
    category: 'Accessories',
    price: 49.99,
    rating: 4.6,
    reviews: 82,
    image: 'https://images.unsplash.com/photo-1627124765135-56c33fc36eab?auto=format&fit=crop&q=80&w=600',
    description: 'Minimalist bi-fold wallet crafted from Italian full-grain leather. Features RFID blocking, six card slots, and a slim profile for front-pocket comfort.',
    stock: 30,
    featured: false,
    trending: true,
    newArrival: true,
  },
  {
    id: 6,
    name: 'Hydrating Botanical Face Serum',
    category: 'Beauty',
    price: 39.99,
    rating: 4.9,
    reviews: 147,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600',
    description: 'An organic botanical facial serum infused with Vitamin C and Hyaluronic Acid. Locks in moisture, brightens tone, and reduces fine lines for glowing, radiant skin.',
    stock: 45,
    featured: true,
    trending: false,
    newArrival: true,
  },
  {
    id: 7,
    name: 'Ceramic Matte Coffee Mug',
    category: 'Home',
    price: 24.99,
    rating: 4.4,
    reviews: 63,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=600',
    description: 'Artisanal ceramic mug with a beautiful matte navy and beige glaze. Features a comfortable ergonomic handle. Microwave and dishwasher safe.',
    stock: 50,
    featured: false,
    trending: true,
    newArrival: true,
  },
  {
    id: 8,
    name: 'Smart Ambient Desk Lamp',
    category: 'Home',
    price: 79.99,
    rating: 4.5,
    reviews: 104,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600',
    description: 'Elegant accent lamp featuring touch control, stepless dimming, and custom color temperature adjustments. Sleek metallic neck fits perfectly into modern home setups.',
    stock: 19,
    featured: true,
    trending: true,
    newArrival: false,
  },
  {
    id: 9,
    name: 'Suede Chelsea Boots',
    category: 'Shoes',
    price: 159.99,
    rating: 4.6,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=600',
    description: 'Timeless suede chelsea boots featuring elastic side panels and a durable crepe sole. Crafted in a rich warm beige shade for versatile styling.',
    stock: 10,
    featured: false,
    trending: true,
    newArrival: true,
  },
  {
    id: 10,
    name: 'Minimalist Titanium Chronograph',
    category: 'Accessories',
    price: 249.99,
    rating: 4.8,
    reviews: 57,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600',
    description: 'Precision Japanese movement housed in a featherweight titanium casing. Water resistant up to 50m with a sapphire crystal face and minimal dial indicators.',
    stock: 5,
    featured: true,
    trending: false,
    newArrival: true,
  },
];

// Initial Seed Users
const DEFAULT_USERS = [
  {
    id: 'u1',
    email: 'admin@shopze.com',
    password: 'password123',
    name: 'ShopZe Admin',
    role: 'admin',
  },
  {
    id: 'u2',
    email: 'customer@shopze.com',
    password: 'password123',
    name: 'Jane Doe',
    role: 'user',
  },
];

// Mock API Call Handler
const mockRequest = (simulatedResponse, delay = 600) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: simulatedResponse });
    }, delay);
  });
};

// API Services object
export const apiService = {
  // Auth API
  login: async (email, password) => {
    const users = getStoredData('shopze_users', DEFAULT_USERS);
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    const token = `mock-jwt-token-for-${user.id}-${Date.now()}`;
    return mockRequest({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
  },

  signup: async (name, email, password) => {
    const users = getStoredData('shopze_users', DEFAULT_USERS);
    if (users.find((u) => u.email === email)) {
      throw new Error('Email is already registered');
    }
    const newUser = {
      id: `u_${Date.now()}`,
      name,
      email,
      password,
      role: 'user', // Default signups are always users
    };
    users.push(newUser);
    localStorage.setItem('shopze_users', JSON.stringify(users));
    
    const token = `mock-jwt-token-for-${newUser.id}-${Date.now()}`;
    return mockRequest({ user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }, token });
  },

  // Products API
  getProducts: async () => {
    const products = getStoredData('shopze_products', DEFAULT_PRODUCTS);
    return mockRequest(products);
  },

  getProductById: async (id) => {
    const products = getStoredData('shopze_products', DEFAULT_PRODUCTS);
    const product = products.find((p) => p.id === parseInt(id));
    if (!product) throw new Error('Product not found');
    return mockRequest(product);
  },

  createProduct: async (productData) => {
    const products = getStoredData('shopze_products', DEFAULT_PRODUCTS);
    const newProduct = {
      ...productData,
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      rating: 5.0,
      reviews: 0,
      price: parseFloat(productData.price),
      stock: parseInt(productData.stock),
    };
    products.push(newProduct);
    localStorage.setItem('shopze_products', JSON.stringify(products));
    return mockRequest(newProduct);
  },

  updateProduct: async (id, productData) => {
    const products = getStoredData('shopze_products', DEFAULT_PRODUCTS);
    const index = products.findIndex((p) => p.id === parseInt(id));
    if (index === -1) throw new Error('Product not found');
    
    products[index] = {
      ...products[index],
      ...productData,
      price: parseFloat(productData.price),
      stock: parseInt(productData.stock),
    };
    localStorage.setItem('shopze_products', JSON.stringify(products));
    return mockRequest(products[index]);
  },

  deleteProduct: async (id) => {
    let products = getStoredData('shopze_products', DEFAULT_PRODUCTS);
    products = products.filter((p) => p.id !== parseInt(id));
    localStorage.setItem('shopze_products', JSON.stringify(products));
    return mockRequest({ success: true, deletedId: id });
  },

  // Orders API
  getOrders: async () => {
    return mockRequest(getStoredData('shopze_orders', []));
  },

  createOrder: async (orderData) => {
    const orders = getStoredData('shopze_orders', []);
    const newOrder = {
      ...orderData,
      id: `SZ-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };
    orders.unshift(newOrder); // Add to the top of the list
    localStorage.setItem('shopze_orders', JSON.stringify(orders));
    return mockRequest(newOrder);
  },

  updateOrderStatus: async (orderId, status) => {
    const orders = getStoredData('shopze_orders', []);
    const index = orders.findIndex((o) => o.id === orderId);
    if (index === -1) throw new Error('Order not found');
    orders[index].status = status;
    localStorage.setItem('shopze_orders', JSON.stringify(orders));
    return mockRequest(orders[index]);
  },
};

export default api;
