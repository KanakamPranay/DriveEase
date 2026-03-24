import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './Pay.css';

export default function Pay() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [method, setMethod] = useState('card');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });

  useEffect(() => {
    api.get(`/bookings/${id}`).then(res => {
      if (res.data.paymentStatus === 'paid') { toast.info('Already paid'); navigate('/my-bookings'); return; }
      setBooking(res.data); setLoading(false);
    }).catch(() => { toast.error('Booking not found'); navigate('/my-bookings'); });
  }, [id, navigate]);

  const handlePay = async e => {
    e.preventDefault();
    setProcessing(true);
    // Simulate payment processing
    await new Promise(r => setTimeout(r, 1500));
    try {
      await api.put(`/bookings/${id}/pay`, { paymentMethod: method });
      toast.success('Payment successful! 🎉');
      navigate('/my-bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed');
    } finally { setProcessing(false); }
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!booking) return null;

  return (
    <div className="pay-page">
      <div className="container section">
        <h1 className="pay-title">Complete <span className="text-primary">Payment</span></h1>
        <div className="pay-grid">
          {/* Payment Form */}
          <div className="card">
            <h3 className="mb-3">Payment Method</h3>
            <div className="method-tabs">
              {[['card','💳 Credit Card'],['cash','💵 Cash on Pickup'],['transfer','🏦 Bank Transfer']].map(([v,l]) => (
                <button key={v} className={`method-btn ${method === v ? 'active' : ''}`} onClick={() => setMethod(v)} type="button">{l}</button>
              ))}
            </div>

            <form onSubmit={handlePay}>
              {method === 'card' && (
                <div className="card-form">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input className="form-control" placeholder="1234 5678 9012 3456" maxLength={19}
                      value={card.number} onChange={e => setCard({...card, number: e.target.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim()})} required />
                  </div>
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input className="form-control" placeholder="John Doe" value={card.name} onChange={e => setCard({...card, name: e.target.value})} required />
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input className="form-control" placeholder="MM/YY" maxLength={5}
                        value={card.expiry} onChange={e => setCard({...card, expiry: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input className="form-control" placeholder="123" maxLength={4}
                        value={card.cvv} onChange={e => setCard({...card, cvv: e.target.value.replace(/\D/g,'')})} required />
                    </div>
                  </div>
                </div>
              )}
              {method === 'cash' && (
                <div className="pay-notice">
                  <p>💵 Pay in cash when you pick up your car.</p>
                  <p>Please bring the exact amount of <strong>${booking.totalPrice}</strong>.</p>
                </div>
              )}
              {method === 'transfer' && (
                <div className="pay-notice">
                  <p>🏦 Transfer to: <strong>IBAN: US123456789</strong></p>
                  <p>Reference: <strong>BK-{booking._id.slice(-8).toUpperCase()}</strong></p>
                  <p>Amount: <strong>${booking.totalPrice}</strong></p>
                </div>
              )}
              <button type="submit" className="btn btn-primary w-100" style={{marginTop:'20px',fontSize:'16px',padding:'15px'}} disabled={processing}>
                {processing ? '⏳ Processing...' : `Pay $${booking.totalPrice}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
            <div className="card">
              <h3 className="mb-3">Order Summary</h3>
              <div className="order-row"><span>Car</span><strong>{booking.car?.name}</strong></div>
              <div className="order-row"><span>Pickup</span><strong>{new Date(booking.pickupDate).toLocaleDateString()}</strong></div>
              <div className="order-row"><span>Return</span><strong>{new Date(booking.returnDate).toLocaleDateString()}</strong></div>
              <div className="order-row"><span>Duration</span><strong>{booking.totalDays} days</strong></div>
              <div className="order-row"><span>Rate</span><strong>${booking.car?.pricePerDay}/day</strong></div>
              <div className="order-row order-total">
                <span>Total</span>
                <strong className="text-primary" style={{fontSize:'24px',fontFamily:'var(--font-heading)'}}>${booking.totalPrice}</strong>
              </div>
            </div>
            <div className="card pay-security">
              <p>🔒 Your payment is secured with SSL encryption</p>
              <p>✅ Free cancellation up to 24h before pickup</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
