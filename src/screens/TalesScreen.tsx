// Сказки с картинками: листаешь сцены, нажимаешь на слово — видишь перевод и слышишь произношение.
import { useMemo, useState } from 'react';
import { Speak } from '../components/Speak';
import { GLOSS } from '../data/glossary';
import { TALES, type Tale } from '../data/tales';
import { bare, loadVerbs, loadWords } from '../lib/content';
import { addXp, learn, markDone, useProgress } from '../lib/store';
import { useAsync } from '../lib/useAsync';

const clean = (w: string) => w.toLowerCase().replace(/[.,!?«»:;]/g, '');

/** Словарь по формам: сказочный → общий словарь → формы глаголов */
function useLookup() {
  const words = useAsync(loadWords);
  const verbs = useAsync(loadVerbs);
  return useMemo(() => {
    const base = new Map<string, string>();
    for (const w of words ?? []) base.set(w.no.toLowerCase().replace(/^(en|ei|et|å) /, ''), w.ru);
    const vf = new Map<string, string>();
    for (const v of verbs ?? []) v.slice(0, 5).forEach((f, i) => vf.set(f.toLowerCase(), `${v[5]} (форма глагола å ${v[0]}${i === 0 ? '' : ''})`));
    return (raw: string): string | null => {
      const w = clean(raw);
      return GLOSS[w] ?? base.get(w) ?? vf.get(w) ?? null;
    };
  }, [words, verbs]);
}

export function TalesScreen({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<Tale | null>(null);
  const done = useProgress().done;
  if (open) return <TaleView tale={open} onBack={() => { setOpen(null); window.scrollTo(0, 0); }} />;
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Сказки</h1>
      <p className="sub">Читай по сценам с картинками. Нажми на любое слово — увидишь перевод.</p>
      {TALES.map(t => (
        <button key={t.id} className="card item" onClick={() => { setOpen(t); window.scrollTo(0, 0); }}>
          <span className="big-ico">{t.cover}</span>
          <span className="grow"><b>{t.title}</b><small className="dim">{t.ru} · {t.scenes.length} сцен{done[`tale-${t.id}`] ? ' · прочитано ✓' : ''}</small></span>
          <span className="pill">{t.level}</span>
        </button>
      ))}
    </>
  );
}

export function TaleView({ tale, onBack, onDone }: { tale: Tale; onBack: () => void; onDone?: () => void }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [tr, setTr] = useState(false);
  const lookup = useLookup();
  const words = useAsync(loadWords);
  const srs = useProgress().srs;
  const s = tale.scenes[i];
  const last = i === tale.scenes.length - 1;
  const go = (n: number) => { setI(n); setPick(null); setTr(false); };
  const finish = () => { markDone(`tale-${tale.id}`); addXp(10); (onDone ?? onBack)(); };

  const parts = s.no.split(/(\s+)/);
  const sel = pick ? clean(pick) : null;
  return (
    <div className="tale">
      <button className="btn ghost" onClick={onBack}>{onDone ? '← К пути' : '← К сказкам'}</button>
      <h1>{tale.title}</h1>
      <div className="dots">{tale.scenes.map((_, k) => <i key={k} className={k === i ? 'on' : k < i ? 'seen' : ''} />)}</div>
      <div className="scene-pic" style={{ background: s.bg }} aria-hidden="true">{s.pic}</div>
      <div className="card tale-text">
        <p className="tale-no">
          {parts.map((p, k) =>
            /^\s+$/.test(p) ? p : (
              <button key={k} className={`w ${sel === clean(p) ? 'on' : ''}`} onClick={() => setPick(p)}>{p}</button>
            ),
          )}
        </p>
        <Speak text={s.no.replace(/[«»]/g, '')} />
      </div>
      <div className={`card wordbox ${pick ? '' : 'dim'}`}>
        {pick ? (
          <>
            <b className="no">{clean(pick)}</b> <Speak text={clean(pick)} slow={false} />
            <div>{lookup(pick) ?? 'Перевода этого слова нет — посмотри перевод сцены ниже.'}</div>
            {(() => {
              const w = words?.find(x => bare(x.no).toLowerCase() === clean(pick));
              if (!w) return null;
              return srs[w.no]
                ? <small className="dim">✓ Это слово уже в твоём повторении</small>
                : <button className="btn ghost" onClick={() => learn(w.no, false)}>➕ В повторение ({w.no})</button>;
            })()}
          </>
        ) : (
          'Нажми на слово, чтобы увидеть перевод.'
        )}
      </div>
      <button className="btn ghost wide" onClick={() => setTr(!tr)}>{tr ? 'Скрыть перевод сцены' : 'Показать перевод сцены'}</button>
      {tr && <div className="card dim">{s.ru}</div>}
      <div className="actions">
        <button className="btn ghost" disabled={i === 0} onClick={() => go(i - 1)}>← Назад</button>
        {last ? <button className="btn" onClick={finish}>Конец 🎉</button> : <button className="btn" onClick={() => go(i + 1)}>Дальше →</button>}
      </div>
    </div>
  );
}
