import React, { useState } from 'react';
import { User, Mail, Building, Ticket, AlertCircle, RotateCcw, ArrowRight } from 'lucide-react';

const BookingForm = ({ availableTickets, onBook }) => {
  const initialState = {
    name: '',
    email: '',
    department: '',
    tickets: 1
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your full legal name';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required for ticket delivery';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid university email address';
    }

    if (!formData.department) newErrors.department = 'Selection of department is required';
    
    if (formData.tickets <= 0) {
      newErrors.tickets = 'Quantity must be greater than zero';
    } else if (formData.tickets > availableTickets) {
      newErrors.tickets = `Insufficient capacity. Only ${availableTickets} slots available.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onBook(formData);
    }
  };

  const handleReset = () => {
    setFormData(initialState);
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'tickets' ? parseInt(value) || 0 : value
    }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="content-card animate-reveal" style={{ border: '1px solid var(--border)', borderTop: '4px solid var(--primary)' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 className="text-2xl font-bold">Secure Your Seat</h2>
        <p className="text-sm muted">Complete the registration form below. Tickets will be sent to your provided email address.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <label className="text-xs font-bold muted" style={{ display: 'block', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Full Legal Name</label>
          <div style={{ position: 'relative' }}>
             <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
             <input
               type="text"
               name="name"
               placeholder="Enter your name as per University records"
               className="input-field"
               style={{ paddingLeft: '2.5rem', borderColor: errors.name ? 'var(--error)' : 'var(--border)' }}
               value={formData.name}
               onChange={handleChange}
             />
          </div>
          {errors.name && <p className="text-xs error" style={{ marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><AlertCircle size={12} /> {errors.name}</p>}
        </div>

        <div>
          <label className="text-xs font-bold muted" style={{ display: 'block', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Institutional Email Address</label>
          <div style={{ position: 'relative' }}>
             <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
             <input
               type="email"
               name="email"
               placeholder="student@university.edu"
               className="input-field"
               style={{ paddingLeft: '2.5rem', borderColor: errors.email ? 'var(--error)' : 'var(--border)' }}
               value={formData.email}
               onChange={handleChange}
             />
          </div>
          {errors.email && <p className="text-xs error" style={{ marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><AlertCircle size={12} /> {errors.email}</p>}
        </div>

        <div>
          <label className="text-xs font-bold muted" style={{ display: 'block', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Academic Department</label>
          <div style={{ position: 'relative' }}>
             <Building size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
             <select
               name="department"
               className="input-field"
               style={{ paddingLeft: '2.5rem', borderColor: errors.department ? 'var(--error)' : 'var(--border)', appearance: 'none' }}
               value={formData.department}
               onChange={handleChange}
             >
               <option value="">Select Department...</option>
               <option value="Computer Science">Computer Science & Eng.</option>
               <option value="Information Technology">Information Tech.</option>
               <option value="Electronics">Electronics & Comm.</option>
               <option value="Mechanical">Mechanical Eng.</option>
               <option value="Faculty">Faculty / Staff</option>
             </select>
          </div>
          {errors.department && <p className="text-xs error" style={{ marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><AlertCircle size={12} /> {errors.department}</p>}
        </div>

        <div style={{ background: 'var(--surface-muted)', padding: '1.25rem', border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <label className="text-xs font-bold muted" style={{ textTransform: 'uppercase' }}>Ticket Quantity</label>
            <span className="text-sm font-bold primary">{formData.tickets} Ticket(s)</span>
          </div>
          <input
            type="range"
            name="tickets"
            min="1"
            max={Math.min(5, availableTickets)}
            style={{ width: '100%', accentColor: 'var(--primary)', height: '4px', cursor: 'pointer' }}
            value={formData.tickets}
            onChange={handleChange}
            disabled={availableTickets === 0}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
            <span className="text-xs muted">Min 1</span>
            <span className="text-xs muted">Max 5</span>
          </div>
          {errors.tickets && <p className="text-xs error" style={{ marginTop: '0.8rem' }}>{errors.tickets}</p>}
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ flex: 1 }}
            disabled={availableTickets === 0}
          >
            {availableTickets === 0 ? 'Capacity Reached' : 'Book'}
            <ArrowRight size={18} />
          </button>
          <button 
            type="button" 
            onClick={handleReset} 
            className="btn btn-outline"
            title="Clear Form"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
