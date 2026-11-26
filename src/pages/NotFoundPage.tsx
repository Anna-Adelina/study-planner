import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <p>
      Сторінку не знайдено. <Link to="/tasks">До завдань</Link>
    </p>
  );
}

export default NotFoundPage;