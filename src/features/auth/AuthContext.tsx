import { createContext, ReactNode, useContext } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { AppUser } from '../../types/user';

interface AuthValue {
  user: AppUser | null;
  loading: boolean;
  enabled: boolean;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuthContext must be used inside AuthProvider.');
  return value;
}
