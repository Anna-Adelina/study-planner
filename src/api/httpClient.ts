import { getAccessToken } from './tokenStore';
//Значення береться зі змінної оточення VITE_API_URL
const BASE_URL: string | undefined = import.meta.env.VITE_API_URL;  

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

// Перевіряємо, чи запит скасували навмисне — це не помилка сервера
export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function assertAuthenticated(): void {
  if (!getAccessToken()) throw new HttpError(401, 'Потрібна авторизація');
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  auth?: boolean;
}

export async function request<T>(
  path: string,
  { method = 'GET', body, signal, auth = false }: RequestOptions = {},
): Promise<T> {
  if (!BASE_URL) {
    throw new Error('VITE_API_URL не задано. Перевір файл .env');
  }

    const headers: Record<string, string> = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  // Єдине місце, де формується Authorization header
  if (auth) {
    const token = getAccessToken();
    if (!token) throw new HttpError(401, 'Потрібна авторизація');
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    signal, // Передаємо сигнал скасування, щоб можна було перервати запит (наприклад, при виході зі сторінки)
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new HttpError(response.status, `Помилка сервера (${response.status})`);
  }

  return (await response.json()) as T;
}