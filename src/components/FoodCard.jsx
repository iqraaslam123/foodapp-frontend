import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FiPlus, FiStar } from 'react-icons/fi';

export default function FoodCard({ food, index }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!user) {
      Swal.fire({ icon: 'warning', title: 'Login Required', text: 'Please login to add items to cart', confirmButtonColor: '#f97316' });
      navigate('/auth');
      return;
    }
    try {
      await addToCart(food._id);
      Swal.fire({ icon: 'success', title: 'Added!', text: `${food.name} added to cart`, timer: 1500, showConfirmButton: false, position: 'top-end', toast: true });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add item';
      Swal.fire({ icon: 'error', title: 'Oops', text: msg });
    }
  };

  return (
    <div className="food-card" data-aos="fade-up" data-aos-delay={index * 50}>
      <div className="food-image">
        <img src={food.image} alt={food.name} loading="lazy" />
        <span className="food-category">{food.category}</span>
      </div>
      <div className="food-info">
        <h3>{food.name}</h3>
        <p>{food.description}</p>
        <div className="food-meta">
          <span className="food-rating"><FiStar /> {food.rating}</span>
          <span className="food-price">${food.price.toFixed(2)}</span>
        </div>
        <button onClick={handleAddToCart} className="add-to-cart-btn">
          <FiPlus /> Add to Cart
        </button>
      </div>
    </div>
  );
}
