import { useState } from 'react';
import { Link } from 'react-router';
import { useTaskContext } from '../hooks/useTaskContext';
import { useTaskDetails } from '../hooks/useTaskDetails';
import { toNewTask } from '../schemas/taskSchema';
import type { TaskFormData } from '../schemas/taskSchema';
import { priorityLabels } from '../types/task';
import TaskFormDialog from './TaskFormDialog';
import { useRequireAuth } from '../hooks/useRequireAuth';
import './TaskDetails.scss';

interface TaskDetailsProps {
  taskId: number;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('uk-UA', { dateStyle: 'medium' });

function TaskDetails({ taskId }: TaskDetailsProps) {
  const { status, task, error, retry, updateTask } = useTaskDetails(taskId);
  const { showToast } = useTaskContext();
  const ensureAuth = useRequireAuth();
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (data: TaskFormData) => {
    await updateTask(toNewTask(data));
    showToast('Зміни збережено');
  };

  return (
    <section className="task-details" aria-label="Деталі завдання">
      <div className="task-details__header">
        <h2 className="task-details__heading">Деталі завдання</h2>
        <div className="task-details__actions">
          <button
            className="task-details__edit"
            type="button"
            disabled={status !== 'success'}
            onClick={() => { if (ensureAuth()) setIsEditing(true); }}
          >
            Редагувати
          </button>
          <Link className="task-details__back" to="/tasks">
            ← До списку
          </Link>
        </div>
      </div>

      {status === 'loading' && (
        <p className="task-details__state" role="status">
          Loading...
        </p>
      )}

      {status === 'error' && (
        <div className="task-details__error" role="alert">
          <p>{error}</p>
          <button className="task-details__retry" type="button" onClick={retry}>
            Спробувати ще
          </button>
        </div>
      )}

      {status === 'success' && task && (
        <dl className="task-details__list">
          <dt className="task-details__term">Назва</dt>
          <dd className="task-details__value">{task.title}</dd>
          <dt className="task-details__term">Опис</dt>
          <dd className="task-details__value">{task.description || '—'}</dd>
          <dt className="task-details__term">Категорія</dt>
          <dd className="task-details__value">{task.category}</dd>
          <dt className="task-details__term">Пріоритет</dt>
          <dd className="task-details__value">{priorityLabels[task.priority]}</dd>
          <dt className="task-details__term">Статус</dt>
          <dd className="task-details__value">
            {task.completed ? 'Виконано' : 'Не виконано'}
          </dd>
          <dt className="task-details__term">Створив</dt>
          <dd className="task-details__value">{task.createdBy}</dd>
          <dt className="task-details__term">Дата створення</dt>
          <dd className="task-details__value">{formatDate(task.createdAt)}</dd>
        </dl>
      )}

      {task && (
        <TaskFormDialog
          open={isEditing}
          mode="edit"
          task={task}
          onClose={() => setIsEditing(false)}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
}

export default TaskDetails;