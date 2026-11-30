import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock, ShieldCheck, Calendar } from 'lucide-react';
import { NAIL_ART_LOOKS } from '../data/nailData';

const CALM_MOODS = [
  {
    id: 'pearl',
    name: 'Glazed Pearl',
    note: 'Sheer milky-pink mirror finish',
    swatch: '#ff7664ff',
    designId: 'look-01',
  },
  {
    id: 'silk',
    name: 'Blush Micro-French',
    note: 'Ultra-fine ivory architectural tips',
    swatch: '#FFFDFB',
    designId: 'look-02',
  },
  {
    id: 'sage',
    name: 'Meadow Botanical',
    note: 'Hand-painted sage & gold flecks',
    swatch: '#DCE5DD',
    designId: 'look-03',
  },
  {
    id: 'lavender',
    name: 'Lavender Chrome',
    note: 'Soft lilac iridescent daylight glaze',
    swatch: '#d39dffff',
    designId: 'look-05',
  },
];

const RITUAL_STEPS = [
  {
    step: '01',
    title: 'Select Your Aesthetic',
    desc: 'Browse our OPI-inspired lookbook of sheer pearls, micro-French tips, and botanicals—or bring your own inspiration.',
  },
  {
    step: '02',
    title: 'Unhurried Prep & Care',
    desc: 'Settle in with chamomile tea while we perform gentle dry cuticle care and apply breathable 10-free Japanese gel.',
  },
  {
    step: '03',
    title: 'Luminous Studio Finish',
    desc: 'Leave with weightless, chip-resistant nail artistry finished with warm linen towels and nourishing botanical oil.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'The calmest nail studio I have ever visited. My glazed pearl manicure lasted three full weeks without a single lift.',
    author: 'Maya R.',
    service: 'Glazed Pearl Almond',
  },
  {
    quote:
      'Booking online with the exact nail art look pre-selected made everything effortless. Hana’s botanical detail is unreal.',
    author: 'Chloe T.',
    service: 'Meadow Botanical Oat',
  },
  {
    quote:
      'Light-filled, quiet, and spotless. You never feel rushed, and the sheer micro-French looks so clean and natural.',
    author: 'Elena K.',
    service: 'Silk Micro-French',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState(CALM_MOODS[0]);

  useEffect(() => {
    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (supportsViewTimeline || !prefersMotion) return;

    const targets = document.querySelectorAll('.reveal-on-scroll');
    targets.forEach((el) => el.classList.add('reveal-fallback-pending'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-fallback-visible');
            entry.target.classList.remove('reveal-fallback-pending');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-animate">
            <span className="eyebrow">Editorial Nail Art &amp; Calm Studio Care</span>
            <h1 className="hero-title">
              Soft, luminous <em>nail artistry</em> crafted for unhurried moments.
            </h1>
            <p className="hero-lead">
              Explore our curated lookbook of sheer glazed pearls, micro-French tips, and delicate botanicals—then book your bespoke session in seconds.
            </p>
            <div className="hero-cta-row">
              <Link to="/nail-art" className="btn btn-primary">
                <span>Explore Nail Art</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/book" className="btn btn-secondary">
                <Calendar size={17} aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>24+</strong>
                <span>Signature Looks</span>
              </div>
              <div className="hero-stat">
                <strong>10-Free</strong>
                <span>Breathable Japanese Gel</span>
              </div>
              <div className="hero-stat">
                <strong>4.9 ★</strong>
                <span>Client Studio Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-media hero-animate-delay hero-3d-scroll">
            <img
              src="images/look-01.png"
              alt="Featured nail art from the studio lookbook"
              width="1200"
              height="825"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem', paddingBottom: '3.5rem' }}>
        <div className="container reveal-on-scroll">
          <div className="section-header" style={{ marginBottom: '1.5rem' }}>
            <div>
              <span className="eyebrow">Interactive Shade Moods</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
                Find Your Calm Palette
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => navigate(`/book?design=${selectedMood.designId}`)}
            >
              <span>Book {selectedMood.name}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="mood-strip" role="group" aria-label="Select a calm nail palette">
            {CALM_MOODS.map((mood) => (
              <button
                key={mood.id}
                type="button"
                className="mood-pill"
                aria-pressed={selectedMood.id === mood.id}
                onClick={() => setSelectedMood(mood)}
              >
                <span className="mood-swatch" style={{ backgroundColor: mood.swatch }} aria-hidden="true" />
                <span>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>{mood.name}</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{mood.note}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-linen">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <div>
              <span className="eyebrow">Curated Lookbook</span>
              <h2 className="section-title">Trending Nail Art Looks</h2>
              <p className="section-subtitle">
                Inspired by editorial runway minimalism. Choose any look to jump straight to booking with that design pre-selected.
              </p>
            </div>
            <Link to="/nail-art" className="btn btn-secondary btn-sm">
              <span>View Full Lookbook</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="card-grid">
            {NAIL_ART_LOOKS.slice(0, 6).map((look) => (
              <article key={look.id} className="look-card reveal-on-scroll">
                <div className="look-card__media">
                  <img src={look.image} alt={look.alt} loading="lazy" width="800" height="600" />
                  <span className="look-card__tag">{look.category}</span>
                </div>
                <div className="look-card__body">
                  <h3 className="look-card__title">{look.title}</h3>
                  <p className="look-card__desc">{look.description}</p>
                  <div className="shade-row" aria-label="Shade palette">
                    {look.shades.map((hex) => (
                      <span key={hex} className="shade-dot" style={{ backgroundColor: hex }} />
                    ))}
                  </div>
                  <div className="look-card__footer" style={{ justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => navigate(`/book?design=${look.id}`)}
                    >
                      Book Look
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <div>
              <span className="eyebrow">How Your Visit Unfolds</span>
              <h2 className="section-title">Three Steps to Serene Nails</h2>
            </div>
          </div>

          <div className="ritual-grid">
            {RITUAL_STEPS.map((item) => (
              <article key={item.step} className="ritual-step reveal-on-scroll">
                <span className="ritual-num">{item.step}</span>
                <h3 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-linen">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <div>
              <span className="eyebrow">The Atelier Experience</span>
              <h2 className="section-title">Designed for Calm &amp; Nail Health</h2>
            </div>
          </div>

          <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            <div className="form-card reveal-on-scroll">
              <Sparkles size={24} color="var(--accent-rose-dark)" aria-hidden="true" />
              <h3 style={{ fontSize: '1.4rem', marginTop: '0.75rem', marginBottom: '0.4rem' }}>
                Breathable Gel Formulas
              </h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Low-odor, 10-free Japanese soft gels that strengthen your natural nail bed without harsh filing.
              </p>
            </div>
            <div className="form-card reveal-on-scroll">
              <Clock size={24} color="var(--accent-rose-dark)" aria-hidden="true" />
              <h3 style={{ fontSize: '1.4rem', marginTop: '0.75rem', marginBottom: '0.4rem' }}>
                Unhurried Appointments
              </h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Every booking reserves dedicated studio time with herbal tea, warm linen towels, and zero rush.
              </p>
            </div>
            <div className="form-card reveal-on-scroll">
              <ShieldCheck size={24} color="var(--accent-rose-dark)" aria-hidden="true" />
              <h3 style={{ fontSize: '1.4rem', marginTop: '0.75rem', marginBottom: '0.4rem' }}>
                Hospital-Grade Sterilization
              </h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Autoclave-sterilized stainless tools and single-use buffers opened fresh for every guest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <div>
              <span className="eyebrow">Guest Notes</span>
              <h2 className="section-title">Loved by Minimalists</h2>
            </div>
          </div>

          <div className="ritual-grid" style={{ marginBottom: '3.5rem' }}>
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.author} className="quote-card reveal-on-scroll" style={{ margin: 0 }}>
                <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.98rem' }}>
                  “{item.quote}”
                </p>
                <footer style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>{item.author}</strong> · {item.service}
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="cta-banner reveal-on-scroll">
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.35rem' }}>Ready When You Are</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}>
                Reserve Your Quiet Studio Session
              </h2>
              <p style={{ margin: '0.4rem 0 0', color: 'var(--text-muted)', maxWidth: '48ch' }}>
                Choose your favorite look, pick a time that suits your week, and enjoy unhurried care.
              </p>
            </div>
            <Link to="/book" className="btn btn-primary">
              <Calendar size={17} aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
