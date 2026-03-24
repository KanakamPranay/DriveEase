import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(res => { setStats(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  const cards = [
    { label: 'Total Users', val: stats?.totalUsers, icon: '👥', color: '#3498db', link: '/admin/users' },
    { label: 'Total Cars', val: stats?.totalCars, icon: '🚗', color: '#2ecc71', link: '/admin/cars' },
    { label: 'Available Cars', val: stats?.availableCars, icon: '✅', color: '#27ae60', link: '/admin/cars' },
    { label: 'Total Bookings', val: stats?.totalBookings, icon: '📋', color: '#9b59b6', link: '/admin/bookings' },
    { label: 'Pending Bookings', val: stats?.pendingBookings, icon: '⏳', color: '#f39c12', link: '/admin/bookings' },
    { label: 'Unread Messages', val: stats?.unreadMessages, icon: '✉️', color: '#e63946', link: '/admin/messages' },
    { label: 'Total Revenue', val: `$${stats?.totalRevenue?.toLocaleString()}`, icon: '💰', color: '#1abc9c', link: '/admin/bookings' },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p className="text-muted">Welcome back! Here's an overview of your platform.</p>
      </div>
      <div className="stats-grid">
        {cards.map(c => (
          <Link to={c.link} key={c.label} className="stat-widget card">
            <div className="stat-widget-icon" style={{background: c.color + '22', color: c.color}}>{c.icon}</div>
            <div className="stat-widget-info">
              <div className="stat-widget-val">{c.val}</div>
              <div className="stat-widget-label">{c.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="admin-quick-links mt-3">
        <h3 className="mb-2">Quick Actions</h3>
        <div className="grid-4">
          <Link to="/admin/cars" className="quick-action card">
            <span>🚗</span><span>Manage Cars</span>
          </Link>
          <Link to="/admin/bookings" className="quick-action card">
            <span>📋</span><span>View Bookings</span>
          </Link>
          <Link to="/admin/messages" className="quick-action card">
            <span>✉️</span><span>Read Messages</span>
          </Link>
          <Link to="/admin/users" className="quick-action card">
            <span>👥</span><span>Manage Users</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
