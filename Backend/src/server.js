import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import { protect } from './middleware/auth.js';
import { admin } from './middleware/admin.js';
import { errorHandler } from './middleware/errorHandler.js';
import { getDashboardStats } from './controllers/adminController.js';


// Import Controllers
import { register, login, forgotPassword, resetPassword } from './controllers/authController.js';
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from './controllers/productController.js';
import { getCart, addToCart, updateCartItem, removeFromCart, clearCart } from './controllers/cartController.js';
import { createOrder, getOrders, getOrder, cancelOrder } from './controllers/orderController.js';
import { createPaymentIntent, webhookHandler } from './controllers/paymentController.js';

const startServer = async () => {
  dotenv.config();
  await connectDB();
  const app = express();

  // Security
  app.use(helmet());
app.use(compression());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api', limiter);

// Webhook (must be raw before JSON middleware)
app.post('/api/payment/webhook', express.raw({ type: 'application/json' }), webhookHandler);

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check / landing
// Health check / landing
// Return useful backend metadata instead of a single string so clients and
// developers can see version, environment and uptime. In production you could
// replace this with serving the frontend's index.html (e.g. from ../frontend/dist).
app.get('/', (req, res) => {
  const uptimeSeconds = Math.floor(process.uptime());
  return res.json({
    name: 'Ecommerce API',
    version: process.env.npm_package_version || '1.0.0',
    env: process.env.NODE_ENV || 'development',
    uptime_seconds: uptimeSeconds,
    api_root: '/api',
    message: 'Backend running — use the /api endpoints for the REST API.'
  });
});

// ---------- ROUTES ----------
// Auth
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);
app.post('/api/auth/forgot-password', forgotPassword);
app.post('/api/auth/reset-password/:token', resetPassword);

// Products (Public)
app.get('/api/products', getProducts);
app.get('/api/products/:id', getProduct);

// Admin Products (Protected + Admin)
app.post('/api/admin/products', protect, admin, createProduct);
app.put('/api/admin/products/:id', protect, admin, updateProduct);
app.delete('/api/admin/products/:id', protect, admin, deleteProduct);

// Cart (Protected)
app.get('/api/cart', protect, getCart);
app.post('/api/cart', protect, addToCart);
app.put('/api/cart/:productId', protect, updateCartItem);
app.delete('/api/cart/:productId', protect, removeFromCart);
app.delete('/api/cart', protect, clearCart);

// Orders (Protected)
app.post('/api/orders', protect, createOrder);
app.get('/api/orders', protect, getOrders);
app.get('/api/orders/:id', protect, getOrder);
app.put('/api/orders/:id/cancel', protect, cancelOrder);


// Admin Dashboard
app.get('/api/admin/dashboard', protect, admin, getDashboardStats);

// Payment (Protected)
app.post('/api/payment/create-payment-intent', protect, createPaymentIntent);

// Admin Dashboard (Placeholder)
app.get('/api/admin/dashboard', protect, admin, (req, res) => res.json({ message: 'Admin Dashboard' }));

// Error Handler
  app.use(errorHandler);

  const PORT = process.env.PORT || 5005;
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
};

startServer().catch((error) => {
  console.error('Server startup failed:', error.message || error);
  process.exit(1);
});

