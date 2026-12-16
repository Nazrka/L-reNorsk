// Живые задания: «опиши картинку» и «расскажи о себе». Ответ пишешь сам, проверка объясняет ошибки.
import { useEffect, useRef, useState } from 'react';
import type { TalkTopic } from '../data/topics';
import { checkScene, randomScene, WHEN, type Scene, type SceneResult, type SceneTense } from '../lib/scenes';
import { checkTalk, MIN_WORDS, type TalkResult } from '../lib/talk';
import type { Hint } from '../lib/textcheck';
import { prepareChecker } from '../lib/textcheck';
import { Parts } from './Parts';
import { Speak } from './Speak';

const SPECIAL = ['æ', 'ø', 'å'];

function Writer({ value, onChange, rows = 3, placeholder, disabled }: { value: string; onChange: (v: string) => void; rows?: number; placeholder: string; disabled?: boolean }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const add = (c: string) => {
    const el = ref.current;
    const at = el?.selectionStart ?? value.length;
    onChange(value.slice(0, at) + c + value.slice(el?.selectionEnd ?? at));
    requestAnimationFrame(() => { el?.focus(); el?.setSelectionRange(at + c.length, at + c.length); });
  };
  return (
    <>
      <textarea ref={ref} className="search writer" rows={rows} value={value} disabled={disabled} placeholder={placeholder}
        autoCapitalize="sentences" autoComplete="off" spellCheck={false} onChange={e => onChange(e.target.value)} />
      <div className="chips">
        {SPECIAL.map(c => <button key={c} className="chip" disabled={disabled} onClick={() => add(c)}>{c}</button>)}
      </div>
    </>
  );
}

export function HintList({ hints }: { hints: Hint[] }) {
  if (!hints.length) return null;
  return (
    <>
      {hints.map((h, i) => (
        <div key={i} className="hintbox">
          <div className="dim strike-text">{h.found}</div>
          {h.better && <div className="no">→ {h.better}</div>}
          <div>{h.why}</div>
        </div>
      ))}
    </>
  );
}

function Unknown({ list }: { list: { w: string; sug: string | null }[] }) {
  if (!list.length) return null;
  return (
    <div className="dim">
      Не знаю слова: {list.map((u, i) => (
        <span key={u.w}>{i ? ', ' : ''}«{u.w}»{u.sug ? ` (может, «${u.sug}»?)` : ''}</span>
      ))}. Проверь написание.
    </div>
  );
}

// ---------- Опиши картинку ----------
export type PicResult = { ok: boolean };

export function PictureTask({ count = 3, tenses, onFinish, onExit }: { count?: number; tenses?: SceneTense[]; onFinish: (r: PicResult[]) => void; onExit: () => void }) {
  const [scenes] = useState<Scene[]>(() => Array.from({ length: count }, (_, i) => randomScene(tenses?.[i % tenses.length])));
  const [k, setK] = useState(0);
  const [text, setText] = useState('');
  const [res, setRes] = useState<SceneResult | null>(null);
  const [first, setFirst] = useState<boolean[]>([]);
  const [hint, setHint] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { prepareChecker(); }, []);
  useEffect(() => {
    document.body.classList.add('focus');
    return () => document.body.classList.remove('focus');
  }, []);

  const sc = scenes[k];
  const [icon, ruWhen, noWhen] = WHEN[sc.tense];
  const check = async () => {
    setBusy(true);
    const r = await checkScene(text, sc);
    setBusy(false);
    setRes(r);
    if (first.length === k) setFirst([...first, r.ok]);
  };
  const next = () => {
    if (k + 1 >= scenes.length) return onFinish(first.map(ok => ({ ok })));
    setK(k + 1); setText(''); setRes(null); setHint(false);
  };

  return (
    <div className="session">
      <div className="qtop">
        <button className="ib" aria-label="Выйти" onClick={onExit}>✕</button>
        <div className="bar"><div style={{ width: `${(first.length / scenes.length) * 100}%` }} /></div>
        <small className="dim">{k + 1}/{scenes.length}</small>
      </div>
      <p className="prompt">Посмотри на картинку и напиши, что {sc.subj.g === 'f' ? 'она делает' : 'он делает'}{sc.tense === 'past' ? ' (это было вчера)' : sc.tense === 'fut' ? ' (это будет завтра)' : ' сейчас'}.</p>
      <div className="scene">
        <div className="scene-pic"><span>{sc.subj.emoji}</span><span>{sc.pic}</span></div>
        <div className="scene-cap"><b className="no">{sc.subj.no}</b> <span className="dim">— {sc.subj.ru}</span></div>
        <span className={`when w-${sc.tense}`}>{icon} {ruWhen}{sc.tense !== 'pres' ? ` · ${noWhen}` : ''}</span>
      </div>
      {!hint && !res && <button className="btn ghost" onClick={() => setHint(true)}>💡 Подсказка</button>}
      {hint && (
        <div className="card tip">
          Глагол: <b className="no">å {sc.verb.inf}</b> — {sc.verb.ru[0]}
          {sc.obj && <> · что: <b className="no">{sc.obj[0]}</b> — {sc.obj[1]}</>}
          <div className="dim">{sc.tense === 'pres' ? 'Настоящее: инфинитив + r.' : sc.tense === 'past' ? 'Вчера → прошедшее (preteritum). Начни с «I går» — тогда глагол сразу после него.' : 'Завтра → skal + глагол. Начни с «I morgen».'}</div>
        </div>
      )}
      <Writer value={text} onChange={v => { setText(v); if (res) setRes(null); }} placeholder={`Например: ${sc.tense === 'pres' ? sc.subj.no + ' …' : noWhen[0].toUpperCase() + noWhen.slice(1) + ' …'}`} />
      {!res && (
        <div className="actions">
          <button className="btn" disabled={!text.trim() || busy} onClick={check}>Проверить</button>
          <button className="btn ghost" onClick={() => { if (first.length === k) setFirst([...first, false]); setRes({ ok: false, notes: [], tips: [], hints: [], unknown: [], good: [] }); }}>Не знаю</button>
        </div>
      )}
      {res && (
        <div className={`feedback ${res.ok ? 'ok' : 'no'}`}>
          <b>{res.ok ? 'Верно! 🎉' : text.trim() ? 'Почти. Вот что поправить:' : 'Вот как можно сказать:'}</b>
          {res.good.map(g => <div key={g} className="good-line">✓ {g}</div>)}
          {res.notes.map(n => <div key={n} className="bad-line">✗ {n}</div>)}
          <HintList hints={res.hints} />
          <Unknown list={res.unknown} />
          {res.tips.map(t => <div key={t} className="dim">💡 {t}</div>)}
          <div className="dim">Пример ответа:</div>
          <div className="row"><Parts parts={sc.model.parts} /><Speak text={sc.model.no} slow={false} /></div>
          {sc.model.no !== sc.alt[0] && <div className="dim">Можно и так: <span className="no">{sc.alt[0]}</span></div>}
          <div className="dim">{sc.model.ru}</div>
          <div className="actions">
            {!res.ok && text.trim() && <button className="btn ghost" onClick={() => setRes(null)}>Исправить</button>}
            <button className="btn" onClick={next}>Дальше</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Расскажи о себе ----------
const draftKey = (id: string) => `laere-norsk-talk-${id}`;

export function TalkTask({ topic, onDone, onExit, back = '← Назад' }: { topic: TalkTopic; onDone: (ok: boolean) => void; onExit: () => void; back?: string }) {
  const [text, setText] = useState(() => localStorage.getItem(draftKey(topic.id)) ?? '');
  const [res, setRes] = useState<TalkResult | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { prepareChecker(); }, []);
  useEffect(() => { localStorage.setItem(draftKey(topic.id), text); }, [text, topic.id]);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const min = MIN_WORDS[topic.lv];
  const addPhrase = (p: string) => setText(t => (t.trim() ? t.trimEnd() + ' ' : '') + p.replace(/…/g, '').trim() + (p.includes('…') ? ' ' : ''));

  const check = async () => {
    setBusy(true);
    setRes(await checkTalk(text, topic));
    setBusy(false);
  };

  return (
    <>
      <button className="btn ghost" onClick={onExit}>{back}</button>
      <h1>{topic.emoji} {topic.title}</h1>
      <p className="sub"><span className="pill">{topic.lv}</span> {{ pres: 'Настоящее время', past: 'Прошедшее время', fut: 'Будущее (планы)', mix: 'Разные времена' }[topic.focus]} · напиши хотя бы {min} слов</p>
      <div className="card">
        <b>Ответь на вопросы:</b>
        {topic.q.map(([no, ru]) => (
          <div key={no} className="row sent"><span><span className="no">{no}</span><small className="dim">{ru}</small></span><Speak text={no} slow={false} /></div>
        ))}
      </div>
      <details className="card">
        <summary><b>Готовые фразы</b> <small className="dim">нажми, чтобы вставить</small></summary>
        <div className="chips">
          {topic.phr.map(([no, ru]) => (
            <button key={no} className="chip phrase" onClick={() => addPhrase(no)}>{no}<small className="dim">{ru}</small></button>
          ))}
        </div>
      </details>
      <Writer value={text} onChange={v => { setText(v); setRes(null); }} rows={6} placeholder="Пиши по-норвежски. Короткие предложения — это нормально." />
      <small className="dim">{words} / {min} слов</small>
      {!res && <button className="btn wide" disabled={words < 3 || busy} onClick={check}>{busy ? 'Проверяю…' : 'Проверить'}</button>}
      {res && (
        <div className="card">
          <h3>Разбор</h3>
          {res.good.map(g => <div key={g} className="good-line">✓ {g}</div>)}
          {res.notes.map(n => <div key={n} className="bad-line">✗ {n}</div>)}
          {res.sents.filter(s => s.hints.length).map((s, i) => <HintList key={i} hints={s.hints} />)}
          <Unknown list={res.unknown} />
          <p className="dim small">Это быстрая проверка без интернета: она ловит типичные ошибки (порядок слов, ikke, en/ei/et, формы глагола), но не все. Разбор от ИИ добавим на следующем этапе.</p>
          <div className="actions">
            <button className="btn ghost" onClick={() => setRes(null)}>Исправить</button>
            <button className="btn" onClick={() => onDone(res.words >= min && res.hintCount === 0)}>Готово</button>
          </div>
        </div>
      )}
    </>
  );
}
