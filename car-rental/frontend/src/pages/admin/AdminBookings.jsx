import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import './Admin.css';

const STATUS_COLORS = { pending:'badge-warning', confirmed:'badge-success', active:'badge-info', completed:'badge-muted', cancelled:'badge-danger' };
const STATUSES = ['pending','confirmed','active','completed','cancelled'];

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/bookings').then(res => { setBookings(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await api.put(`/bookings/${id}/status`, { status });
      setBookings(b => b.map(x => x._id === id ? res.data : x));
      toast.success('Status updated');
    } catch { toast.error('Update failed'); }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="admin-page">
      <div className="admin-toolbar">
        <div>
          <h1 style={{fontSize:'28px',marginBottom:'4px'}}>Bookings</h1>
          <p className="text-muted">{bookings.length} total bookings</p>
        </div>
        <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
          {['all',...STATUSES].map(s => (
            <button key={s} onClick={() => setFilter(s)} className={`cat-btn ${filter===s?'active':''}`} style={{padding:'6px 14px',fontSize:'12px'}}>
              {s.charAt(0).toUpperCase()+s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>ID</th><th>Customer</th><th>Car</th><th>Dates</th><th>Total</th><th>Payment</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b._id}>
                  <td style={{fontSize:'12px',color:'var(--text-muted)',fontFamily:'monospace'}}>#{b._id.slice(-6).toUpperCase()}</td>
                  <td>
                    <div style={{fontWeight:600,fontSize:'13px'}}>{b.user?.name}</div>
                    <div style={{fontSize:'11px',color:'var(--text-muted)'}}>{b.user?.email}</div>
                  </td>
                  <td style={{fontSize:'13px',fontWeight:500}}>{b.car?.name}</td>
                  <td>
                    <div style={{fontSize:'12px'}}>{new Date(b.pickupDate).toLocaleDateString()}</div>
                    <div style={{fontSize:'11px',color:'var(--text-muted)'}}>→ {new Date(b.returnDate).toLocaleDateString()}</div>
                    <div style={{fontSize:'11px',color:'var(--text-muted)'}}>{b.totalDays}d</div>
                  </td>
                  <td style={{fontWeight:700,color:'var(--primary)'}}>${b.totalPrice}</td>
                  <td><span className={`badge ${b.paymentStatus==='paid'?'badge-success':'badge-warning'}`}>{b.paymentStatus}</span></td>
                  <td><span className={`badge ${STATUS_COLORS[b.status]}`}>{b.status}</span></td>
                  <td>
                    <select
                      className="form-control"
                      style={{padding:'5px 10px',fontSize:'12px',width:'130px'}}
                      value={b.status}
                      onChange={e => updateStatus(b._id, e.target.value)}
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{textAlign:'center',padding:'40px',color:'var(--text-muted)'}}>No bookings found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
