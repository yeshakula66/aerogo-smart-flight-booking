import { useState } from 'react';
import { PackageOpen, ChevronDown, ChevronUp, Plane } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/helpers';

export default function BookingHistory({ bookings, onStartSearch }) {
  const [expandedId, setExpandedId] = useState(null);

  if (bookings.length === 0) {
    return (
      <div className="container history-empty-wrap">
        <div className="empty-state card">
          <PackageOpen size={40} />
          <h3>No bookings yet</h3>
          <p>Once you confirm a flight, it'll show up here — even after you refresh the page.</p>
          <button className="btn-primary" onClick={onStartSearch}>Search flights</button>
        </div>

        <style>{`
          .history-empty-wrap { padding: 48px 0 70px; }
          .empty-state {
            max-width: 440px; margin: 0 auto; padding: 48px 28px; text-align: center;
            display: flex; flex-direction: column; align-items: center; gap: 10px;
          }
          .empty-state svg { color: var(--line); }
          .empty-state h3 { font-size: 19px; }
          .empty-state p { color: var(--ink-soft); font-size: 14px; max-width: 34ch; margin-bottom: 8px; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="container history-wrap">
      <h2 className="history-title">My Bookings</h2>
      <div className="history-list">
        {bookings.map((b) => {
          const isOpen = expandedId === b.reference;
          return (
            <div className="history-card card" key={b.reference}>
              <button className="history-card-header" onClick={() => setExpandedId(isOpen ? null : b.reference)}>
                <div className="history-card-main">
                  <span className="history-icon"><Plane size={16} /></span>
                  <div>
                    <div className="history-route">
                      {b.selectedLegs[0].flight.originCode} → {b.selectedLegs[b.selectedLegs.length - 1].flight.destinationCode}
                      {b.selectedLegs.length > 1 && ` (${b.selectedLegs.length} flights)`}
                    </div>
                    <div className="history-sub">{b.selectedLegs[0].flight.airline.name} · {b.selectedLegs[0].flight.flightNumber} · {formatDate(b.selectedLegs[0].leg.date)}</div>
                  </div>
                </div>
                <div className="history-header-right">
                  <span className="history-ref">{b.reference}</span>
                  <span className="history-total">{formatCurrency(b.total)}</span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {isOpen && (
                <div className="history-details">
                  <div><span>Passenger</span><strong>{b.passenger.firstName} {b.passenger.lastName}</strong></div>
                  {b.selectedLegs.map(({ flight }, idx) => (
                    <div key={idx}>
                      <span>{b.selectedLegs.length > 1 ? `Flight ${idx + 1}` : 'Route'}</span>
                      <strong>{flight.origin.city} {flight.depTime} → {flight.destination.city} {flight.arrTime}</strong>
                    </div>
                  ))}
                  <div><span>Fare</span><strong>{b.fareName}</strong></div>
                  <div><span>Seat</span><strong>{b.seat}</strong></div>
                  <div><span>Booked on</span><strong>{formatDate(b.bookedAt)}</strong></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        .history-wrap { padding: 32px 0 70px; }
        .history-title { font-size: 24px; margin-bottom: 20px; }
        .history-list { display: flex; flex-direction: column; gap: 12px; }
        .history-card { overflow: hidden; }
        .history-card-header {
          width: 100%; display: flex; align-items: center; justify-content: space-between;
          padding: 18px 20px; background: none; border: none; color: var(--ink);
        }
        .history-card-main { display: flex; align-items: center; gap: 12px; text-align: left; }
        .history-icon {
          width: 34px; height: 34px; border-radius: 10px; background: var(--sky-deep); color: var(--navy-2);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .history-route { font-weight: 700; color: var(--navy-2); font-size: 15px; }
        .history-sub { font-size: 12.5px; color: var(--ink-soft); margin-top: 2px; }
        .history-header-right { display: flex; align-items: center; gap: 14px; color: var(--ink-soft); }
        .history-ref { font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; color: var(--teal-deep); background: #E9F7F4; padding: 3px 9px; border-radius: 999px; }
        .history-total { font-weight: 700; color: var(--navy-2); font-size: 14.5px; }
        .history-details {
          padding: 4px 20px 20px;
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px;
          border-top: 1px solid var(--line-soft);
          margin-top: 2px; padding-top: 16px;
        }
        .history-details div { display: flex; flex-direction: column; gap: 2px; }
        .history-details span { font-size: 11px; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.03em; font-weight: 700; }
        .history-details strong { font-size: 13.5px; color: var(--navy-2); }

        @media (max-width: 640px) {
          .history-header-right { gap: 8px; }
          .history-total { display: none; }
          .history-details { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
}
