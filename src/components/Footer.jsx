import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiHeart, FiMail, FiAlertTriangle, FiShoppingBag } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-brand">
              <span className="logo-icon">🍔</span>
              <span className="footer-logo-text">FoodHub</span>
            </div>
            <p className="footer-desc">Delicious food delivered fresh to your doorstep. Order your favorite meals from the best restaurants near you.</p>
            <div className="footer-social">
              <a href="#" className="footer-social-link"><FiGithub /></a>
              <a href="#" className="footer-social-link"><FiTwitter /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/contact" className="footer-link">Contact Us</Link>
            <Link to="/complaint" className="footer-link">File Complaint</Link>
            <Link to="/auth" className="footer-link">Login</Link>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Categories</h4>
            <a href="#" className="footer-link">Pizza</a>
            <a href="#" className="footer-link">Burger</a>
            <a href="#" className="footer-link">Sushi</a>
            <a href="#" className="footer-link">Desserts</a>
            <a href="#" className="footer-link">Indian</a>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Contact Info</h4>
            <p className="footer-contact"><FiMail /> support@foodhub.com</p>
            <p className="footer-contact"><FiShoppingBag /> 1-800-FOOD-HUB</p>
            <p className="footer-contact"><FiAlertTriangle /> 123 Food Street, NYC</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Made with <FiHeart className="footer-heart" /> FoodHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
