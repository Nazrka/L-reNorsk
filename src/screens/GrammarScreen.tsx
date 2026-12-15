import { useEffect, useMemo, useState } from 'react';
import { LEVELS, loadGrammar, type Topic } from '../lib/content';
import { update, useProgress } from '../lib/store';
import { useAsync } from '../lib/useAsync';
import { say } from '../lib/audio';
import { ClearRuleView } from '../components/ClearRule';
import { CLEAR } from '../data/rules';

export function GrammarScreen() {
  const g = useAsync(loadGrammar);
  const read = useProgress().rulesRead;
  const [open, setOpen] = useState<Topic | null>(null);
  const [lv, setLv] = useState('');
  const [q, setQ] = useState('');

  const groups = useMemo(() => {
    if (!g) return [];
    const s = q.trim().toLowerCase();
    return g.sections
      .map(([id, title]) => ({
        title,
        topics: g.topics.filter(t => t.sec === id && (!lv || t.lv === lv) && (!s || (t.title + t.lead).toLowerCase().includes(s))),
      }))
      .filter(x => x.topics.length);
  }, [g, lv, q]);

  if (!g) return <p className="dim">Загружаю правила…</p>;
  if (open) return <TopicView t={open} where={g.where[open.id]} onBack={() => setOpen(null)} />;
  return (
    <>
      <h1>Правила</h1>
      <p className="sub">{g.topics.length} тем, от самой базы. Прочитанные отмечены ✓.</p>
      <input className="search" placeholder="Найти тему: артикль, прошедшее, om…" value={q} onChange={e => setQ(e.target.value)} />
      <div className="chips">
        <button className={`chip ${!lv ? 'on' : ''}`} onClick={() => setLv('')}>Все</button>
        {LEVELS.map(l => <button key={l} className={`chip ${lv === l ? 'on' : ''}`} onClick={() => setLv(l)}>{l}</button>)}
      </div>
      {groups.map(gr => (
        <section key={gr.title}>
          <h3 className="sec">{gr.title}</h3>
          {gr.topics.map(t => (
            <button key={t.id} className="card item" onClick={() => setOpen(t)}>
              <span className="pill">{t.lv}</span>
              <span className="grow"><b>{t.title}</b>{CLEAR[t.id] && <span className="pill new">понятно ✨</span>}<small className="dim">{t.lead}</small></span>
              <span>{read[t.id] ? '✓' : '›'}</span>
            </button>
          ))}
        </section>
      ))}
    </>
  );
}

function TopicView({ t, where, onBack }: { t: Topic; where?: { yes?: string[]; no?: string[] }; onBack: () => void }) {
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← К правилам</button>
      <RuleContent t={t} where={where} />
      {t.pr?.length ? <MiniPractice items={t.pr} /> : null}
    </>
  );
}

/** Текст правила. Используется и в разделе «Правила», и в уроке пути. */
export function RuleContent({ t, where }: { t: Topic; where?: { yes?: string[]; no?: string[] } }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    update(s => ({ ...s, rulesRead: { ...s.rulesRead, [t.id]: Date.now() } }));
  }, [t.id]);
  // Норвежские примеры в тексте правила (класс .no) озвучиваются по нажатию
  const onClick = (e: React.MouseEvent) => {
    const el = (e.target as HTMLElement).closest('.no');
    if (el?.textContent) say(el.textContent.replace(/[—–].*$/, '').trim());
  };
  return (
    <>
      <h1>{t.title}</h1>
      <p className="sub"><span className="pill">{t.lv}</span> {t.lead}</p>
      {CLEAR[t.id] ? (
        <>
          <ClearRuleView r={CLEAR[t.id]} />
          <details className="card more">
            <summary>Подробнее (из старого курса)</summary>
            <OldRule t={t} where={where} onClick={onClick} />
          </details>
        </>
      ) : (
        <OldRule t={t} where={where} onClick={onClick} />
      )}
    </>
  );
}

function OldRule({ t, where, onClick }: { t: Topic; where?: { yes?: string[]; no?: string[] }; onClick: (e: React.MouseEvent) => void }) {
  return (
    <>
      <p className="hint">Нажми на норвежский пример, чтобы послушать.</p>
      <div className="card rule" onClick={onClick} dangerouslySetInnerHTML={{ __html: t.html }} />
      {t.tip && <div className="card tip" onClick={onClick} dangerouslySetInnerHTML={{ __html: '💡 ' + t.tip }} />}
      {where && (where.yes?.length || where.no?.length) ? (
        <div className="card rule" onClick={onClick}>
          {where.yes?.length ? <><h3>✅ Когда использовать</h3><ul>{where.yes.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: x }} />)}</ul></> : null}
          {where.no?.length ? <><h3>🚫 Когда не нужно</h3><ul>{where.no.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: x }} />)}</ul></> : null}
        </div>
      ) : null}
    </>
  );
}

/** Короткая проверка после правила. Позже заменится на полноценный движок заданий. */
function MiniPractice({ items }: { items: Topic['pr'] }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [ok, setOk] = useState(0);
  const opts = useMemo(() => [...items[i]?.opts ?? []].sort(() => Math.random() - 0.5), [items, i]);
  if (i >= items.length)
    return (
      <div className="card">
        <b>Проверка: {ok} из {items.length}</b>
        <button className="btn ghost" onClick={() => { setI(0); setOk(0); setPicked(null); }}>Ещё раз</button>
      </div>
    );
  const it = items[i];
  return (
    <div className="card practice">
      <small className="dim">Проверь себя · {i + 1}/{items.length}</small>
      <div className="q no">{it.q}</div>
      <div className="opts">
        {opts.map(o => (
          <button
            key={o}
            disabled={!!picked}
            className={`opt ${picked && o === it.a ? 'right' : ''} ${picked === o && o !== it.a ? 'wrong' : ''}`}
            onClick={() => { setPicked(o); if (o === it.a) setOk(ok + 1); }}
          >{o}</button>
        ))}
      </div>
      {picked && (
        <>
          <div className={`fb ${picked === it.a ? 'ok' : 'no'}`}>{picked === it.a ? 'Верно!' : `Правильно: ${it.a}`}</div>
          {it.exp && <div className="dim">{it.exp}</div>}
          <button className="btn" onClick={() => { setI(i + 1); setPicked(null); }}>Дальше</button>
        </>
      )}
    </div>
  );
}
