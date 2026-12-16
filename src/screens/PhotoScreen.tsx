// «Опиши фото»: свободные фото (Wikimedia Commons), ученик пишет 2–5 предложений, ИИ проверяет текст и соответствие фото.
import { useState } from 'react';
import { PICS, type Pic } from '../data/pics';
import { ask, getKey, picSystem } from '../lib/ai';
import { Speak } from '../components/Speak';
import { addXp, markDone, useProgress } from '../lib/store';

const base = import.meta.env.BASE_URL;

/** Одно фото. В Пути: onDone — задание засчитано (проверил ИИ или, без ключа, сравнил с примером). */
export function PhotoTask({ pic, onBack, onSettings, onDone }: { pic: Pic; onBack: () => void; onSettings: () => void; onDone?: () => void }) {
  const done = useProgress().done;
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [reply, setReply] = useState('');
  const [err, setErr] = useState('');
  const [showModel, setShowModel] = useState(false);
  const nWords = text.trim() ? text.trim().split(/\s+/).length : 0;
  const finish = () => {
    if (!done['photo-' + pic.id]) { markDone('photo-' + pic.id); addXp(5); }
  };
  const check = async () => {
    if (!text.trim() || busy) return;
    setBusy(true); setErr(''); setReply('');
    try {
      setReply(await ask([{ role: 'user', content: text.trim() }], picSystem(pic.level, pic.about)));
      finish();
    } catch (e) { setErr(e instanceof Error ? e.message : 'Ошибка'); }
    setBusy(false);
  };
  return (
    <>
      <button className="btn ghost" onClick={onBack}>{onDone ? '← К пути' : '← К фото'}</button>
      <h1>{pic.title}</h1>
      <img src={`${base}pics/${pic.id}.webp`} alt="" style={{ width: '100%', borderRadius: 12, display: 'block' }} />
      <small className="dim">Фото: {pic.credit.author}, {pic.credit.lic}</small>
      <div className="card">
        <b>Задание:</b> опиши по-норвежски, что ты видишь. Напиши 2–5 предложений: кто это, где они, что делают.
        <div className="exlist" style={{ marginTop: 8 }}>
          {pic.hints.map(([no, ru]) => <div key={no} className="exrow"><b>{no}</b> <span className="dim">{ru}</span> <Speak text={no} slow={false} /></div>)}
        </div>
      </div>
      <textarea value={text} rows={5} placeholder="Skriv her…" onChange={e => setText(e.target.value)} style={{ width: '100%' }} />
      {getKey()
        ? <button className="btn wide" disabled={busy || !text.trim()} onClick={check}>{busy ? 'Проверяю…' : '✅ Проверить'}</button>
        : <div className="card">Чтобы ИИ проверил текст, нужен ключ в Настройках. <button className="btn ghost" onClick={onSettings}>Открыть Настройки</button>
            {onDone && <p className="dim">Без ключа: напиши хотя бы 8 слов, открой пример ниже и сравни сам.</p>}</div>}
      {err && <p className="bad">{err}</p>}
      {reply && <div className="card" style={{ whiteSpace: 'pre-wrap' }}>{reply}</div>}
      <button className="btn ghost wide" onClick={() => setShowModel(!showModel)}>{showModel ? 'Скрыть пример' : 'Показать пример описания'}</button>
      {showModel && <div className="card"><span className="no">{pic.model}</span> <Speak text={pic.model} /></div>}
      {onDone && (reply || (!getKey() && showModel && nWords >= 8)) && (
        <button className="btn wide" onClick={() => { finish(); onDone(); }}>Дальше по пути →</button>
      )}
    </>
  );
}

export function PhotoScreen({ onBack, onSettings }: { onBack: () => void; onSettings: () => void }) {
  const done = useProgress().done;
  const [open, setOpen] = useState<Pic | null>(null);
  const [credits, setCredits] = useState(false);

  if (credits)
    return (
      <>
        <button className="btn ghost" onClick={() => setCredits(false)}>← К фото</button>
        <h1>О фотографиях</h1>
        <p className="sub">Все фото — со свободными лицензиями (Wikimedia Commons). Спасибо авторам!</p>
        {PICS.map(p => (
          <div key={p.id} className="card"><b>{p.title}</b>
            <small className="dim">{p.credit.author} · {p.credit.lic} · <a href={p.credit.url} target="_blank" rel="noreferrer">источник</a></small>
          </div>
        ))}
      </>
    );

  if (open) return <PhotoTask key={open.id} pic={open} onBack={() => setOpen(null)} onSettings={onSettings} />;

  const topics = [...new Set(PICS.map(p => p.topic))];
  const n = PICS.filter(p => done['photo-' + p.id]).length;
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>📷 Опиши фото</h1>
      <p className="sub">Выполнено {n} из {PICS.length}. Пиши по-норвежски — ИИ проверит ошибки и скажет, подходит ли описание к фото.</p>
      {topics.map(t => (
        <section key={t}>
          <h3>{t}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {PICS.filter(p => p.topic === t).map(p => (
              <button key={p.id} className="card" style={{ padding: 0, overflow: 'hidden', textAlign: 'left' }} onClick={() => { setOpen(p); window.scrollTo(0, 0); }}>
                <img src={`${base}pics/${p.id}.webp`} alt="" loading="lazy" style={{ width: '100%', height: 110, objectFit: 'cover', display: 'block' }} />
                <div style={{ padding: 8 }}><b>{p.title}</b> <small className="dim">{p.level}{done['photo-' + p.id] ? ' ✓' : ''}</small></div>
              </button>
            ))}
          </div>
        </section>
      ))}
      <button className="btn ghost wide" onClick={() => setCredits(true)}>О фотографиях и авторах</button>
    </>
  );
}
