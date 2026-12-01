import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              className="brand-logo"
              style={{ marginBottom: '0.75rem' }}
              onClick={() => window.dispatchEvent(new CustomEvent('nailsbymayuri:logo-effect'))}
            >
              <img
                src="images/brand-logo.png"
                alt="Nails by Mayuri logo"
                className="brand-logo-img"
                width="42"
                height="42"
              />
              <span
                style={{
                  color: '#720d00',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                }}
              >
                Nails by Mayuri
              </span>
            </Link>
            <p style={{ color: 'var(--text-muted)', maxWidth: '38ch', margin: 0 }}>
              A calm, sunlit nail studio dedicated to breathable Japanese gel, editorial nail art, and unhurried self-care.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Explore</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', color: 'var(--text-muted)' }}>
              <li><Link to="/nail-art">Nail Art Gallery</Link></li>
              <li><Link to="/services">Services &amp; Menu</Link></li>
              <li><Link to="/book">Book an Appointment</Link></li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>Studio Hours</h3>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Tue – Sun: 9:30 AM – 6:30 PM<br />
              Satadhar Greens Society is a residential housing society in the Nikol–Nava Naroda area of eastern Ahmedabad.<br />
              nailsbymayu@007gmail.com
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 Nails by Mayuri. All rights reserved.</span>
          <span>Inspired by editorial nail artistry</span>
        </div>
      </div>
    </footer>
  );
}
