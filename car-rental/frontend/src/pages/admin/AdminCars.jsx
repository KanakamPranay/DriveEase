import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import './Admin.css';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=200&q=60';
const EMPTY_FORM = { name:'', brand:'', model:'', year:'', category:'Sedan', pricePerDay:'', seats:'5', transmission:'Automatic', fuel:'Petrol', mileage:'0', description:'', image:'', available:true, features:'' };

export default function AdminCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = () => {
    api.get('/cars').then(res => { setCars(res.data); setLoading(false); });
  };

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (car) => {
    setEditing(car._id);
    setForm({ ...car, features: (car.features || []).join(', '), year: String(car.year), pricePerDay: String(car.pricePerDay), seats: String(car.seats), mileage: String(car.mileage) });
    setShowModal(true);
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, year: Number(form.year), pricePerDay: Number(form.pricePerDay), seats: Number(form.seats), mileage: Number(form.mileage), features: form.features ? form.features.split(',').map(s => s.trim()).filter(Boolean) : [] };
    try {
      if (editing) {
        const res = await api.put(`/cars/${editing}`, payload);
        setCars(c => c.map(x => x._id === editing ? res.data : x));
        toast.success('Car updated');
      } else {
        const res = await api.post('/cars', payload);
        setCars(c => [res.data, ...c]);
        toast.success('Car added');
      }
      setShowModal(false);
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this car?')) return;
    try {
      await api.delete(`/cars/${id}`);
      setCars(c => c.filter(x => x._id !== id));
      toast.success('Car deleted');
    } catch (err) { toast.error('Error deleting car'); }
  };

  const toggleAvail = async (car) => {
    const res = await api.put(`/cars/${car._id}`, { available: !car.available });
    setCars(c => c.map(x => x._id === car._id ? res.data : x));
  };

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="admin-page">
      <div className="admin-toolbar">
        <div>
          <h1 className="admin-page-header" style={{marginBottom:0}}>Cars</h1>
          <p className="text-muted">{cars.length} vehicles in fleet</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Car</button>
      </div>

      <div className="card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Car</th><th>Category</th><th>Price/Day</th><th>Fuel</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {cars.map(car => (
                <tr key={car._id}>
                  <td>
                    <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
                      <img src={car.image || PLACEHOLDER} alt={car.name} className="car-thumb" />
                      <div>
                        <div style={{fontWeight:600}}>{car.name}</div>
                        <div style={{fontSize:'12px',color:'var(--text-muted)'}}>{car.year} · {car.seats} seats</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-muted">{car.category}</span></td>
                  <td style={{fontWeight:700,color:'var(--primary)'}}>${car.pricePerDay}</td>
                  <td className="text-muted">{car.fuel}</td>
                  <td>
                    <button onClick={() => toggleAvail(car)} className={`badge ${car.available ? 'badge-success' : 'badge-danger'}`} style={{border:'none',cursor:'pointer'}}>
                      {car.available ? 'Available' : 'Rented'}
                    </button>
                  </td>
                  <td>
                    <div style={{display:'flex',gap:'8px'}}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(car)}>Edit</button>
                      <button className="btn btn-sm" style={{background:'rgba(230,57,70,0.15)',color:'var(--primary)',border:'none'}} onClick={() => handleDelete(car._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <h3>{editing ? 'Edit Car' : 'Add New Car'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group"><label>Car Name</label><input name="name" className="form-control" value={form.name} onChange={handleChange} required /></div>
                <div className="form-group"><label>Brand</label><input name="brand" className="form-control" value={form.brand} onChange={handleChange} required /></div>
                <div className="form-group"><label>Model</label><input name="model" className="form-control" value={form.model} onChange={handleChange} required /></div>
                <div className="form-group"><label>Year</label><input type="number" name="year" className="form-control" value={form.year} onChange={handleChange} required /></div>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" className="form-control" value={form.category} onChange={handleChange}>
                    {['Economy','Sedan','SUV','Luxury','Van','Sports'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Price Per Day ($)</label><input type="number" name="pricePerDay" className="form-control" value={form.pricePerDay} onChange={handleChange} required /></div>
                <div className="form-group"><label>Seats</label><input type="number" name="seats" className="form-control" value={form.seats} onChange={handleChange} /></div>
                <div className="form-group">
                  <label>Transmission</label>
                  <select name="transmission" className="form-control" value={form.transmission} onChange={handleChange}>
                    <option>Automatic</option><option>Manual</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Fuel</label>
                  <select name="fuel" className="form-control" value={form.fuel} onChange={handleChange}>
                    {['Petrol','Diesel','Electric','Hybrid'].map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Mileage (km)</label><input type="number" name="mileage" className="form-control" value={form.mileage} onChange={handleChange} /></div>
              </div>
              <div className="form-group"><label>Image URL</label><input name="image" className="form-control" placeholder="https://..." value={form.image} onChange={handleChange} /></div>
              <div className="form-group"><label>Features (comma separated)</label><input name="features" className="form-control" placeholder="AC, GPS, Bluetooth" value={form.features} onChange={handleChange} /></div>
              <div className="form-group"><label>Description</label><textarea name="description" className="form-control" rows={3} value={form.description} onChange={handleChange} /></div>
              <div className="form-group" style={{display:'flex',alignItems:'center',gap:'10px'}}>
                <input type="checkbox" name="available" id="avail" checked={form.available} onChange={handleChange} style={{accentColor:'var(--primary)',width:'16px',height:'16px'}} />
                <label htmlFor="avail" style={{margin:0,cursor:'pointer'}}>Available for rent</label>
              </div>
              <div style={{display:'flex',gap:'12px',marginTop:'8px'}}>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update Car' : 'Add Car'}</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
