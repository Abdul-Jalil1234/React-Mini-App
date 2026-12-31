import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <>
      <header className="header">
        <div className="header__inner">
         <Link to="/" className="header__brand">
            <img src="/youbloom-logo.jpg" alt="Youbloom" className="header__logo" />
            People Directory
          </Link>
          <div className="header__session">
            <span className="header__phone">{user.phone}</span>
            <button type="button" className="button button--ghost" onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
