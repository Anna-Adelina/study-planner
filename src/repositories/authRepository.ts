import { HttpError, request } from '../api/httpClient';
import type { LoginFormData } from '../schemas/authSchema';
import type { AuthUser, LoginResponse } from '../types/auth';

export const authRepository = {
  async login(credentials: LoginFormData): Promise<LoginResponse> {
    try {
      return await request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: credentials,
      });
    } catch (error) {
      // на хибні логін/пароль DummyJSON відповідає 400
      if (error instanceof HttpError && (error.status === 400 || error.status === 401)) {
        throw new HttpError(401, 'Невірний логін або пароль');
      }
      throw error;
    }
  },

  // auth: true — httpClient сам додасть Bearer-токен
  getCurrentUser(): Promise<AuthUser> {
    return request<AuthUser>('/auth/me', { auth: true });
  },
};