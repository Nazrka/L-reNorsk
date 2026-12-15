import { useState } from 'react';
import { Speak } from '../components/Speak';
import { loadStories, type Story } from '../lib/content';
import { useAsync } from '../lib/useAsync';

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

function StoryView({ s, onBack }: { s: Story; onBack: () => void }) {
  const [tr, setTr] = useState(false);
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← К историям</button>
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
