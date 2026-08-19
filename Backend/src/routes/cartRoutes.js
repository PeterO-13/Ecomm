// routes/cart.js
import express from 'express';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Add product to cart
router.post('/add', authMiddleware, async (req, res) => {
  const { productId, quantity } = req.body;
  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) cart = new Cart({ user: req.user.id, items: [] });

  cart.items.push({ product: productId, quantity });
  await cart.save();

  res.json(cart);
});

// Remove product
router.post('/remove', authMiddleware, async (req, res) => {
  const { productId } = req.body;
  let cart = await Cart.findOne({ user: req.user.id });

  cart.items = cart.items.filter(item => item.product.toString() !== productId);
  await cart.save();

  res.json(cart);
});

// Update quantity
router.post('/update', authMiddleware, async (req, res) => {
  const { productId, quantity } = req.body;
  let cart = await Cart.findOne({ user: req.user.id });

  const item = cart.items.find(i => i.product.toString() === productId);
  if (item) item.quantity = quantity;
  await cart.save();

  res.json(cart);
});

// View cart
router.get('/', authMiddleware, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
  res.json(cart);
});

export default router;
