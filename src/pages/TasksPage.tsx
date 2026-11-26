import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import Pagination from '../components/Pagination';
import TaskFilters from '../components/TaskFilters';
import TaskFormDialog from '../components/TaskFormDialog';
import TaskList from '../components/TaskList';
import TaskStats from '../components/TaskStats';
import { useTaskContext } from '../hooks/useTaskContext';
import { useTasks } from '../hooks/useTasks';
import { toNewTask } from '../schemas/taskSchema';
import type { TaskFormData } from '../schemas/taskSchema';
import type { Task } from '../types/task';
import { useAuth } from '../hooks/useAuth';
import { useRequireAuth } from '../hooks/useRequireAuth';
import './TasksPage.scss';

// null = діалог закритий
type DialogState = { mode: 'create' } | { mode: 'edit'; task: Task } | null;

function TasksPage() {
  const { showToast } = useTaskContext();
  const navigate = useNavigate();
  const { user } = useAuth();
  const ensureAuth = useRequireAuth();
  const [dialog, setDialog] = useState<DialogState>(null);

  const {
    tasks, status, error, isEmpty, total, page, totalPages,
    goToPage, retry, createTask, toggleTask, updateTask, deleteTask, clearCompleted,
  } = useTasks();

  const activeCount = tasks.filter((task) => !task.completed).length;

  useEffect(() => {
    document.title = `Study Planner — ${activeCount} active tasks`;
  }, [activeCount]);

  const handleSubmit = async (data: TaskFormData) => {
    const values = toNewTask(data);
    if (dialog?.mode === 'edit') {
      await updateTask(dialog.task.id, values);
      showToast('Зміни збережено');
    } else {
      await createTask(values, user?.username);;
      showToast('Завдання створено');
    }
  };

  return (
    <>
      <div className="tasks-page__toolbar">
        <h2 className="tasks-page__title">Завдання</h2>
        <button
          className="tasks-page__add"
          type="button"
          aria-label="Додати завдання"
          title="Додати завдання"
          onClick={() => {
            if (ensureAuth()) setDialog({ mode: 'create' });
          }}
        >
          +
        </button>
      </div>

      <TaskStats tasks={tasks} total={total} />
      <TaskFilters tasks={tasks} onClearCompleted={clearCompleted} />
      <TaskList
        tasks={tasks}
        status={status}
        error={error}
        isEmpty={isEmpty}
        onRetry={retry}
        onSelect={(task) => navigate(`/tasks/${task.id}`)}
        onEdit={(task) => setDialog({ mode: 'edit', task })}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />

      <TaskFormDialog
        open={dialog !== null}
        mode={dialog?.mode ?? 'create'}
        task={dialog?.mode === 'edit' ? dialog.task : undefined}
        onClose={() => setDialog(null)}
        onSubmit={handleSubmit}
      />
    </>
  );
}

export default TasksPage;