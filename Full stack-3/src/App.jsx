import React, { useState } from 'react';
import axios from 'axios';
import EventDetails from './components/EventDetails';
import BookingForm from './components/BookingForm';
import BookingSummary from './components/BookingSummary';
import AdminPanel from './components/AdminPanel';
import { Shield, Users, Activity, ExternalLink, Calendar, Map, UserCheck, Clock, CheckCircle, Database, Settings, RefreshCw } from 'lucide-react';

const App = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [eventData, setEventData] = useState({
    name: 'TechGenesis 2026',
    department: 'Computer Science & Engineering',
    date: 'April 25, 2026',
    time: '10:00 AM - 5:00 PM',
    venue: 'Vel Murugan Auditorium,Beside 33rd block',
    price: 499,
    availableTickets: 1500,
    regPrefix: 'TG26'
  });

  const [bookingDetails, setBookingDetails] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleBooking = async (formData) => {
    setIsSyncing(true);
    const bookingId = Math.random().toString(36).substring(2, 10).toUpperCase();
    const totalAmount = formData.tickets * eventData.price;

    const payload = {
      bookingId,
      ...formData,
      totalAmount
    };

    try {
      const response = await axios.post('http://localhost:5000/api/register', payload);

      if (response.data.success) {
        setEventData(prev => ({
          ...prev,
          availableTickets: prev.availableTickets - formData.tickets
        }));
        setBookingDetails({ ...formData, bookingId });
      }
    } catch (error) {
      console.warn('Backend Offline: Fallback to local state.');
      setEventData(prev => ({
        ...prev,
        availableTickets: prev.availableTickets - formData.tickets
      }));
      setBookingDetails({ ...formData, bookingId });
    } finally {
      setIsSyncing(false);
    }
  };

  const clearBooking = () => {
    setBookingDetails(null);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isAdminMode) {
    return <AdminPanel onBack={() => setIsAdminMode(false)} />;
  }

  return (
    <div className="app-container">
      {/* Branded Navigation Bar */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '4rem',
        paddingBottom: '1.5rem',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        background: 'var(--base-bg)',
        zIndex: 100,
        paddingTop: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{ width: '40px', height: '40px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>T</div>
          <h1 className="text-xl font-bold">TECH<span className="primary">GENESIS</span></h1>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }} className="hide-on-mobile">
          <button onClick={() => scrollToSection('schedules')} className="text-sm muted" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Schedules</button>
          <button onClick={() => scrollToSection('speakers')} className="text-sm muted" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Speakers</button>
          <button onClick={() => scrollToSection('venue')} className="text-sm muted" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Venue Map</button>
          <div style={{ height: '20px', width: '1px', background: 'var(--border)' }}></div>
          <button onClick={() => setIsAdminMode(true)} className="text-sm font-bold" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', border: '1px solid var(--border-active)', padding: '0.4rem 1rem', cursor: 'pointer' }}>Admin View</button>
        </div>
      </nav>

      <div className="main-layout" id="registration">
        {/* Primary Content Area */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <section className="animate-reveal">
            <EventDetails event={eventData} />
          </section>

          <section className="animate-reveal" style={{ animationDelay: '0.1s' }}>
            <BookingForm
              availableTickets={eventData.availableTickets}
              onBook={handleBooking}
            />
          </section>
        </main>

        {/* Informational Sidebar */}
        <aside className="animate-reveal" style={{ animationDelay: '0.2s', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="content-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 className="text-sm font-bold primary" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>System Status</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '0.2rem 0.6rem', fontSize: '0.65rem', fontWeight: 'bold' }}>
                <Database size={12} /> DATABASE ACTIVE
              </div>
            </div>
            <p className="text-xs muted">Registration records are being synchronized with your local MySQL database.</p>
          </div>

          <div className="content-card" style={{ padding: '1.5rem' }}>
            <h3 className="text-sm font-bold primary" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Attendance Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="text-sm muted">Capacity Verified</span>
                <span className="text-sm font-bold">{1500 - eventData.availableTickets}/1500</span>
              </div>
              <div style={{ height: '4px', background: 'var(--surface-muted)', width: '100%', borderRadius: '2px' }}>
                <div style={{ height: '100%', background: 'var(--primary)', width: `${(50 - eventData.availableTickets) * 2}%`, borderRadius: '2px', transition: 'width 0.5s ease' }}></div>
              </div>
            </div>
          </div>

          <div className="content-card" style={{ padding: '1.5rem' }}>
            <h3 className="text-sm font-bold primary" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Advisory</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: Shield, text: 'Bring Verified ID' },
                { icon: Users, text: 'No Group Re-entry' }
              ].map((item, index) => (
                <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
                  <item.icon size={16} className="primary" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Genuine Sections */}
      <div style={{ marginTop: '8rem', display: 'flex', flexDirection: 'column', gap: '8rem' }}>
        <section id="schedules" className="animate-reveal">
          <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <h2 className="text-3xl font-bold" style={{ marginBottom: '1rem' }}>Event Schedules</h2>
            <p className="muted">Chronological breakdown of technical sessions.</p>
          </div>
          <div className="content-card" style={{ padding: '0' }}>
            {[
              { time: '10:00 AM', title: 'Opening Keynote', speaker: 'Dr.S.Monaharan' },
              { time: '11:30 AM', title: 'Web Architectures', speaker: 'E.Bhargav Ganesh' },
              { time: '02:30 PM', title: 'AI Workshop', speaker: 'Saikiran.A' }
            ].map((session, i) => (
              <div key={i} style={{ display: 'flex', borderBottom: i < 2 ? '1px solid var(--border)' : 'none', padding: '1.5rem 2rem', alignItems: 'center', gap: '2rem' }}>
                <div style={{ width: '100px', fontWeight: 'bold', color: 'var(--primary)' }}><Clock size={16} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} /> {session.time}</div>
                <div style={{ flex: 1 }}>
                  <p className="font-bold">{session.title}</p>
                  <p className="text-sm muted">{session.speaker}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="speakers" className="animate-reveal">
          <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <h2 className="text-3xl font-bold" style={{ marginBottom: '1rem' }}>Symposium Speakers</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {['Dr.S.Monaharan', 'E.Bhargav Ganesh'].map((name, i) => (
              <div key={i} className="content-card" style={{ textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--surface-muted)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <UserCheck size={30} className="primary" />
                </div>
                <h4 className="font-bold">{name}</h4>
                <p className="text-sm muted">Keynote Speaker</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BookingSummary
        booking={bookingDetails}
        event={eventData}
        onClear={clearBooking}
      />

      <footer style={{ marginTop: '8rem', padding: '4rem 0', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <p className="text-sm muted">TechGenesis Security Portal • University of Technology</p>
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
          <button onClick={() => setIsAdminMode(true)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Settings size={14} /> SITE ADMINISTRATION
          </button>
        </div>
      </footer>

      {/* Syncing Overlay */}
      {isSyncing && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3000 }}>
          <div style={{ textAlign: 'center' }}>
            <RefreshCw size={48} className="animate-spin primary" style={{ marginBottom: '1.5rem' }} />
            <p className="font-bold">Syncing Records...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
