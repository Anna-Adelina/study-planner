import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from './useAuth';
import { useTaskContext } from './useTaskContext';

// Повертає функцію-перевірку: true, якщо дію можна виконувати.
// Гостя перекидає на /login і запам'ятовує, куди повернути після входу.
export function useRequireAuth() {
  const { isAuthenticated } = useAuth();
  const { showToast } = useTaskContext();
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback((): boolean => {
    if (isAuthenticated) return true;
    showToast('Увійдіть, щоб виконати цю дію', 'error');
    navigate('/login', {
      state: { from: location.pathname + location.search },
    });
    return false;
  }, [isAuthenticated, showToast, navigate, location]);
}