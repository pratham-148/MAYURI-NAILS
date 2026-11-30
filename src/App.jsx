import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import NailArtPage from './pages/NailArtPage';
import ServicesPage from './pages/ServicesPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import BookingConfirmedPage from './pages/BookingConfirmedPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [effectKey, setEffectKey] = useState(0);

  useEffect(() => {
    let timer;
    const triggerEffect = () => {
      if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
      setEffectKey((k) => k + 1);
      clearTimeout(timer);
      timer = setTimeout(() => setEffectKey(0), 1300);
    };
    window.addEventListener('nailsbymayuri:logo-effect', triggerEffect);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('nailsbymayuri:logo-effect', triggerEffect);
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      {effectKey > 0 && (
        <div key={effectKey} className="logo-effect-overlay" aria-hidden="true">
          <div className="logo-effect-stage">
            <span className="logo-effect-ring" />
            <span className="logo-effect-ring logo-effect-ring--delay" />
            <img src="images/brand-logo.png" alt="" className="logo-effect-emblem" />
          </div>
        </div>
      )}
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nail-art" element={<NailArtPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/book" element={<BookAppointmentPage />} />
          <Route path="/booking-confirmed" element={<BookingConfirmedPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
