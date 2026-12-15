// ИИ-помощник: собеседник, проверка текста, объяснения. Нужен ключ из Настроек.
import { useEffect, useRef, useState } from 'react';
import { Speak } from '../components/Speak';
import { ask, getKey, system, type Mode, type Msg } from '../lib/ai';
import { useProgress } from '../lib/store';

const MODES: [Mode, string, string, string][] = [
  ['talk', '💬 Разговор', 'Пиши по-норвежски (или по-русски), помощник отвечает и поправляет ошибки', 'Hei! Hva heter du?'],
  ['check', '✏️ Проверь текст', 'Вставь свой текст на норвежском: помощник исправит и объяснит', ''],
  ['explain', '❓ Объясни', 'Спроси по-русски: чем отличается «for» от «om», что значит слово…', ''],
];

export function HelperScreen({ onBack, onSettings }: { onBack: () => void; onSettings: () => void }) {
  const p = useProgress();
  const [mode, setMode] = useState<Mode>('talk');
  const [level, setLevel] = useState<'A1' | 'A2'>('A1');
  const [msgs, setMsgs] = useState<Msg[]>([{ role: 'assistant', content: MODES[0][3] }]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const end = useRef<HTMLDivElement>(null);
  void p;
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs, busy]);

  if (!getKey())
    return (
      <>
        <button className="btn ghost" onClick={onBack}>← Практика</button>
        <h1>ИИ-помощник</h1>
        <div className="card">
          <p>Чтобы помощник отвечал, нужен ключ ИИ-сервиса. Он хранится только на твоём телефоне.</p>
          <button className="btn" onClick={onSettings}>Открыть Настройки</button>
        </div>
      </>
    );

  const pick = (m: Mode) => {
    setMode(m);
    setErr('');
    setMsgs(m === 'talk' ? [{ role: 'assistant', content: MODES[0][3] }] : []);
  };
  const send = async () => {
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: 'user' as const, content: t }];
    setMsgs(next);
    setText('');
    setErr('');
    setBusy(true);
    try {
      // первое сообщение «assistant» (приветствие) для API не нужно
      const hist = next[0]?.role === 'assistant' ? next.slice(1) : next;
      setMsgs([...next, { role: 'assistant', content: await ask(hist, system(mode, level)) }]);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const cur = MODES.find(m => m[0] === mode)!;
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>ИИ-помощник</h1>
      <div className="chips">
        {MODES.map(m => <button key={m[0]} className={`chip ${mode === m[0] ? 'on' : ''}`} onClick={() => pick(m[0])}>{m[1]}</button>)}
      </div>
      <div className="chips">
        {(['A1', 'A2'] as const).map(l => <button key={l} className={`chip ${level === l ? 'on' : ''}`} onClick={() => setLevel(l)}>Уровень {l}</button>)}
      </div>
      <p className="dim">{cur[2]}</p>
      <div className="chat">
        {msgs.map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>
            {m.content.replace(/\*+/g, '').split('\n').map((l, j) => <p key={j}>{l}</p>)}
            {m.role === 'assistant' && mode === 'talk' && <Speak text={m.content.split('\n')[0]} />}
          </div>
        ))}
        {busy && <div className="bubble assistant dim">Пишет…</div>}
        {err && <p className="bad">{err}</p>}
        <div ref={end} />
      </div>
      <div className="chatin">
        <textarea value={text} rows={2} placeholder={mode === 'explain' ? 'Твой вопрос…' : 'Пиши здесь…'} onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(); } }} />
        <button className="btn" disabled={busy || !text.trim()} onClick={send}>Отправить</button>
      </div>
    </>
  );
}
