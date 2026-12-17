
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" aria-label="Smart Waste home">
        <span aria-hidden="true">♻</span> SmartWaste
      </Link>

      <div className="navbar-links">
        {!isAuthenticated && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="navbar-register">
              Register
            </Link>
          </>
        )}

        {isAuthenticated && user?.role === 'User' && (
          <>
            <Link to="/report-garbage">Report Garbage</Link>
            <Link to="/my-reports">My Reports</Link>
          </>
        )}

        {isAuthenticated && user?.role === 'Admin' && (
          <Link to="/admin-dashboard">Admin Dashboard</Link>
        )}

        {isAuthenticated && (
          <button className="navbar-logout" onClick={signOut}>
            Log out
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
