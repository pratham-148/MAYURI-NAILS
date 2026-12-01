import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Calendar, Home, Sparkles, Palette } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogoClick = () => {
    closeMenu();
    window.dispatchEvent(new CustomEvent('nailsbymayuri:logo-effect'));
  };

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={handleLogoClick}>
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

        <nav aria-label="Primary">
          <ul className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            <li>
              <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/nail-art" className="nav-link" onClick={closeMenu}>
                Nail Art Lookbook
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className="nav-link" onClick={closeMenu}>
                Services &amp; Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/book" className="nav-link" onClick={closeMenu}>
                Book Appointment
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <Link to="/book" className="btn btn-primary btn-sm" onClick={closeMenu}>
            <Calendar size={16} aria-hidden="true" />
            <span>Book Now</span>
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <NavLink to="/" end className="mobile-bottom-link" onClick={closeMenu}>
          <Home size={18} aria-hidden="true" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/nail-art" className="mobile-bottom-link" onClick={closeMenu}>
          <Palette size={18} aria-hidden="true" />
          <span>Gallery</span>
        </NavLink>
        <NavLink to="/services" className="mobile-bottom-link" onClick={closeMenu}>
          <Sparkles size={18} aria-hidden="true" />
          <span>Services</span>
        </NavLink>
        <NavLink to="/book" className="mobile-bottom-link" onClick={closeMenu}>
          <Calendar size={18} aria-hidden="true" />
          <span>Book</span>
        </NavLink>
      </nav>
    </header>
  );
}
