import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/nailData';

export default function ServicesPage() {
  const navigate = useNavigate();

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Transparent Studio Menu</span>
            <h1 className="section-title">Services &amp; Care</h1>
            <p className="section-subtitle">
              Every service includes gentle cuticle refinement, breathable base care, and a warm linen hand ritual.
            </p>
          </div>
        </div>

        <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {SERVICES.map((service) => (
            <article key={service.id} className="form-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.5rem' }}>{service.name}</h2>
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem', flex: 1 }}>
                {service.summary}
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-soft)' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/book?service=${service.id}`)}
                >
                  <span>Book Service</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
