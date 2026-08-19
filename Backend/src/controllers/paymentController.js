import stripe from '../config/stripe.js';
import Order from '../models/Order.js';

export const createPaymentIntent = async (req, res) => {
  const { orderId } = req.body;
  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (order.user.toString() !== req.user.id) return res.status(401).json({ message: 'Unauthorized' });

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(order.total * 100), // cents
    currency: 'usd',
    metadata: { orderId: order._id.toString() },
  });

  order.paymentId = paymentIntent.id;
  await order.save();

  res.json({ clientSecret: paymentIntent.client_secret });
};

// Add this to the same file
export const webhookHandler = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const orderId = paymentIntent.metadata.orderId;
    await Order.findByIdAndUpdate(orderId, { paymentStatus: 'paid', orderStatus: 'processing' });
    console.log(`✅ Order ${orderId} paid successfully`);
  }
  res.json({ received: true });
};

