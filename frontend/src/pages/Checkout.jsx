import { useState } from 'react';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import API from '../services/api';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ orderId }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: `${window.location.origin}/success` },
    });
    if (error) alert(error.message);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <button disabled={!stripe || loading} className="btn btn-primary mt-4">
        {loading ? 'Processing...' : 'Pay Now'}
      </button>
    </form>
  );
};

const Checkout = () => {
  const [orderId, setOrderId] = useState(null);
  const [clientSecret, setClientSecret] = useState('');

  const initiateCheckout = async () => {
    const orderRes = await API.post('/orders', { shippingAddress: { address: '123 St' } });
    const id = orderRes.data._id;
    setOrderId(id);

    const paymentRes = await API.post('/payment/create-payment-intent', { orderId: id });
    setClientSecret(paymentRes.data.clientSecret);
  };

  if (!clientSecret) return <button onClick={initiateCheckout}>Proceed to Pay</button>;

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm orderId={orderId} />
    </Elements>
  );
};

export default Checkout;
