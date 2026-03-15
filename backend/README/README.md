# 🌾 AgriMandi Backend

Agricultural Marketplace REST API built with Node.js, Express, and MongoDB.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Setup environment variables
```bash
cp .env.example .env
```
Edit `.env` and set your values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/agrimandi
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Start MongoDB
```bash
# macOS
brew services start mongodb-community

# Ubuntu/Linux
sudo systemctl start mongod
```

### 4. Seed sample data (optional)
```bash
npm run seed
```

### 5. Start the server
```bash
npm run dev      # development (with nodemon)
npm start        # production
```

Server runs at: **http://localhost:5000**

---

## 📁 Project Structure

```
agrimandi/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── authController.js      # Register, login, profile
│   ├── productController.js   # Product CRUD + search
│   ├── orderController.js     # Order management
│   ├── cartController.js      # Shopping cart
│   ├── reviewController.js    # Ratings & reviews
│   └── adminController.js     # Admin dashboard
├── middleware/
│   ├── auth.js                # JWT protection + role auth
│   └── errorHandler.js        # Global error handler
├── models/
│   ├── User.js                # Farmers, buyers, admin
│   ├── Product.js             # Product listings
│   ├── Order.js               # Orders with status history
│   ├── Cart.js                # Shopping cart
│   ├── Review.js              # Product & farmer reviews
│   └── PriceAlert.js          # Price watch alerts
├── routes/
│   ├── auth.js
│   ├── products.js
│   ├── orders.js
│   ├── cart.js
│   ├── reviews.js
│   └── admin.js
├── utils/
│   └── seed.js                # Sample data seeder
├── .env.example
├── .gitignore
├── package.json
└── server.js                  # Entry point
```

---

## 🔐 Authentication

All protected routes require:
```
Authorization: Bearer <your_jwt_token>
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Private |
| PUT | /api/auth/update-profile | Private |
| PUT | /api/auth/change-password | Private |

### Products
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/products | Public |
| GET | /api/products/featured | Public |
| GET | /api/products/category/:category | Public |
| GET | /api/products/my-listings | Farmer |
| GET | /api/products/:id | Public |
| POST | /api/products | Farmer |
| PUT | /api/products/:id | Farmer/Admin |
| DELETE | /api/products/:id | Farmer/Admin |

### Orders
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/orders | Buyer |
| GET | /api/orders/my-orders | Buyer |
| GET | /api/orders/farmer-orders | Farmer |
| GET | /api/orders/:id | Private |
| PUT | /api/orders/:id/status | Farmer/Admin |
| PUT | /api/orders/:id/cancel | Buyer |

### Cart
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/cart | Private |
| POST | /api/cart/add | Private |
| PUT | /api/cart/update | Private |
| DELETE | /api/cart/:productId | Private |
| DELETE | /api/cart/clear | Private |

### Reviews
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/reviews | Buyer |
| GET | /api/reviews/product/:id | Public |
| GET | /api/reviews/farmer/:id | Public |

### Admin
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/admin/dashboard | Admin |
| GET | /api/admin/users | Admin |
| PUT | /api/admin/users/:id | Admin |
| PUT | /api/admin/products/:id/feature | Admin |
| GET | /api/admin/orders | Admin |

---

## 🌱 Product Categories
`vegetables` · `fruits` · `grains` · `pulses` · `spices` · `dairy` · `oilseeds` · `sugarcane` · `cotton` · `other`

## 📦 Order Status Flow
`pending` → `confirmed` → `processing` → `dispatched` → `delivered`  
Any stage → `cancelled` (pending/confirmed only by buyer)

---

## 🧪 Test Credentials (after running seed)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@agrimandi.in | admin123 |
| Farmer | ramesh@farmer.com | farmer123 |
| Farmer | suresh@farmer.com | farmer123 |
| Farmer | anita@farmer.com | farmer123 |
| Buyer | raj@buyer.com | buyer123 |
| Buyer | priya@buyer.com | buyer123 |
