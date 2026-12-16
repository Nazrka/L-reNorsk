import { useState } from 'react';
import { Speak } from '../components/Speak';
import { loadStories, type Story } from '../lib/content';
import { useAsync } from '../lib/useAsync';
import { Session } from '../components/Session';
import { storyQuiz } from '../lib/storyQuiz';
import { addXp, markDone, useProgress } from '../lib/store';
import type { Ex } from '../lib/exercises';

const sentences = (t: string) => t.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) ?? [t];

export function StoriesScreen() {
  const stories = useAsync(loadStories);
  const [open, setOpen] = useState<Story | null>(null);
  if (!stories) return <p className="dim">Загружаю истории…</p>;
  if (open) return <StoryView s={open} onBack={() => setOpen(null)} />;
  return (
    <>
      <h1>Истории</h1>
      <p className="sub">Короткие тексты с переводом и словарём.</p>
      {stories.map(s => (
        <button key={s.id} className="card item" onClick={() => { setOpen(s); window.scrollTo(0, 0); }}>
          <span className="pill">{s.level}</span>
          <span className="grow"><b>{s.title}</b><small className="dim">{s.ru}</small></span>
          <span>›</span>
        </button>
      ))}
    </>
  );
}

/** Одна история. В Пути: onDone — история засчитана (проверка понимания ≥60% или прочитал, если проверки нет). */
export function StoryView({ s, onBack, onDone }: { s: Story; onBack: () => void; onDone?: () => void }) {
  const [tr, setTr] = useState(false);
  const [quiz, setQuiz] = useState<Ex[] | null>(null);
  const [res, setRes] = useState<{ ok: number; n: number } | null>(null);
  const done = useProgress().done['story-' + s.id];
  if (quiz)
    return (
      <Session items={quiz} header={`Понимание: ${s.title}`} onExit={() => setQuiz(null)}
        onFinish={answers => {
          const first = answers.filter(a => a.first);
          const ok = first.filter(a => a.ok).length;
          addXp(ok);
          if (ok / first.length >= 0.6) markDone('story-' + s.id);
          if (ok / first.length >= 0.6 && onDone) { onDone(); return; }
          setRes({ ok, n: first.length });
          setQuiz(null);
          window.scrollTo(0, 0);
        }} />
    );
  return (
    <>
      <button className="btn ghost" onClick={onBack}>{onDone ? '← К пути' : '← К историям'}</button>
      <h1>{s.title}</h1>
      <p className="sub"><span className="pill">{s.level}</span> {s.ru}</p>
      <div className="card">
        {sentences(s.no).map((x, i) => (
          <div key={i} className="sent row">
            <span className="no">{x}</span>
            <Speak text={x} slow={false} />
          </div>
        ))}
      </div>
      {res && <div className="card center"><b>Проверка понимания: {res.ok} из {res.n} с первого раза</b></div>}
      {sentences(s.no).length >= 4 && sentences(s.no).length === sentences(s.tr).length && <button className="btn wide" onClick={() => { const q = storyQuiz(s); if (q.length) { setRes(null); setQuiz(q); window.scrollTo(0, 0); } }}>
        ✅ Проверить понимание{done ? ' (пройдено ✓)' : ''}
      </button>}
      {onDone && !(sentences(s.no).length >= 4 && sentences(s.no).length === sentences(s.tr).length) && <button className="btn wide" onClick={() => { markDone('story-' + s.id); addXp(5); onDone(); }}>Прочитал ✓</button>}
      {onDone && res && <p className="dim">Чтобы засчитать историю, нужно хотя бы 60% с первого раза. Перечитай и попробуй ещё раз.</p>}
      <button className="btn ghost wide" onClick={() => setTr(!tr)}>{tr ? 'Скрыть перевод' : 'Показать перевод'}</button>
      {tr && <div className="card dim">{s.tr}</div>}
      {s.vocab?.length > 0 && (
        <div className="card">
          <h3>Словарь</h3>
          {s.vocab.map(([no, ru]) => (
            <div key={no} className="row vocab"><span><b className="no">{no}</b> — {ru}</span><Speak text={no} slow={false} /></div>
          ))}
        </div>
      )}
    </>
  );
}
