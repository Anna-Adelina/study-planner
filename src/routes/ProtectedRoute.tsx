import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth(); // питаємо в контексту: користувач увійшов?
  const location = useLocation();

  if (!isAuthenticated) {
    // replace: «Назад» не веде в цикл; from: запам'ятовуємо, куди повернути після входу
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }

  return <Outlet />;   // авторизованому показуємо вкладену сторінку (/profile)
}

export default ProtectedRoute;