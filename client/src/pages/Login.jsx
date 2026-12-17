
import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
  const { user, login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  if (isAuthenticated) {
    return (
      <Navigate
        to={user?.role === 'Admin' ? '/admin-dashboard' : '/my-reports'}
        replace
      />
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const result = await login(form.email.trim(), form.password);

      navigate(
        result.user.role === 'Admin'
          ? '/admin-dashboard'
          : '/my-reports',
        { replace: true }
      );
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">♻</div>

        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Sign in to report waste and follow collection progress.
        </p>

        {error && (
          <p className="form-message error-message" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
              required
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="register-link">
          Don't have an account?{' '}
          <Link to="/register">Create Account</Link>
        </p>

        <p className="login-admin-note">
          Admin accounts can sign in here as well.
        </p>
      </div>

      <p className="login-footer">
        Together for a Cleaner and Greener Environment
      </p>
    </div>
  );
}

export default Login;
