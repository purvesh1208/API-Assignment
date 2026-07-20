import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserList from './pages/UsersList';
import UserDetails from './pages/UserDetails';
import './App.css';

export const App: React.FC = () => {
  const [user, setUser] = useState<any>(() => {
    // Basic persistence check
    const token = localStorage.getItem('token');
    return token ? { name: 'Purvesh Nemade', email: 'purveshn@email.com', role: 'Admin' } : null;
  });

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login', { replace: true });
  };

  return (
    <Routes>
      {/* Public Login Route */}
      <Route
        path="/login"
        element={
          !user ? (
            <Login setUser={setUser} />
          ) : (
            <Navigate to="/dashboard" replace />
          )
        }
      />

      {/* Protected Routes (Wrapped in Navbar Layout) */}
      <Route
        element={
          user ? (
            <Layout user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route path="/dashboard" element={<Dashboard user={user} />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:id" element={<UserDetails />} />
      </Route>

      {/* Default Fallback Redirect */}
      <Route
        path="*"
        element={<Navigate to={user ? '/dashboard' : '/login'} replace />}
      />
    </Routes>
  );
};

export default App;