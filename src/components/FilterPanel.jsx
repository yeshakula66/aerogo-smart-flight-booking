import { SlidersHorizontal, X } from 'lucide-react';
import { AIRLINES } from '../data/flights';
import { formatCurrency } from '../utils/helpers';

const TIME_BUCKETS = [
  { id: 'early', label: 'Before 6 AM', test: (h) => h < 6 },
  { id: 'morning', label: '6 AM – 12 PM', test: (h) => h >= 6 && h < 12 },
  { id: 'afternoon', label: '12 PM – 6 PM', test: (h) => h >= 12 && h < 18 },
  { id: 'evening', label: 'After 6 PM', test: (h) => h >= 18 },
];

export { TIME_BUCKETS };

export default function FilterPanel({ filters, setFilters, maxPrice, isOpen, onClose }) {
  const toggleAirline = (code) => {
    setFilters((f) => ({
      ...f,
      airlines: f.airlines.includes(code) ? f.airlines.filter((c) => c !== code) : [...f.airlines, code],
    }));
  };

  const toggleTimeBucket = (id) => {
    setFilters((f) => ({
      ...f,
      timeBuckets: f.timeBuckets.includes(id) ? f.timeBuckets.filter((t) => t !== id) : [...f.timeBuckets, id],
    }));
  };

  const reset = () => {
    setFilters({ airlines: [], stops: 'any', maxPrice, timeBuckets: [] });
  };

  return (
    <>
      {isOpen && <div className="filter-backdrop" onClick={onClose} />}
      <aside className={`filter-panel card ${isOpen ? 'open' : ''}`}>
        <div className="filter-header">
          <span><SlidersHorizontal size={16} /> Filters</span>
          <div className="filter-header-actions">
            <button type="button" className="filter-reset" onClick={reset}>Reset</button>
            <button type="button" className="filter-close" onClick={onClose} aria-label="Close filters"><X size={18} /></button>
          </div>
        </div>

        <div className="filter-group">
          <h4>Airlines</h4>
          {AIRLINES.map((a) => (
            <label className="filter-checkbox" key={a.code}>
              <input
                type="checkbox"
                checked={filters.airlines.includes(a.code)}
                onChange={() => toggleAirline(a.code)}
              />
              {a.name}
            </label>
          ))}
        </div>

        <div className="filter-group">
          <h4>Stops</h4>
          {[
            { id: 'any', label: 'Any' },
            { id: 'nonstop', label: 'Non-stop' },
            { id: 'onestop', label: '1 stop' },
          ].map((opt) => (
            <label className="filter-radio" key={opt.id}>
              <input
                type="radio"
                name="stops"
                checked={filters.stops === opt.id}
                onChange={() => setFilters((f) => ({ ...f, stops: opt.id }))}
              />
              {opt.label}
            </label>
          ))}
        </div>

        <div className="filter-group">
          <h4>Max price: {formatCurrency(filters.maxPrice)}</h4>
          <input
            type="range"
            min={0}
            max={maxPrice}
            step={100}
            value={filters.maxPrice}
            onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
            className="price-slider"
          />
        </div>

        <div className="filter-group">
          <h4>Departure time</h4>
          {TIME_BUCKETS.map((b) => (
            <label className="filter-checkbox" key={b.id}>
              <input
                type="checkbox"
                checked={filters.timeBuckets.includes(b.id)}
                onChange={() => toggleTimeBucket(b.id)}
              />
              {b.label}
            </label>
          ))}
        </div>

        <button type="button" className="btn-primary filter-apply-mobile" onClick={onClose}>Show results</button>

        <style>{`
          .filter-panel {
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            position: sticky;
            top: 84px;
            height: fit-content;
          }
          .filter-header { display: flex; align-items: center; justify-content: space-between; font-weight: 700; font-size: 15px; color: var(--navy-2); }
          .filter-header > span { display: flex; align-items: center; gap: 8px; }
          .filter-header-actions { display: flex; align-items: center; gap: 10px; }
          .filter-reset { background: none; border: none; color: var(--teal-deep); font-weight: 600; font-size: 13px; }
          .filter-close { display: none; background: none; border: none; color: var(--ink-soft); }
          .filter-group h4 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.03em; color: var(--ink-soft); margin-bottom: 10px; font-family: var(--font-body); font-weight: 700; }
          .filter-checkbox, .filter-radio {
            display: flex; align-items: center; gap: 9px;
            font-size: 14px; color: var(--ink); padding: 6px 0; cursor: pointer;
          }
          .filter-checkbox input, .filter-radio input { accent-color: var(--teal-deep); width: 16px; height: 16px; }
          .price-slider { width: 100%; accent-color: var(--teal-deep); }
          .filter-apply-mobile { display: none; }
          .filter-backdrop { display: none; }

          @media (max-width: 900px) {
            .filter-panel {
              position: fixed;
              top: 0; right: -100%;
              width: min(340px, 88vw);
              height: 100vh;
              border-radius: 0;
              overflow-y: auto;
              z-index: 60;
              transition: right 0.25s ease;
            }
            .filter-panel.open { right: 0; }
            .filter-close { display: block; }
            .filter-apply-mobile { display: flex; margin-top: auto; }
            .filter-backdrop {
              display: block;
              position: fixed; inset: 0; background: rgba(11,18,32,0.4); z-index: 55;
            }
          }
        `}</style>
      </aside>
    </>
  );
}
