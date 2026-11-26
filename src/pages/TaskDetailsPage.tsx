import { useParams } from 'react-router';

function TaskDetailsPage() {
  const { taskId } = useParams();
  return <p>Деталі завдання №{taskId}</p>;
}

export default TaskDetailsPage;