import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { TaskContext } from './TaskContext';
import type { ToastMessage, ToastVariant } from '../types/toast';

interface TaskProviderProps {
  children: ReactNode;
}

// Тут зберігається лише UI-стан: toast-сповіщення.
export function TaskProvider({ children }: TaskProviderProps) {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const showToast = useCallback(
    (message: string, variant: ToastVariant = 'success') => {
      setToast({ id: Date.now(), message, variant });
    },
    [],
  );
  const dismissToast = useCallback(() => setToast(null), []);

  const value = { toast, showToast, dismissToast };

  return <TaskContext value={value}>{children}</TaskContext>;
}