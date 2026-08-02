import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from './AuthContext';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading, enabled } = useAuthContext();
  const location = useLocation();

  if (!enabled) return <>{children}</>;
  if (loading) return <main className="loading-page">Loading TreasureTrail…</main>;
  if (!user) return <Navigate to="/signin" replace state={{ from: location.pathname }} />;

  return <>{children}</>;
}
