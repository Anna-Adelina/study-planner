import { NavLink } from 'react-router';
import './Header.scss';

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'header__link header__link--active' : 'header__link';

function Header() {
  return (
    <header className="header">
      <h1 className="header__title">Study Planner</h1>
      <p className="header__subtitle">Простий планувальник навчальних завдань</p>
      <nav className="header__nav" aria-label="Основна навігація">
        <NavLink to="/tasks" className={navClass}>Tasks</NavLink>
        <NavLink to="/profile" className={navClass}>Profile</NavLink>
        <NavLink to="/login" className={navClass}>Login</NavLink>
      </nav>
    </header>
  );
}

export default Header;