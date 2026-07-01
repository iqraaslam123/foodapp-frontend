import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import Swal from 'sweetalert2';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';

export default function CartPage() {
  const { user, token } = useAuth();
  const { cart, cartTotal, getCart, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) { navigate('/auth'); return; }
    getCart();
  }, [user]);

  const handlePlaceOrder = async () => {
    if (!address || !phone) {
      Swal.fire({ icon: 'warning', title: 'Missing Info', text: 'Please provide address and phone', confirmButtonColor: '#f97316' });
      return;
    }
    setSubmitting(true);
    try {
      await axios.post('/api/orders', { address, phone }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Swal.fire({ icon: 'success', title: 'Order Placed!', text: 'Your food is on the way', confirmButtonColor: '#f97316' });
      clearCart();
      navigate('/orders');
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Failed to place order' });
    }
    setSubmitting(false);
  };

  if (!user) return null;

  return (
    <div className="cart-page container">
      <h2 data-aos="fade-right"><FiShoppingBag /> Your Cart</h2>
      {cart.items.length === 0 ? (
        <div className="empty-cart" data-aos="fade-up">
          <FiShoppingBag size={64} color="#f97316" />
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/')} className="auth-btn">Browse Food</button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items" data-aos="fade-up">
            {cart.items.map((item) => (
              <div key={item.food?._id} className="cart-item">
                <img src={item.food?.image} alt={item.food?.name} loading="lazy" />
                <div className="cart-item-info">
                  <h4>{item.food?.name}</h4>
                  <p>${item.food?.price?.toFixed(2)}</p>
                </div>
                <div className="cart-qty">
                  <button onClick={() => updateQuantity(item.food._id, item.quantity - 1)}><FiMinus /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.food._id, item.quantity + 1)}><FiPlus /></button>
                </div>
                <div className="cart-item-total">${(item.food?.price * item.quantity).toFixed(2)}</div>
                <button className="cart-remove" onClick={() => removeFromCart(item.food._id)}><FiTrash2 /></button>
              </div>
            ))}
          </div>
          <div className="cart-summary" data-aos="fade-left">
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Delivery</span><span>$2.99</span></div>
            <div className="summary-row total"><span>Total</span><span>${(cartTotal + 2.99).toFixed(2)}</span></div>
            <input type="text" placeholder="Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} />
            <input type="text" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <button onClick={handlePlaceOrder} className="auth-btn place-order" disabled={submitting}>
              {submitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
