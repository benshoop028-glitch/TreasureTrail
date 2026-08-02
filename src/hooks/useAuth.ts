import { useEffect, useState } from 'react';
import { authService } from '../services/authService';
import type { AppUser } from '../types/user';

export function useAuth() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(authService.enabled);

  useEffect(() => {
    const unsubscribe = authService.subscribe((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { user, loading, enabled: authService.enabled };
}
