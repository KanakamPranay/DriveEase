import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">🚗 Drive<span>Ease</span></div>
            <p>Premium car rental service. Explore the road on your terms with our wide selection of vehicles.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/cars">Browse Cars</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
          <div className="footer-links">
            <h4>Account</h4>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
            <Link to="/my-bookings">My Bookings</Link>
          </div>
          <div className="footer-links">
            <h4>Contact</h4>
            <span>📧 info@driveease.com</span>
            <span>📞 +1 (555) 123-4567</span>
            <span>📍 123 Main Street, NY</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} DriveEase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
