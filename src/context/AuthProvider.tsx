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
 
    setAccessToken(accessToken);  // Зберігаємо токен, щоб httpClient міг підставляти його в запити
    try {
      const user = await authRepository.getCurrentUser(); // Забираємо дані юзера через /auth/me (вже з токеном)
      setSession({ user, accessToken });                 // Кладемо юзера і токен разом у загальний стан сесії
    } catch (error) {
      setAccessToken(null);
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    setAccessToken(null);  // чистимо токен і сесію: захищені дії знову закриті 
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      accessToken: session?.accessToken ?? null,
      isAuthenticated: session !== null, // увійшов = сесія існує
      login,
      logout,
    }),
    [session, login, logout],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}