import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Users, 
  Trash2, 
  Search, 
  Filter, 
  RefreshCw, 
  ChevronLeft, 
  Download, 
  ShieldCheck, 
  Database, 
  Ticket, 
  IndianRupee, 
  TrendingUp,
  AlertCircle
} from 'lucide-react';

const AdminPanel = ({ onBack }) => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('');

  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:5000/api/registrations');
      if (response.data.success) {
        setRegistrations(response.data.data);
      } else {
        setError('Server returned an error');
      }
    } catch (err) {
      console.error('Failed to fetch:', err);
      setError('Could not connect to database server. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to permanently remove this registration record?')) {
      try {
        await axios.delete(`http://localhost:5000/api/registrations/${id}`);
        setRegistrations(prev => prev.filter(reg => reg.id !== id));
      } catch (err) {
        alert('Could not delete record. Ensure the backend server is running.');
      }
    }
  };

  const totals = registrations.reduce((acc, reg) => {
    acc.tickets += (Number(reg.tickets) || 0);
    acc.amount += (Number(reg.total_amount) || 0);
    return acc;
  }, { tickets: 0, amount: 0 });

  const filteredData = registrations.filter(reg => 
    (reg.name.toLowerCase().includes(searchTerm.toLowerCase()) || reg.booking_id.includes(searchTerm.toUpperCase())) &&
    (filterDept === '' || reg.department === filterDept)
  );

  return (
    <div className="animate-reveal" style={{ maxWidth: '1300px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Admin Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
        <div>
          <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'none', color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer', marginBottom: '1rem', padding: 0 }}>
            <ChevronLeft size={18} /> RETURN TO PORTAL
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px' }}>
              <ShieldCheck className="primary" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Admin Analytics</h1>
              <p className="muted" style={{ marginTop: '0.2rem' }}>Live database synchronization • Secure access</p>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <button onClick={fetchData} className="btn-icon" style={{ padding: '1rem', borderRadius: '12px', background: 'var(--surface)', border: '1px solid var(--border)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <RefreshCw size={20} className={loading ? 'animate-spin primary' : 'muted'} />
           </button>
           <button onClick={() => window.print()} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', height: '3.5rem' }}>
             <Download size={18} /> EXPORT PDF
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="content-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={24} className="primary" />
          </div>
          <div>
            <p className="text-xs muted font-bold" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Registrations</p>
            <h2 className="text-2xl font-bold">{registrations.length}</h2>
          </div>
        </div>

        <div className="content-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Ticket size={24} style={{ color: '#f59e0b' }} />
          </div>
          <div>
            <p className="text-xs muted font-bold" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tickets Booked</p>
            <h2 className="text-2xl font-bold">{totals.tickets}</h2>
          </div>
        </div>

        <div className="content-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IndianRupee size={24} style={{ color: '#10b981' }} />
          </div>
          <div>
            <p className="text-xs muted font-bold" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>System Revenue</p>
            <h2 className="text-2xl font-bold">₹{totals.amount.toLocaleString()}</h2>
          </div>
        </div>

        <div className="content-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={24} className="primary" />
          </div>
          <div>
            <p className="text-xs muted font-bold" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Average Tickets</p>
            <h2 className="text-2xl font-bold">{registrations.length ? (totals.tickets / registrations.length).toFixed(1) : 0}</h2>
          </div>
        </div>
      </div>

      {/* Control Bar */}
      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search attendees by name, email or pass ID..." 
            className="input-field" 
            style={{ paddingLeft: '3rem', height: '3.5rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div style={{ position: 'relative' }}>
          <Filter size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <select 
            className="input-field" 
            style={{ paddingLeft: '3rem', minWidth: '220px', height: '3.5rem', appearance: 'none' }}
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Tech</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="content-card" style={{ padding: '0', overflowX: 'auto', borderTop: '4px solid var(--primary)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1000px' }}>
          <thead style={{ background: 'var(--surface-muted)', borderBottom: '1px solid var(--border)' }}>
            <tr>
              {['Pass ID', 'Attendee Information', 'Department', 'Tickets', 'Total Amount', 'Created At', 'Actions'].map(header => (
                <th key={header} style={{ padding: '1.25rem 1.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" style={{ padding: '5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <RefreshCw size={32} className="animate-spin primary" style={{ margin: '0 auto 1.5rem' }} />
                  <p className="font-bold">Accessing Secure Records...</p>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="7" style={{ padding: '5rem', textAlign: 'center', color: 'var(--error)' }}>
                  <AlertCircle size={32} style={{ margin: '0 auto 1rem' }} />
                  <p className="font-bold">{error}</p>
                  <button onClick={fetchData} className="btn btn-outline" style={{ marginTop: '1rem', marginInline: 'auto' }}>Retry Connection</button>
                </td>
              </tr>
            ) : filteredData.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ padding: '5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <AlertCircle size={32} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                  <p>No verified registrations found matching your search.</p>
                </td>
              </tr>
            ) : (
              filteredData.map((reg) => (
                <tr key={reg.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontFamily: 'monospace', fontSize: '1rem' }}>{reg.booking_id}</span>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <div>
                      <p style={{ fontWeight: 'bold', fontSize: '1rem' }}>{reg.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{reg.email}</p>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontWeight: 'bold' }}>{reg.department}</span>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem', fontWeight: 'bold' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Ticket size={14} className="muted" />
                      {String(reg.tickets).padStart(2, '0')}
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem', fontWeight: 'bold', color: '#10b981' }}>₹{reg.total_amount}</td>
                  <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {new Date(reg.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <button 
                      onClick={() => handleDelete(reg.id)} 
                      style={{ 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        border: 'none', 
                        color: 'var(--error)', 
                        cursor: 'pointer', 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s'
                      }} 
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--error)';
                        e.currentTarget.style.color = 'white';
                      }} 
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                        e.currentTarget.style.color = 'var(--error)';
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="muted">
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Database size={16} className="primary" />
            <p style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>SEQUEL DATABASE CONNECTION: ACTIVE</p>
         </div>
         <p style={{ fontSize: '0.75rem' }}>Total System Records: {registrations.length} • Generated {new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  );
};

export default AdminPanel;

