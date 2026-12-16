// Мини-тесты по темам (формат как на HeiNorsk): сначала короткий урок из 8 слов, потом 8 вопросов с вариантами.
import { useState } from 'react';
import { Speak } from '../components/Speak';
import { bare, genderOf, loadWords, type Word } from '../lib/content';
import type { Level } from '../lib/store';
import { pickN, shuffle, type Ex } from '../lib/exercises';
import { useAsync } from '../lib/useAsync';

const SKIP = new Set(['общее', 'слова', 'наречия', 'выражения', 'глаголы', 'прилагательные', 'союзы', 'абстрактное', 'числа']);
const LV: Level[] = ['A1', 'A2', 'B1'];

export function makeQuiz(words: Word[], pool: Word[]): Ex[] {
  const others = (w: Word) => pool.filter(x => x.no !== w.no && x.ru !== w.ru);
  return shuffle(words).map((w, i): Ex => {
    const kind = i % 4;
    const base = { kind: 'choice' as const, tag: 'mini', audio: w.no, exp: `${w.no} — ${w.ru}` };
    if (kind === 1) {
      const opts = shuffle([w.no, ...pickN(others(w), 3).map(x => x.no)]);
      return { ...base, prompt: 'Как по-норвежски?', q: w.ru, a: w.no, opts };
    }
    if (kind === 2 && w.ex) {
      const b = bare(w.no);
      const re = new RegExp(`\\b${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (re.test(w.ex)) {
        const opts = shuffle([b, ...pickN(others(w), 3).map(x => bare(x.no))]);
        return { ...base, prompt: 'Вставь пропущенное слово', q: w.ex.replace(re, '___'), sub: w.exRu, a: b, opts, audio: undefined };
      }
    }
    if (kind === 3 && genderOf(w.no)) {
      return { kind: 'gender', tag: 'mini', prompt: 'Какой артикль: en, ei или et?', q: bare(w.no), a: genderOf(w.no)!, word: w.no, audio: w.no, exp: `${w.no} — ${w.ru}` };
    }
    const opts = shuffle([w.ru, ...pickN(others(w), 3).map(x => x.ru)]);
    return { ...base, prompt: `Что значит «${w.no}»?`, q: w.no, a: w.ru, opts };
  });
}

export function MiniScreen({ onBack, onRun }: { onBack: () => void; onRun: (title: string, make: () => Ex[]) => void }) {
  const words = useAsync(loadWords);
  const [lv, setLv] = useState<Level>('A1');
  const [topic, setTopic] = useState<string | null>(null);
  const [set, setSet] = useState<Word[]>([]);
  if (!words) return <p className="dim">Загружаю слова…</p>;

  const inLv = words.filter(w => w.level === lv && !SKIP.has(w.topic));
  const topics = Object.entries(inLv.reduce<Record<string, number>>((m, w) => ({ ...m, [w.topic]: (m[w.topic] ?? 0) + 1 }), {}))
    .filter(([, n]) => n >= 8)
    .sort((a, b) => b[1] - a[1]);

  const start = (t: string) => { setTopic(t); setSet(pickN(inLv.filter(w => w.topic === t), 8)); window.scrollTo(0, 0); };

  if (topic) {
    const pool = words.filter(w => w.topic === topic);
    return (
      <>
        <button className="btn ghost" onClick={() => setTopic(null)}>← К темам</button>
        <h1>Урок: {topic}</h1>
        <p className="sub">Сначала посмотри слова, потом ответь на 8 вопросов.</p>
        {set.map(w => (
          <div key={w.no} className="card">
            <div className="row"><b className="no">{w.no}</b> <span className="dim">— {w.ru}</span> <Speak text={w.no} slow={false} /></div>
            {w.ex && <div className="dim"><span className="no">{w.ex}</span><br />{w.exRu}</div>}
          </div>
        ))}
        <button className="btn wide" onClick={() => onRun(`Мини-тест: ${topic}`, () => makeQuiz(set, pool.length >= 12 ? pool : words.filter(w => w.level === lv)))}>
          Начинаем упражнения (8)
        </button>
        <button className="btn ghost wide" onClick={() => start(topic)}>Другие 8 слов</button>
      </>
    );
  }

  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Мини-тесты</h1>
      <p className="sub">Выбери уровень и тему: короткий урок и 8 вопросов.</p>
      <div className="chips">
        {LV.map(l => <button key={l} className={`chip ${l === lv ? 'on' : ''}`} onClick={() => setLv(l)}>{l}</button>)}
      </div>
      {topics.map(([t, n]) => (
        <button key={t} className="card item" onClick={() => start(t)}>
          <span className="grow"><b>{t[0].toUpperCase() + t.slice(1)}</b><small className="dim">{n} слов</small></span>
          <span>›</span>
        </button>
      ))}
    </>
  );
}
