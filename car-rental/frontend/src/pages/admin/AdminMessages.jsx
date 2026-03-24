import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import './Admin.css';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get('/messages').then(res => { setMessages(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const markRead = async (id) => {
    await api.put(`/messages/${id}/read`);
    setMessages(m => m.map(x => x._id === id ? { ...x, isRead: true } : x));
  };

  const openMessage = (msg) => {
    setSelected(msg);
    if (!msg.isRead) markRead(msg._id);
  };

  const deleteMessage = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    await api.delete(`/messages/${id}`);
    setMessages(m => m.filter(x => x._id !== id));
    if (selected?._id === id) setSelected(null);
    toast.success('Message deleted');
  };

  const unread = messages.filter(m => !m.isRead).length;

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Messages {unread > 0 && <span className="badge badge-danger" style={{fontSize:'14px',marginLeft:'10px'}}>{unread} new</span>}</h1>
        <p className="text-muted">{messages.length} total messages</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1.5fr',gap:'20px',alignItems:'start'}}>
        {/* List */}
        <div className="card" style={{padding:0,overflow:'hidden'}}>
          {messages.length === 0 ? (
            <div style={{padding:'40px',textAlign:'center',color:'var(--text-muted)'}}>No messages yet</div>
          ) : messages.map(msg => (
            <div
              key={msg._id}
              onClick={() => openMessage(msg)}
              style={{
                padding:'16px 20px',
                borderBottom:'1px solid var(--border)',
                cursor:'pointer',
                background: selected?._id === msg._id ? 'var(--dark-3)' : !msg.isRead ? 'rgba(230,57,70,0.05)' : 'transparent',
                transition:'var(--transition)',
              }}
            >
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'4px'}}>
                <div style={{fontWeight: msg.isRead ? 500 : 700, fontSize:'14px'}}>{msg.name}</div>
                <div style={{fontSize:'11px',color:'var(--text-muted)',flexShrink:0,marginLeft:'8px'}}>
                  {new Date(msg.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div style={{fontSize:'13px',fontWeight: msg.isRead ? 400 : 600,color: msg.isRead?'var(--text-muted)':'var(--text)',marginBottom:'3px'}}>
                {msg.subject || 'No subject'}
              </div>
              <div style={{fontSize:'12px',color:'var(--text-muted)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
                {msg.message}
              </div>
              {!msg.isRead && <span className="badge badge-danger" style={{marginTop:'6px',fontSize:'10px'}}>NEW</span>}
            </div>
          ))}
        </div>

        {/* Detail */}
        <div className="card">
          {selected ? (
            <>
              <div style={{marginBottom:'20px'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <h3>{selected.subject || 'No Subject'}</h3>
                  <button onClick={() => deleteMessage(selected._id)} className="btn btn-sm" style={{background:'rgba(230,57,70,0.12)',color:'var(--primary)',border:'none'}}>Delete</button>
                </div>
                <div style={{marginTop:'12px',display:'flex',gap:'20px',flexWrap:'wrap'}}>
                  <div>
                    <div style={{fontSize:'11px',color:'var(--text-muted)',textTransform:'uppercase',letterSpacing:'0.5px'}}>From</div>
                    <div style={{fontWeight:600,fontSize:'14px'}}>{selected.name}</div>
                  </div>
                  <div>
                    <div style={{fontSize:'11px',color:'var(--text-muted)',textTransform:'uppercase',letterSpacing:'0.5px'}}>Email</div>
                    <div style={{fontSize:'14px'}}><a href={`mailto:${selected.email}`} style={{color:'var(--primary)'}}>{selected.email}</a></div>
                  </div>
                  <div>
                    <div style={{fontSize:'11px',color:'var(--text-muted)',textTransform:'uppercase',letterSpacing:'0.5px'}}>Date</div>
                    <div style={{fontSize:'14px'}}>{new Date(selected.createdAt).toLocaleString()}</div>
                  </div>
                </div>
              </div>
              <div style={{background:'var(--dark-3)',borderRadius:'10px',padding:'20px',lineHeight:'1.7',fontSize:'15px',whiteSpace:'pre-wrap'}}>
                {selected.message}
              </div>
              <div style={{marginTop:'16px'}}>
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`} className="btn btn-primary btn-sm">↩ Reply via Email</a>
              </div>
            </>
          ) : (
            <div style={{padding:'60px',textAlign:'center',color:'var(--text-muted)'}}>
              <div style={{fontSize:'40px',marginBottom:'12px'}}>✉️</div>
              <p>Select a message to read</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
