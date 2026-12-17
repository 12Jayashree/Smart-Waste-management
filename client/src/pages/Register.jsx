
import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Register.css';

function Register() {
  const { user, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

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

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (
      form.password.length < 8 ||
      new TextEncoder().encode(form.password).length > 72
    ) {
      setError('Password must be at least 8 characters and no more than 72 bytes.');
      return;
    }

    setBusy(true);

    try {
      await register(
        form.name.trim(),
        form.email.trim(),
        form.password
      );

      navigate('/login', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-icon">♻</div>

        <h1>Create Account</h1>

        <p className="register-subtitle">
          Create your account to submit and track local waste reports.
        </p>

        {error && (
          <p className="form-message error-message" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="register-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              placeholder="Enter your full name"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              required
            />
          </div>

          <div className="register-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="Enter your email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              required
            />
          </div>

          <div className="register-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              minLength={8}
              maxLength={72}
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
              required
            />
          </div>

          <div className="register-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(event) =>
                setForm({ ...form, confirmPassword: event.target.value })
              }
              required
            />
          </div>

          <button
            type="submit"
            className="register-button"
            disabled={busy}
          >
            {busy ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="register-login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      <p className="register-footer">
        Together for a Cleaner and Greener Environment
      </p>
    </div>
  );
}

export default Register;
