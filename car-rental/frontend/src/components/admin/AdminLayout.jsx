import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminLayout.css';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
  { to: '/admin/cars', label: 'Cars', icon: '🚗' },
  { to: '/admin/bookings', label: 'Bookings', icon: '📋' },
  { to: '/admin/messages', label: 'Messages', icon: '✉️' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">🚗 Drive<span>Ease</span></div>
        <div className="admin-user-info">
          <div className="admin-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <div className="admin-name">{user?.name}</div>
            <div className="admin-role">Administrator</div>
          </div>
        </div>
        <nav className="admin-nav">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <NavLink to="/" className="admin-nav-item">🌐 View Site</NavLink>
          <button className="admin-nav-item logout-btn" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
