# ShopSphere — Node.js + Express + MongoDB E-Commerce

A complete beginner-friendly full-stack e-commerce demo with a React frontend, Express REST API and MongoDB database.

## Features
- Responsive product catalogue with search and category filtering
- Product detail view
- Shopping cart with quantity changes
- Checkout and order creation
- Order confirmation
- Admin dashboard to create, edit and delete products
- Admin order list and order status updates
- Demo products automatically seeded when the database is empty
- MongoDB connection through environment variables

## Technology
- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express
- Database: MongoDB + Mongoose
- API: REST

## Requirements
- Node.js 20 LTS or later (Node.js 22 LTS recommended)
- npm
- MongoDB Community Server running locally OR a MongoDB Atlas connection string

## Setup

### 1. Install dependencies
Open a terminal in the root `ShopSphere-Node-Express` folder:

```bash
npm run install:all
```

### 2. Configure backend
Copy `backend/.env.example` to `backend/.env` and set your MongoDB connection string.

For local MongoDB:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/shopsphere
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string. Keep your credentials private.

### 3. Start the app
From the root folder:

```bash
npm run dev
```

Open:
- Storefront: http://localhost:5173
- API health: http://localhost:5000/api/health
- Admin: click **Admin** in the site navigation

## Run separately
Backend:
```bash
npm run dev --prefix backend
```
Frontend:
```bash
npm run dev --prefix frontend
```

## API overview
- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/orders`
- `GET /api/orders`
- `PATCH /api/orders/:id/status`

## Demo limitations and security
This is a learning project, not a production-ready commerce system. Admin endpoints are open in this starter; do not expose them publicly until authentication and role-based authorization are implemented. Checkout creates a demo order and does not process real payments. Add authentication, authorization, input/rate limiting, payment provider verification, inventory transactions and production monitoring before handling real users or payments.
