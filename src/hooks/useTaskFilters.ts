import { useSearchParams } from 'react-router';
import { isFilterMode, isPriority } from '../types/task';
import type { FilterMode, PriorityFilter } from '../types/task';

type ParamKey = 'status' | 'priority';

export function useTaskFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // читаємо з URL; якщо там сміття (?status=abc), падаємо на 'all'
  const rawStatus = searchParams.get('status');
  const rawPriority = searchParams.get('priority');
  const status: FilterMode = isFilterMode(rawStatus) ? rawStatus : 'all';
  const priority: PriorityFilter = isPriority(rawPriority) ? rawPriority : 'all';

  const setParam = (key: ParamKey, value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === 'all') next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true }, // фільтр не засмічує історію кнопки «Назад»
    );
  };

  const reset = () => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('status');
        next.delete('priority');
        return next;
      },
      { replace: true },
    );
  };

  return {
    status,
    priority,
    isFiltered: status !== 'all' || priority !== 'all',
    setStatus: (value: FilterMode) => setParam('status', value),
    setPriority: (value: PriorityFilter) => setParam('priority', value),
    reset,
  };
}