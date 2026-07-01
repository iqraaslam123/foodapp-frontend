import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { FiShoppingCart, FiLogOut, FiUser, FiPackage, FiMenu, FiX, FiSun, FiMoon, FiMail, FiAlertTriangle } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <nav className="navbar" ref={navRef}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">🍔</span>
          <span className="logo-text">Food</span>
          <span className="logo-text accent">Hub</span>
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen((p) => !p)} aria-label="Toggle menu">
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
            <FiMail /> Contact
          </Link>
          <Link to="/complaint" className="nav-link" onClick={() => setMenuOpen(false)}>
            <FiAlertTriangle /> Complaint
          </Link>
          {user ? (
            <>
              <Link to="/orders" className="nav-link" onClick={() => setMenuOpen(false)}>
                <FiPackage /> Orders
              </Link>
              <Link to="/cart" className="nav-link cart-link" onClick={() => setMenuOpen(false)}>
                <FiShoppingCart /> Cart
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
              <span className="nav-link user-name"><FiUser /> {user.name}</span>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="nav-link logout-btn">
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className="nav-link login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
          )}
          <button onClick={toggleTheme} className="nav-link theme-btn" title="Toggle theme">
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </button>
        </div>
      </div>
    </nav>
  );
}
