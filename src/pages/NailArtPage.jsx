import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { NAIL_ART_LOOKS } from '../data/nailData';

const COLS = 14;
const ROWS = 4;
const RADIUS = 620;

export default function NailArtPage() {
  const [query, setQuery] = useState('');
  const [selectedLook, setSelectedLook] = useState(null);

  const navigate = useNavigate();
  const formRef = useRef(null);
  const dialogRef = useRef(null);

  const viewportRef = useRef(null);
  const ringRef = useRef(null);
  const angleRef = useRef({ current: 0, target: 0 });
  const dragRef = useRef({ active: false, moved: false, startX: 0, startTarget: 0 });
  const autoRotateRef = useRef(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: no-preference)').matches
      : true
  );
  const selectedLookRef = useRef(selectedLook);

  useEffect(() => {
    selectedLookRef.current = selectedLook;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedLook && !dialog.open) {
      dialog.showModal();
    } else if (!selectedLook && dialog.open) {
      dialog.close();
    }
  }, [selectedLook]);

  const normalized = query.trim().toLowerCase();
  const filteredLooks = NAIL_ART_LOOKS.filter((look) => {
    if (!normalized) return true;
    return (
      look.title.toLowerCase().includes(normalized) ||
      look.description.toLowerCase().includes(normalized) ||
      look.category.toLowerCase().includes(normalized)
    );
  });

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const radius = isMobile ? 430 : RADIUS;
  const rowGap = isMobile ? 120 : 152;
  const cameraZ = isMobile ? 210 : 300;

  // Full-page 4-row x 14-column 360° curved cylindrical wall
  const cylinderTiles = useMemo(() => {
    if (filteredLooks.length === 0) return [];
    const tiles = [];
    for (let row = 0; row < ROWS; row++) {
      const yOffset = (row - 1.5) * rowGap;
      for (let col = 0; col < COLS; col++) {
        const look = filteredLooks[(row * COLS + col) % filteredLooks.length];
        const deg = (col / COLS) * 360;
        tiles.push({
          key: `${row}-${col}-${look.id}`,
          look,
          transform: `rotateY(${deg}deg) translate3d(0, ${yOffset}px, -${radius}px)`,
        });
      }
    }
    return tiles;
  }, [filteredLooks, radius, rowGap]);

  useEffect(() => {
    let rafId;
    const tick = () => {
      const state = angleRef.current;
      if (autoRotateRef.current && !dragRef.current.active && !selectedLookRef.current) {
        state.target += 0.12;
      }
      state.current += (state.target - state.current) * 0.1;
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${cameraZ}px) rotateY(${state.current.toFixed(3)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [cameraZ]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const handleWheel = (e) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      angleRef.current.target += delta * 0.14;
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [filteredLooks.length]);

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startTarget: angleRef.current.target,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragRef.current.moved = true;
    }
    angleRef.current.target = dragRef.current.startTarget + dx * 0.22;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (event.isComposing || event.keyCode === 229) return;
      formRef.current?.requestSubmit();
    }
  };

  return (
    <section className="gallery-fullpage" aria-label="Full-page 360 degree nail art gallery">
      <img
        src="images/brand-logo.jpg"
        alt=""
        aria-hidden="true"
        className="gallery-bg-logo"
      />
      <h1 className="visually-hidden">360° Nail Art Gallery</h1>

      <div className="gallery-floating-bar" style={{ width: 'auto', minWidth: 'min(320px, calc(100% - 2rem))' }}>
        <search style={{ width: '100%' }}>
          <form ref={formRef} className="search-form" style={{ maxWidth: '100%' }} onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="lookbook-search" className="visually-hidden">
              Search nail art looks
            </label>
            <div className="search-input-wrap">
              <span className="search-input-icon" aria-hidden="true">
                <Search size={15} />
              </span>
              <input
                id="lookbook-search"
                type="search"
                className="search-input"
                style={{ minHeight: '38px', fontSize: '0.88rem', paddingBlock: '0.4rem' }}
                placeholder="Search all 46 nail art looks..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyhint="search"
              />
            </div>
          </form>
        </search>
      </div>

      {filteredLooks.length === 0 ? (
        <div style={{ height: '100%', display: 'grid', placeItems: 'center', padding: '2rem' }}>
          <div className="form-card" style={{ textAlign: 'center', maxWidth: '420px' }}>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>No matching looks found</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Clear your search to return to all nail art looks in the 360° gallery.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setQuery('')}
            >
              Show All Looks
            </button>
          </div>
        </div>
      ) : (
        <div
          ref={viewportRef}
          className="cylinder-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <div className="cylinder-stage">
            <div ref={ringRef} className="cylinder-ring">
              {cylinderTiles.map((tile) => (
                <button
                  key={tile.key}
                  type="button"
                  className="cylinder-tile"
                  style={{ transform: tile.transform }}
                  onClick={() => {
                    if (!dragRef.current.moved) setSelectedLook(tile.look);
                  }}
                  aria-label={`Select ${tile.look.title}`}
                >
                  <img src={tile.look.image} alt={tile.look.alt} draggable={false} />
                  <span className="cylinder-tile__caption">
                    <span>{tile.look.title}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="cylinder-floor-glow" aria-hidden="true" />
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="look-preview-dialog"
        closedby="any"
        aria-labelledby="selected-look-title"
        onClose={() => setSelectedLook(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedLook(null);
        }}
      >
        {selectedLook && (
          <>
            <div className="look-preview-dialog__media">
              <img src={selectedLook.image} alt={selectedLook.alt} width="800" height="600" />
              <button
                type="button"
                className="look-preview-dialog__close"
                aria-label="Close selected nail art preview"
                onClick={() => setSelectedLook(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="look-preview-dialog__body">
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.25rem' }}>{selectedLook.category}</span>
                <h2 id="selected-look-title" style={{ fontSize: '1.85rem' }}>{selectedLook.title}</h2>
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {selectedLook.description}
              </p>
              <div className="shade-row" aria-label="Shade palette">
                {selectedLook.shades.map((hex) => (
                  <span key={hex} className="shade-dot" style={{ backgroundColor: hex }} />
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.35rem' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => navigate(`/book?design=${selectedLook.id}`)}
                >
                  <span>Book This Look</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedLook(null)}
                >
                  Keep Exploring
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
