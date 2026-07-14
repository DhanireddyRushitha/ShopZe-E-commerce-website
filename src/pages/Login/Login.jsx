import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import Logo from '../../assets/logo/Logo';
import './Login.css';

const Login = () => {
  const { login, error, clearError, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState(null);

  // Clear global auth errors when mounting/leaving
  useEffect(() => {
    clearError();
    return () => clearError();
  }, []);

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!email || !password) {
      setFormError('Please enter both email and password.');
      return;
    }

    try {
      const loggedUser = await login(email, password);
      if (loggedUser.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      // Handled by context state
    }
  };

  const handleQuickFill = (type) => {
    if (type === 'admin') {
      setEmail('admin@shopze.com');
      setPassword('password123');
    } else if (type === 'customer') {
      setEmail('customer@shopze.com');
      setPassword('password123');
    }
  };

  return (
    <div className="container auth-page">
      <div className="auth-card animate-fade-in">
        {/* Header */}
        <header className="auth-header">
          <Logo size={48} showText={false} />
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-subtitle">Log in to manage your premium collections</p>
        </header>

        {/* Error Banners */}
        {(error || formError) && (
          <div className="auth-error-banner">
            {error || formError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <InputField
            label="Email Address"
            type="email"
            name="email"
            placeholder="e.g. name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <InputField
            label="Password"
            type="password"
            name="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Logging in...' : 'Sign In'}
          </Button>
        </form>

        {/* Quick Fill Helpers */}
        <div className="quick-fill-box">
          <div className="quick-fill-title">Quick Fill Credentials (Tester Tool)</div>
          <button className="quick-fill-btn" onClick={() => handleQuickFill('admin')}>
            <strong>Admin:</strong> admin@shopze.com / password123
          </button>
          <button className="quick-fill-btn" onClick={() => handleQuickFill('customer')}>
            <strong>Customer:</strong> customer@shopze.com / password123
          </button>
        </div>

        {/* Footer */}
        <div className="auth-footer-text">
          Don't have an account?{' '}
          <Link to="/signup" className="auth-link">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
