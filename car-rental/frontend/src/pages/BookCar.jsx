import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './BookCar.css';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600&q=80';

export default function BookCar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ pickupDate: '', returnDate: '', pickupLocation: '', notes: '' });
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get(`/cars/${id}`).then(res => { setCar(res.data); setLoading(false); })
      .catch(() => { toast.error('Car not found'); navigate('/cars'); });
  }, [id, navigate]);

  useEffect(() => {
    if (form.pickupDate && form.returnDate && car) {
      const pickup = new Date(form.pickupDate);
      const ret = new Date(form.returnDate);
      const days = Math.ceil((ret - pickup) / (1000 * 60 * 60 * 24));
      if (days > 0) setSummary({ days, total: days * car.pricePerDay });
      else setSummary(null);
    }
  }, [form.pickupDate, form.returnDate, car]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!summary || summary.days < 1) return toast.error('Please select valid dates');
    if (!form.pickupLocation) return toast.error('Please enter pickup location');
    setSubmitting(true);
    try {
      const res = await api.post('/bookings', { carId: id, ...form });
      toast.success('Booking created! Proceed to payment.');
      navigate(`/pay/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally { setSubmitting(false); }
  };

  const today = new Date().toISOString().split('T')[0];

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="book-page">
      <div className="container section">
        <h1 className="book-title">Book Your <span className="text-primary">Car</span></h1>

        <div className="book-grid">
          {/* Form */}
          <div className="book-form-wrap card">
            <h3 className="mb-3">Booking Details</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label>Pickup Date</label>
                  <input type="date" name="pickupDate" className="form-control" min={today} value={form.pickupDate} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Return Date</label>
                  <input type="date" name="returnDate" className="form-control" min={form.pickupDate || today} value={form.returnDate} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Pickup Location</label>
                <input type="text" name="pickupLocation" className="form-control" placeholder="e.g. Airport Terminal 1, Downtown Office..." value={form.pickupLocation} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Additional Notes (optional)</label>
                <textarea name="notes" className="form-control" rows={3} placeholder="Any special requests..." value={form.notes} onChange={handleChange} />
              </div>

              {summary && (
                <div className="booking-summary">
                  <div className="summary-row"><span>Duration</span><strong>{summary.days} day{summary.days > 1 ? 's' : ''}</strong></div>
                  <div className="summary-row"><span>Rate</span><strong>${car.pricePerDay}/day</strong></div>
                  <div className="summary-row total"><span>Total</span><strong className="text-primary">${summary.total}</strong></div>
                </div>
              )}

              <button type="submit" className="btn btn-primary w-100" style={{marginTop:'20px'}} disabled={submitting}>
                {submitting ? 'Creating Booking...' : '✓ Confirm Booking'}
              </button>
            </form>
          </div>

          {/* Car Info */}
          <div className="book-car-info">
            <div className="card">
              <img src={car.image || PLACEHOLDER} alt={car.name} className="book-car-img" />
              <div style={{padding:'20px'}}>
                <div className="detail-category">{car.category}</div>
                <h2 style={{fontSize:'22px',marginBottom:'10px'}}>{car.name}</h2>
                <div className="car-card-specs" style={{marginBottom:'14px'}}>
                  <span>🪑 {car.seats} seats</span>
                  <span>⚙️ {car.transmission}</span>
                  <span>⛽ {car.fuel}</span>
                </div>
                <div style={{fontSize:'24px',fontFamily:'var(--font-heading)',fontWeight:'800',color:'var(--primary)'}}>
                  ${car.pricePerDay}<span style={{fontSize:'14px',color:'var(--text-muted)',fontWeight:'400',fontFamily:'var(--font-body)'}}>/day</span>
                </div>
              </div>
            </div>
            <div className="book-notice card">
              <p>🔒 <strong>Free cancellation</strong> up to 24 hours before pickup</p>
              <p>📞 24/7 customer support included</p>
              <p>🛡️ Full insurance coverage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
