import { Link, Navigate, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function BookingConfirmedPage() {
  const location = useLocation();
  let booking = location.state?.booking;

  if (!booking) {
    try {
      const saved = sessionStorage.getItem('lumiere_last_booking');
      if (saved) booking = JSON.parse(saved);
    } catch {
      booking = null;
    }
  }

  if (!booking) {
    return <Navigate to="/book" replace />;
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '680px' }}>
        <div className="form-card" style={{ textAlign: 'center', padding: '2.5rem 2rem' }}>
          <CheckCircle2
            size={48}
            color="var(--success-green)"
            style={{ marginInline: 'auto', marginBottom: '1rem' }}
            aria-hidden="true"
          />
          <span className="eyebrow">Request Received</span>
          <h1 className="section-title" style={{ marginBottom: '0.65rem' }}>
            We Will Call You Shortly
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
            Reference <strong>{booking.reference}</strong> has been noted. {booking.artistName}’s studio desk will reach out to <strong>{booking.phone}</strong>.
          </p>

          <div
            style={{
              textAlign: 'left',
              background: 'var(--bg-cream)',
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-sm)',
              padding: '1.25rem',
              marginBottom: '1.75rem',
              display: 'grid',
              gap: '0.55rem',
              fontSize: '0.94rem',
            }}
          >
            {booking.designTitle && <div><strong>Nail Art Look:</strong> {booking.designTitle}</div>}
            <div><strong>Nail Artist:</strong> {booking.artistName}</div>
            <div><strong>Phone Number:</strong> {booking.phone}</div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
            <Link to="/nail-art" className="btn btn-primary">
              <span>Back to 3D Gallery</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/" className="btn btn-secondary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
