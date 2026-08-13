import { Plane } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Plane size={16} /> Aero<span>Go</span>
        </div>
        <p className="footer-note">Built for a hackathon demo. Flight data, prices, and availability are simulated — no real bookings are made.</p>
      </div>

      <style>{`
        .site-footer { border-top: 1px solid var(--line-soft); background: var(--paper); margin-top: auto; }
        .footer-inner { padding: 26px 24px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
        .footer-brand { display: flex; align-items: center; gap: 7px; font-family: var(--font-display); font-weight: 700; color: var(--navy-2); font-size: 15px; }
        .footer-brand span { color: var(--amber-deep); }
        .footer-note { font-size: 12.5px; color: var(--ink-soft); max-width: 52ch; }
      `}</style>
    </footer>
  );
}
