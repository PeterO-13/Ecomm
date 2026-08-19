import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

export const createOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Validate stock & Calculate total
    let total = 0;
    const orderItems = [];
    for (const item of cart.items) {
      const product = item.product;
      if (product.stock < item.quantity) {
        await session.abortTransaction();
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }
      total += product.price * item.quantity;
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity: item.quantity });
      // Deduct stock
      product.stock -= item.quantity;
      await product.save({ session });
    }

    // Create Order
    const order = new Order({
      user: req.user.id,
      items: orderItems,
      total,
      shippingAddress: req.body.shippingAddress
    });
    await order.save({ session });

    // Clear Cart
    cart.items = [];
    await cart.save({ session });

    await session.commitTransaction();
    res.status(201).json(order);
  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    session.endSession();
  }
};

export const getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id });
  res.json(orders);
};
export const getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  res.json(order);
};
export const cancelOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (order.orderStatus !== 'pending') return res.status(400).json({ message: 'Cannot cancel' });
  order.orderStatus = 'cancelled';
  await order.save();
  res.json(order);
};

