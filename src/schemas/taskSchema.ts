import { z } from 'zod';
import type { NewTask } from '../types/task';

export const DEFAULT_CATEGORY = 'Без категорії';

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Вкажіть назву завдання')
    .max(100, 'Назва завдовга (до 100 символів)'),
  description: z.string().trim().max(500, 'Опис завеликий (до 500 символів)'),
  category: z.string().trim().max(50, 'Категорія задовга (до 50 символів)'),
  priority: z.enum(['low', 'medium', 'high']),
});

// тип форми виводимо зі схеми
export type TaskFormData = z.infer<typeof taskSchema>;

// дані форми -> модель для repository (порожня категорія стає значенням за замовчуванням)
export const toNewTask = (data: TaskFormData): NewTask => ({
  ...data,
  category: data.category || DEFAULT_CATEGORY,
});