import { useMemo, useState, useEffect } from 'react';
import { PlaneTakeoff, SearchX } from 'lucide-react';
import { searchFlights, getAirport } from '../data/flights';
import FlightCard from './FlightCard';
import FilterPanel, { TIME_BUCKETS } from './FilterPanel';
import SortBar from './SortBar';
import { formatDate } from '../utils/helpers';

export default function SearchResults({ searchParams, onSelectFlight, activeLegIndex, onLegChange }) {
  const legs = useMemo(() => {
    if (searchParams.tripType === 'multicity') {
      return searchParams.segments.map((s) => ({ originCode: s.origin, destinationCode: s.destination, date: s.date }));
    }
    if (searchParams.tripType === 'roundtrip') {
      return [
        { originCode: searchParams.origin, destinationCode: searchParams.destination, date: searchParams.departDate, label: 'Outbound' },
        { originCode: searchParams.destination, destinationCode: searchParams.origin, date: searchParams.returnDate, label: 'Return' },
      ];
    }
    return [{ originCode: searchParams.origin, destinationCode: searchParams.destination, date: searchParams.departDate }];
  }, [searchParams]);

  const currentLeg = legs[activeLegIndex] || legs[0];
  const allFlights = useMemo(
    () => searchFlights({ originCode: currentLeg.originCode, destinationCode: currentLeg.destinationCode }),
    [currentLeg]
  );

  const maxPrice = useMemo(
    () => (allFlights.length ? Math.max(...allFlights.map((f) => f.price)) : 10000),
    [allFlights]
  );

  const [filters, setFilters] = useState({ airlines: [], stops: 'any', maxPrice: 10000, timeBuckets: [] });
  const [sortBy, setSortBy] = useState('cheapest');
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Reset max price ceiling when the active leg (route) changes
  useEffect(() => {
    setFilters((f) => ({ ...f, maxPrice }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLeg.originCode, currentLeg.destinationCode]);

  const filtered = useMemo(() => {
    let list = allFlights.filter((f) => f.price <= filters.maxPrice);
    if (filters.airlines.length) list = list.filter((f) => filters.airlines.includes(f.airlineCode));
    if (filters.stops === 'nonstop') list = list.filter((f) => f.stops === 0);
    if (filters.stops === 'onestop') list = list.filter((f) => f.stops >= 1);
    if (filters.timeBuckets.length) {
      list = list.filter((f) => {
        const hour = Number(f.depTime.split(':')[0]);
        return filters.timeBuckets.some((id) => TIME_BUCKETS.find((b) => b.id === id).test(hour));
      });
    }
    return list;
  }, [allFlights, filters]);

  const sorted = useMemo(() => {
    const list = [...filtered];
    switch (sortBy) {
      case 'cheapest': return list.sort((a, b) => a.price - b.price);
      case 'fastest': return list.sort((a, b) => a.duration.minutes - b.duration.minutes);
      case 'earliest': return list.sort((a, b) => a.depTime.localeCompare(b.depTime));
      case 'latest': return list.sort((a, b) => b.depTime.localeCompare(a.depTime));
      default: return list;
    }
  }, [filtered, sortBy]);

  const originAirport = getAirport(currentLeg.originCode);
  const destAirport = getAirport(currentLeg.destinationCode);

  return (
    <div className="results-view">
      <div className="container">
        <div className="results-heading">
          <h2>
            <PlaneTakeoff size={20} /> {originAirport?.city} → {destAirport?.city}
          </h2>
          <p className="results-date">{formatDate(currentLeg.date)}</p>
        </div>

        {legs.length > 1 && (
          <div className="leg-tabs">
            {legs.map((leg, idx) => {
              const o = getAirport(leg.originCode);
              const d = getAirport(leg.destinationCode);
              return (
                <button
                  key={idx}
                  className={`leg-tab ${activeLegIndex === idx ? 'active' : ''}`}
                  onClick={() => onLegChange(idx)}
                >
                  {leg.label ? `${leg.label}: ` : `Flight ${idx + 1}: `}{o?.code} → {d?.code}
                </button>
              );
            })}
          </div>
        )}

        <div className="results-layout">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            maxPrice={maxPrice}
            isOpen={filtersOpen}
            onClose={() => setFiltersOpen(false)}
          />

          <div className="results-main">
            <SortBar
              sortBy={sortBy}
              setSortBy={setSortBy}
              resultCount={sorted.length}
              onOpenFilters={() => setFiltersOpen(true)}
            />

            {allFlights.length === 0 ? (
              <div className="empty-state card">
                <SearchX size={38} />
                <h3>No flights on this route yet</h3>
                <p>We don't have flights between {originAirport?.city} and {destAirport?.city} in our mock inventory. Try another city pair, like Hyderabad → Mumbai.</p>
              </div>
            ) : sorted.length === 0 ? (
              <div className="empty-state card">
                <SearchX size={38} />
                <h3>No flights match your filters</h3>
                <p>Try widening your price range or clearing an airline / time filter.</p>
              </div>
            ) : (
              <div className="flight-list">
                {sorted.map((f) => (
                  <FlightCard key={f.id} flight={f} onSelect={(flight) => onSelectFlight(flight, activeLegIndex)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .results-view { padding: 28px 0 60px; }
        .results-heading { margin-bottom: 6px; }
        .results-heading h2 { display: flex; align-items: center; gap: 10px; font-size: 24px; }
        .results-date { color: var(--ink-soft); font-size: 14px; margin-top: 4px; font-weight: 500; }
        .leg-tabs { display: flex; gap: 8px; margin: 16px 0; flex-wrap: wrap; }
        .leg-tab {
          border: 1.5px solid var(--line); background: var(--paper);
          padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; color: var(--ink-soft);
        }
        .leg-tab.active { background: var(--teal-deep); border-color: var(--teal-deep); color: #fff; }
        .results-layout { display: grid; grid-template-columns: 260px 1fr; gap: 24px; margin-top: 20px; align-items: start; }
        .flight-list { display: flex; flex-direction: column; gap: 14px; }
        .empty-state {
          padding: 48px 24px; text-align: center; color: var(--ink-soft);
          display: flex; flex-direction: column; align-items: center; gap: 10px;
        }
        .empty-state svg { color: var(--line); }
        .empty-state h3 { color: var(--navy-2); font-size: 18px; }
        .empty-state p { max-width: 42ch; font-size: 14px; line-height: 1.5; }

        @media (max-width: 900px) {
          .results-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
