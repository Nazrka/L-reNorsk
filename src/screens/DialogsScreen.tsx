// Диалоги: слушаешь реплику собеседника и выбираешь подходящий ответ. В конце весь разговор с переводом.
import { useMemo, useState } from 'react';
import { Speak } from '../components/Speak';
import { shuffle } from '../lib/exercises';
import { addXp, markDone, useProgress, type Level } from '../lib/store';
import { useAsync } from '../lib/useAsync';
import { MORE_DIALOGS, type Dialog } from '../data/dialogs2';

const load = () => import('../data/dialogs.json').then(m => [...(m.default as unknown as Dialog[]), ...(MORE_DIALOGS as Dialog[])]);

export function DialogsScreen({ onBack }: { onBack: () => void }) {
  const all = useAsync(load);
  const done = useProgress().done;
  const [open, setOpen] = useState<Dialog | null>(null);
  const [lv, setLv] = useState<Level>('A1');
  if (!all) return <p className="dim">Загружаю диалоги…</p>;
  if (open) return <Play d={open} onBack={() => setOpen(null)} />;
  const levels = [...new Set(all.map(d => d.lv))];
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Диалоги</h1>
      <p className="sub">Собеседник говорит, ты выбираешь подходящий ответ.</p>
      <div className="chips">
        {levels.map(l => <button key={l} className={`chip ${lv === l ? 'on' : ''}`} onClick={() => setLv(l)}>{l}</button>)}
      </div>
      {all.filter(d => d.lv === lv).map(d => (
        <button key={d.title} className="card item" onClick={() => { setOpen(d); window.scrollTo(0, 0); }}>
          <span className="big-ico">{d.icon}</span>
          <span className="grow"><b>{d.title}</b><small className="dim">{d.steps.length} реплики{done['dialog-' + d.title] ? ' · пройден ✓' : ''}</small></span>
          <span>›</span>
        </button>
      ))}
    </>
  );
}

export function Play({ d, onBack, onDone }: { d: Dialog; onBack: () => void; onDone?: () => void }) {
  const [i, setI] = useState(0);
  const [log, setLog] = useState<{ who: 'them' | 'me'; no: string; ru: string }[]>([]);
  const [bad, setBad] = useState<string | null>(null);
  const [wrong, setWrong] = useState(0);
  const [tr, setTr] = useState(true);
  const fin = i >= d.steps.length;
  const step = d.steps[i];
  // первая реплика в данных — правильная, остальные — «не к месту»; показываем вперемешку
  const opts = useMemo(() => (step ? shuffle([step[2], step[3], step[4]]) : []), [step]);

  const pick = (o: [string, string]) => {
    if (o !== step[2]) { setBad(o[0]); setWrong(w => w + 1); return; }
    setBad(null);
    const next = [...log, { who: 'them' as const, no: step[0], ru: step[1] }, { who: 'me' as const, no: o[0], ru: o[1] }];
    setLog(next);
    if (i + 1 >= d.steps.length) { addXp(Math.max(3, 8 - wrong)); markDone('dialog-' + d.title); }
    setI(i + 1);
  };

  return (
    <>
      <button className="btn ghost" onClick={onBack}>{onDone ? '← К пути' : '← Диалоги'}</button>
      <h1>{d.icon} {d.title}</h1>
      <div className="chat">
        {log.map((m, k) => (
          <div key={k} className={`bubble ${m.who === 'me' ? 'user' : 'assistant'}`}>
            <p>{m.no}</p>
            {tr && <p className="dim">{m.ru}</p>}
            <Speak text={m.no} />
          </div>
        ))}
        {!fin && (
          <div className="bubble assistant">
            <p><b>{step[0]}</b></p>
            {tr && <p className="dim">{step[1]}</p>}
            <Speak text={step[0]} />
          </div>
        )}
      </div>
      {!fin && (
        <>
          <p className="dim">Выбери ответ:</p>
          {opts.map(o => (
            <button key={o[0]} className={`card item ${bad === o[0] ? 'wrongopt' : ''}`} onClick={() => pick(o)}>
              <span className="grow">{o[0]}{tr && <small className="dim">{o[1]}</small>}</span>
            </button>
          ))}
          {bad && <p className="bad">Не подходит к вопросу. Подумай ещё раз.</p>}
        </>
      )}
      {fin && (
        <div className="card center">
          <div className="big">🎉</div>
          <p>Диалог пройден. Ошибок: <b>{wrong}</b></p>
          {onDone && <button className="btn" onClick={onDone}>Дальше по пути →</button>}
          <button className={onDone ? 'btn ghost' : 'btn'} onClick={() => { setI(0); setLog([]); setWrong(0); setBad(null); }}>Ещё раз</button>
        </div>
      )}
      <button className="btn ghost" onClick={() => setTr(!tr)}>{tr ? 'Скрыть перевод' : 'Показать перевод'}</button>
    </>
  );
}
