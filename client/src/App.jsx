
import React from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ReportGarbage from './pages/ReportGarbage';
import MyReports from './pages/MyReports';
import AdminDashboard from './pages/AdminDashboard';

import { useAuth } from './context/AuthContext';

import './App.css';

function HomeRedirect() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Navigate
      to={user?.role === 'Admin' ? '/admin-dashboard' : '/my-reports'}
      replace
    />
  );
}

function ProtectedRoute({ role }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && user?.role !== role) {
    return (
      <Navigate
        to={user?.role === 'Admin' ? '/admin-dashboard' : '/my-reports'}
        replace
      />
    );
  }

  return <Outlet />;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomeRedirect />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute role="User" />}>
          <Route path="/report-garbage" element={<ReportGarbage />} />
          <Route path="/my-reports" element={<MyReports />} />
        </Route>

        <Route element={<ProtectedRoute role="Admin" />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Route>

        <Route
          path="*"
          element={
            <main className="not-found">
              <h1>Page not found</h1>
              <a href="/">Return home</a>
            </main>
          }
        />
      </Routes>

      <footer className="site-footer">
        Cleaner neighbourhoods start with shared effort.
      </footer>
    </BrowserRouter>
  );
}

export default App;
