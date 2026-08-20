// routes/admin.js
import express from 'express';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';

const router = express.Router();

// Add product
router.post('/products', protect, admin, async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// Update product
router.put('/products/:id', protect, admin, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

// Delete product
router.delete('/products/:id', protect, admin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
});

export default router;
