import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isLogin) {
        await login(email, password);
        Swal.fire({ icon: 'success', title: 'Welcome back!', timer: 1500, showConfirmButton: false, position: 'top-end', toast: true });
      } else {
        await register(name, email, password);
        Swal.fire({ icon: 'success', title: 'Account created!', timer: 1500, showConfirmButton: false, position: 'top-end', toast: true });
      }
      navigate('/');
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Something went wrong', confirmButtonColor: '#f97316' });
    }
    setSubmitting(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-animated">
        <div className="circle c1"></div>
        <div className="circle c2"></div>
        <div className="circle c3"></div>
      </div>
      <div className="auth-card" data-aos="zoom-in">
        <div className="auth-logo">
          <svg viewBox="0 0 60 60" className="auth-logo-svg">
            <circle cx="30" cy="30" r="28" fill="#f97316" />
            <path d="M20 20 L24 20 L24 40 L20 40 Z" fill="white" transform="rotate(15,22,30)" />
            <path d="M28 18 L32 18 L32 42 L28 42 Z" fill="white" transform="rotate(-15,30,30)" />
            <path d="M36 20 L40 20 L40 40 L36 40 Z" fill="white" transform="rotate(15,38,30)" />
            <rect x="14" y="42" width="32" height="4" rx="2" fill="white" />
          </svg>
        </div>
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p>{isLogin ? 'Login to your account' : 'Sign up for a new account'}</p>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
          )}
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          <button type="submit" className="auth-btn" disabled={submitting}>
            {submitting ? 'Please wait...' : (isLogin ? 'Login' : 'Register')}
          </button>
        </form>
        <p className="auth-toggle">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span onClick={() => setIsLogin(!isLogin)}>{isLogin ? 'Register' : 'Login'}</span>
        </p>
      </div>
    </div>
  );
}
