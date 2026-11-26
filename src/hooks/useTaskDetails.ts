import { useEffect, useState } from 'react';
import { isAbortError } from '../api/httpClient';
import { toErrorMessage } from '../api/errorMessage';
import { taskRepository } from '../repositories/taskRepository';
import type { LoadStatus } from './useTasks';
import type { NewTask, Task } from '../types/task';

interface DetailsState {
  status: LoadStatus;
  task: Task | null;
  error: string | null;
}

export function useTaskDetails(taskId: number) {
  const [reloadKey, setReloadKey] = useState(0);
  // початковий стан — loading; новий taskId = нове монтування (через key в App)
  const [state, setState] = useState<DetailsState>({
    status: 'loading',
    task: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    taskRepository
      .getById(taskId, controller.signal)
      .then((task) => setState({ status: 'success', task, error: null }))
      .catch((error: unknown) => {
        if (isAbortError(error)) return; // скасований запит — не помилка
        setState({ status: 'error', task: null, error: toErrorMessage(error) });
      });

    return () => controller.abort();
  }, [taskId, reloadKey]);

  const retry = () => {
    setState({ status: 'loading', task: null, error: null });
    setReloadKey((key) => key + 1);
  };

  // PATCH: після відповіді накладаємо зміни на завдання у state без перезавантаження
  const updateTask = async (values: NewTask): Promise<void> => {
    const applied = await taskRepository.update(taskId, values);
    setState((prev) =>
      prev.task
        ? { ...prev, task: { ...prev.task, ...values, ...applied } }
        : prev,
    );
  };

  return { ...state, retry, updateTask };
}