import { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight, Users, ChevronDown, Search, AlertCircle } from 'lucide-react';
import { AIRPORTS } from '../data/flights';
import { todayISO } from '../utils/helpers';
import MultiCitySearch from './MultiCitySearch';

const TRIP_TYPES = [
  { id: 'oneway', label: 'One-way' },
  { id: 'roundtrip', label: 'Round-trip' },
  { id: 'multicity', label: 'Multi-city' },
];

export default function SearchBox({ onSearch }) {
  const [tripType, setTripType] = useState('oneway');
  const [origin, setOrigin] = useState('HYD');
  const [destination, setDestination] = useState('BOM');
  const [departDate, setDepartDate] = useState(todayISO());
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
  const [passengerOpen, setPassengerOpen] = useState(false);
  const [segments, setSegments] = useState([
    { origin: 'HYD', destination: 'BOM', date: todayISO() },
    { origin: 'BOM', destination: 'DEL', date: todayISO() },
  ]);
  const [error, setError] = useState('');
  const passengerRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (passengerRef.current && !passengerRef.current.contains(e.target)) {
        setPassengerOpen(false);
      }
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const swapCities = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const totalPassengers = passengers.adults + passengers.children + passengers.infants;

  const updatePassenger = (key, delta) => {
    setPassengers((prev) => {
      const next = { ...prev, [key]: Math.max(key === 'adults' ? 1 : 0, prev[key] + delta) };
      if (next.adults + next.children + next.infants > 9) return prev;
      return next;
    });
  };

  const validate = () => {
    if (tripType === 'multicity') {
      for (const seg of segments) {
        if (!seg.origin || !seg.destination) return 'Please select origin and destination for every flight.';
        if (seg.origin === seg.destination) return 'Origin and destination cannot be the same in a segment.';
        if (!seg.date) return 'Please select a date for every flight.';
      }
      return '';
    }
    if (!origin || !destination) return 'Please select both origin and destination.';
    if (origin === destination) return 'Origin and destination cannot be the same.';
    if (!departDate) return 'Please select a departure date.';
    if (tripType === 'roundtrip') {
      if (!returnDate) return 'Please select a return date.';
      if (returnDate < departDate) return 'Return date cannot be before the departure date.';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    onSearch({
      tripType,
      origin,
      destination,
      departDate,
      returnDate,
      passengers,
      segments,
    });
  };

  return (
    <form className="search-box card" onSubmit={handleSubmit}>
      <div className="trip-tabs">
        {TRIP_TYPES.map((t) => (
          <button
            type="button"
            key={t.id}
            className={`trip-tab ${tripType === t.id ? 'active' : ''}`}
            onClick={() => setTripType(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tripType === 'multicity' ? (
        <MultiCitySearch segments={segments} onChange={setSegments} />
      ) : (
        <div className="search-grid">
          <div className="field field-origin">
            <label>From</label>
            <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
              {AIRPORTS.map((a) => (
                <option key={a.code} value={a.code}>{a.city} ({a.code})</option>
              ))}
            </select>
          </div>

          <button type="button" className="swap-btn" onClick={swapCities} aria-label="Swap origin and destination">
            <ArrowLeftRight size={16} />
          </button>

          <div className="field field-destination">
            <label>To</label>
            <select value={destination} onChange={(e) => setDestination(e.target.value)}>
              {AIRPORTS.map((a) => (
                <option key={a.code} value={a.code}>{a.city} ({a.code})</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Departure</label>
            <input type="date" value={departDate} min={todayISO()} onChange={(e) => setDepartDate(e.target.value)} />
          </div>

          <div className="field">
            <label>Return {tripType === 'oneway' && <span className="field-optional">(round-trip only)</span>}</label>
            <input
              type="date"
              value={returnDate}
              min={departDate || todayISO()}
              disabled={tripType !== 'roundtrip'}
              onChange={(e) => setReturnDate(e.target.value)}
            />
          </div>

          <div className="field field-passengers" ref={passengerRef}>
            <label>Travelers</label>
            <button type="button" className="passenger-trigger" onClick={() => setPassengerOpen((o) => !o)}>
              <Users size={15} />
              <span>{totalPassengers} {totalPassengers === 1 ? 'Traveler' : 'Travelers'}</span>
              <ChevronDown size={14} />
            </button>

            {passengerOpen && (
              <div className="passenger-dropdown">
                {[
                  { key: 'adults', label: 'Adults', sub: '12+ years' },
                  { key: 'children', label: 'Children', sub: '2-11 years' },
                  { key: 'infants', label: 'Infants', sub: 'Under 2 years' },
                ].map((row) => (
                  <div className="passenger-row" key={row.key}>
                    <div>
                      <div className="passenger-label">{row.label}</div>
                      <div className="passenger-sub">{row.sub}</div>
                    </div>
                    <div className="stepper">
                      <button type="button" onClick={() => updatePassenger(row.key, -1)}>−</button>
                      <span>{passengers[row.key]}</span>
                      <button type="button" onClick={() => updatePassenger(row.key, 1)}>+</button>
                    </div>
                  </div>
                ))}
                <button type="button" className="passenger-done" onClick={() => setPassengerOpen(false)}>Done</button>
              </div>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="search-error"><AlertCircle size={15} /> {error}</div>
      )}

      <button type="submit" className="btn-primary search-submit">
        <Search size={17} /> Search Flights
      </button>

      <style>{`
        .search-box {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .trip-tabs {
          display: inline-flex;
          background: var(--sky-deep);
          padding: 4px;
          border-radius: 999px;
          gap: 2px;
          align-self: flex-start;
        }
        .trip-tab {
          border: none;
          background: transparent;
          padding: 8px 16px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 13.5px;
          color: var(--ink-soft);
        }
        .trip-tab.active { background: var(--navy-2); color: #fff; }
        .search-grid {
          display: grid;
          grid-template-columns: 1.2fr auto 1.2fr 1fr 1fr 1.1fr;
          gap: 10px;
          align-items: end;
        }
        .field { display: flex; flex-direction: column; gap: 6px; position: relative; }
        .field label { font-size: 12px; font-weight: 700; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.03em; }
        .field-optional { text-transform: none; font-weight: 500; }
        .field select, .field input[type="date"] {
          border: 1.5px solid var(--line);
          border-radius: var(--radius-sm);
          padding: 11px 12px;
          font-size: 14.5px;
          font-weight: 500;
          background: var(--paper);
          color: var(--ink);
        }
        .field select:focus, .field input:focus { border-color: var(--teal-deep); outline: none; }
        .field input:disabled { background: var(--sky-deep); color: var(--ink-soft); cursor: not-allowed; }
        .swap-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1.5px solid var(--line);
          background: var(--paper);
          color: var(--navy-2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2px;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .swap-btn:hover { border-color: var(--teal-deep); transform: rotate(180deg); }
        .passenger-trigger {
          display: flex;
          align-items: center;
          gap: 7px;
          border: 1.5px solid var(--line);
          border-radius: var(--radius-sm);
          padding: 11px 12px;
          background: var(--paper);
          font-size: 14px;
          font-weight: 500;
          color: var(--ink);
          width: 100%;
        }
        .passenger-dropdown {
          position: absolute;
          top: calc(100% + 6px);
          right: 0;
          width: 260px;
          background: var(--paper);
          border: 1px solid var(--line-soft);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 14px;
          z-index: 30;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .passenger-row { display: flex; align-items: center; justify-content: space-between; }
        .passenger-label { font-size: 14px; font-weight: 600; color: var(--ink); }
        .passenger-sub { font-size: 12px; color: var(--ink-soft); }
        .stepper { display: flex; align-items: center; gap: 10px; }
        .stepper button {
          width: 26px; height: 26px; border-radius: 50%;
          border: 1.5px solid var(--line); background: var(--paper);
          font-size: 16px; line-height: 1; color: var(--navy-2); font-weight: 700;
        }
        .stepper span { min-width: 14px; text-align: center; font-weight: 600; }
        .passenger-done {
          margin-top: 4px;
          background: var(--navy-2); color: #fff; border: none;
          padding: 9px; border-radius: var(--radius-sm); font-weight: 600; font-size: 13.5px;
        }
        .search-error {
          display: flex; align-items: center; gap: 7px;
          color: var(--coral); font-size: 13.5px; font-weight: 600;
          background: #FCEEEC; padding: 9px 12px; border-radius: var(--radius-sm);
        }
        .search-submit { align-self: flex-start; padding: 14px 32px; font-size: 15.5px; }

        @media (max-width: 900px) {
          .search-grid { grid-template-columns: 1fr 1fr; }
          .swap-btn { display: none; }
        }
        @media (max-width: 560px) {
          .search-grid { grid-template-columns: 1fr; }
          .search-submit { width: 100%; }
        }
      `}</style>
    </form>
  );
}
