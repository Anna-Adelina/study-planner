import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './layouts/AppLayout';
import TasksPage from './pages/TasksPage';
import TaskDetailsPage from './pages/TaskDetailsPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* AppLayout: спільна «рамка» (Header + Outlet) для всіх сторінок */}
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/tasks" replace />} />
        <Route path="tasks" element={<TasksPage />} />
        {/* Дістаємо taskId з URL-адреси за допомогою хука useParams */}
        <Route path="tasks/:taskId" element={<TaskDetailsPage />} />
        <Route path="login" element={<LoginPage />} />

         {/* ProtectedRoute обгортає закриті сторінки: гостя не пустить */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;