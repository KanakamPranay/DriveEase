import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import CarCard from '../components/common/CarCard';
import './Home.css';

export default function Home() {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/cars?available=true').then(res => {
      setFeaturedCars(res.data.slice(0, 6));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-tag">Premium Car Rental</span>
            <h1>Drive Your<br /><span>Dream Car</span><br />Today</h1>
            <p>Choose from our curated fleet of premium vehicles. Flexible rentals, competitive prices, zero hassle.</p>
            <div className="hero-actions">
              <Link to="/cars" className="btn btn-primary">Browse All Cars</Link>
              <Link to="/signup" className="btn btn-outline">Get Started Free</Link>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-card"><div className="stat-num">200+</div><div className="stat-label">Vehicles</div></div>
            <div className="stat-card"><div className="stat-num">5K+</div><div className="stat-label">Happy Clients</div></div>
            <div className="stat-card"><div className="stat-num">50+</div><div className="stat-label">Locations</div></div>
            <div className="stat-card"><div className="stat-num">24/7</div><div className="stat-label">Support</div></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Why Choose <span className="text-primary">DriveEase</span>?</h2>
            <p className="text-muted">Everything you need for the perfect rental experience</p>
          </div>
          <div className="grid-4 mt-3">
            {[
              { icon: '🚀', title: 'Instant Booking', desc: 'Book your car in minutes with our streamlined process' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive daily rates with no hidden fees' },
              { icon: '🛡️', title: 'Fully Insured', desc: 'All vehicles covered with comprehensive insurance' },
              { icon: '📞', title: '24/7 Support', desc: 'Round-the-clock customer support wherever you are' },
            ].map((f) => (
              <div key={f.title} className="feature-card card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p className="text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="section">
        <div className="container">
          <div className="flex-between mb-3">
            <div>
              <h2>Featured <span className="text-primary">Vehicles</span></h2>
              <p className="text-muted">Handpicked cars ready for your next adventure</p>
            </div>
            <Link to="/cars" className="btn btn-outline">View All →</Link>
          </div>
          {loading ? (
            <div className="page-loader"><div className="spinner" /></div>
          ) : (
            <div className="grid-3">
              {featuredCars.map((car) => <CarCard key={car._id} car={car} />)}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card card text-center">
            <h2>Ready for Your Next Adventure?</h2>
            <p className="text-muted">Sign up today and get your first rental at a special rate.</p>
            <div className="flex-center gap-2 mt-3">
              <Link to="/signup" className="btn btn-primary">Create Free Account</Link>
              <Link to="/cars" className="btn btn-outline">Browse Cars</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
