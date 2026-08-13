import { useMemo } from 'react';
import { generateSeatMap } from '../utils/helpers';

const LEFT_COLS = ['A', 'B', 'C'];
const RIGHT_COLS = ['D', 'E', 'F'];

export default function SeatMap({ flightId, selectedSeat, onSelectSeat }) {
  const seats = useMemo(() => generateSeatMap(flightId), [flightId]);
  const rows = useMemo(() => {
    const grouped = {};
    seats.forEach((s) => {
      grouped[s.row] = grouped[s.row] || {};
      grouped[s.row][s.col] = s;
    });
    return grouped;
  }, [seats]);

  const renderSeat = (seat) => {
    if (!seat) return <div className="seat-slot empty" />;
    const isSelected = selectedSeat === seat.id;
    const cls = seat.occupied ? 'occupied' : isSelected ? 'selected' : 'available';
    return (
      <button
        type="button"
        className={`seat-slot ${cls}`}
        disabled={seat.occupied}
        onClick={() => onSelectSeat(seat.id)}
        aria-label={`Seat ${seat.id}${seat.occupied ? ', occupied' : isSelected ? ', selected' : ', available'}`}
        aria-pressed={isSelected}
      >
        {seat.col}
      </button>
    );
  };

  return (
    <div className="seat-map-wrap">
      <div className="seat-legend">
        <span><i className="legend-swatch available" /> Available</span>
        <span><i className="legend-swatch selected" /> Selected</span>
        <span><i className="legend-swatch occupied" /> Occupied</span>
      </div>

      <div className="seat-map card">
        <div className="cabin-label">Front of aircraft</div>
        <div className="seat-header">
          {LEFT_COLS.map((c) => <span key={c}>{c}</span>)}
          <span className="aisle-label" />
          {RIGHT_COLS.map((c) => <span key={c}>{c}</span>)}
        </div>

        <div className="seat-rows">
          {Object.keys(rows).map(Number).sort((a, b) => a - b).map((rowNum) => (
            <div className="seat-row" key={rowNum}>
              <span className="row-number">{rowNum}</span>
              {LEFT_COLS.map((c) => <div key={c}>{renderSeat(rows[rowNum][c])}</div>)}
              <div className="aisle" />
              {RIGHT_COLS.map((c) => <div key={c}>{renderSeat(rows[rowNum][c])}</div>)}
              {rows[rowNum]['A'].isExitRow && <span className="exit-tag">Exit</span>}
            </div>
          ))}
        </div>
      </div>

      {selectedSeat && (
        <div className="selected-seat-banner">
          Selected seat: <strong>{selectedSeat}</strong>
        </div>
      )}

      <style>{`
        .seat-map-wrap { display: flex; flex-direction: column; gap: 16px; }
        .seat-legend { display: flex; gap: 20px; font-size: 13.5px; color: var(--ink-soft); font-weight: 600; flex-wrap: wrap; }
        .seat-legend span { display: flex; align-items: center; gap: 7px; }
        .legend-swatch { width: 16px; height: 16px; border-radius: 5px; display: inline-block; }
        .legend-swatch.available { background: var(--sky-deep); border: 1.5px solid var(--line); }
        .legend-swatch.selected { background: var(--teal-deep); }
        .legend-swatch.occupied { background: #C7CDD8; }

        .seat-map { padding: 24px; overflow-x: auto; }
        .cabin-label { text-align: center; font-size: 12px; font-weight: 700; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 18px; }
        .seat-header {
          display: grid;
          grid-template-columns: 24px repeat(3, 34px) 24px repeat(3, 34px) 40px;
          gap: 6px;
          justify-items: center;
          font-size: 12px;
          font-weight: 700;
          color: var(--ink-soft);
          margin-bottom: 8px;
          min-width: 320px;
        }
        .seat-header > span:first-child { grid-column: 2; }
        .seat-rows { display: flex; flex-direction: column; gap: 6px; min-width: 320px; }
        .seat-row {
          display: grid;
          grid-template-columns: 24px repeat(3, 34px) 24px repeat(3, 34px) 40px;
          gap: 6px;
          align-items: center;
        }
        .row-number { font-family: var(--font-mono); font-size: 12px; color: var(--ink-soft); text-align: center; font-weight: 600; }
        .aisle { width: 24px; }
        .seat-slot {
          width: 34px; height: 34px; border-radius: 8px;
          font-size: 11px; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          border: 1.5px solid transparent;
        }
        .seat-slot.empty { background: transparent; }
        .seat-slot.available { background: var(--sky-deep); color: var(--navy-2); border-color: var(--line); }
        .seat-slot.available:hover { border-color: var(--teal-deep); }
        .seat-slot.selected { background: var(--teal-deep); color: #fff; transform: scale(1.05); }
        .seat-slot.occupied { background: #E4E7EE; color: #A6ADBB; cursor: not-allowed; }
        .exit-tag {
          font-size: 10px; font-weight: 700; color: var(--amber-deep);
          text-transform: uppercase; letter-spacing: 0.03em; margin-left: 4px;
        }
        .selected-seat-banner {
          background: var(--sky-deep); color: var(--navy-2);
          padding: 12px 16px; border-radius: var(--radius-sm);
          font-size: 14px; font-weight: 600; text-align: center;
        }
      `}</style>
    </div>
  );
}
