import { useState } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Account.css';

export default function Account() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('profile');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.password && form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      const payload = { name: form.name, phone: form.phone, address: form.address };
      if (form.password) payload.password = form.password;
      const res = await api.put('/auth/profile', payload);
      updateUser(res.data);
      toast.success('Profile updated!');
      setForm(f => ({ ...f, password: '', confirmPassword: '' }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="account-page">
      <div className="container section">
        <div className="account-header">
          <div className="account-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <h1>{user?.name}</h1>
            <p className="text-muted">{user?.email}</p>
            <span className={`badge ${user?.role === 'admin' ? 'badge-danger' : 'badge-info'}`}>{user?.role}</span>
          </div>
        </div>

        <div className="account-tabs">
          <button className={`tab-btn ${tab === 'profile' ? 'active' : ''}`} onClick={() => setTab('profile')}>Edit Profile</button>
          <button className={`tab-btn ${tab === 'security' ? 'active' : ''}`} onClick={() => setTab('security')}>Change Password</button>
        </div>

        <div className="account-content card">
          <form onSubmit={handleSubmit}>
            {tab === 'profile' && (
              <>
                <h3 className="mb-3">Personal Information</h3>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" className="form-control" value={user?.email} disabled style={{opacity:0.5}} />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="text" name="phone" className="form-control" placeholder="+1 555 0100" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Address</label>
                    <input type="text" name="address" className="form-control" placeholder="Your address" value={form.address} onChange={handleChange} />
                  </div>
                </div>
              </>
            )}
            {tab === 'security' && (
              <>
                <h3 className="mb-3">Change Password</h3>
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" name="password" className="form-control" placeholder="Min. 6 characters" value={form.password} onChange={handleChange} minLength={6} />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input type="password" name="confirmPassword" className="form-control" placeholder="Repeat new password" value={form.confirmPassword} onChange={handleChange} />
                </div>
              </>
            )}
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
