import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Phone, Sparkles, Award, Copy, Check, ArrowLeft } from 'lucide-react';
import { ARTISTS, NAIL_ART_LOOKS } from '../data/nailData';

const OWNER_PHONE_DISPLAY = '+91 9499744867';
const OWNER_PHONE_RAW = '+91 9499744867';

export default function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const initialDesign = searchParams.get('design') || '';
  const [copied, setCopied] = useState(false);

  const selectedDesign = useMemo(
    () => NAIL_ART_LOOKS.find((d) => d.id === initialDesign) || null,
    [initialDesign]
  );

  const selectedArtist = ARTISTS[0];

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PHONE_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Direct Studio Booking</span>
            <h1 className="section-title">Book with Our Nail Artist</h1>
            <p className="section-subtitle">
              Meet the artist behind your nail art and call or message our studio owner directly to reserve your appointment.
            </p>
          </div>
        </div>

        <div className="booking-layout">
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div className="form-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Sparkles size={18} color="var(--accent-rose-dark)" aria-hidden="true" />
                <h2 style={{ fontSize: '1.55rem' }}>Meet Mayuri — Your Nail Artist</h2>
              </div>

              <div
                style={{
                  background: 'var(--bg-cream)',
                  border: '1px solid var(--border-soft)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.35rem',
                  display: 'grid',
                  gap: '0.6rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.5rem' }}>{selectedArtist.name}</h3>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      padding: '0.28rem 0.75rem',
                      borderRadius: '9999px',
                      background: 'var(--accent-rose-soft)',
                      color: 'var(--accent-rose-dark)',
                    }}
                  >
                    <Award size={14} aria-hidden="true" />
                    {selectedArtist.experience}
                  </span>
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--accent-rose-dark)' }}>
                  {selectedArtist.role} · {selectedArtist.specialty}
                </div>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  {selectedArtist.bio}
                </p>
              </div>
            </div>

            <div className="form-card" style={{ display: 'grid', gap: '1rem' }}>
              <span className="eyebrow" style={{ marginBottom: 0 }}>Owner Direct Booking Number</span>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', letterSpacing: '0.01em' }}>
                {OWNER_PHONE_DISPLAY}
              </h2>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Call or message directly to pick your date and share your chosen nail art look.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
                <a href={`tel:${OWNER_PHONE_RAW}`} className="btn btn-primary">
                  <Phone size={16} aria-hidden="true" />
                  <span>Call Owner to Book</span>
                </a>
                <button type="button" className="btn btn-secondary" onClick={handleCopyNumber}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span>{copied ? 'Number Copied' : 'Copy Number'}</span>
                </button>
              </div>
            </div>
          </div>

          <aside className="summary-card" aria-label="Selected look and studio info">
            <h2 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>Studio Details</h2>

            {selectedDesign ? (
              <div style={{ marginBottom: '1.15rem' }}>
                <img
                  src={selectedDesign.image}
                  alt={selectedDesign.alt}
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                />
                <div style={{ marginTop: '0.6rem', fontWeight: 600 }}>
                  Selected Look: {selectedDesign.title}
                </div>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Mention this design when calling {selectedArtist.name}.
                </p>
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: 0 }}>
                Browse the 3D gallery to pick a look before calling, or discuss custom nail art ideas directly with our artist.
              </p>
            )}

            <dl style={{ display: 'grid', gap: '0.65rem', margin: '0 0 1.25rem', fontSize: '0.93rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                <dt style={{ color: 'var(--text-muted)' }}>Owner / Lead Artist</dt>
                <dd style={{ margin: 0, fontWeight: 600 }}>{selectedArtist.name}</dd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                <dt style={{ color: 'var(--text-muted)' }}>Experience</dt>
                <dd style={{ margin: 0, fontWeight: 600 }}>{selectedArtist.experience}</dd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                <dt style={{ color: 'var(--text-muted)' }}>Booking Number</dt>
                <dd style={{ margin: 0, fontWeight: 600 }}>{OWNER_PHONE_DISPLAY}</dd>
              </div>
            </dl>

            <Link to="/nail-art" className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to 3D Gallery</span>
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
