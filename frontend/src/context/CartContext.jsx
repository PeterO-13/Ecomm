import { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const fetchCart = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data } = await API.get('/cart');
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    try {
      const { data } = await API.post('/cart', { productId, quantity });
      setCart(data);
      toast.success('Added to cart! 🛒');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add');
      return { success: false };
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const { data } = await API.put(`/cart/${productId}`, { quantity });
      setCart(data);
      return { success: true };
    } catch (error) {
      toast.error('Failed to update');
      return { success: false };
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await API.delete(`/cart/${productId}`);
      setCart(data);
      toast.success('Removed from cart');
      return { success: true };
    } catch (error) {
      toast.error('Failed to remove');
      return { success: false };
    }
  };

  const clearCart = async () => {
    try {
      await API.delete('/cart');
      setCart({ items: [] });
      toast.success('Cart cleared');
      return { success: true };
    } catch (error) {
      toast.error('Failed to clear');
      return { success: false };
    }
  };

  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      fetchCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
