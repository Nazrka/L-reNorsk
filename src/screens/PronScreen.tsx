// Произношение: карточки звуков, долгая/краткая гласная, как читается, ударение, запись своего голоса.
import { useEffect, useRef, useState } from 'react';
import { Speak } from '../components/Speak';
import { say } from '../lib/audio';
import { loadWords, bare, type Word } from '../lib/content';
import { pickN, shuffle, type Ex } from '../lib/exercises';
import { useAsync } from '../lib/useAsync';
import ph from '../data/phonetics.json';

type Sound = { grp: string; t: string; b: string; ex: [string, string][]; yes?: string[]; no?: string[] };
type Stress = { id: string; t: string; ex: string[]; w: { yes?: string[]; no?: string[]; cmp?: [string, string, string][] } };
const SOUNDS = ph.sounds as unknown as Sound[];
const STRESS = ph.stressRules as unknown as Stress[];

export const lenSet = (n = 10): Ex[] =>
  pickN(ph.lenItems as [string, string, number][], n).map(([w, ru, long]) => ({
    kind: 'listen-choice', tag: 'pron', prompt: 'Послушай: гласная долгая или краткая?', audio: w, a: long ? 'долгая' : 'краткая',
    opts: ['долгая', 'краткая'], exp: `${w} (${ru}) — ${long ? 'после гласной одна согласная, она долгая' : 'после гласной две согласные, она краткая'}`,
  }));

export const readSet = (n = 10): Ex[] =>
  pickN(ph.readItems as [string, string, string, string, string][], n).map(([w, ru, right, wrong, exp]) => ({
    kind: 'choice', tag: 'pron', prompt: 'Как читается слово?', q: w, sub: ru, audio: w, a: right, opts: shuffle([right, ...wrong.split('|')]), exp,
  }));

export const stressSet = (n = 8): Ex[] =>
  pickN(ph.stressItems as [string, string, string, number, string][], n).map(([w, ru, syl, idx]) => {
    const parts = syl.split('-');
    const opts = parts.map((p, i) => `${i + 1}-й слог: ${p}`);
    return { kind: 'choice', tag: 'pron', prompt: 'На какой слог падает ударение?', q: w, sub: `${ru} · ${syl}`, audio: w, a: opts[idx - 1], opts, exp: `${w}: ударение на ${idx}-м слоге` };
  });

type View = 'menu' | 'sounds' | 'stress' | 'rec';

export function PronScreen({ onBack, onRun }: { onBack: () => void; onRun: (title: string, make: () => Ex[]) => void }) {
  const [v, setV] = useState<View>('menu');
  if (v === 'sounds') return <Sounds onBack={() => setV('menu')} />;
  if (v === 'stress') return <StressView onBack={() => setV('menu')} onRun={onRun} />;
  if (v === 'rec') return <Record onBack={() => setV('menu')} />;
  const items: [string, string, string, () => void][] = [
    ['🔊', 'Звуки и буквы', `${SOUNDS.length} карточек: y, u, ø, å, æ, kj, skj, rs…`, () => setV('sounds')],
    ['⏱️', 'Долго или кратко', 'Слушай гласную: tak и takk — разные слова', () => onRun('Долго или кратко', () => lenSet(10))],
    ['👂', 'Как читается', 'Выбери, как звучит слово: bok → «бук»', () => onRun('Как читается', () => readSet(10))],
    ['🎵', 'Ударение', 'Какой слог ударный: правила и тренировка', () => setV('stress')],
    ['🎤', 'Запиши свой голос', 'Послушай слово, повтори и сравни', () => setV('rec')],
  ];
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Произношение</h1>
      <p className="sub">Сначала послушай, потом повтори вслух.</p>
      {items.map(([icon, title, sub, go]) => (
        <button key={title} className="card item" onClick={go}>
          <span className="big-ico">{icon}</span>
          <span className="grow"><b>{title}</b><small className="dim">{sub}</small></span>
          <span>›</span>
        </button>
      ))}
    </>
  );
}

export function Sounds({ onBack, back = '← Произношение' }: { onBack: () => void; back?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <button className="btn ghost" onClick={onBack}>{back}</button>
      <h1>Звуки и буквы</h1>
      {SOUNDS.map((s, i) => {
        const head = s.grp !== SOUNDS[i - 1]?.grp ? <h2 className="grp">{s.grp}</h2> : null;
        return (
          <div key={i}>
            {head}
            <div className="card">
              <button className="item plain" onClick={() => setOpen(open === i ? null : i)}>
                <b className="grow">{s.t}</b><span>{open === i ? '▾' : '›'}</span>
              </button>
              {open === i && (
                <div className="clear">
                  <p dangerouslySetInnerHTML={{ __html: s.b }} />
                  <div className="exlist">
                    {s.ex.map(([no, ru]) => (
                      <div key={no} className="exrow"><b>{no}</b> <span className="dim">{ru}</span> <Speak text={no} /></div>
                    ))}
                  </div>
                  {s.yes && <ul className="ok">{s.yes.map(x => <li key={x}>✅ {x}</li>)}</ul>}
                  {s.no && <ul className="no">{s.no.map(x => <li key={x}>🚫 {x}</li>)}</ul>}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}

export function StressView({ onBack, onRun, back = '← Произношение' }: { onBack: () => void; onRun: (title: string, make: () => Ex[]) => void; back?: string }) {
  return (
    <>
      <button className="btn ghost" onClick={onBack}>{back}</button>
      <h1>Ударение</h1>
      <p className="sub">Знак ˈ стоит перед ударным слогом: ˈskole.</p>
      {STRESS.map(r => (
        <div key={r.id} className="card clear">
          <h2>{r.t}</h2>
          <div className="exlist">{r.ex.map(w => <div key={w} className="exrow"><b>{w}</b> <Speak text={w} /></div>)}</div>
          {r.w.yes?.map(x => <p key={x} dangerouslySetInnerHTML={{ __html: '✅ ' + x }} />)}
          {r.w.no?.map(x => <p key={x} dangerouslySetInnerHTML={{ __html: '🚫 ' + x }} />)}
          {r.w.cmp?.map(([a, b, why]) => <p key={a} className="dim">{a} ✓ · {b} ✗ — {why}</p>)}
        </div>
      ))}
      <button className="btn wide" onClick={() => onRun('Ударение', () => stressSet(8))}>Тренировка ударения</button>
    </>
  );
}

export function Record({ onBack, back = '← Произношение' }: { onBack: () => void; back?: string }) {
  const words = useAsync(loadWords);
  const [w, setW] = useState<Word | null>(null);
  const [state, setState] = useState<'idle' | 'rec' | 'done'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const mr = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  const next = () => {
    if (!words) return;
    const pool = words.filter(x => x.level === 'A1' && !x.no.includes(' '));
    setW(pickN(pool, 1)[0]);
    setState('idle');
    setUrl(null);
  };
  useEffect(() => { if (words && !w) next(); }, [words]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { mr.current?.stream.getTracks().forEach(t => t.stop()); }, []);

  const start = async () => {
    setErr('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunks.current = [];
      rec.ondataavailable = e => chunks.current.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        setUrl(URL.createObjectURL(new Blob(chunks.current, { type: rec.mimeType })));
        setState('done');
      };
      rec.start();
      mr.current = rec;
      setState('rec');
    } catch {
      setErr('Не получилось включить микрофон. Разреши доступ к микрофону и попробуй снова.');
    }
  };
  const stop = () => mr.current?.stop();

  if (!w) return <p className="dim">Готовлю слово…</p>;
  return (
    <>
      <button className="btn ghost" onClick={onBack}>{back}</button>
      <h1>Запиши свой голос</h1>
      <div className="card center">
        <div className="bigword">{w.no}</div>
        <div className="dim">{w.ru}{w.ph ? ` · [${w.ph}]` : ''}</div>
        <p><Speak text={bare(w.no)} /> послушай, как говорит диктор</p>
        {state !== 'rec' && <button className="btn" onClick={start}>🎤 Записать</button>}
        {state === 'rec' && <button className="btn" onClick={stop}>⏹ Стоп</button>}
        {state === 'rec' && <p className="dim">Идёт запись…</p>}
        {err && <p className="bad">{err}</p>}
        {url && (
          <div>
            <p>Твой голос:</p>
            <audio controls src={url} />
            <p><button className="btn ghost" onClick={() => say(bare(w.no))}>🔊 Сравнить с диктором</button></p>
            <p className="dim">Запись остаётся на твоём телефоне и никуда не отправляется.</p>
          </div>
        )}
      </div>
      <button className="btn wide" onClick={next}>Другое слово</button>
    </>
  );
}
