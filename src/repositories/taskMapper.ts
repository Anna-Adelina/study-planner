import type { ApiTodo, ApiTodoPayload } from '../types/api';
import type { Task } from '../types/task';

const CLIENT_DEFAULT_CREATED_AT = '2026-01-01T00:00:00.000Z';

// API -> UI
export function toTask(todo: ApiTodo): Task {
  return {
    id: todo.id,
    title: todo.todo,
    description: '',
    completed: todo.completed,
    priority: 'medium',
    category: 'General',
    createdBy: `User #${todo.userId}`, // client-owned: сервер дає лише userId
    createdAt: CLIENT_DEFAULT_CREATED_AT,
  };
}

// UI -> API (лише те, що API розуміє)
export function toApiPayload(
  task: Pick<Task, 'title' | 'completed'>,
  userId = 1,
): ApiTodoPayload {
  return { todo: task.title, completed: task.completed, userId };
}