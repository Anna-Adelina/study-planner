import { Link, useParams } from 'react-router';
import TaskDetails from '../components/TaskDetails';

function TaskDetailsPage() {
  const { taskId } = useParams();
  const id = Number(taskId);

  // URL-параметр завжди рядок, тож перевіряємо, що це нормальний id
  if (!Number.isInteger(id) || id <= 0) {
    return (
      <div role="alert">
        <p>Некоректний id завдання: «{taskId}».</p>
        <Link to="/tasks">До завдань</Link>
      </div>
    );
  }

  // key: інший id = компонент створюється заново і вантажить свої дані
  return <TaskDetails key={id} taskId={id} />;
}

export default TaskDetailsPage;