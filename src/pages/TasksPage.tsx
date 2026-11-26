import { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskDetails from '../components/TaskDetails';
import TaskStats from '../components/TaskStats';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';
import { useTaskContext } from '../hooks/useTaskContext';
import { useTasks } from '../hooks/useTasks';

function TasksPage() {
  const { editingId, cancelEdit } = useTaskContext();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const {
    tasks, status, error, isEmpty, total, page, totalPages,
    goToPage, retry, createTask, toggleTask, updateTask, deleteTask, clearCompleted,
  } = useTasks();

  const editingTask = tasks.find((task) => task.id === editingId) ?? null;
  const selectedTask = tasks.find((task) => task.id === selectedId) ?? null;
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

      {selectedTask && (
        <TaskDetails
          key={`${selectedTask.id}-${selectedTask.title}-${selectedTask.completed}`}
          task={selectedTask}
          onClose={() => setSelectedId(null)}
        />
      )}

      <TaskStats tasks={tasks} total={total} />
      <TaskFilters tasks={tasks} onClearCompleted={clearCompleted} />
      <TaskList
        tasks={tasks}
        status={status}
        error={error}
        isEmpty={isEmpty}
        onRetry={retry}
        onSelect={(task) => setSelectedId(task.id)}
        onToggle={toggleTask}
        onDelete={handleDelete}
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
    </>
  );
}

export default TasksPage;