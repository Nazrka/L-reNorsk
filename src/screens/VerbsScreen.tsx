// Глаголы: список по уровням и поиску, карточка со всеми формами и тренировка времён.
import { useState } from 'react';
import { Speak } from '../components/Speak';
import { loadVerbLevels, loadVerbs, LEVELS } from '../lib/content';
import { pickN, tenseEx, type Ex, type Verb } from '../lib/exercises';
import type { Level } from '../lib/store';
import { useAsync } from '../lib/useAsync';

const WHICH = ['present', 'past', 'perfect', 'future'] as const;

export function VerbsScreen({ onBack, onRun }: { onBack: () => void; onRun: (title: string, make: () => Ex[]) => void }) {
  const verbs = useAsync(loadVerbs);
  const lv = useAsync(loadVerbLevels);
  const [level, setLevel] = useState<Level>('A1');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Verb | null>(null);
  if (!verbs || !lv) return <p className="dim">Загружаю глаголы…</p>;

  const byInf = new Map(verbs.map(v => [v[0], v as Verb]));
  const query = q.trim().toLowerCase();
  const list = query
    ? verbs.filter(v => v.slice(0, 5).some(f => f.toLowerCase().includes(query)) || v[5].toLowerCase().includes(query))
    : (lv[level] ?? []).map(i => byInf.get(i)).filter((v): v is Verb => !!v);
  const make = () => pickN(list.length >= 4 ? list : (lv[level] ?? []).map(i => byInf.get(i)!).filter(Boolean), 10).map((v, k) => tenseEx(v, WHICH[k % 4]));

  if (open) {
    const [inf, pres, pret, perf, imp, ru] = open;
    const rows: [string, string, string][] = [
      ['Инфинитив', `å ${inf}`, `å ${inf}`],
      ['Настоящее', `jeg ${pres}`, `jeg ${pres}`],
      ['Прошедшее (вчера)', `jeg ${pret}`, `jeg ${pret}`],
      ['Перфект (уже)', `jeg har ${perf}`, `jeg har ${perf}`],
      ['Будущее', `jeg skal ${inf}`, `jeg skal ${inf}`],
      ['Повелительное', `${imp}!`, imp],
    ];
    return (
      <>
        <button className="btn ghost" onClick={() => setOpen(null)}>← Глаголы</button>
        <h1>å {inf}</h1>
        <p className="sub">{ru}</p>
        <div className="card">
          {rows.map(([name, shown, say]) => (
            <div key={name} className="exrow" style={{ justifyContent: 'space-between', width: '100%', padding: '6px 0' }}>
              <span className="dim">{name}</span><b>{shown}</b><Speak text={say} slow={false} />
            </div>
          ))}
        </div>
        <button className="btn wide" onClick={() => onRun(`å ${inf}`, () => WHICH.map(w => tenseEx(open, w)))}>Потренировать этот глагол</button>
      </>
    );
  }
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Глаголы</h1>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Найти глагол (по-норвежски или по-русски)" style={{ width: '100%' }} />
      {!query && (
        <div className="chips">
          {LEVELS.map(l => <button key={l} className={`chip ${level === l ? 'on' : ''}`} onClick={() => setLevel(l)}>{l}</button>)}
        </div>
      )}
      <button className="btn wide" onClick={() => onRun(`Глаголы ${query ? '' : level}`, make)}>Тренировка времён (10 заданий)</button>
      {list.slice(0, 120).map(v => (
        <button key={v[0]} className="card item" onClick={() => { setOpen(v); window.scrollTo(0, 0); }}>
          <span className="grow"><b>å {v[0]}</b><small className="dim">{v[5]} · {v[2]} · {v[3]}</small></span><span>›</span>
        </button>
      ))}
      {list.length > 120 && <p className="dim">Показаны первые 120. Уточни поиск.</p>}
    </>
  );
}
