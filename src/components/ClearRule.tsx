// Правило в понятном формате: зачем → когда → формула → разбор → ошибки → тренировка.
import { useMemo, useState } from 'react';
import { say } from '../lib/audio';
import { addXp } from '../lib/store';
import type { ClearRule } from '../data/rules';
import { Parts, RoleLegend } from './Parts';
import { Session } from './Session';

/** Норвежский текст внутри строки (после «:» или схема) читается по нажатию */
const hear = (t: string) => () => say(t.replace(/[—–].*$/, '').trim());

export function ClearRuleView({ r }: { r: ClearRule }) {
  const [run, setRun] = useState<'idle' | 'on' | 'done'>('idle');
  const [res, setRes] = useState({ ok: 0, n: 0 });
  const items = useMemo(() => (run === 'on' ? r.practice() : []), [r, run]);

  if (run === 'on')
    return (
      <Session
        items={items}
        header="Тренировка по правилу"
        onExit={() => setRun('idle')}
        onFinish={answers => {
          const first = answers.filter(a => a.first);
          const ok = first.filter(a => a.ok).length;
          addXp(ok);
          setRes({ ok, n: first.length });
          setRun('done');
          window.scrollTo(0, 0);
        }}
      />
    );

  return (
    <>
      <div className="card clear">
        <h3>🎯 Зачем это нужно</h3>
        <p>{r.why}</p>
      </div>

      <div className="card clear">
        <h3>✅ Когда использовать</h3>
        <ul>{r.yes.map((x, i) => <li key={i}>{x}</li>)}</ul>
        <h3>🚫 Когда не нужно</h3>
        <ul>{r.no.map((x, i) => <li key={i}>{x}</li>)}</ul>
      </div>

      <div className="card clear">
        <h3>🧩 Формула</h3>
        <table className="gt">
          <tbody>
            {r.formula.map(([name, scheme, ex], i) => (
              <tr key={i}>
                <td>{name}</td>
                <td><b className="no">{scheme}</b></td>
                <td><button className="exbtn no" onClick={hear(ex)}>{ex} 🔊</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card clear">
        <h3>🔎 Разбор предложения</h3>
        <RoleLegend />
        {r.breakdown.map((b, i) => (
          <div key={i} className="bd">
            <Parts parts={b.parts} end={b.end} />
            <small className="dim">{b.ru}</small>
            <button className="ib sm" aria-label="Послушать" onClick={hear(b.parts.map(x => x.no).join(' ') + (b.end ?? ''))}>🔊</button>
          </div>
        ))}
      </div>

      <div className="card clear">
        <h3>⚠️ Частые ошибки</h3>
        {r.mistakes.map(([bad, good, why], i) => (
          <div key={i} className="mist">
            <div className="bad no">✗ <span className="strike-text">{bad}</span></div>
            <div className="good no">✓ {good}</div>
            <small className="dim">{why}</small>
          </div>
        ))}
      </div>

      <div className="card clear">
        <h3>✏️ Тренировка</h3>
        {run === 'done' && <p>Результат: <b>{res.ok} из {res.n}</b> с первого раза.</p>}
        <button className="btn wide" onClick={() => setRun('on')}>{run === 'done' ? 'Ещё раз' : 'Потренироваться'}</button>
      </div>
    </>
  );
}
