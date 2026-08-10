import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useStore from '../store/useStore';

export default function ProtectedRoute({ children, redirectPath = '/auth' }) {
  const user = useStore((state) => state.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to={`${redirectPath}?next=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  }

  return children;
}
