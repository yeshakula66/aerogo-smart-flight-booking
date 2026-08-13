import { useState } from 'react';
import { Plane, Menu, X, TicketCheck } from 'lucide-react';

export default function Navbar({ onNavigate, view }) {
  const [open, setOpen] = useState(false);

  const go = (target) => {
    setOpen(false);
    onNavigate(target);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button className="brand" onClick={() => go('home')} aria-label="AeroGo home">
          <span className="brand-icon"><Plane size={20} strokeWidth={2.4} /></span>
          <span className="brand-name">Aero<span className="brand-accent">Go</span></span>
        </button>

        <nav className="nav-links nav-links-desktop">
          <button className={`nav-link ${view === 'home' ? 'active' : ''}`} onClick={() => go('home')}>Search</button>
          <button className={`nav-link ${view === 'bookings' ? 'active' : ''}`} onClick={() => go('bookings')}>
            <TicketCheck size={15} /> My Bookings
          </button>
        </nav>

        <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          <button className="nav-link" onClick={() => go('home')}>Search</button>
          <button className="nav-link" onClick={() => go('bookings')}>My Bookings</button>
        </div>
      )}

      <style>{`
        .navbar {
          background: var(--paper);
          border-bottom: 1px solid var(--line-soft);
          position: sticky;
          top: 0;
          z-index: 40;
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 68px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 9px;
          background: none;
          border: none;
          padding: 0;
        }
        .brand-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--navy-2);
          color: #fff;
          transform: rotate(-8deg);
        }
        .brand-name {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 21px;
          color: var(--navy-2);
        }
        .brand-accent { color: var(--amber-deep); }
        .nav-links-desktop { display: flex; align-items: center; gap: 4px; }
        .nav-link {
          background: none;
          border: none;
          font-weight: 600;
          font-size: 14.5px;
          color: var(--ink-soft);
          padding: 9px 16px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .nav-link:hover { background: var(--sky-deep); color: var(--navy-2); }
        .nav-link.active { background: var(--navy-2); color: #fff; }
        .nav-toggle { display: none; background: none; border: none; color: var(--navy-2); }
        .nav-mobile {
          display: none;
        }
        @media (max-width: 720px) {
          .nav-links-desktop { display: none; }
          .nav-toggle { display: flex; }
          .nav-mobile {
            display: flex;
            flex-direction: column;
            gap: 2px;
            padding: 8px 16px 16px;
            border-top: 1px solid var(--line-soft);
          }
          .nav-mobile .nav-link { text-align: left; }
        }
      `}</style>
    </header>
  );
}
