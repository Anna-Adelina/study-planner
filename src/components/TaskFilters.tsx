import { useState } from 'react';
import { useTaskContext } from '../hooks/useTaskContext';
import { useTaskFilters } from '../hooks/useTaskFilters';
import { priorityLabels } from '../types/task';
import type { FilterMode, Priority, PriorityFilter, Task } from '../types/task';
import { useRequireAuth } from '../hooks/useRequireAuth';
import './TaskFilters.scss';

const filters: { value: FilterMode; label: string }[] = [
  { value: 'all', label: 'Всі' },
  { value: 'completed', label: 'Виконані' },
  { value: 'active', label: 'Не виконані' },
];

interface TaskFiltersProps {
  tasks: Task[];
  // повертає, скільки задач не вдалося видалити
  onClearCompleted: () => Promise<number>;
}

function TaskFilters({ tasks, onClearCompleted }: TaskFiltersProps) {
  const { showToast } = useTaskContext();
  const ensureAuth = useRequireAuth();
  const { status, priority, isFiltered, setStatus, setPriority, reset } =
    useTaskFilters();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const completedCount = tasks.filter((task) => task.completed).length;
  const showConfirm = isConfirming && completedCount > 0;

  const handleClear = async () => {
    setIsClearing(true);
    try {
      const failed = await onClearCompleted();
      if (failed === 0) {
        showToast('Виконані завдання видалено');
      } else {
        showToast(`Не вдалося видалити завдань: ${failed}`, 'error');
      }
    } finally {
      setIsClearing(false);
      setIsConfirming(false);
    }
  };

  return (
    <div className="task-filters">
      {filters.map((item) => (
        <button
          key={item.value}
          type="button"
          className={
            item.value === status
              ? 'task-filters__button task-filters__button--active'
              : 'task-filters__button'
          }
          onClick={() => setStatus(item.value)}
        >
          {item.label}
        </button>
      ))}

      <select
        className="task-filters__select"
        aria-label="Фільтр за пріоритетом"
        value={priority}
        onChange={(e) => setPriority(e.target.value as PriorityFilter)}
      >
        <option value="all">Усі пріоритети</option>
        {(Object.keys(priorityLabels) as Priority[]).map((p) => (
          <option key={p} value={p}>
            {priorityLabels[p]}
          </option>
        ))}
      </select>

      {isFiltered && (
        <button type="button" className="task-filters__reset" onClick={reset}>
          Скинути
        </button>
      )}

      {showConfirm ? (
        <>
          <span className="task-filters__confirm-text">
            Видалити виконані на сторінці ({completedCount})?
          </span>
          <button
            type="button"
            className="task-filters__clear"
            disabled={isClearing}
            onClick={handleClear}
          >
            {isClearing ? '...' : 'Так'}
          </button>
          <button
            type="button"
            className="task-filters__button"
            disabled={isClearing}
            onClick={() => setIsConfirming(false)}
          >
            Ні
          </button>
        </>
      ) : (
        <button
          type="button"
          className="task-filters__clear"
          disabled={completedCount === 0}
          onClick={() => { if (ensureAuth()) setIsConfirming(true); }}
        >
          Очистити виконані
        </button>
      )}
    </div>
  );
}

export default TaskFilters;