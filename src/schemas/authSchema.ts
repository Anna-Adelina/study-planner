import { z } from 'zod';

// Мінімальна довжина пароля — лише навчальна перевірка форми, а не правило безпеки
export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Вкажіть логін'),
  password: z
    .string()
    .min(1, 'Вкажіть пароль')
    .min(6, 'Пароль має містити щонайменше 6 символів'),
});

// тип форми виводимо зі схеми, щоб не описувати його вдруге
export type LoginFormData = z.infer<typeof loginSchema>;