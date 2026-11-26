import { useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { useTaskContext } from '../hooks/useTaskContext';
import './ProfilePage.scss';

function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useTaskContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Ви вийшли з акаунта');
    navigate('/tasks');
  };

  return (
    <section className="profile" aria-labelledby="profile-title">
      <h2 className="profile__title" id="profile-title">
        Профіль
      </h2>

      <dl className="profile__list">
        <dt className="profile__term">Логін</dt>
        <dd className="profile__value">{user?.username}</dd>

        <dt className="profile__term">Email</dt>
        <dd className="profile__value">{user?.email}</dd>

        <dt className="profile__term">Статус</dt>
        <dd className="profile__value">
          {isAuthenticated ? 'Авторизовано' : 'Гість'}
        </dd>
      </dl>

      <button type="button" className="profile__logout" onClick={handleLogout}>
        Logout
      </button>
    </section>
  );
}

export default ProfilePage;