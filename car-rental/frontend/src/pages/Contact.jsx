import { useState } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Contact.css';

export default function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/messages', form);
      setSent(true);
      toast.success('Message sent! We\'ll get back to you soon.');
    } catch (err) {
      toast.error('Failed to send message');
    } finally { setLoading(false); }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <h1>Get In <span className="text-primary">Touch</span></h1>
          <p className="text-muted">We're here to help with any questions about your rental</p>
        </div>
      </div>
      <div className="container section">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p className="text-muted" style={{marginBottom:'28px'}}>Reach out to us through any of these channels</p>
            {[
              { icon: '📧', label: 'Email', val: 'info@driveease.com' },
              { icon: '📞', label: 'Phone', val: '+1 (555) 123-4567' },
              { icon: '📍', label: 'Address', val: '123 Main Street, New York, NY 10001' },
              { icon: '⏰', label: 'Hours', val: 'Mon–Fri: 8AM–8PM | Sat–Sun: 9AM–6PM' },
            ].map(item => (
              <div key={item.label} className="contact-item">
                <span className="contact-icon">{item.icon}</span>
                <div>
                  <div className="contact-label">{item.label}</div>
                  <div className="contact-val">{item.val}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            {sent ? (
              <div className="text-center" style={{padding:'40px 20px'}}>
                <div style={{fontSize:'56px',marginBottom:'16px'}}>✅</div>
                <h3>Message Sent!</h3>
                <p className="text-muted" style={{marginTop:'8px'}}>We'll respond to you within 24 hours.</p>
                <button className="btn btn-outline mt-3" onClick={() => { setSent(false); setForm({name:'',email:'',subject:'',message:''}); }}>Send Another</button>
              </div>
            ) : (
              <>
                <h3 className="mb-3">Send a Message</h3>
                <form onSubmit={handleSubmit}>
                  <div className="grid-2">
                    <div className="form-group">
                      <label>Your Name</label>
                      <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input type="text" name="subject" className="form-control" placeholder="How can we help?" value={form.subject} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea name="message" className="form-control" rows={5} placeholder="Tell us more..." value={form.message} onChange={handleChange} required />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Sending...' : '✉️ Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
