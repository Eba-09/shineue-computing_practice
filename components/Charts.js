// Small chart pieces in plain HTML/CSS (no chart library): one hue, value labels in text colour,
// hover tooltip from data-tip. Every chart on a page also has a table or list with the same numbers.

// Vertical bars: items [{ key, pct, label, sub, tip }]
export function ColumnChart({ items, height = 160 }) {
  return (
    <div className="colchart" role="img" aria-label="Хичээл бүрийн оноо, хувиар" style={{ '--h': `${height}px` }}>
      <div className="colchart-grid" aria-hidden>
        <span>100%</span>
        <span>50%</span>
        <span>0</span>
      </div>
      <div className="colchart-bars">
        {items.map((it) => (
          <div key={it.key} className="col" data-tip={it.tip}>
            <div className="col-track">
              <i style={{ height: `${Math.max(2, it.pct ?? 0)}%` }} />
            </div>
            <b>{it.label}</b>
            {it.sub && <small>{it.sub}</small>}
          </div>
        ))}
      </div>
    </div>
  );
}

// Horizontal bars with the value at the end: items [{ key, label, pct, note }]
export function BarList({ items }) {
  return (
    <ul className="barlist">
      {items.map((it) => (
        <li key={it.key}>
          <span className="bl-label">{it.label}</span>
          <span className="bl-track" data-tip={it.note || `${it.pct}%`}>
            <i style={{ width: `${it.pct ?? 0}%` }} />
          </span>
          <span className="bl-val">{it.pct === null ? '—' : `${it.pct}%`}</span>
        </li>
      ))}
    </ul>
  );
}

// Heat cell for a percentage: 5 steps of one hue, light → dark.
export function heat(p) {
  if (p === null || p === undefined) return 'h-none';
  if (p < 40) return 'h1';
  if (p < 60) return 'h2';
  if (p < 75) return 'h3';
  if (p < 90) return 'h4';
  return 'h5';
}
