// Decorative hero cards. These use original abstract glyphs rather than brand
// logos so the hero stays entirely on the purple theme. Official brand marks
// appear only in the dedicated stack section.

export function CardGlyph({ kind }) {
  if (kind === 'component')
    return (
      <svg viewBox="0 0 120 56" className="hc-art" aria-hidden="true">
        <rect className="hc-node hc-n0" x="44" y="3" width="32" height="13" rx="4" />
        <path className="hc-wire" d="M60 16v9H26v8M60 25h34v8" />
        <rect className="hc-node hc-n1" x="8" y="33" width="36" height="13" rx="4" />
        <rect className="hc-node hc-n2" x="76" y="33" width="36" height="13" rx="4" />
      </svg>
    );
  if (kind === 'types')
    return (
      <svg viewBox="0 0 120 56" className="hc-art" aria-hidden="true">
        <path className="hc-brace" d="M26 8c-9 0-9 8-9 10v2c0 6-5 8-9 8 4 0 9 2 9 8v2c0 2 0 10 9 10" />
        <rect className="hc-bar hc-b0" x="40" y="12" width="46" height="6" rx="3" />
        <rect className="hc-bar hc-b1" x="40" y="25" width="64" height="6" rx="3" />
        <rect className="hc-bar hc-b2" x="40" y="38" width="34" height="6" rx="3" />
      </svg>
    );
  if (kind === 'pulse')
    return (
      <svg viewBox="0 0 120 56" className="hc-art" aria-hidden="true">
        <path className="hc-grid" d="M0 28h120" />
        <path className="hc-pulse" d="M2 28h22l7-17 9 34 8-24 7 14 6-7h51" />
      </svg>
    );
  if (kind === 'schema')
    return (
      <svg viewBox="0 0 120 56" className="hc-art" aria-hidden="true">
        {[4, 21, 38].map((y, i) => (
          <g key={y} className={`hc-row hc-r${i}`}>
            <rect x="4" y={y} width="112" height="14" rx="4" />
            <circle cx="15" cy={y + 7} r="3" />
            <rect className="hc-cell" x="26" y={y + 4} width={[46, 62, 34][i]} height="6" rx="3" />
          </g>
        ))}
      </svg>
    );
  if (kind === 'score')
    return (
      <svg viewBox="0 0 120 56" className="hc-art" aria-hidden="true">
        <circle className="hc-track" cx="28" cy="28" r="19" />
        <circle className="hc-ring" cx="28" cy="28" r="19" />
        <rect className="hc-bar hc-b0" x="60" y="14" width="52" height="6" rx="3" />
        <rect className="hc-bar hc-b1" x="60" y="26" width="38" height="6" rx="3" />
        <rect className="hc-bar hc-b2" x="60" y="38" width="46" height="6" rx="3" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 56" className="hc-art" aria-hidden="true">
      <path className="hc-wire" d="M12 40h26c10 0 10-24 20-24h22" />
      <path className="hc-wire" d="M12 40h88" />
      {[12, 38, 64, 80, 100].map((x, i) => (
        <circle key={x} className={`hc-dot hc-d${i}`} cx={x} cy={i === 2 || i === 3 ? 16 : 40} r="4.5" />
      ))}
    </svg>
  );
}

// depth drives how strongly a card reacts to the pointer: 1 = nearest.
// phone marks the three cards that keep floating around the portrait on small
// screens; the rest are dropped there so the subject stays readable.
export const heroCards = [
  { id: 'component', kind: 'component', title: 'Component tree', meta: 'Interface', side: 'l', row: 0, depth: 1 },
  { id: 'types', kind: 'types', title: 'Typed contracts', meta: 'Safety', side: 'l', row: 1, depth: 0.72, phone: 1 },
  { id: 'commits', kind: 'commits', title: 'Commit history', meta: 'Workflow', side: 'l', row: 2, depth: 0.5 },
  { id: 'pulse', kind: 'pulse', title: 'Request pulse', meta: 'Application', side: 'r', row: 0, depth: 0.88, phone: 2 },
  { id: 'schema', kind: 'schema', title: 'Schema design', meta: 'Data', side: 'r', row: 1, depth: 1, phone: 3 },
  { id: 'score', kind: 'score', title: 'Performance', meta: 'Delivery', side: 'r', row: 2, depth: 0.62 },
];
