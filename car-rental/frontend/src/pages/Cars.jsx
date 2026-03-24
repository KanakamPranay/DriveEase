import { useState, useEffect } from 'react';
import api from '../utils/api';
import CarCard from '../components/common/CarCard';
import './Cars.css';

const CATEGORIES = ['All', 'Economy', 'Sedan', 'SUV', 'Luxury', 'Van', 'Sports'];

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    api.get('/cars').then(res => {
      setCars(res.data);
      setFiltered(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...cars];
    if (search) result = result.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.brand.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') result = result.filter(c => c.category === category);
    if (availableOnly) result = result.filter(c => c.available);
    if (sortBy === 'price-asc') result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sortBy === 'price-desc') result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    setFiltered(result);
  }, [search, category, availableOnly, sortBy, cars]);

  return (
    <div className="cars-page">
      <div className="cars-hero">
        <div className="container">
          <h1>Our <span className="text-primary">Fleet</span></h1>
          <p className="text-muted">Find the perfect vehicle for every occasion</p>
        </div>
      </div>

      <div className="container section">
        {/* Filters */}
        <div className="filters-bar card mb-3">
          <input
            type="text"
            className="form-control filter-search"
            placeholder="🔍 Search by name or brand..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="filter-categories">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`cat-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >{cat}</button>
            ))}
          </div>
          <div className="filter-right">
            <label className="toggle-label">
              <input type="checkbox" checked={availableOnly} onChange={e => setAvailableOnly(e.target.checked)} />
              Available only
            </label>
            <select className="form-control" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{width:'auto'}}>
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="results-info text-muted mb-2">
          Showing <strong>{filtered.length}</strong> vehicles
        </div>

        {loading ? (
          <div className="page-loader"><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state card text-center">
            <div style={{fontSize:'48px',marginBottom:'16px'}}>🚗</div>
            <h3>No cars found</h3>
            <p className="text-muted">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map(car => <CarCard key={car._id} car={car} />)}
          </div>
        )}
      </div>
    </div>
  );
}
