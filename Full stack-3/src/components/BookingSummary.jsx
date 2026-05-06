import React, { useRef, useState } from 'react';
import { CheckCircle, Download, X, ShieldCheck, PlusCircle, CreditCard, ArrowRight, Shield } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import * as htmlToImage from 'html-to-image';
import download from 'downloadjs';

const BookingSummary = ({ booking, event, onClear }) => {
  const [isPaid, setIsPaid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const ticketRef = useRef(null);
  
  if (!booking) return null;

  const totalAmount = booking.tickets * event.price;
  const bookingId = booking.bookingId;

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsPaid(true);
      setIsProcessing(false);
    }, 2000);
  };

  // UPI Payment Link (Simulated)
  const paymentLink = `upi://pay?pa=techgenesis@bank&pn=TechGenesis&am=${totalAmount}&cu=INR&tn=Reg_${bookingId}`;

  const qrData = JSON.stringify({
    id: bookingId,
    name: booking.name,
    event: event.name,
    qty: booking.tickets,
    issued: new Date().toLocaleDateString()
  });

  const handleDownloadImage = async () => {
    if (ticketRef.current === null) return;
    
    try {
      const dataUrl = await htmlToImage.toPng(ticketRef.current, {
        cacheBust: true,
        backgroundColor: '#ffffff',
        style: {
          borderRadius: '0'
        }
      });
      download(dataUrl, `Pass_${bookingId}.png`);
    } catch (error) {
      console.error('oops, something went wrong!', error);
      alert('Unable to generate image.');
    }
  };

  return (
    <div style={{ 
      position: 'fixed', 
      inset: 0, 
      zIndex: 2000, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '2rem 1rem', 
      background: 'rgba(0,0,0,0.95)', 
      backdropFilter: 'blur(12px)', 
      pointerEvents: 'auto',
      overflowY: 'auto'
    }}>
      <div className="animate-reveal" style={{ width: '100%', maxWidth: '600px', margin: 'auto' }}>
        
        {!isPaid ? (
          /* STEP 1: PAYMENT INTERFACE */
          <div style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.8)' }}>
            <div style={{ background: '#0f172a', padding: '2rem', textAlign: 'center', color: '#fff' }}>
              <div style={{ display: 'inline-flex', padding: '0.75rem', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', marginBottom: '1rem' }}>
                <CreditCard size={24} className="primary" />
              </div>
              <h2 className="brand-font" style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Secure Payment</h2>
              <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>Transaction ID: {bookingId}</p>
            </div>

            <div style={{ padding: '3rem 2.5rem', textAlign: 'center' }}>
              <div style={{ marginBottom: '2.5rem' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>Scan to Pay via UPI</p>
                <div style={{ display: 'inline-block', padding: '1.5rem', background: '#fff', border: '2px solid #0f172a', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
                  <QRCodeCanvas value={paymentLink} size={200} level="H" includeMargin={true} />
                </div>
                <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>Amount Payable</span>
                  <span style={{ fontSize: '2rem', fontWeight: '900', color: '#0f172a' }}>₹{totalAmount}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button 
                  onClick={handleConfirmPayment}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '1.25rem', fontSize: '1.1rem', background: '#0f172a' }}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <><PlusCircle className="animate-spin" size={20} /> Verifying Transaction...</>
                  ) : (
                    <>Confirm Payment Status <ArrowRight size={20} /></>
                  )}
                </button>
                <button 
                  onClick={onClear}
                  style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Cancel Transaction
                </button>
              </div>

              <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#94a3b8', fontSize: '0.75rem' }}>
                <Shield size={14} /> 256-bit Encrypted Secure Payment Gateway
              </div>
            </div>
          </div>
        ) : (
          /* STEP 2: TICKETS INTERFACE */
          <div style={{ width: '100%' }}>
            <div ref={ticketRef} style={{ background: '#fff', color: '#1a1a1a', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.6)' }}>
              {/* Document Header */}
              <div style={{ background: '#0f172a', color: '#fff', padding: '1.75rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 className="brand-font" style={{ fontSize: '1.3rem', margin: 0, letterSpacing: '0.05em' }}>TECHGENESIS <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>2024</span></h3>
                  <p style={{ fontSize: '0.6rem', opacity: 0.5, letterSpacing: '0.2em', marginTop: '0.2rem', textTransform: 'uppercase' }}>Department of Computer Science</p>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>PASS-ID: {bookingId}</div>
              </div>

              <div style={{ padding: '3.5rem 3rem', position: 'relative' }}>
                {/* Success Message */}
                <div style={{ textAlign: 'center', marginBottom: '3.5rem', padding: '2.5rem', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0) 100%)', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                  <div style={{ display: 'inline-flex', padding: '1rem', background: 'var(--success)', borderRadius: '50%', color: 'white', marginBottom: '1.5rem', boxShadow: '0 8px 16px rgba(16, 185, 129, 0.3)' }}>
                    <CheckCircle size={32} />
                  </div>
                  <h2 style={{ color: '#0f172a', fontSize: '2.25rem', marginBottom: '0.75rem', fontWeight: '800' }}>Your booking is confirmed!</h2>
                  <p style={{ color: '#64748b', fontSize: '1rem', letterSpacing: '0.02em' }}>Please present your digital passes at the venue entrance.</p>
                  <div style={{ marginTop: '1.5rem', display: 'inline-block', padding: '0.5rem 1rem', background: '#0f172a', color: 'white', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                    BOOKING ID: {bookingId}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3.5rem', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Event Details</p>
                    <h3 className="brand-font" style={{ fontSize: '1.75rem', lineHeight: '1', color: '#0f172a' }}>{event.name}</h3>
                    <p style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '0.5rem' }}>{event.venue}</p>
                  </div>
                  <div style={{ textAlign: 'right', borderLeft: '1px solid #e2e8f0', paddingLeft: '1.5rem' }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Primary Attendee</p>
                    <p style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a' }}>{booking.name}</p>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '500' }}>{booking.department}</p>
                  </div>
                </div>

                {/* Individual QR Codes Section */}
                <div style={{ marginBottom: '3.5rem' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' }}>Entry QR Codes ({booking.tickets})</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '2rem' }}>
                    {[...Array(booking.tickets)].map((_, i) => (
                      <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ border: '2px solid #0f172a', padding: '8px', background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                          <QRCodeCanvas 
                            value={JSON.stringify({ ...JSON.parse(qrData), t_index: i + 1 })} 
                            size={100} 
                            level="H" 
                          />
                        </div>
                        <p style={{ fontSize: '0.6rem', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase' }}>Ticket #{i + 1}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: '1.75rem', borderRadius: '4px', border: '1px solid #e2e8f0', marginBottom: '3rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#64748b' }}>Status</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--success)' }}>PAID & VERIFIED</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '2px dashed #cbd5e1' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0f172a' }}>TOTAL AMOUNT</span>
                    <span style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a' }}>₹{totalAmount}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'start', gap: '0.75rem', padding: '1rem', background: 'rgba(99, 102, 241, 0.03)', border: '1px solid rgba(99, 102, 241, 0.1)' }}>
                  <ShieldCheck size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <p style={{ fontSize: '0.72rem', color: '#64748b', lineHeight: '1.5' }}>This pass is digitally signed and encrypted. Present the QR codes at the Metro-style entrance gates for automated entry.</p>
                </div>
              </div>
            </div>

            {/* Action Controls */}
            <div style={{ padding: '2rem 3rem', background: '#f1f5f9', display: 'flex', gap: '1.25rem', borderTop: '1px solid #e2e8f0', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px' }}>
              <button 
                onClick={onClear} 
                className="btn btn-primary"
                style={{ flex: 1, padding: '1rem', background: '#0f172a' }}
              >
                <PlusCircle size={20} /> Book
              </button>
              <button 
                onClick={handleDownloadImage}
                className="btn btn-outline"
                style={{ flex: 1, padding: '1rem', background: '#fff', color: '#0f172a', borderColor: '#cbd5e1' }}
              >
                <Download size={20} /> Download Pass
              </button>
              <button 
                onClick={onClear} 
                className="btn btn-outline"
                style={{ padding: '1rem', width: 'fit-content' }}
              >
                <X size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingSummary;
