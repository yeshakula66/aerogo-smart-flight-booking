import { Plane, User, Armchair, Ticket } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/helpers';
import { FARE_TIERS, TAX_RATE } from '../data/flights';

export default function BookingSummary({ selectedLegs, fareId, seat, passenger, onConfirm, confirming }) {
  const fare = FARE_TIERS.find((f) => f.id === fareId) || FARE_TIERS[0];
  const flightsBase = selectedLegs.reduce((sum, l) => sum + l.flight.price, 0);
  const baseFare = flightsBase + fare.priceDelta;
  const taxes = baseFare * TAX_RATE;
  const total = baseFare + taxes;

  return (
    <div className="booking-summary">
      <div className="summary-card card">
        {selectedLegs.map(({ leg, flight }, idx) => (
          <div key={idx}>
            <div className="summary-section">
              <h3><Plane size={17} /> {leg.label ? leg.label : selectedLegs.length > 1 ? `Flight ${idx + 1}` : 'Flight'}</h3>
              <div className="summary-strong">{flight.airline.name} · {flight.flightNumber}</div>
              <div className="summary-sub">{formatDate(leg.date)}</div>
              <div className="summary-route">
                <div className="summary-point">
                  <div className="summary-time">{flight.depTime}</div>
                  <div className="summary-code">{flight.originCode} · {flight.origin.city}</div>
                </div>
                <div className="route-line" />
                <div className="summary-point">
                  <div className="summary-time">{flight.arrTime}</div>
                  <div className="summary-code">{flight.destinationCode} · {flight.destination.city}</div>
                </div>
              </div>
              <div className="summary-sub">Duration: {flight.duration.label} · {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}</div>
            </div>
            {idx < selectedLegs.length - 1 && <div className="summary-divider" />}
          </div>
        ))}

        <div className="summary-divider" />

        <div className="summary-section">
          <h3><User size={17} /> Passenger</h3>
          <div className="summary-strong">{passenger.firstName} {passenger.lastName}</div>
          <div className="summary-sub">{passenger.email} · {passenger.phone}</div>
        </div>

        <div className="summary-divider" />

        <div className="summary-section summary-two-col">
          <div>
            <h3><Ticket size={17} /> Fare</h3>
            <div className="summary-strong">{fare.name}</div>
          </div>
          <div>
            <h3><Armchair size={17} /> Seat</h3>
            <div className="summary-strong">{seat || 'Not selected'}</div>
          </div>
        </div>
      </div>

      <div className="price-card card">
        <h3>Price details</h3>
        <div className="price-line"><span>Base fare ({selectedLegs.length > 1 ? `${selectedLegs.length} flights, ` : ''}{fare.name})</span><span>{formatCurrency(baseFare)}</span></div>
        <div className="price-line"><span>Taxes & fees</span><span>{formatCurrency(taxes)}</span></div>
        <div className="price-total">
          <span>Total amount</span>
          <span>{formatCurrency(total)}</span>
        </div>
        <button className="btn-primary confirm-btn" onClick={() => onConfirm(total)} disabled={confirming}>
          {confirming ? 'Confirming…' : 'Confirm Booking'}
        </button>
      </div>

      <style>{`
        .booking-summary { display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px; align-items: start; }
        .summary-card, .price-card { padding: 24px; }
        .summary-section { display: flex; flex-direction: column; gap: 10px; }
        .summary-section h3 { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.03em; font-family: var(--font-body); font-weight: 700; }
        .summary-divider { height: 1px; background: var(--line-soft); margin: 18px 0; }
        .summary-strong { font-size: 15.5px; font-weight: 700; color: var(--navy-2); }
        .summary-sub { font-size: 13px; color: var(--ink-soft); margin-top: 2px; }
        .summary-route { display: flex; align-items: center; margin: 6px 0; }
        .summary-point .summary-time { font-family: var(--font-mono); font-size: 20px; font-weight: 700; color: var(--ink); }
        .summary-point .summary-code { font-size: 12.5px; color: var(--ink-soft); font-weight: 600; margin-top: 2px; }
        .summary-two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

        .price-card { display: flex; flex-direction: column; gap: 12px; position: sticky; top: 90px; }
        .price-card h3 { font-size: 15px; margin-bottom: 4px; }
        .price-line { display: flex; justify-content: space-between; font-size: 14px; color: var(--ink-soft); }
        .price-total {
          display: flex; justify-content: space-between; align-items: center;
          font-family: var(--font-display); font-weight: 700; font-size: 22px; color: var(--navy-2);
          border-top: 1.5px dashed var(--line); padding-top: 14px; margin-top: 4px;
        }
        .confirm-btn { width: 100%; padding: 15px; font-size: 15.5px; margin-top: 4px; }

        @media (max-width: 860px) {
          .booking-summary { grid-template-columns: 1fr; }
          .price-card { position: static; }
        }
      `}</style>
    </div>
  );
}
