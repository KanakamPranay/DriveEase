import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🚗</span>
          <span className="brand-name">Drive<span>Ease</span></span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/cars" className={isActive('/cars') ? 'active' : ''} onClick={() => setMenuOpen(false)}>Cars</Link>
          <Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={() => setMenuOpen(false)}>Contact</Link>

          {user ? (
            <>
              <Link to="/my-bookings" className={isActive('/my-bookings') ? 'active' : ''} onClick={() => setMenuOpen(false)}>My Bookings</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="btn btn-sm btn-outline" onClick={() => setMenuOpen(false)}>Admin</Link>
              )}
              <Link to="/account" className="btn btn-sm btn-outline" onClick={() => setMenuOpen(false)}>
                👤 {user.name.split(' ')[0]}
              </Link>
              <button className="btn btn-sm btn-primary" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-sm btn-outline" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/signup" className="btn btn-sm btn-primary" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  );
}
