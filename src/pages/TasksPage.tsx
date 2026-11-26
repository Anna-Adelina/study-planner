import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import TaskForm from '../components/TaskForm';
import TaskStats from '../components/TaskStats';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';
import { useTaskContext } from '../hooks/useTaskContext';
import { useTasks } from '../hooks/useTasks';

function TasksPage() {
  const { editingId, cancelEdit } = useTaskContext();
  const navigate = useNavigate();

  const {
    tasks, status, error, isEmpty, total, page, totalPages,
    goToPage, retry, createTask, toggleTask, updateTask, deleteTask, clearCompleted,
  } = useTasks();

  const editingTask = tasks.find((task) => task.id === editingId) ?? null;
  const activeCount = tasks.filter((task) => !task.completed).length;

  useEffect(() => {
    document.title = `Study Planner — ${activeCount} active tasks`;
  }, [activeCount]);

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    if (editingId === id) cancelEdit();
  };

  return (
    <>
      <TaskForm
        key={editingTask?.id ?? 'new'}
        editingTask={editingTask}
        onCreate={createTask}
        onUpdate={updateTask}
      />

      <TaskStats tasks={tasks} total={total} />
      <TaskFilters tasks={tasks} onClearCompleted={clearCompleted} />
      <TaskList
        tasks={tasks}
        status={status}
        error={error}
        isEmpty={isEmpty}
        onRetry={retry}
        onSelect={(task) => navigate(`/tasks/${task.id}`)}
        onToggle={toggleTask}
        onDelete={handleDelete}
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
    </>
  );
}

export default TasksPage;