import { createContext } from 'react';
import type { ToastMessage, ToastVariant } from '../types/toast';

export interface TaskContextValue {
  toast: ToastMessage | null;
  showToast: (message: string, variant?: ToastVariant) => void;
  dismissToast: () => void;
}

// null за замовчуванням: useTaskContext перевірить, що ми всередині провайдера
export const TaskContext = createContext<TaskContextValue | null>(null);