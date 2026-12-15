import { useMemo, useState } from 'react';
import { WordCard } from '../components/WordCard';
import { LEVELS, LEVEL_INFO, loadWords } from '../lib/content';
import { useProgress } from '../lib/store';
import { useAsync } from '../lib/useAsync';

const PAGE = 40;

export function WordsScreen() {
  const words = useAsync(loadWords);
  const saved = useProgress().saved;
  const [lv, setLv] = useState<string>('A1');
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('');
  const [shown, setShown] = useState(PAGE);

  const inLevel = useMemo(
    () => (words ?? []).filter(w => (lv === 'saved' ? saved.includes(w.no) : w.level === lv)),
    [words, lv, saved],
  );
  const topics = useMemo(() => [...new Set(inLevel.map(w => w.topic).filter(Boolean))].sort(), [inLevel]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const src = s ? (words ?? []) : inLevel;
    return src.filter(
      w => (!s || w.no.toLowerCase().includes(s) || w.ru.toLowerCase().includes(s)) && (s || !topic || w.topic === topic),
    );
  }, [words, inLevel, q, topic]);

  if (!words) return <p className="dim">Загружаю слова…</p>;
  const pick = (l: string) => {
    setLv(l);
    setTopic('');
    setShown(PAGE);
  };
  return (
    <>
      <h1>Слова</h1>
      <p className="sub">{words.length} слов. 🔊 послушать, 🐢 медленно, ♡ сохранить.</p>
      <input className="search" placeholder="Поиск по-норвежски или по-русски" value={q} onChange={e => { setQ(e.target.value); setShown(PAGE); }} />
      {!q && (
        <>
          <div className="chips">
            {LEVELS.map(l => (
              <button key={l} className={`chip ${lv === l ? 'on' : ''}`} onClick={() => pick(l)} title={LEVEL_INFO[l][1]}>{l}</button>
            ))}
            <button className={`chip ${lv === 'saved' ? 'on' : ''}`} onClick={() => pick('saved')}>♥ {saved.length}</button>
          </div>
          {topics.length > 1 && (
            <select className="search" value={topic} onChange={e => { setTopic(e.target.value); setShown(PAGE); }}>
              <option value="">Все темы ({inLevel.length})</option>
              {topics.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          )}
        </>
      )}
      {list.length === 0 && <p className="dim">{lv === 'saved' && !q ? 'Нажимай ♡ у слов, и они появятся здесь.' : 'Ничего не нашлось.'}</p>}
      {list.slice(0, shown).map(w => <WordCard key={w.level + w.no} w={w} />)}
      {list.length > shown && <button className="btn ghost wide" onClick={() => setShown(shown + PAGE)}>Показать ещё ({list.length - shown})</button>}
    </>
  );
}
