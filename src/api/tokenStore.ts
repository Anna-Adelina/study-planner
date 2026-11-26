// Токен у пам'яті. httpClient — не React-код і не може викликати хуки,
// тому AuthProvider записує токен сюди, а httpClient читає його звідси.
let accessToken: string | null = null;

export const getAccessToken = (): string | null => accessToken;

export const setAccessToken = (token: string | null): void => {
  accessToken = token;
};