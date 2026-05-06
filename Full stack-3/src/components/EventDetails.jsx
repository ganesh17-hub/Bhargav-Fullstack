import React from 'react';
import { Calendar, MapPin, Tag, Landmark, Clock, Info } from 'lucide-react';

const EventDetails = ({ event }) => {
  return (
    <div className="content-card animate-reveal">
      <div style={{ marginBottom: '2.5rem' }}>
        <p className="text-sm font-bold primary" style={{ textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '0.5rem' }}>
          Annual Symposium
        </p>
        <h1 className="text-3xl font-bold" style={{ fontSize: '3rem', lineHeight: '1.1' }}>{event.name}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent)', padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 'bold' }}>
            <Info size={14} /> EXCLUSIVE ACCESS
          </div>
          <span className="text-sm muted">Registration Open until April 20th</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', paddingBottom: '2.5rem', borderBottom: '1px solid var(--border)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            <Calendar size={18} />
            <span className="text-xs font-bold" style={{ textTransform: 'uppercase' }}>Date</span>
          </div>
          <p className="text-xl font-bold">{event.date}</p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            <Clock size={18} />
            <span className="text-xs font-bold" style={{ textTransform: 'uppercase' }}>Schedule</span>
          </div>
          <p className="text-xl font-bold">{event.time}</p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            <MapPin size={18} />
            <span className="text-xs font-bold" style={{ textTransform: 'uppercase' }}>Venue</span>
          </div>
          <p className="text-xl font-bold">{event.venue}</p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            <Tag size={18} />
            <span className="text-xs font-bold" style={{ textTransform: 'uppercase' }}>Standard Price</span>
          </div>
          <p className="text-xl font-bold accent">₹{event.price}</p>
        </div>
      </div>

      <div style={{ paddingTop: '2.5rem' }}>
        <h4 className="text-sm font-bold" style={{ marginBottom: '1rem' }}>Host Information</h4>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '48px', height: '48px', background: 'var(--surface-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            <Landmark size={24} />
          </div>
          <div>
            <p className="font-bold">{event.department}</p>
            <p className="text-sm muted">Faculty of Engineering & Technology</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: 'var(--surface-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span className="text-xs muted" style={{ display: 'block', marginBottom: '0.2rem' }}>Ticket Availability</span>
          <span className="font-bold" style={{ fontSize: '1.2rem' }}>{event.availableTickets} Slots remaining</span>
        </div>
        <div style={{ width: '80px', height: '80px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
             <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--border)" strokeWidth="2" />
             <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray={`${(event.availableTickets/50)*100}, 100`} />
           </svg>
           <span style={{ position: 'absolute', fontSize: '0.8rem', fontWeight: 'bold' }}>{Math.round((event.availableTickets/50)*100)}%</span>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
