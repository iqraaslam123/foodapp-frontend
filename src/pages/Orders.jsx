import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiPackage, FiClock, FiCheckCircle, FiXCircle, FiTruck } from 'react-icons/fi';
import Swal from 'sweetalert2';

const statusIcons = {
  pending: <FiClock />,
  confirmed: <FiCheckCircle />,
  preparing: <FiPackage />,
  ready: <FiTruck />,
  delivered: <FiCheckCircle />,
  cancelled: <FiXCircle />,
};

const statusMessages = {
  ready: 'Your order is ready for delivery! 🎉',
  delivered: 'Your order has been delivered successfully! ✅',
};

export default function Orders() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const prevStatuses = useRef({});

  useEffect(() => {
    if (!user) { navigate('/auth'); return; }

    const fetchOrders = () => {
      axios.get('/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      }).then(({ data }) => {
        data.forEach((order) => {
          const prev = prevStatuses.current[order._id];
          if (prev && prev !== order.status && (order.status === 'ready' || order.status === 'delivered')) {
            Swal.fire({
              icon: order.status === 'delivered' ? 'success' : 'info',
              title: order.status === 'ready' ? 'Order Ready!' : 'Delivered!',
              text: statusMessages[order.status],
              toast: true,
              position: 'top-end',
              timer: 5000,
              showConfirmButton: false,
            });
          }
          prevStatuses.current[order._id] = order.status;
        });
        setOrders(data);
      }).catch(() => {});
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 8000);
    return () => clearInterval(interval);
  }, [user]);

  if (!user) return null;

  return (
    <div className="orders-page container">
      <h2 data-aos="fade-right"><FiPackage /> My Orders</h2>
      {orders.length === 0 ? (
        <div className="empty-cart" data-aos="fade-up">
          <FiPackage size={64} color="#f97316" />
          <p>No orders yet</p>
          <button onClick={() => navigate('/')} className="auth-btn">Order Now</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order, i) => (
            <div key={order._id} className={`order-card order-${order.status}`} data-aos="fade-up" data-aos-delay={i * 50}>
              <div className="order-header">
                <span className={`order-status status-${order.status}`}>
                  {statusIcons[order.status]} {order.status}
                </span>
                <span className="order-date">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item._id} className="order-item">
                    <span>{item.food?.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="order-footer">
                <span>Total: <strong>${order.totalAmount.toFixed(2)}</strong></span>
                <span>{order.address}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
