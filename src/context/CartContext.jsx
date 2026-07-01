import { createContext, useState, useContext, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { token } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCart = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get('/api/cart', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load cart');
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, [token]);

  const addToCart = async (foodId, quantity = 1) => {
    const { data } = await axios.post(
      '/api/cart',
      { foodId, quantity },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setCart(data);
    return data;
  };

  const updateQuantity = async (foodId, quantity) => {
    if (quantity < 1) return;
    const { data } = await axios.put(
      `/api/cart/${foodId}`,
      { quantity },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setCart(data);
  };

  const removeFromCart = async (foodId) => {
    const { data } = await axios.delete(`/api/cart/${foodId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCart(data);
  };

  const clearCart = async () => {
    await axios.delete('/api/cart', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCart({ items: [] });
  };

  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.items.reduce((sum, item) => sum + (item.food?.price || 0) * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, loading, error, getCart, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
