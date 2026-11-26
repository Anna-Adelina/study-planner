import { createContext } from 'react';
import type { LoginFormData } from '../schemas/authSchema';
import type { AuthUser } from '../types/auth';

export interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginFormData) => Promise<void>;
  logout: () => void;
}

// null за замовчуванням: useAuth перевірить, що ми всередині провайдера
export const AuthContext = createContext<AuthContextValue | null>(null);