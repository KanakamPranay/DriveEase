import { Link } from 'react-router-dom';
import './CarCard.css';

const FALLBACK = 'https://placehold.co/600x400/1e1e1e/e63946?text=Car+Image';

export default function CarCard({ car }) {
  const handleImgError = (e) => {
    e.target.onerror = null;
    e.target.src = FALLBACK;
  };

  return (
    <div className="car-card">
      <div className="car-card-image">
        <img
          src={car.image || FALLBACK}
          alt={car.name}
          onError={handleImgError}
        />
        <span className={`car-card-badge ${car.available ? 'available' : 'unavailable'}`}>
          {car.available ? 'Available' : 'Rented'}
        </span>
        <span className="car-card-category">{car.category}</span>
      </div>
      <div className="car-card-body">
        <h3 className="car-card-name">{car.name}</h3>
        <div className="car-card-specs">
          <span>🪑 {car.seats} seats</span>
          <span>⚙️ {car.transmission}</span>
          <span>⛽ {car.fuel}</span>
        </div>
        <div className="car-card-footer">
          <div className="car-card-price">
            <span className="price-amount">₹{car.pricePerDay}</span>
            <span className="price-label">/day</span>
          </div>
          <div className="car-card-actions">
            <Link to={`/cars/${car._id}`} className="btn btn-outline btn-sm">Details</Link>
            {car.available && (
              <Link to={`/book/${car._id}`} className="btn btn-primary btn-sm">Book Now</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}