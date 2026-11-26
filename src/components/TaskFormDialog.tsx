import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useId, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { DEFAULT_CATEGORY, taskSchema } from '../schemas/taskSchema';
import type { TaskFormData } from '../schemas/taskSchema';
import { priorityLabels } from '../types/task';
import type { Priority, Task } from '../types/task';
import './TaskFormDialog.scss';

export interface TaskFormDialogProps {
  open: boolean;
  mode: 'create' | 'edit';
  task?: Task;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => Promise<void>;
}

const emptyValues: TaskFormData = {
  title: '',
  description: '',
  category: '',
  priority: 'medium',
};

function getDefaultValues(mode: 'create' | 'edit', task?: Task): TaskFormData {
  if (mode === 'edit' && task) {
    return {
      title: task.title,
      description: task.description,
      category: task.category === DEFAULT_CATEGORY ? '' : task.category,
      priority: task.priority,
    };
  }
  return emptyValues;
}

interface DialogFormProps {
  mode: 'create' | 'edit';
  task?: Task;
  titleId: string;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => Promise<void>;
}

// Сама форма. Живе лише поки діалог відкритий, тож при кожному відкритті
// RHF стартує з чистими defaultValues (без ручного reset).
function DialogForm({ mode, task, titleId, onClose, onSubmit }: DialogFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: getDefaultValues(mode, task),
  });

  const submit = async (data: TaskFormData) => {
    try {
      await onSubmit(data);
      onClose(); // успіх: закриваємо діалог
    } catch {
      // помилка: діалог лишається відкритим, введене не губиться
      setError('root', {
        message:
          mode === 'edit'
            ? 'Не вдалося зберегти зміни. Спробуйте ще раз.'
            : 'Не вдалося створити завдання. Спробуйте ще раз.',
      });
    }
  };

  return (
    <form className="task-dialog__form" onSubmit={handleSubmit(submit)} noValidate>
      <h2 className="task-dialog__title" id={titleId}>
        {mode === 'edit' ? 'Редагування завдання' : 'Нове завдання'}
      </h2>

      {/* fieldset disabled блокує всі поля, поки йде запит */}
      <fieldset className="task-dialog__fieldset" disabled={isSubmitting}>
        <div className="task-dialog__field">
          <label className="task-dialog__label" htmlFor="task-title">
            Назва
          </label>
          <input
            id="task-title"
            className={
              errors.title
                ? 'task-dialog__input task-dialog__input--invalid'
                : 'task-dialog__input'
            }
            aria-invalid={errors.title ? 'true' : 'false'}
            aria-describedby={errors.title ? 'task-title-error' : undefined}
            {...register('title')}
          />
          {errors.title && (
            <p className="task-dialog__error" id="task-title-error" role="alert">
              {errors.title.message}
            </p>
          )}
        </div>

        <div className="task-dialog__field">
          <label className="task-dialog__label" htmlFor="task-description">
            Опис
          </label>
          <textarea
            id="task-description"
            className={
              errors.description
                ? 'task-dialog__input task-dialog__input--invalid'
                : 'task-dialog__input'
            }
            rows={3}
            aria-invalid={errors.description ? 'true' : 'false'}
            aria-describedby={errors.description ? 'task-description-error' : undefined}
            {...register('description')}
          />
          {errors.description && (
            <p className="task-dialog__error" id="task-description-error" role="alert">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="task-dialog__field">
          <label className="task-dialog__label" htmlFor="task-category">
            Категорія
          </label>
          <input
            id="task-category"
            className={
              errors.category
                ? 'task-dialog__input task-dialog__input--invalid'
                : 'task-dialog__input'
            }
            aria-invalid={errors.category ? 'true' : 'false'}
            aria-describedby={errors.category ? 'task-category-error' : undefined}
            {...register('category')}
          />
          {errors.category && (
            <p className="task-dialog__error" id="task-category-error" role="alert">
              {errors.category.message}
            </p>
          )}
        </div>

        <div className="task-dialog__field">
          <label className="task-dialog__label" htmlFor="task-priority">
            Пріоритет
          </label>
          <select
            id="task-priority"
            className="task-dialog__input"
            {...register('priority')}
          >
            {(Object.keys(priorityLabels) as Priority[]).map((p) => (
              <option key={p} value={p}>
                {priorityLabels[p]}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      {errors.root && (
        <p className="task-dialog__error" role="alert">
          {errors.root.message}
        </p>
      )}

      <div className="task-dialog__actions">
        <button
          className="task-dialog__button task-dialog__button--primary"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Збереження...' : mode === 'edit' ? 'Зберегти' : 'Додати'}
        </button>
        <button
          className="task-dialog__button"
          type="button"
          disabled={isSubmitting}
          onClick={onClose}
        >
          Скасувати
        </button>
      </div>
    </form>
  );
}

function TaskFormDialog({ open, mode, task, onClose, onSubmit }: TaskFormDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // синхронізуємо prop open з нативним <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="task-dialog"
      aria-labelledby={titleId}
      // Escape: не даємо браузеру закрити самому, закриває батьківський state
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // клік по затемненню (target = сам <dialog>) теж закриває
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {open && (
        <DialogForm
          key={task?.id ?? 'new'}
          mode={mode}
          task={task}
          titleId={titleId}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </dialog>
  );
}

export default TaskFormDialog;