import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import './Admin.css';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/admin/users').then(res => { setUsers(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(u => u.filter(x => x._id !== id));
      toast.success('User deleted');
    } catch { toast.error('Delete failed'); }
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="admin-page">
      <div className="admin-toolbar">
        <div>
          <h1 style={{fontSize:'28px',marginBottom:'4px'}}>Users</h1>
          <p className="text-muted">{users.length} registered users</p>
        </div>
        <input
          type="text"
          className="form-control"
          placeholder="🔍 Search users..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{width:'260px'}}
        />
      </div>

      <div className="card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>User</th><th>Email</th><th>Phone</th><th>Address</th><th>Joined</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
                      <div style={{width:'36px',height:'36px',borderRadius:'50%',background:'var(--primary)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,flexShrink:0}}>
                        {u.name[0].toUpperCase()}
                      </div>
                      <div style={{fontWeight:600,fontSize:'14px'}}>{u.name}</div>
                    </div>
                  </td>
                  <td style={{fontSize:'13px',color:'var(--text-muted)'}}>{u.email}</td>
                  <td style={{fontSize:'13px',color:'var(--text-muted)'}}>{u.phone || '—'}</td>
                  <td style={{fontSize:'13px',color:'var(--text-muted)',maxWidth:'160px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{u.address || '—'}</td>
                  <td style={{fontSize:'12px',color:'var(--text-muted)'}}>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn btn-sm"
                      style={{background:'rgba(230,57,70,0.12)',color:'var(--primary)',border:'none'}}
                      onClick={() => handleDelete(u._id)}
                    >Delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{textAlign:'center',padding:'40px',color:'var(--text-muted)'}}>No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
