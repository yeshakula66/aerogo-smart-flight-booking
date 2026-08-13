import { Check, Luggage, Briefcase, UtensilsCrossed, RefreshCw, Armchair } from 'lucide-react';
import { FARE_TIERS } from '../data/flights';
import { formatCurrency } from '../utils/helpers';

export default function FareComparison({ basePrice, selectedFareId, onSelect }) {
  return (
    <div className="fare-comparison">
      {FARE_TIERS.map((tier) => {
        const total = basePrice + tier.priceDelta;
        const selected = selectedFareId === tier.id;
        return (
          <button
            type="button"
            key={tier.id}
            className={`fare-card card ${selected ? 'selected' : ''}`}
            onClick={() => onSelect(tier.id)}
          >
            {tier.id === 'standard' && <span className="fare-popular">Most popular</span>}
            <h3 className="fare-name">{tier.name}</h3>
            <div className="fare-price">{formatCurrency(total)}</div>

            <ul className="fare-features">
              <li><Luggage size={15} /> Checked baggage: <strong>{tier.checkedBaggage}</strong></li>
              <li><Briefcase size={15} /> Cabin baggage: <strong>{tier.cabinBaggage}</strong></li>
              <li><UtensilsCrossed size={15} /> Meal: <strong>{tier.meal}</strong></li>
              <li><RefreshCw size={15} /> {tier.cancellation}</li>
              <li><Armchair size={15} /> Seat selection: <strong>{tier.seatSelection}</strong></li>
            </ul>

            <div className={`fare-select ${selected ? 'is-selected' : ''}`}>
              {selected ? (<><Check size={15} /> Selected</>) : 'Choose fare'}
            </div>
          </button>
        );
      })}

      <style>{`
        .fare-comparison {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .fare-card {
          padding: 22px 20px;
          text-align: left;
          border: 2px solid var(--line-soft);
          display: flex;
          flex-direction: column;
          gap: 14px;
          position: relative;
          transition: border-color 0.15s ease, transform 0.15s ease;
        }
        .fare-card:hover { border-color: var(--teal); transform: translateY(-2px); }
        .fare-card.selected { border-color: var(--teal-deep); box-shadow: var(--shadow-md); }
        .fare-popular {
          position: absolute; top: -11px; left: 20px;
          background: var(--amber); color: var(--navy-2);
          font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px;
          text-transform: uppercase; letter-spacing: 0.02em;
        }
        .fare-name { font-size: 18px; }
        .fare-price { font-family: var(--font-display); font-size: 26px; font-weight: 700; color: var(--navy-2); }
        .fare-features { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 9px; flex: 1; }
        .fare-features li { display: flex; align-items: flex-start; gap: 8px; font-size: 13.5px; color: var(--ink-soft); line-height: 1.4; }
        .fare-features li svg { flex-shrink: 0; margin-top: 1px; color: var(--teal-deep); }
        .fare-features li strong { color: var(--ink); font-weight: 600; }
        .fare-select {
          text-align: center; padding: 10px; border-radius: var(--radius-sm);
          background: var(--sky-deep); color: var(--navy-2); font-weight: 700; font-size: 13.5px;
          display: flex; align-items: center; justify-content: center; gap: 6px;
        }
        .fare-select.is-selected { background: var(--teal-deep); color: #fff; }

        @media (max-width: 800px) {
          .fare-comparison { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
