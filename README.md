# ShopZe - Premium E-Commerce Frontend

A premium, elegant, and minimal e-commerce web application built with **React + Vite**, designed for Millennials & Gen Z.

![ShopZe](https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800)

---

## 🚀 Tech Stack (Frontend)

- **React + Vite** — Fast, modern frontend tooling
- **React Router DOM** — Client-side routing
- **Axios** — HTTP client (ready to connect to backend)
- **Vanilla CSS** — Custom design system with CSS variables

---

## 🎨 Brand & Design

| Property | Value |
|---|---|
| Primary Color | `#0B1F4D` (Navy Blue) |
| Accent Color | `#D6B98C` (Warm Beige) |
| Heading Font | Poppins |
| Body Font | Inter |
| Currency | ₹ Indian Rupees |

---

## 📁 Project Structure

```
src/
├── assets/logo/         # SVG Logo components
├── components/          # Reusable UI components
│   ├── Navbar/
│   ├── Footer/
│   ├── HeroBanner/
│   ├── ProductCard/
│   ├── CategoryCard/
│   ├── SearchBar/
│   ├── CartItem/
│   ├── OrderCard/
│   ├── Button/
│   ├── InputField/
│   ├── LoadingSpinner/
│   ├── EmptyState/
│   ├── ProtectedRoute/
│   └── AdminRoute/
├── context/             # React Context providers
│   ├── AuthContext.jsx  # Authentication state
│   └── ShopContext.jsx  # Cart, Products, Orders state
├── layouts/             # Page layout wrappers
├── pages/               # Route-level page components
│   ├── Home/
│   ├── Shop/
│   ├── ProductDetails/
│   ├── Cart/
│   ├── Checkout/
│   ├── Orders/
│   ├── Login/
│   ├── Signup/
│   └── Admin/
├── services/
│   └── api.js           # Axios API client (connect your backend here)
└── styles/              # Global CSS variables and resets
```

---

## 🔧 Getting Started (Frontend)

```bash
# Clone the repository
git clone https://github.com/DhanireddyRushitha/ShopZe-E-commerce-website.git

# Navigate to project folder
cd ShopZe-E-commerce-website

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open your browser at **http://localhost:5173**

---

## 🔑 Default Test Credentials

| Role | Email | Password |
|---|---|---|
| **Admin** | admin@shopze.com | password123 |
| **Customer** | customer@shopze.com | password123 |

> 💡 A **Quick Fill** button is available on the Login page to auto-fill these credentials.

---

## 🔌 Connecting to Backend

All API calls are centralized in [`src/services/api.js`](src/services/api.js).

The file uses a **mock localStorage layer** by default for frontend-only testing. To connect your real backend:

1. Update the base URL in `api.js`:
```js
const API_BASE_URL = 'https://your-backend-api.com/api'; // Replace with your server URL
```

2. Replace the `mockRequest()` calls inside each function with real `axios` calls:
```js
// Example: Replace mock login with real API call
login: async (email, password) => {
  return await api.post('/auth/login', { email, password });
},
```

### Expected Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Login with email & password |
| POST | `/auth/signup` | Register new user |
| GET | `/products` | Fetch all products |
| GET | `/products/:id` | Fetch single product |
| POST | `/products` | Add new product (Admin) |
| PUT | `/products/:id` | Update product (Admin) |
| DELETE | `/products/:id` | Delete product (Admin) |
| GET | `/orders` | Fetch all orders |
| POST | `/orders` | Place a new order |
| PUT | `/orders/:id/status` | Update order status (Admin) |

---

## ✨ Features

### Customer
- Browse products by category, price, rating & availability
- Product detail page with related suggestions
- Shopping cart with real-time totals
- Checkout flow with mock payment simulation
- Order history tracking

### Admin
- Dashboard with revenue, orders, products & customer stats
- Product CRUD (Add, Edit, Delete) via modal forms
- Order management with status update controls (Pending → Shipped → Delivered)

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🤝 Contributors

- **Frontend** — Built with React + Vite
- **Backend** — *[Your team fills this in]*
- **Database** — *[Your team fills this in]*
