// Раскрашенное предложение: каждая часть подписана своей ролью (кто, глагол, когда…).
import { ROLE_INFO, type Part } from '../lib/syntax';

export function Parts({ parts, labels = true, end }: { parts: Part[]; labels?: boolean; end?: string }) {
  return (
    <div className="parts">
      {parts.map((p, i) => (
        <span key={i} className={`part r-${p.role}`}>
          <b>{i === 0 ? p.no[0].toUpperCase() + p.no.slice(1) : p.no}</b>
          {labels && <small>{p.role === 'V' ? `${i + 1}. ` : ''}{ROLE_INFO[p.role][0]}</small>}
        </span>
      ))}
      {end && <span className="part-end">{end}</span>}
    </div>
  );
}

export function RoleLegend() {
  return (
    <div className="parts legend-parts">
      {(['T', 'S', 'V', 'NEG', 'INF', 'O', 'P'] as const).map(r => (
        <span key={r} className={`part r-${r}`}><small>{ROLE_INFO[r][0]}</small></span>
      ))}
    </div>
  );
}
