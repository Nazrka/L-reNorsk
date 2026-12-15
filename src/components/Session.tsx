// Движок упражнений: одно задание на экран, разбор после ответа, ошибки возвращаются в конец.
import { useEffect, useMemo, useRef, useState } from 'react';
import { say } from '../lib/audio';
import { checkGender, checkTyped, norm, type Verdict } from '../lib/check';
import type { Ex } from '../lib/exercises';
import { genderOf } from '../lib/content';
import { recordAnswer } from '../lib/store';
import { Parts } from './Parts';

export type Answer = { ex: Ex; ok: boolean; first: boolean };
type Props = {
  items: Ex[];
  /** Повторять ошибки в конце (в тесте уровня — нет) */
  retry?: boolean;
  header?: string;
  onAnswer?: (a: Answer) => void;
  onFinish: (answers: Answer[]) => void;
  onExit: () => void;
};

export function Session({ items, retry = true, header, onAnswer, onFinish, onExit }: Props) {
  const [queue, setQueue] = useState(() => items.map(ex => ({ ex, first: true })));
  const [i, setI] = useState(0);
  const [verdict, setVerdict] = useState<(Verdict & { given?: string }) | null>(null);
  const answers = useRef<Answer[]>([]);
  const [firstDone, setFirstDone] = useState(0);
  const [pts, setPts] = useState(0);

  useEffect(() => {
    document.body.classList.add('focus');
    return () => document.body.classList.remove('focus');
  }, []);

  const cur = queue[i];

  const answer = (v: Verdict, given?: string) => {
    if (verdict) return;
    setVerdict({ ...v, given });
    const a = { ex: cur.ex, ok: v.ok, first: cur.first };
    answers.current.push(a);
    if (a.first) {
      setFirstDone(n => n + 1);
      recordAnswer(cur.ex.tag, v.ok);
      if (v.ok) setPts(n => n + 1);
    }
    onAnswer?.(a);
    if (!v.ok && retry && cur.first) setQueue(q => [...q, { ex: cur.ex, first: false }]);
    if (cur.ex.audio && cur.ex.kind !== 'build') say(cur.ex.kind === 'gender' ? cur.ex.word! : cur.ex.audio);
  };
  const next = () => {
    setVerdict(null);
    if (i + 1 >= queue.length) onFinish(answers.current);
    else setI(i + 1);
  };

  if (!cur) return null;
  const ex = cur.ex;
  return (
    <div className="session">
      <div className="qtop">
        <button className="ib" aria-label="Выйти" onClick={() => confirm('Выйти? Результат этого занятия не сохранится.') && onExit()}>✕</button>
        <div className="bar"><div style={{ width: `${(firstDone / items.length) * 100}%` }} /></div>
        <small className="dim">⭐ {pts} · {Math.min(firstDone + (verdict ? 0 : 1), items.length)}/{items.length}</small>
      </div>
      {header && <small className="dim">{header}</small>}
      {!cur.first && <small className="again">Ещё раз: ты здесь ошибся</small>}
      <p className="prompt">{ex.prompt}</p>
      <Body key={i} ex={ex} locked={!!verdict} onAnswer={answer} />
      {verdict && <Feedback ex={ex} v={verdict} onNext={next} />}
    </div>
  );
}

function Body({ ex, locked, onAnswer }: { ex: Ex; locked: boolean; onAnswer: (v: Verdict, given?: string) => void }) {
  const listen = ex.kind === 'listen-choice' || ex.kind === 'listen-type';
  useEffect(() => {
    if (listen && ex.audio) say(ex.audio);
  }, [ex, listen]);

  return (
    <>
      {ex.pic && <div className="pic">{ex.pic}</div>}
      {listen ? (
        <div className="listen">
          <button className="ib big" aria-label="Послушать" onClick={() => say(ex.audio!)}>🔊</button>
          <button className="ib big" aria-label="Медленно" onClick={() => say(ex.audio!, true)}>🐢</button>
        </div>
      ) : (
        ex.q && (
          <div className={`q ${ex.strike ? 'strike' : ''}`}>
            {ex.q}
            {ex.kind === 'choice' && ex.audio && <button className="ib" onClick={() => say(ex.audio!)} aria-label="Послушать">🔊</button>}
          </div>
        )
      )}
      {ex.sub && <p className="dim">{ex.sub}</p>}
      {(ex.kind === 'choice' || ex.kind === 'listen-choice') && <Options ex={ex} opts={ex.opts!} locked={locked} onAnswer={onAnswer} />}
      {ex.kind === 'gender' && <Options ex={ex} opts={['en', 'ei', 'et']} locked={locked} onAnswer={onAnswer} fixed />}
      {(ex.kind === 'type' || ex.kind === 'listen-type') && <Typed ex={ex} locked={locked} onAnswer={onAnswer} />}
      {ex.kind === 'build' && <Build ex={ex} locked={locked} onAnswer={onAnswer} />}
    </>
  );
}

function Options({ ex, opts, locked, onAnswer, fixed }: { ex: Ex; opts: string[]; locked: boolean; onAnswer: (v: Verdict, g?: string) => void; fixed?: boolean }) {
  const [picked, setPicked] = useState<string | null>(null);
  const judge = (o: string) => (ex.kind === 'gender' ? checkGender(o, ex.word!) : { ok: o === ex.a });
  return (
    <div className={`opts ${fixed ? 'three' : ''}`}>
      {opts.map(o => {
        const right = locked && judge(o).ok && (o === ex.a || picked === o);
        return (
          <button
            key={o}
            disabled={locked}
            className={`opt ${right ? 'right' : ''} ${locked && picked === o && !judge(o).ok ? 'wrong' : ''}`}
            onClick={() => { setPicked(o); onAnswer(judge(o), o); }}
          >{o}</button>
        );
      })}
      <button className="btn ghost" disabled={locked} onClick={() => onAnswer({ ok: false })}>Не знаю</button>
    </div>
  );
}

const SPECIAL = ['æ', 'ø', 'å'];
function Typed({ ex, locked, onAnswer }: { ex: Ex; locked: boolean; onAnswer: (v: Verdict, g?: string) => void }) {
  const [v, setV] = useState('');
  const inp = useRef<HTMLInputElement>(null);
  useEffect(() => inp.current?.focus(), []);
  const submit = () => !locked && v.trim() && onAnswer(ex.judge ? ex.judge(v) : checkTyped(v, ex), v);
  return (
    <>
      <input
        ref={inp}
        className="search answer"
        value={v}
        disabled={locked}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Напиши ответ"
        onChange={e => setV(e.target.value)}
        onKeyDown={e => {
          if (e.key !== 'Enter') return;
          e.preventDefault(); // иначе тот же Enter нажмёт «Дальше» и разбор ответа пропадёт
          submit();
        }}
      />
      <div className="chips">
        {SPECIAL.map(c => (
          <button key={c} className="chip" disabled={locked} onClick={() => { setV(v + c); inp.current?.focus(); }}>{c}</button>
        ))}
      </div>
      <div className="actions">
        <button className="btn" disabled={locked || !v.trim()} onClick={submit}>Проверить</button>
        <button className="btn ghost" disabled={locked} onClick={() => onAnswer({ ok: false })}>Не знаю</button>
      </div>
    </>
  );
}

function Build({ ex, locked, onAnswer }: { ex: Ex; locked: boolean; onAnswer: (v: Verdict, g?: string) => void }) {
  const tiles = useMemo(() => ex.tiles!.map((t, k) => ({ t, k })), [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  const text = picked.map(k => tiles[k].t).join(' ');
  return (
    <>
      <div className="slot">
        {picked.map((k, n) => (
          <button key={k} className="tile" disabled={locked} onClick={() => setPicked(picked.filter((_, j) => j !== n))}>{tiles[k].t}</button>
        ))}
      </div>
      <div className="pool">
        {tiles.map(({ t, k }) => (
          <button key={k} className={`tile ${picked.includes(k) ? 'used' : ''}`} disabled={locked || picked.includes(k)} onClick={() => setPicked([...picked, k])}>{t}</button>
        ))}
      </div>
      {tiles.length > norm(ex.a).split(' ').length && <p className="hint">Осторожно: есть лишние слова.</p>}
      <div className="actions">
        <button className="btn" disabled={locked || !picked.length} onClick={() => onAnswer({ ok: norm(text) === norm(ex.a) }, text)}>Проверить</button>
        <button className="btn ghost" disabled={locked} onClick={() => onAnswer({ ok: false })}>Не знаю</button>
      </div>
    </>
  );
}

function Feedback({ ex, v, onNext }: { ex: Ex; v: Verdict & { given?: string }; onNext: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const t = setTimeout(() => btn.current?.focus({ preventScroll: true }), 150);
    return () => clearTimeout(t);
  }, []);
  const right = ex.kind === 'gender' ? `${ex.a} ${ex.q}` : ex.a;
  return (
    <div className={`feedback ${v.ok ? 'ok' : 'no'}`}>
      <b>{v.ok ? 'Верно!' : 'Неверно'}</b>
      {!v.ok && (
        <div>
          Правильно: <span className="no">{right}</span>
          {ex.audio && <button className="ib sm" onClick={() => say(ex.kind === 'gender' ? ex.word! : ex.audio!)} aria-label="Послушать">🔊</button>}
        </div>
      )}
      {!v.ok && v.given && <div className="dim">Твой ответ: {v.given}</div>}
      {v.note && <div>{v.note}</div>}
      {ex.parts && <Parts parts={ex.parts} />}
      {ex.exp && <div className="dim">{ex.exp}</div>}
      {ex.kind === 'gender' && !v.ok && genderOf(ex.word!) && <div className="dim">Запомни вместе: «{ex.word}».</div>}
      <button ref={btn} className="btn wide" onClick={onNext}>Дальше</button>
    </div>
  );
}
