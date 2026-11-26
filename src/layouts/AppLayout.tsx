import { Outlet } from 'react-router';
import Header from '../components/Header';
import Toast from '../components/Toast';
import './AppLayout.scss';

function AppLayout() {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Outlet />
      </main>
      <Toast />
    </div>
  );
}

export default AppLayout;