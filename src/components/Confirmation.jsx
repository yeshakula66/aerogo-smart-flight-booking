import { Home, TicketCheck } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/helpers';

export default function Confirmation({ booking, onViewBookings, onBackHome }) {
  const { selectedLegs, passenger, seat, fareName, total, reference } = booking;

  return (
    <div className="confirmation">
      <div className="container confirmation-inner">
        <div className="confirm-check">
          <svg viewBox="0 0 80 80" className="check-svg">
            <circle className="check-circle" cx="40" cy="40" r="36" />
            <path className="check-mark" d="M24 41 L35 52 L57 28" />
          </svg>
        </div>

        <h1>Booking confirmed!</h1>
        <p className="confirm-sub">Your seat is booked. A confirmation has been added to your booking history below.</p>

        <div className="confirm-ref">
          <span className="confirm-ref-label">Booking reference</span>
          <span className="confirm-ref-code">{reference}</span>
        </div>

        <div className="ticket-stub card">
          <div className="stub-main">
            {selectedLegs.map(({ leg, flight }, idx) => (
              <div className="stub-leg" key={idx}>
                <div className="stub-airline">{flight.airline.name} · {flight.flightNumber}</div>
                <div className="stub-route">
                  <div className="stub-point">
                    <div className="stub-time">{flight.depTime}</div>
                    <div className="stub-code">{flight.originCode}</div>
                  </div>
                  <div className="route-line" />
                  <div className="stub-point">
                    <div className="stub-time">{flight.arrTime}</div>
                    <div className="stub-code">{flight.destinationCode}</div>
                  </div>
                </div>
                <div className="stub-date">{formatDate(leg.date)} · {flight.duration.label}</div>
              </div>
            ))}
          </div>

          <div className="stub-perforation" aria-hidden="true" />

          <div className="stub-details">
            <div><span>Passenger</span><strong>{passenger.firstName} {passenger.lastName}</strong></div>
            <div><span>Seat</span><strong>{seat}</strong></div>
            <div><span>Fare</span><strong>{fareName}</strong></div>
            <div><span>Total paid</span><strong>{formatCurrency(total)}</strong></div>
          </div>
        </div>

        <div className="confirm-actions">
          <button className="btn-secondary" onClick={onViewBookings}><TicketCheck size={16} /> View Booking</button>
          <button className="btn-primary" onClick={onBackHome}><Home size={16} /> Back to Home</button>
        </div>
      </div>

      <style>{`
        .confirmation { padding: 56px 0 70px; }
        .confirmation-inner { max-width: 560px; margin: 0 auto; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; }

        .confirm-check { margin-bottom: 8px; }
        .check-svg { width: 88px; height: 88px; }
        .check-circle {
          fill: none; stroke: var(--teal-deep); stroke-width: 3;
          stroke-dasharray: 226; stroke-dashoffset: 226;
          animation: circle-draw 0.6s ease-out forwards;
        }
        .check-mark {
          fill: none; stroke: var(--teal-deep); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round;
          stroke-dasharray: 48; stroke-dashoffset: 48;
          animation: mark-draw 0.4s ease-out 0.5s forwards;
        }
        @keyframes circle-draw { to { stroke-dashoffset: 0; } }
        @keyframes mark-draw { to { stroke-dashoffset: 0; } }

        .confirmation h1 { font-size: 28px; margin-bottom: 4px; }
        .confirm-sub { color: var(--ink-soft); font-size: 15px; max-width: 40ch; margin-bottom: 8px; }

        .confirm-ref {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          background: var(--sky-deep); padding: 12px 26px; border-radius: var(--radius-md); margin: 6px 0 22px;
        }
        .confirm-ref-label { font-size: 11.5px; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700; }
        .confirm-ref-code { font-family: var(--font-mono); font-size: 22px; font-weight: 700; color: var(--navy-2); letter-spacing: 0.04em; }

        .ticket-stub {
          width: 100%;
          display: flex;
          text-align: left;
          overflow: hidden;
        }
        .stub-main { padding: 22px; flex: 1.4; display: flex; flex-direction: column; gap: 16px; }
        .stub-leg + .stub-leg { border-top: 1px dashed var(--line-soft); padding-top: 14px; }
        .stub-airline { font-size: 13.5px; font-weight: 700; color: var(--navy-2); margin-bottom: 12px; }
        .stub-route { display: flex; align-items: center; margin-bottom: 10px; }
        .stub-time { font-family: var(--font-mono); font-size: 19px; font-weight: 700; }
        .stub-code { font-size: 12px; color: var(--ink-soft); font-weight: 600; }
        .stub-date { font-size: 12.5px; color: var(--ink-soft); }
        .stub-perforation {
          width: 0; border-left: 2px dashed var(--line); position: relative;
        }
        .stub-details {
          padding: 22px; flex: 1; background: var(--sky-deep);
          display: flex; flex-direction: column; gap: 10px;
        }
        .stub-details div { display: flex; flex-direction: column; gap: 2px; }
        .stub-details span { font-size: 11px; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.03em; font-weight: 700; }
        .stub-details strong { font-size: 13.5px; color: var(--navy-2); }

        .confirm-actions { display: flex; gap: 12px; margin-top: 26px; }

        @media (max-width: 560px) {
          .ticket-stub { flex-direction: column; }
          .stub-perforation { display: none; }
          .confirm-actions { flex-direction: column; width: 100%; }
        }
      `}</style>
    </div>
  );
}
