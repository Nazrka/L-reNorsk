// «Азы»: пять коротких занятий для самого начала (по 10–12 минут): карточки с примерами и кнопки «что дальше».
import { useState } from 'react';
import { Speak } from '../components/Speak';
import { markDone, useProgress } from '../lib/store';
import { useAsync } from '../lib/useAsync';

type Lesson = { id: string; icon: string; title: string; min: number; lead: string; cards: { t: string; b: string; ex: [string, string][] }[]; go: { label: string; act: string }[] };
const load = () => import('../data/basics.json').then(m => m.default as unknown as Lesson[]);

export const loadBasics = load;

/** Одно занятие «Азы». В Пути кнопки «что дальше» не показываем: следующий шаг и так в Пути. */
export function BasicsLesson({ open, onBack, onDone, onAct }: { open: Lesson; onBack: () => void; onDone: () => void; onAct?: (act: string) => void }) {
  return (
    <>
      <button className="btn ghost" onClick={onBack}>{onAct ? '← Азы' : '← К пути'}</button>
      <h1>{open.icon} {open.title}</h1>
      <p className="sub">{open.lead}</p>
      {open.cards.map(c => (
        <div key={c.t} className="card clear">
          <h2>{c.t}</h2>
          <p dangerouslySetInnerHTML={{ __html: c.b }} />
          <div className="exlist">
            {c.ex.map(([no, ru]) => <div key={no} className="exrow"><b>{no}</b> <span className="dim">{ru}</span> <Speak text={no} /></div>)}
          </div>
        </div>
      ))}
      {onAct && open.go.map(g => <button key={g.act} className="btn ghost wide" onClick={() => onAct(g.act)}>{g.label}</button>)}
      <button className="btn wide" onClick={() => { markDone('basics-' + open.id); onDone(); window.scrollTo(0, 0); }}>Готово ✓</button>
    </>
  );
}

export function BasicsScreen({ onBack, onAct }: { onBack: () => void; onAct: (act: string) => void }) {
  const all = useAsync(load);
  const done = useProgress().done;
  const [open, setOpen] = useState<Lesson | null>(null);
  if (!all) return <p className="dim">Загружаю…</p>;
  if (open) return <BasicsLesson open={open} onBack={() => setOpen(null)} onDone={() => setOpen(null)} onAct={onAct} />;
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Азы</h1>
      <p className="sub">Пять коротких занятий для начала.</p>
      {all.map(l => (
        <button key={l.id} className="card item" onClick={() => { setOpen(l); window.scrollTo(0, 0); }}>
          <span className="big-ico">{l.icon}</span>
          <span className="grow"><b>{l.title}</b><small className="dim">{l.min} минут{done['basics-' + l.id] ? ' · пройдено ✓' : ''}</small></span>
          <span>›</span>
        </button>
      ))}
    </>
  );
}
