import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import Logo from '../../assets/logo/Logo';
import '../Login/Login.css'; // Share styling

const Signup = () => {
  const { signup, error, clearError, loading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    clearError();
    return () => clearError();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!name || !email || !password) {
      setFormError('Please fill out all fields.');
      return;
    }

    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return;
    }

    try {
      await signup(name, email, password);
      navigate('/');
    } catch (err) {
      // Handled by context state
    }
  };

  return (
    <div className="container auth-page">
      <div className="auth-card animate-fade-in">
        {/* Header */}
        <header className="auth-header">
          <Logo size={48} showText={false} />
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join ShopZe to access premium collections</p>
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
            label="Full Name"
            type="text"
            name="name"
            placeholder="e.g. Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
            placeholder="Min. 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        {/* Footer */}
        <div className="auth-footer-text">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
