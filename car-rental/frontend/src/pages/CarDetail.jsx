import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import './CarDetail.css';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=80';

export default function CarDetail() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/cars/${id}`).then(res => { setCar(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!car) return <div className="container section"><div className="card text-center"><h3>Car not found</h3></div></div>;

  return (
    <div className="car-detail-page">
      <div className="container section">
        <Link to="/cars" className="back-link">← Back to Cars</Link>
        <div className="car-detail-grid">
          {/* Left: Image */}
          <div className="car-detail-image-wrap">
            <img src={car.image || PLACEHOLDER} alt={car.name} className="car-detail-image" />
            <span className={`detail-badge ${car.available ? 'available' : 'unavailable'}`}>
              {car.available ? '✓ Available' : '✗ Not Available'}
            </span>
          </div>

          {/* Right: Info */}
          <div className="car-detail-info">
            <div className="detail-category">{car.category}</div>
            <h1 className="detail-name">{car.name}</h1>
            <div className="detail-price">
              <span className="big-price">${car.pricePerDay}</span>
              <span className="text-muted"> / day</span>
            </div>

            <p className="detail-desc text-muted">{car.description}</p>

            <div className="detail-specs card">
              <h4>Specifications</h4>
              <div className="specs-grid">
                <div className="spec-item"><span className="spec-icon">🏷️</span><div><div className="spec-label">Brand</div><div className="spec-val">{car.brand}</div></div></div>
                <div className="spec-item"><span className="spec-icon">📅</span><div><div className="spec-label">Year</div><div className="spec-val">{car.year}</div></div></div>
                <div className="spec-item"><span className="spec-icon">🪑</span><div><div className="spec-label">Seats</div><div className="spec-val">{car.seats}</div></div></div>
                <div className="spec-item"><span className="spec-icon">⚙️</span><div><div className="spec-label">Transmission</div><div className="spec-val">{car.transmission}</div></div></div>
                <div className="spec-item"><span className="spec-icon">⛽</span><div><div className="spec-label">Fuel</div><div className="spec-val">{car.fuel}</div></div></div>
                <div className="spec-item"><span className="spec-icon">🔢</span><div><div className="spec-label">Mileage</div><div className="spec-val">{car.mileage.toLocaleString()} km</div></div></div>
              </div>
            </div>

            {car.features && car.features.length > 0 && (
              <div className="detail-features">
                <h4>Features</h4>
                <div className="features-list">
                  {car.features.map(f => <span key={f} className="feature-tag">{f}</span>)}
                </div>
              </div>
            )}

            <div className="detail-actions">
              {car.available ? (
                <Link to={`/book/${car._id}`} className="btn btn-primary" style={{fontSize:'16px',padding:'14px 36px'}}>
                  🚗 Book This Car
                </Link>
              ) : (
                <button className="btn btn-outline" disabled>Currently Unavailable</button>
              )}
              <Link to="/cars" className="btn btn-outline">View Other Cars</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
