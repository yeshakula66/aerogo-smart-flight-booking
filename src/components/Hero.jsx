import SearchBox from './SearchBox';

export default function Hero({ onSearch }) {
  return (
    <section className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="hero-routes">
          <path d="M 40 320 Q 300 60 600 200 T 1160 90" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="2" strokeDasharray="1 10" strokeLinecap="round" />
          <path d="M 20 120 Q 350 280 620 140 T 1180 300" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="1 10" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container hero-inner">
        <p className="hero-eyebrow">Fares across Hyderabad · Mumbai · Delhi · Bangalore · Chennai · Kolkata · Goa · Pune</p>
        <h1 className="hero-title">Where will you fly next?</h1>
        <p className="hero-sub">Compare real-time fares, pick your seat, and book in minutes — no fuss, no fine print you didn't ask for.</p>
      </div>

      <div className="container">
        <SearchBox onSearch={onSearch} />
      </div>

      <style>{`
        .hero {
          position: relative;
          background: linear-gradient(160deg, var(--navy-2) 0%, var(--navy) 55%, #0E1830 100%);
          padding: 56px 0 90px;
          overflow: hidden;
        }
        .hero-backdrop {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .hero-routes { width: 100%; height: 100%; }
        .hero-inner {
          position: relative;
          margin-bottom: 34px;
        }
        .hero-eyebrow {
          font-family: var(--font-mono);
          font-size: 12.5px;
          letter-spacing: 0.04em;
          color: var(--amber);
          margin-bottom: 14px;
          text-transform: uppercase;
        }
        .hero-title {
          font-size: clamp(32px, 5vw, 52px);
          color: #fff;
          font-weight: 700;
          margin-bottom: 14px;
          max-width: 14ch;
        }
        .hero-sub {
          color: #C7D2E3;
          font-size: 16.5px;
          max-width: 52ch;
          line-height: 1.55;
        }
        .hero .search-box {
          position: relative;
          margin-top: 4px;
        }
        @media (max-width: 640px) {
          .hero { padding: 40px 0 64px; }
        }
      `}</style>
    </section>
  );
}
