import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AdminLayout.css';

const links = [
  { label: 'Dashboard', to: '/admin/dashboard' },
  { label: 'Services', to: '/admin/services' },
  { label: 'Projects', to: '/admin/projects' },
  { label: 'Partners', to: '/admin/partners' },
  { label: 'Homepage Content', to: '/admin/content' },
  { label: 'Contact Messages', to: '/admin/messages' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="admin-layout">
      <aside className="admin-layout__sidebar">
        <div className="admin-layout__brand">JM Rentals Admin</div>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-layout__user">
          <p>{user?.full_name}</p>
          <button onClick={logout}>Log out</button>
        </div>
      </aside>
      <main className="admin-layout__content">
        <Outlet />
      </main>
    </div>
  );
}
