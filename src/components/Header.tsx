import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { useTaskContext } from '../hooks/useTaskContext';
import './Header.scss';

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'header__link header__link--active' : 'header__link';

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const { showToast } = useTaskContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Ви вийшли з акаунта');
    navigate('/tasks');
  };

  return (
    <header className="header">
      <h1 className="header__title">Study Planner</h1>
      <p className="header__subtitle">Простий планувальник навчальних завдань</p>
      <nav className="header__nav" aria-label="Основна навігація">
        <NavLink to="/tasks" className={navClass}>Tasks</NavLink>
        <NavLink to="/profile" className={navClass}>Profile</NavLink>
        {isAuthenticated ? (
          <button
            type="button"
            className="header__link header__link--button"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <NavLink to="/login" className={navClass}>Login</NavLink>
        )}
      </nav>
    </header>
  );
}

export default Header;