import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';

export default function PrivateRoute({ allowedRoles = [] }) {
  const { user, isAuthenticated } = useAuth();

  // If not logged in → go to login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // If roles are defined and user.role is not allowed → unauthorized
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return <Outlet />;
}
