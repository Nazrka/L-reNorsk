// «Мой прогресс»: серия дней, очки по дням, слова, пройденное и слабые места.
import { MORE_DIALOGS } from '../data/dialogs2';
import { TALES } from '../data/tales';
import { dueWords, useProgress } from '../lib/store';

const LABEL: Record<string, string> = {
  words: 'Слова', gender: 'Артикли en/ei/et', grammar: 'Грамматика', listen: 'На слух', order: 'Порядок слов', error: 'Найди ошибку',
  rule: 'Тренировки правил', school: 'Школьная проверка', mini: 'Мини-тесты', story: 'Понимание историй', pron: 'Произношение',
  past: 'Прошедшее время', perfect: 'Перфект', future: 'Будущее', present: 'Настоящее время',
};
const day = (offset: number) => new Date(Date.now() - offset * 86_400_000).toLocaleDateString('sv');
const WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

export function Stats() {
  const p = useProgress();
  const days = Array.from({ length: 14 }, (_, i) => day(13 - i));
  const xp = days.map(d => p.days[d]?.xp ?? 0);
  const max = Math.max(10, ...xp);
  const active = Object.values(p.days).filter(d => d.xp > 0 || d.n > 0).length;
  const srs = Object.values(p.srs);
  const known = srs.filter(v => v.streak >= 3).length;
  const due = dueWords(p).length;
  const pref = (x: string) => Object.keys(p.done).filter(k => k.startsWith(x)).length;
  const weak = Object.entries(p.tags)
    .filter(([, [, n]]) => n >= 5)
    .map(([t, [ok, n]]) => ({ t, pct: Math.round((ok / n) * 100), n }))
    .sort((a, b) => a.pct - b.pct);
  const total = Object.values(p.tags).reduce((a, [ok, n]) => [a[0] + ok, a[1] + n], [0, 0]);

  return (
    <>
      <h1>Мой прогресс</h1>
      <div className="stats-grid">
        <div className="card center"><div className="bigword">🔥 {p.stats.streak}</div><small className="dim">дней подряд</small></div>
        <div className="card center"><div className="bigword">⭐ {p.stats.xp}</div><small className="dim">очков</small></div>
        <div className="card center"><div className="bigword">📅 {active}</div><small className="dim">дней занятий</small></div>
        <div className="card center"><div className="bigword">🎯 {total[1] ? Math.round((total[0] / total[1]) * 100) : 0}%</div><small className="dim">верно с первого раза</small></div>
      </div>

      <div className="card">
        <h3>Очки за 14 дней</h3>
        <div className="bars">
          {days.map((d, i) => (
            <div key={d} className="barcol" title={`${d}: ${xp[i]}`}>
              <div className="barfill" style={{ height: `${Math.max(2, (xp[i] / max) * 60)}px`, opacity: xp[i] ? 1 : 0.25 }} />
              <small className="dim">{WD[new Date(d).getDay()]}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Слова</h3>
        <p>В повторении: <b>{srs.length}</b> · знаешь хорошо: <b>{known}</b> · пора повторить: <b>{due}</b></p>
        <div className="meter"><div style={{ width: `${Math.min(100, (known / 3817) * 100)}%` }} /></div>
        <small className="dim">{known} из 3817 слов выучено (3 верных подряд без подсказки)</small>
      </div>

      <div className="card">
        <h3>Пройдено</h3>
        <p>Диалоги: <b>{pref('dialog-')}</b> из {35 + MORE_DIALOGS.length} · Истории: <b>{pref('story-')}</b> из 39 · Сказки: <b>{pref('tale-')}</b> из {TALES.length}</p>
        {p.placement?.level && <p className="dim">Уровень по тесту: {p.placement.level}</p>}
      </div>

      <div className="card">
        <h3>Слабые места</h3>
        {weak.length === 0 && <p className="dim">Пока мало данных. Порешай задания, и здесь появятся виды заданий, где чаще всего ошибки.</p>}
        {weak.slice(0, 6).map(w => (
          <div key={w.t} className="weakrow">
            <span>{LABEL[w.t] ?? w.t}</span>
            <span className="meter small"><span style={{ width: `${w.pct}%`, background: w.pct < 60 ? 'var(--bad)' : 'var(--acc)' }} /></span>
            <b>{w.pct}%</b><small className="dim">({w.n})</small>
          </div>
        ))}
      </div>
    </>
  );
}
