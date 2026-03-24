import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';

const STATUS_COLORS = { pending: 'badge-warning', confirmed: 'badge-success', active: 'badge-info', completed: 'badge-muted', cancelled: 'badge-danger' };
const PLACEHOLDER = 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600&q=80';

export default function BookingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/bookings/${id}`).then(res => { setBooking(res.data); setLoading(false); })
      .catch(() => { toast.error('Booking not found'); navigate('/my-bookings'); });
  }, [id, navigate]);

  const handleCancel = async () => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/cancel`);
      setBooking(b => ({ ...b, status: 'cancelled' }));
      toast.success('Booking cancelled');
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!booking) return null;

  const car = booking.car;

  return (
    <div className="container section">
      <Link to="/my-bookings" className="back-link">← Back to My Bookings</Link>
      <div className="car-detail-grid" style={{marginTop:'24px'}}>
        <div>
          <img src={car?.image || PLACEHOLDER} alt={car?.name} style={{width:'100%',height:'280px',objectFit:'cover',borderRadius:'var(--radius)',marginBottom:'16px'}} />
          <div className="card">
            <h3 style={{marginBottom:'16px'}}>{car?.name}</h3>
            <div className="car-card-specs">
              <span>🪑 {car?.seats} seats</span>
              <span>⚙️ {car?.transmission}</span>
              <span>⛽ {car?.fuel}</span>
            </div>
          </div>
        </div>

        <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
          <div className="card">
            <div className="flex-between mb-3">
              <h3>Booking #{booking._id.slice(-8).toUpperCase()}</h3>
              <span className={`badge ${STATUS_COLORS[booking.status]}`}>{booking.status}</span>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px'}}>
              {[
                ['Pickup Date', new Date(booking.pickupDate).toLocaleDateString()],
                ['Return Date', new Date(booking.returnDate).toLocaleDateString()],
                ['Duration', `${booking.totalDays} days`],
                ['Pickup Location', booking.pickupLocation],
                ['Daily Rate', `$${car?.pricePerDay}`],
                ['Total Price', `$${booking.totalPrice}`],
              ].map(([label, val]) => (
                <div key={label}>
                  <div style={{fontSize:'11px',color:'var(--text-muted)',textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:'4px'}}>{label}</div>
                  <div style={{fontWeight:'600'}}>{val}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h4 style={{marginBottom:'14px'}}>Payment</h4>
            <div className="flex-between">
              <div>
                <div style={{fontSize:'13px',color:'var(--text-muted)'}}>Status</div>
                <span className={`badge ${booking.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>{booking.paymentStatus}</span>
              </div>
              <div style={{textAlign:'right'}}>
                <div style={{fontSize:'13px',color:'var(--text-muted)'}}>Total Due</div>
                <div style={{fontFamily:'var(--font-heading)',fontSize:'28px',fontWeight:'800',color:'var(--primary)'}}>${booking.totalPrice}</div>
              </div>
            </div>
          </div>

          <div style={{display:'flex',gap:'12px',flexWrap:'wrap'}}>
            {booking.paymentStatus === 'unpaid' && booking.status !== 'cancelled' && (
              <Link to={`/pay/${booking._id}`} className="btn btn-primary">💳 Pay Now</Link>
            )}
            {['pending', 'confirmed'].includes(booking.status) && (
              <button className="btn btn-outline" style={{color:'var(--primary)',borderColor:'var(--primary)'}} onClick={handleCancel}>Cancel Booking</button>
            )}
            <Link to="/my-bookings" className="btn btn-outline">My Bookings</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
