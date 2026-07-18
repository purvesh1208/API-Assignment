import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Dashboard from '../pages/Dashboard';
import UsersList from '../pages/UsersList';
import UserDetails from '../pages/UserDetails'; 
import Login from '../pages/Login';

interface AppRoutesProps {
  user: any;
  setUser: (user: any) => void;
}

export const AppRoutes: React.FC<AppRoutesProps> = ({ user, setUser }) => {
  const navigate = useNavigate();
  const isAuthenticated = !!user || !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login', { replace: true });
  };

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login setUser={setUser} />} />

      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Layout user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard user={user} />} />
        <Route path="users" element={<UsersList />} />
       
        <Route path="users/:id" element={<UserDetails />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;