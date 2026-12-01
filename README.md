# ShopSphere — Full-Stack E-Commerce Platform

A modern, production-oriented full-stack e-commerce web application built for the Web Development Capstone Project. ShopSphere pairs a responsive React + Vite storefront with a RESTful Node.js + Express backend and MongoDB Atlas persistence via Mongoose.

---

## 1. Project Overview

ShopSphere delivers a curated product catalog across five core lifestyle departments (**Electronics**, **Fashion**, **Accessories**, **Home & Living**, and **Beauty**). Shoppers can browse featured collections, filter and sort inventory dynamically through backend queries, inspect full product specifications, manage persistent cart and wishlist items, complete a simulated checkout flow, and manage inventory through a protected Demo Admin Dashboard.

---

## 2. Project Objectives

- Demonstrate modular React component architecture with custom hooks and Context API state management.
- Implement client-side SPA routing with lazy-loaded views, active navigation states, and a 404 fallback.
- Build a RESTful Express.js API with Mongoose ODM schemas, input validation, CORS policies, and centralized error handling.
- Support full CRUD product operations connected to MongoDB Atlas (with a clearly documented local demo-data fallback when credentials are not yet configured).
- Optimize asset delivery, bundle splitting, and responsive layouts across desktop, laptop, tablet, and mobile devices.
- Configure reproducible production deployments for Vercel (frontend), Render (backend), and MongoDB Atlas (database).

---

## 3. Key Features

- **Storefront Homepage (`/`)**: Brand navigation, hero banner, Shop Now CTA, popular category cards, featured product showcase, service pillars, interactive newsletter UI, and footer.
- **Product Catalog (`/products`)**: Dynamic keyword search (debounced), category filtering, price range filtering (`minPrice`/`maxPrice`), price/rating/name sorting, in-stock filter, and one-click filter reset.
- **Product Details (`/products/:id`)**: High-resolution image with automatic SVG fallback, rating breakdown, live stock status, quantity selector, Add to Cart, and Wishlist toggle.
- **Shopping Cart (`/cart`)**: Quantity increment/decrement clamped to available stock, item removal, subtotal/shipping/tax/total calculations, empty state, and `localStorage` persistence.
- **Wishlist (`/wishlist`)**: Save/remove favorite products, move items to cart, and persist selections in `localStorage`.
- **Simulated Checkout (`/checkout` & `/order-success`)**: Validated shipping form (name, email, address, phone), live order summary, and order confirmation screen without collecting real payment credentials.
- **Demo Admin Dashboard (`/admin`)**: Passcode-gated demo admin console showing database connection mode, inventory metrics, product creation, editing, inline stock updates, and deletion.

---

## 4. Technologies Used

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 5, React Router DOM 6, Lucide React, HTML5, CSS3, ES6+ |
| **Backend** | Node.js, Express.js 4, Helmet, CORS, dotenv |
| **Database** | MongoDB Atlas, Mongoose ODM 8 |
| **Testing** | Node.js Built-in Test Runner (`node --test`), `node:assert` |
| **Deployment** | Vercel (Frontend), Render (Backend), MongoDB Atlas (Database), Git & GitHub |

---

## 5. System Architecture

```mermaid
flowchart LR
  User["Shopper / Admin Browser"] -->|"HTTPS / SPA Routes"| Vercel["Frontend (React + Vite on Vercel)"]
  Vercel -->|"REST JSON (/api/*)"| Render["Backend API (Express on Render)"]
  Render -->|"Mongoose ODM"| Atlas["MongoDB Atlas Cluster"]
  Render -.->|"Fallback if MONGODB_URI unset"| DemoStore["In-Memory Demo Catalog"]
  Vercel --- LocalStorage["Browser localStorage (Cart & Wishlist)"]
```

---

## 6. Folder Structure

```text
fullstack-ecommerce-capstone/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── images/
│   │       └── fallback-product.svg
│   ├── src/
│   │   ├── components/       # Navbar, Footer, ProductCard, FilterSidebar, etc.
│   │   ├── context/          # CartContext, WishlistContext, ToastContext
│   │   ├── hooks/            # useProducts, useDebounce
│   │   ├── layouts/          # MainLayout
│   │   ├── pages/            # Lazy-loaded route pages (Home, Catalog, Admin, etc.)
│   │   ├── services/         # Fetch API client
│   │   ├── utils/            # Currency, totals, validation helpers
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── backend/
│   ├── config/               # MongoDB connection & fallback status
│   ├── controllers/          # Product CRUD & filtering logic
│   ├── data/                 # 15 curated sample products
│   ├── middleware/           # Demo admin auth, payload validation, error handling
│   ├── models/               # Mongoose Product schema
│   ├── routes/               # /api/products, /api/health, /api/admin
│   ├── scripts/              # MongoDB Atlas seed script
│   ├── tests/                # REST API integration tests
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```

---

## 7. Frontend Setup

1. Navigate to `frontend/`:
   ```bash
   cd frontend
   npm install
   ```
2. Copy `.env.example` to `.env` if overriding the API base URL:
   ```bash
   cp .env.example .env
   ```
   *(In local development, `vite.config.js` automatically proxies `/api` requests to `http://localhost:5000`.)*

---

## 8. Backend Setup

1. Navigate to `backend/`:
   ```bash
   cd backend
   npm install
   ```
2. Create `backend/.env` from `backend/.env.example`:
   ```bash
   cp .env.example .env
   ```
3. Configure `MONGODB_URI`, `CLIENT_URL`, and `ADMIN_PASSCODE` inside `backend/.env`.

---

## 9. MongoDB Atlas Configuration

1. Create a free M0 cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write permissions for the `shopsphere` database.
3. Under **Network Access**, allow your local IP (for development/seeding) and `0.0.0.0/0` (or Render outbound IPs) for cloud hosting.
4. Copy the SRV connection string into `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/shopsphere?retryWrites=true&w=majority
   ```
5. Seed the 15 sample products:
   ```bash
   npm run seed --prefix backend
   ```

> **Local Demo Fallback:** If `MONGODB_URI` is omitted during local testing and `ALLOW_DEMO_FALLBACK=true`, the backend starts in an in-memory demo mode seeded with 15 products so UI and API flows can still be tested. Changes in demo mode do not persist across server restarts.

---

## 10. Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | HTTP port for Express server | `5000` |
| `NODE_ENV` | Runtime environment (`development` or `production`) | `development` |
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `CLIENT_URL` | Allowed CORS frontend origin(s), comma-separated | `http://localhost:5173` |
| `ADMIN_PASSCODE` | Passcode required by Demo Admin CRUD routes | `shopsphere-demo-2026` |
| `ALLOW_DEMO_FALLBACK` | Enable in-memory fallback when DB is unavailable | `true` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL for backend API calls | `http://localhost:5000/api` |

---

## 11. API Endpoint Documentation

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server uptime and database connection status (`mongodb` or `demo`) |
| `GET` | `/api/products` | Public | List products with optional `search`, `category`, `minPrice`, `maxPrice`, `inStock`, `featured`, `sort` |
| `GET` | `/api/products/:id` | Public | Retrieve single product details by ID |
| `POST` | `/api/admin/verify` | Demo Admin | Verify `x-admin-passcode` header |
| `POST` | `/api/products` | Demo Admin | Create a new product (validated) |
| `PUT` | `/api/products/:id` | Demo Admin | Update product fields or stock count |
| `DELETE` | `/api/products/:id` | Demo Admin | Remove a product from the catalog |

---

## 12. Instructions to Run Locally

From the repository root (`fullstack-ecommerce-capstone/`):

```bash
# Install dependencies for both apps
npm run install:all

# Terminal 1: Start Express backend (port 5000)
npm run dev:backend

# Terminal 2: Start Vite frontend (port 5173)
npm run dev:frontend
```

Run automated tests:

```bash
npm test
```

---

## 13. Production Build Instructions

```bash
npm run build
```

This runs `vite build` inside `frontend/`, outputting minified, code-split assets into `frontend/dist/`.

---

## 14. Deployment Instructions

### Backend on Render
1. Create a new **Web Service** on Render connected to the GitHub repository.
2. Set **Root Directory** to `backend`.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add environment variables: `NODE_ENV=production`, `MONGODB_URI`, `CLIENT_URL=https://fullstack-ecommerce-capstone.vercel.app`, `ADMIN_PASSCODE`, `ALLOW_DEMO_FALLBACK=false`.

### Frontend on Vercel
1. Import the GitHub repository in Vercel.
2. Set **Root Directory** to `frontend` (Framework Preset: **Vite**).
3. Add environment variable: `VITE_API_URL=https://<your-render-service>.onrender.com/api`.
4. `frontend/vercel.json` is pre-configured to rewrite all SPA routes to `/index.html` so direct refreshes on `/products`, `/cart`, `/admin`, etc. work seamlessly.

---

## 15. Screenshots Section

> Add screenshots of the live deployed application after deployment:
> - Homepage Hero & Featured Products
> - Catalog Search & Filter Grid
> - Product Details & Shopping Cart
> - Demo Admin Dashboard

---

## 16. Future Enhancements

- Full JWT user authentication with customer accounts and saved order history.
- Server-persisted `/api/orders` collection with automatic inventory decrement on checkout.
- Stripe or Razorpay sandbox payment intent integration.
- Product image upload pipeline using Cloudinary or AWS S3.
- Paginated catalog API responses and customer product reviews.
