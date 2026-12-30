import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { AuthContext } from './authContextValue';
import { STORAGE_KEYS } from '../services/config';
import * as authService from '../services/authService';
import type { LoginRequest, RegisterRequest, User } from '../types/auth';

function readStoredUser(): User | null {
  const raw = localStorage.getItem(STORAGE_KEYS.user);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredUser());
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(STORAGE_KEYS.token),
  );

  const persistSession = useCallback((nextToken: string, nextUser: User) => {
    localStorage.setItem(STORAGE_KEYS.token, nextToken);
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const login = useCallback(
    async (request: LoginRequest): Promise<User> => {
      const response = await authService.login(request);
      persistSession(response.token, response.user);
      return response.user;
    },
    [persistSession],
  );

  const register = useCallback(
    async (request: RegisterRequest): Promise<User> => {
      const response = await authService.register(request);
      persistSession(response.token, response.user);
      return response.user;
    },
    [persistSession],
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.user);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isAdmin: user?.role === 'ROLE_ADMIN',
      login,
      register,
      logout,
    }),
    [user, token, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
