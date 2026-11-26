import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { setAccessToken } from '../api/tokenStore';
import { authRepository } from '../repositories/authRepository';
import type { LoginFormData } from '../schemas/authSchema';
import type { AuthUser } from '../types/auth';
import { AuthContext } from './AuthContext';
import type { AuthContextValue } from './AuthContext';

interface AuthProviderProps {
  children: ReactNode;
}

// користувач і токен живуть разом, тож стан не може бути «наполовину» авторизованим
interface Session {
  user: AuthUser;
  accessToken: string;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null);

  const login = useCallback(async (credentials: LoginFormData) => {
    const { accessToken } = await authRepository.login(credentials);

    // спершу токен у сховище, щоб /auth/me уже пішов з Bearer
    setAccessToken(accessToken);
    try {
      const user = await authRepository.getCurrentUser();
      setSession({ user, accessToken });
    } catch (error) {
      setAccessToken(null);
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    setAccessToken(null);
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      accessToken: session?.accessToken ?? null,
      isAuthenticated: session !== null,
      login,
      logout,
    }),
    [session, login, logout],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}