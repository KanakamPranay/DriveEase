import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './MyBookings.css';

const STATUS_COLORS = { pending: 'badge-warning', confirmed: 'badge-success', active: 'badge-info', completed: 'badge-muted', cancelled: 'badge-danger' };
const PLACEHOLDER = 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=300&q=80';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/bookings/my').then(res => { setBookings(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/cancel`);
      setBookings(b => b.map(x => x._id === id ? { ...x, status: 'cancelled' } : x));
      toast.success('Booking cancelled');
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="mybookings-page">
      <div className="container section">
        <div className="flex-between mb-3">
          <div>
            <h1>My <span className="text-primary">Bookings</span></h1>
            <p className="text-muted">{bookings.length} booking{bookings.length !== 1 ? 's' : ''} total</p>
          </div>
          <Link to="/cars" className="btn btn-primary">+ New Booking</Link>
        </div>

        {bookings.length === 0 ? (
          <div className="card text-center" style={{padding:'60px'}}>
            <div style={{fontSize:'48px',marginBottom:'16px'}}>📋</div>
            <h3>No bookings yet</h3>
            <p className="text-muted" style={{marginBottom:'20px'}}>Browse our fleet and book your first car</p>
            <Link to="/cars" className="btn btn-primary">Browse Cars</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map(b => (
              <div key={b._id} className="booking-row card">
                <img src={b.car?.image || PLACEHOLDER} alt={b.car?.name} className="booking-car-img" />
                <div className="booking-info">
                  <div className="booking-top">
                    <h3>{b.car?.name}</h3>
                    <span className={`badge ${STATUS_COLORS[b.status] || 'badge-muted'}`}>{b.status}</span>
                  </div>
                  <div className="booking-meta">
                    <span>📅 {new Date(b.pickupDate).toLocaleDateString()} → {new Date(b.returnDate).toLocaleDateString()}</span>
                    <span>📍 {b.pickupLocation}</span>
                    <span>⏱️ {b.totalDays} day{b.totalDays !== 1 ? 's' : ''}</span>
                  </div>
                </div>
                <div className="booking-price-col">
                  <div className="booking-total">${b.totalPrice}</div>
                  <span className={`badge ${b.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>{b.paymentStatus}</span>
                </div>
                <div className="booking-actions">
                  <Link to={`/bookings/${b._id}`} className="btn btn-outline btn-sm">View</Link>
                  {b.paymentStatus === 'unpaid' && b.status !== 'cancelled' && (
                    <Link to={`/pay/${b._id}`} className="btn btn-primary btn-sm">Pay</Link>
                  )}
                  {['pending','confirmed'].includes(b.status) && (
                    <button className="btn btn-ghost btn-sm" style={{color:'var(--primary)'}} onClick={() => cancelBooking(b._id)}>Cancel</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
