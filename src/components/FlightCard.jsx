import { Plane, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export default function FlightCard({ flight, onSelect }) {
  const stopsLabel = flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`;

  return (
    <div className="flight-card card">
      <div className="fc-airline">
        <span className="fc-airline-icon" style={{ background: flight.airline.color }}>
          <Plane size={16} color="#fff" />
        </span>
        <div>
          <div className="fc-airline-name">{flight.airline.name}</div>
          <div className="fc-flight-number">{flight.flightNumber}</div>
        </div>
      </div>

      <div className="fc-route">
        <div className="fc-point">
          <div className="fc-time">{flight.depTime}</div>
          <div className="fc-code">{flight.originCode}</div>
        </div>

        <div className="fc-path">
          <div className="route-line" />
          <div className="fc-duration">{flight.duration.label}</div>
          <div className="fc-stops">{stopsLabel}</div>
        </div>

        <div className="fc-point">
          <div className="fc-time">{flight.arrTime}</div>
          <div className="fc-code">{flight.destinationCode}</div>
        </div>
      </div>

      <div className="fc-fare">
        <span className="badge fc-fare-badge">{flight.fareType}</span>
      </div>

      <div className="fc-price-col">
        <div className="fc-price">{formatCurrency(flight.price)}</div>
        <div className="fc-price-sub">per adult</div>
        <button className="btn-primary fc-select" onClick={() => onSelect(flight)}>
          Select <ArrowRight size={15} />
        </button>
      </div>

      <style>{`
        .flight-card {
          padding: 18px 20px;
          display: grid;
          grid-template-columns: 1.1fr 1.6fr 0.7fr 1fr;
          align-items: center;
          gap: 16px;
          transition: box-shadow 0.15s ease, transform 0.15s ease;
        }
        .flight-card:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); }

        .fc-airline { display: flex; align-items: center; gap: 10px; }
        .fc-airline-icon {
          width: 34px; height: 34px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .fc-airline-name { font-size: 13.5px; font-weight: 700; color: var(--navy-2); line-height: 1.3; }
        .fc-flight-number { font-family: var(--font-mono); font-size: 12px; color: var(--ink-soft); }

        .fc-route { display: flex; align-items: center; gap: 12px; }
        .fc-point { text-align: center; min-width: 52px; }
        .fc-time { font-family: var(--font-mono); font-size: 17px; font-weight: 700; color: var(--ink); }
        .fc-code { font-size: 12px; color: var(--ink-soft); font-weight: 600; margin-top: 2px; }
        .fc-path { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .fc-duration { font-size: 12px; color: var(--ink-soft); font-weight: 600; }
        .fc-stops { font-size: 11.5px; color: var(--teal-deep); font-weight: 600; }

        .fc-fare-badge { background: var(--sky-deep); color: var(--navy-2); }

        .fc-price-col { text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
        .fc-price { font-family: var(--font-display); font-size: 21px; font-weight: 700; color: var(--navy-2); }
        .fc-price-sub { font-size: 11.5px; color: var(--ink-soft); margin-bottom: 4px; }
        .fc-select { padding: 9px 16px; font-size: 13.5px; }

        @media (max-width: 860px) {
          .flight-card { grid-template-columns: 1fr 1fr; row-gap: 14px; }
          .fc-fare { order: 3; }
          .fc-price-col { order: 4; align-items: flex-start; text-align: left; }
        }
        @media (max-width: 480px) {
          .flight-card { grid-template-columns: 1fr; }
          .fc-price-col { align-items: stretch; }
          .fc-select { justify-content: center; }
        }
      `}</style>
    </div>
  );
}
