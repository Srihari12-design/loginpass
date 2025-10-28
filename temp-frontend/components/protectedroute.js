import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '../services/authService';

const ProtectedRoute = () => {
  const currentUser = AuthService.getCurrentUser();
  
  // If no user is logged in, redirect to the /login page
  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  // If a user is logged in, show the requested page
  return <Outlet />;
};

export default ProtectedRoute;