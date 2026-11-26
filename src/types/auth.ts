// Користувач, якого повертає DummyJSON (/auth/me та /auth/login)
export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

// login додатково повертає пару токенів
export interface LoginResponse extends AuthUser {
  accessToken: string;
  refreshToken: string;
}