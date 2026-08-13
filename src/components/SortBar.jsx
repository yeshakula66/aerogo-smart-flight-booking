import { SlidersHorizontal } from 'lucide-react';

export const SORT_OPTIONS = [
  { id: 'cheapest', label: 'Cheapest' },
  { id: 'fastest', label: 'Fastest' },
  { id: 'earliest', label: 'Earliest departure' },
  { id: 'latest', label: 'Latest departure' },
];

export default function SortBar({ sortBy, setSortBy, resultCount, onOpenFilters }) {
  return (
    <div className="sort-bar">
      <div className="sort-count">{resultCount} flight{resultCount !== 1 ? 's' : ''} found</div>

      <div className="sort-controls">
        <button type="button" className="filter-open-btn" onClick={onOpenFilters}>
          <SlidersHorizontal size={15} /> Filters
        </button>
        <div className="sort-pills">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`sort-pill ${sortBy === opt.id ? 'active' : ''}`}
              onClick={() => setSortBy(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .sort-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }
        .sort-count { font-size: 14px; font-weight: 600; color: var(--ink-soft); }
        .sort-controls { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .filter-open-btn {
          display: none;
          align-items: center; gap: 6px;
          background: var(--paper); border: 1.5px solid var(--line);
          padding: 8px 14px; border-radius: 999px; font-weight: 600; font-size: 13.5px; color: var(--navy-2);
        }
        .sort-pills { display: flex; gap: 6px; flex-wrap: wrap; }
        .sort-pill {
          border: 1.5px solid var(--line);
          background: var(--paper);
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          color: var(--ink-soft);
          transition: all 0.15s ease;
        }
        .sort-pill.active { background: var(--navy-2); border-color: var(--navy-2); color: #fff; }
        .sort-pill:hover:not(.active) { border-color: var(--teal-deep); color: var(--teal-deep); }

        @media (max-width: 900px) {
          .filter-open-btn { display: inline-flex; }
        }
      `}</style>
    </div>
  );
}
