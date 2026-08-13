import { Plus, Trash2 } from 'lucide-react';
import { AIRPORTS } from '../data/flights';
import { todayISO } from '../utils/helpers';

export default function MultiCitySearch({ segments, onChange }) {
  const updateSegment = (idx, field, value) => {
    const next = segments.map((s, i) => (i === idx ? { ...s, [field]: value } : s));
    onChange(next);
  };

  const addSegment = () => {
    if (segments.length >= 5) return;
    const last = segments[segments.length - 1];
    onChange([
      ...segments,
      { origin: last?.destination || '', destination: '', date: last?.date || todayISO() },
    ]);
  };

  const removeSegment = (idx) => {
    if (segments.length <= 2) return;
    onChange(segments.filter((_, i) => i !== idx));
  };

  return (
    <div className="multi-city">
      {segments.map((seg, idx) => (
        <div className="segment-row" key={idx}>
          <span className="segment-num">{idx + 1}</span>

          <select
            className="field-input"
            value={seg.origin}
            onChange={(e) => updateSegment(idx, 'origin', e.target.value)}
            aria-label={`Segment ${idx + 1} origin`}
          >
            <option value="">From</option>
            {AIRPORTS.map((a) => (
              <option key={a.code} value={a.code}>{a.city} ({a.code})</option>
            ))}
          </select>

          <select
            className="field-input"
            value={seg.destination}
            onChange={(e) => updateSegment(idx, 'destination', e.target.value)}
            aria-label={`Segment ${idx + 1} destination`}
          >
            <option value="">To</option>
            {AIRPORTS.map((a) => (
              <option key={a.code} value={a.code}>{a.city} ({a.code})</option>
            ))}
          </select>

          <input
            type="date"
            className="field-input"
            value={seg.date}
            min={todayISO()}
            onChange={(e) => updateSegment(idx, 'date', e.target.value)}
            aria-label={`Segment ${idx + 1} date`}
          />

          <button
            type="button"
            className="segment-remove"
            onClick={() => removeSegment(idx)}
            disabled={segments.length <= 2}
            aria-label="Remove segment"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      <button type="button" className="add-segment-btn" onClick={addSegment} disabled={segments.length >= 5}>
        <Plus size={16} /> Add flight
      </button>

      <style>{`
        .multi-city { display: flex; flex-direction: column; gap: 10px; }
        .segment-row {
          display: grid;
          grid-template-columns: 24px 1fr 1fr 1fr 36px;
          gap: 8px;
          align-items: center;
        }
        .segment-num {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          color: var(--ink-soft);
          text-align: center;
        }
        .field-input {
          border: 1.5px solid var(--line);
          border-radius: var(--radius-sm);
          padding: 10px 10px;
          font-size: 14px;
          background: var(--paper);
          color: var(--ink);
          width: 100%;
        }
        .field-input:focus { border-color: var(--teal-deep); outline: none; }
        .segment-remove {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          border: 1.5px solid var(--line);
          background: var(--paper);
          color: var(--coral);
        }
        .segment-remove:disabled { opacity: 0.35; cursor: not-allowed; }
        .add-segment-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          align-self: flex-start;
          background: var(--sky-deep);
          color: var(--navy-2);
          border: none;
          padding: 9px 14px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 13.5px;
        }
        .add-segment-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        @media (max-width: 640px) {
          .segment-row { grid-template-columns: 1fr 1fr; row-gap: 8px; }
          .segment-num { display: none; }
          .segment-remove { grid-column: 2; justify-self: end; }
        }
      `}</style>
    </div>
  );
}
