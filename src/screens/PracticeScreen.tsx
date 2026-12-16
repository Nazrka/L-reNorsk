// Практика: конструктор предложений, времена, «найди ошибку», картинки, рассказы о себе, артикли, истории.
import { useEffect, useState } from 'react';
import { Parts, RoleLegend } from '../components/Parts';
import { Session, type Answer } from '../components/Session';
import { Speak } from '../components/Speak';
import { PictureTask, TalkTask } from '../components/Tasks';
import { TOPICS, type TalkTopic } from '../data/topics';
import { genderOf, loadWords } from '../lib/content';
import { genderEx, pickN, type Ex } from '../lib/exercises';
import { addXp, getProgress, learn, markDone, useProgress } from '../lib/store';
import { assemble, explain, randomSentence, SUBJECTS, TIMES, VERBS, type Kind, type Modal, type Sentence, type Tense } from '../lib/syntax';
import { findErrorEx, orderSet, tenseSet } from '../lib/syntaxEx';
import { fullTest, SECTIONS } from '../lib/school';
import { StoriesScreen } from './StoriesScreen';
import { MiniScreen } from './MiniScreen';
import { PronScreen } from './PronScreen';
import { PhotoScreen } from './PhotoScreen';
import { HelperScreen } from './HelperScreen';
import { DialogsScreen } from './DialogsScreen';
import { VerbsScreen } from './VerbsScreen';
import { BasicsScreen } from './BasicsScreen';
import { TalesScreen } from './TalesScreen';

type View =
  | { v: 'hub' }
  | { v: 'builder' }
  | { v: 'times' }
  | { v: 'talks' }
  | { v: 'talk'; t: TalkTopic }
  | { v: 'pics' }
  | { v: 'stories' }
  | { v: 'school' }
  | { v: 'tales' }
  | { v: 'mini' }
  | { v: 'pron' }
  | { v: 'photo' }
  | { v: 'helper' }
  | { v: 'dialogs' }
  | { v: 'verbs' }
  | { v: 'basics' }
  | { v: 'run'; title: string; make: () => Ex[] | Promise<Ex[]> };

const top = () => window.scrollTo(0, 0);

export function PracticeScreen() {
  const [view, setView] = useState<View>({ v: 'hub' });
  const go = (v: View) => { setView(v); top(); };
  const hub = () => go({ v: 'hub' });

  switch (view.v) {
    case 'builder': return <Builder onBack={hub} />;
    case 'times': return <Times onBack={hub} onRun={(title, make) => go({ v: 'run', title, make })} />;
    case 'talks': return <TalkList onBack={hub} onOpen={t => go({ v: 'talk', t })} />;
    case 'talk': return <TalkTask topic={view.t} onExit={() => go({ v: 'talks' })} onDone={() => { markDone(`talk-${view.t.id}`); addXp(10); go({ v: 'talks' }); }} />;
    case 'pics': return <PicRun onBack={hub} />;
    case 'stories': return <><button className="btn ghost" onClick={hub}>← Практика</button><StoriesScreen /></>;
    case 'basics': return <BasicsScreen onBack={hub} onAct={act => {
      if (act === 'phon') go({ v: 'pron' });
      else if (act === 'dialogs') go({ v: 'dialogs' });
      else if (act === 'myday') go({ v: 'talks' });
      else if (act === 'tab:stories') go({ v: 'stories' });
      else if (act.startsWith('rule:')) window.dispatchEvent(new CustomEvent('goto-tab', { detail: 'grammar' }));
    }} />;
    case 'dialogs': return <DialogsScreen onBack={hub} />;
    case 'verbs': return <VerbsScreen onBack={hub} onRun={(title, make) => go({ v: 'run', title, make })} />;
    case 'helper': return <HelperScreen onBack={hub} onSettings={() => window.dispatchEvent(new CustomEvent('goto-tab', { detail: 'settings' }))} />;
    case 'photo': return <PhotoScreen onBack={hub} onSettings={() => window.dispatchEvent(new CustomEvent('goto-tab', { detail: 'settings' }))} />;
    case 'pron': return <PronScreen onBack={hub} onRun={(title, make) => go({ v: 'run', title, make })} />;
    case 'mini': return <MiniScreen onBack={hub} onRun={(title, make) => go({ v: 'run', title, make })} />;
    case 'tales': return <TalesScreen onBack={hub} />;
    case 'school': return <School onBack={hub} onRun={(title, make) => go({ v: 'run', title, make })} />;
    case 'run': return <Run key={view.title} title={view.title} make={view.make} onBack={hub} />;
  }

  const items: [string, string, string, () => void][] = [
    ['🚀', 'Азы для начинающих', 'Пять коротких занятий: звуки, слова, порядок слов', () => go({ v: 'basics' })],
    ['🧩', 'Конструктор предложений', 'Собери фразу и посмотри, почему слова стоят именно так', () => go({ v: 'builder' })],
    ['⏳', 'Времена', 'Сейчас, вчера, уже, завтра — объяснение и тренировка', () => go({ v: 'times' })],
    ['🕵️', 'Найди ошибку', 'Исправь типичные ошибки в порядке слов и временах', () => go({ v: 'run', title: 'Найди ошибку', make: errorSet })],
    ['🖼️', 'Опиши картинку', 'Напиши, что человек делает, делал или будет делать', () => go({ v: 'pics' })],
    ['📷', 'Опиши фото', 'Настоящие фото: напиши, что происходит, ИИ проверит', () => go({ v: 'photo' })],
    ['💬', 'Расскажи о себе', `${TOPICS.length} тем: семья, работа, вчера, планы…`, () => go({ v: 'talks' })],
    ['🔤', 'Порядок слов', 'Глагол на 2-м месте, вопросы, ikke, kan/vil', () => go({ v: 'run', title: 'Порядок слов', make: () => orderSet(10) })],
    ['🏷️', 'Артикли en / ei / et', 'Род существительных из твоих слов', () => go({ v: 'run', title: 'Артикли', make: articleSet })],
    ['📝', 'Школьная проверка (Prøve)', 'Как в школе: сколько, семья, hans/hennes, min/mi, вопросы', () => go({ v: 'school' })],
    ['🗨️', 'Диалоги', '45 разговоров: кафе, магазин, врач, такси… выбери ответ', () => go({ v: 'dialogs' })],
    ['🔁', 'Глаголы', '857 глаголов: формы, поиск, тренировка времён', () => go({ v: 'verbs' })],
    ['🤖', 'ИИ-помощник', 'Разговор, проверка текста, объяснения (нужен ключ в Настройках)', () => go({ v: 'helper' })],
    ['🗣️', 'Произношение', 'Звуки, долгие и краткие гласные, ударение, запись голоса', () => go({ v: 'pron' })],
    ['🎯', 'Мини-тесты по темам', 'Короткий урок из 8 слов и 8 вопросов', () => go({ v: 'mini' })],
    ['🧚', 'Сказки с картинками', 'Нажми на слово — увидишь перевод', () => go({ v: 'tales' })],
    ['📖', 'Истории', 'Короткие тексты с переводом и словарём', () => go({ v: 'stories' })],
  ];
  return (
    <>
      <h1>Практика</h1>
      <p className="sub">Тренируйся свободно, в любом порядке.</p>
      {items.map(([icon, title, sub, onClick]) => (
        <button key={title} className="card item" onClick={onClick}>
          <span className="big-ico">{icon}</span>
          <span className="grow"><b>{title}</b><small className="dim">{sub}</small></span>
          <span>›</span>
        </button>
      ))}
    </>
  );
}

export function errorSet(): Ex[] {
  const out: Ex[] = [];
  for (let i = 0; out.length < 10 && i < 60; i++) {
    const e = findErrorEx(randomSentence({ neg: i % 3 === 0, modal: i % 5 === 4 ? 'vil' : '' }));
    if (e && !out.some(x => x.a === e.a)) out.push(e);
  }
  return out;
}

async function articleSet(): Promise<Ex[]> {
  const words = await loadWords();
  const known = new Set(Object.keys(getProgress().srs));
  const nouns = words.filter(w => genderOf(w.no) && (w.level === 'A1' || w.level === 'A2'));
  const mine = nouns.filter(w => known.has(w.no));
  const pool = mine.length >= 12 ? mine : [...mine, ...pickN(nouns.filter(w => w.level === 'A1' && !known.has(w.no)), 12 - mine.length)];
  return pickN(pool, 12).map(w => genderEx(w));
}

/** Любой набор заданий → занятие → результат. */
function Run({ title, make, onBack }: { title: string; make: () => Ex[] | Promise<Ex[]>; onBack: () => void }) {
  const [items, setItems] = useState<Ex[] | null>(null);
  const [res, setRes] = useState<{ ok: number; n: number } | null>(null);
  const [gen, setGen] = useState(0);
  useEffect(() => {
    let live = true;
    Promise.resolve(make()).then(x => live && setItems(x));
    return () => { live = false; };
  }, [make, gen]);
  if (res)
    return (
      <div className="endwrap">
        <div className="big">{res.ok === res.n ? '🎉' : res.ok / res.n >= 0.7 ? '👍' : '💪'}</div>
        <h1>{title}</h1>
        <p>С первого раза верно: <b>{res.ok} из {res.n}</b> · очков: <b>⭐ {res.ok}</b></p>
        <button className="btn wide" onClick={() => { setRes(null); setItems(null); setGen(gen + 1); }}>Ещё раз</button>
        <button className="btn ghost wide" onClick={onBack}>Назад</button>
      </div>
    );
  if (!items) return <p className="dim">Готовлю задания…</p>;
  const track = (a: Answer) => { if (a.ex.word && !a.ok) learn(a.ex.word, false); };
  return (
    <Session key={gen} items={items} header={title} onAnswer={track} onExit={onBack}
      onFinish={answers => {
        const first = answers.filter(a => a.first);
        const ok = first.filter(a => a.ok).length;
        addXp(ok);
        setRes({ ok, n: first.length });
        top();
      }} />
  );
}

// ---------- Конструктор ----------
const TENSE_CH: [Tense, string][] = [['pres', 'сейчас'], ['past', 'вчера'], ['perf', 'уже'], ['fut', 'завтра']];
const KIND_CH: [Kind, string][] = [['stmt', 'обычный'], ['inv', 'время в начале'], ['q', 'вопрос']];

export function Builder({ onBack, back = '← Практика' }: { onBack: () => void; back?: string }) {
  const [si, setSi] = useState(0);
  const [vi, setVi] = useState(0);
  const [oi, setOi] = useState(0);
  const [tense, setTense] = useState<Tense>('pres');
  const [kind, setKind] = useState<Kind>('stmt');
  const [withTime, setWithTime] = useState(false);
  const [neg, setNeg] = useState(false);
  const [modal, setModal] = useState<Modal>('');

  const verb = VERBS[vi];
  const t = modal ? 'pres' : tense;
  const time = kind === 'inv' || withTime ? TIMES[t][0] : undefined;
  const s: Sentence = assemble({ subj: SUBJECTS[si], verb, obj: verb.objs[oi] ?? undefined, time, tense: t, kind, neg, modal });
  const random = () => {
    const r = randomSentence();
    setSi(SUBJECTS.indexOf(r.spec.subj)); setVi(VERBS.indexOf(r.spec.verb));
    setOi(r.spec.obj ? r.spec.verb.objs.indexOf(r.spec.obj) : -1);
    setTense(r.spec.tense); setKind(r.spec.kind); setWithTime(!!r.spec.time); setNeg(r.spec.neg); setModal('');
  };

  return (
    <>
      <button className="btn ghost" onClick={onBack}>{back}</button>
      <h1>Конструктор</h1>
      <p className="sub">Меняй части и смотри, как перестраивается предложение.</p>
      <div className="card builder-out">
        <Parts parts={s.parts} end={kind === 'q' ? '?' : '.'} />
        <div className="row"><span className="no big-no">{s.no}</span><Speak text={s.no} /></div>
        <div className="ru">{s.ru}</div>
        <ul className="why">{explain(s).map(l => <li key={l}>{l}</li>)}</ul>
      </div>
      <div className="card">
        <label className="fld">Кто
          <select className="search" value={si} onChange={e => setSi(+e.target.value)}>
            {SUBJECTS.map((x, i) => <option key={x.no} value={i}>{x.no} — {x.ru}</option>)}
          </select>
        </label>
        <label className="fld">Что делает
          <select className="search" value={vi} onChange={e => { setVi(+e.target.value); setOi(0); }}>
            {VERBS.map((x, i) => <option key={x.inf} value={i}>å {x.inf} — {x.ru[0]}</option>)}
          </select>
        </label>
        {verb.objs.length > 0 && (
          <label className="fld">Что / кого
            <select className="search" value={oi} onChange={e => setOi(+e.target.value)}>
              <option value={-1}>—</option>
              {verb.objs.map((o, i) => <option key={o[0]} value={i}>{o[0]} — {o[1]}</option>)}
            </select>
          </label>
        )}
        <small className="dim">Когда</small>
        <div className="chips">
          {TENSE_CH.map(([v, l]) => <button key={v} className={`chip ${t === v ? 'on' : ''}`} disabled={!!modal} onClick={() => setTense(v)}>{l}</button>)}
        </div>
        <small className="dim">Порядок слов</small>
        <div className="chips">
          {KIND_CH.map(([v, l]) => <button key={v} className={`chip ${kind === v ? 'on' : ''}`} onClick={() => setKind(v)}>{l}</button>)}
          {kind !== 'inv' && <button className={`chip ${withTime ? 'on' : ''}`} onClick={() => setWithTime(!withTime)}>+ время в конце</button>}
        </div>
        <div className="chips">
          <button className={`chip ${neg ? 'on' : ''}`} onClick={() => setNeg(!neg)}>не (ikke)</button>
          <button className={`chip ${modal === 'kan' ? 'on' : ''}`} onClick={() => setModal(modal === 'kan' ? '' : 'kan')}>могу (kan)</button>
          <button className={`chip ${modal === 'vil' ? 'on' : ''}`} onClick={() => setModal(modal === 'vil' ? '' : 'vil')}>хочу (vil)</button>
        </div>
        <button className="btn ghost wide" onClick={random}>🎲 Случайное предложение</button>
      </div>
      <div className="card">
        <b>Цвета частей</b>
        <RoleLegend />
        <p className="dim">Главное правило норвежского: спрягаемый глагол (оранжевый) всегда стоит на 2-м месте в обычном предложении. В вопросе «да/нет» он первый.</p>
      </div>
    </>
  );
}

// ---------- Времена ----------
const TENSES: { t: Tense; name: string; when: string; formula: string; markers: string; mistakes: [string, string][] }[] = [
  {
    t: 'pres', name: 'Presens — настоящее', when: 'Сейчас, обычно, всегда, регулярно. Иногда и про будущее с «i morgen».',
    formula: 'инфинитив + r: spise → spiser, lese → leser. Одна форма для всех: jeg/du/han/vi/de spiser.',
    markers: 'nå, i dag, hver dag, ofte, alltid, vanligvis',
    mistakes: [['Jeg spise fisk.', 'Jeg spiser fisk.'], ['Han er spiser.', 'Han spiser.']],
  },
  {
    t: 'past', name: 'Preteritum — прошедшее', when: 'Было и закончилось, и известно когда: вчера, в прошлом году.',
    formula: '-et (jobbet), -te (spiste), -de (prøvde) или особая форма (drakk, så, skrev). Форму учи вместе с глаголом.',
    markers: 'i går, i fjor, i forrige uke, for to år siden, da jeg var liten',
    mistakes: [['I går jeg spiste fisk.', 'I går spiste jeg fisk.'], ['Jeg har spist fisk i går.', 'Jeg spiste fisk i går.']],
  },
  {
    t: 'perf', name: 'Perfektum — «уже»', when: 'Сделано, и результат важен сейчас; опыт («когда-нибудь»), «ещё не». Без точного времени в прошлом.',
    formula: 'har + причастие: har spist, har lest, har drukket.',
    markers: 'allerede, ennå ikke, noen gang, aldri, i dag (день не кончился)',
    mistakes: [['Jeg har spiste.', 'Jeg har spist.'], ['Jeg er spist.', 'Jeg har spist.']],
  },
  {
    t: 'fut', name: 'Будущее', when: 'skal — план, договорились; vil — хочу; kommer til å — прогноз («наверное будет»).',
    formula: 'skal / vil / kommer til å + инфинитив без å после skal и vil: skal spise.',
    markers: 'i morgen, neste uke, snart, i kveld, til sommeren',
    mistakes: [['Jeg skal spiser.', 'Jeg skal spise.'], ['Jeg skal å spise.', 'Jeg skal spise.']],
  },
];

function Times({ onBack, onRun }: { onBack: () => void; onRun: (title: string, make: () => Ex[]) => void }) {
  const [ex, setEx] = useState(() => TENSES.map(x => randomSentence({ tense: x.t, modal: '', neg: false })));
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Времена</h1>
      <p className="sub">Что, когда и почему. Под каждым временем — пример и тренировка.</p>
      {TENSES.map((x, i) => (
        <div key={x.t} className="card">
          <h3>{x.name}</h3>
          <p><b>Когда:</b> {x.when}</p>
          <p><b>Как:</b> {x.formula}</p>
          <p><b>Слова-подсказки:</b> <span className="no">{x.markers}</span></p>
          <div className="card">
            <div className="row"><Parts parts={ex[i].parts} /><Speak text={ex[i].no} slow={false} /></div>
            <div className="dim">{ex[i].ru}</div>
            <button className="btn ghost" onClick={() => setEx(ex.map((e, j) => (j === i ? randomSentence({ tense: x.t, modal: '', neg: false }) : e)))}>Другой пример</button>
          </div>
          <p><b>Частые ошибки:</b></p>
          {x.mistakes.map(([bad, good]) => (
            <div key={bad} className="mist"><span className="strike-text">✗ {bad}</span> <span className="no">✓ {good}</span></div>
          ))}
          <button className="btn wide" onClick={() => onRun(x.name.split(' — ')[0], () => tenseSet(x.t, 10))}>Тренировать</button>
        </div>
      ))}
      <button className="btn wide" onClick={() => onRun('Все времена', () => tenseSet('mix', 12))}>Тренировать всё вместе</button>
    </>
  );
}

// ---------- Картинки ----------
function PicRun({ onBack }: { onBack: () => void }) {
  const [res, setRes] = useState<number[] | null>(null);
  const [gen, setGen] = useState(0);
  if (res)
    return (
      <div className="endwrap">
        <div className="big">🖼️</div>
        <h1>Опиши картинку</h1>
        <p>С первого раза верно: <b>{res[0]} из {res[1]}</b></p>
        <button className="btn wide" onClick={() => { setRes(null); setGen(gen + 1); }}>Ещё картинки</button>
        <button className="btn ghost wide" onClick={onBack}>Назад</button>
      </div>
    );
  return (
    <PictureTask key={gen} count={5} tenses={['pres', 'past', 'fut', 'pres', 'past']} onExit={onBack}
      onFinish={r => { const ok = r.filter(x => x.ok).length; addXp(ok * 2); setRes([ok, r.length]); top(); }} />
  );
}

// ---------- Темы о себе ----------
function TalkList({ onBack, onOpen }: { onBack: () => void; onOpen: (t: TalkTopic) => void }) {
  const p = useProgress();
  const [lv, setLv] = useState<'A1' | 'A2'>('A1');
  const list = TOPICS.filter(t => t.lv === lv);
  const F = { pres: 'сейчас', past: 'прошлое', fut: 'планы', mix: 'разное' };
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Расскажи о себе</h1>
      <p className="sub">Выбери тему, ответь на вопросы своими словами. Проверка покажет ошибки и объяснит их.</p>
      <div className="chips">
        {(['A1', 'A2'] as const).map(l => <button key={l} className={`chip ${lv === l ? 'on' : ''}`} onClick={() => setLv(l)}>{l}</button>)}
      </div>
      {list.map(t => (
        <button key={t.id} className="card item" onClick={() => onOpen(t)}>
          <span className="big-ico">{t.emoji}</span>
          <span className="grow"><b>{t.title}</b><small className="dim">{F[t.focus]}</small></span>
          <span>{p.done[`talk-${t.id}`] ? '✓' : '›'}</span>
        </button>
      ))}
    </>
  );
}

function School({ onBack, onRun }: { onBack: () => void; onRun: (title: string, make: () => Ex[]) => void }) {
  return (
    <>
      <button className="btn ghost" onClick={onBack}>← Практика</button>
      <h1>Школьная проверка</h1>
      <p className="sub">Задания как в школьной Prøve A1: пиши ответ сам, после ошибки — объяснение.</p>
      <button className="card item" onClick={() => onRun('Полная проверка', fullTest)}>
        <span className="big-ico">🎓</span>
        <span className="grow"><b>Вся проверка</b><small className="dim">25 заданий из разных разделов</small></span>
        <span>›</span>
      </button>
      {SECTIONS.map(s => (
        <button key={s.id} className="card item" onClick={() => onRun(s.title, s.make)}>
          <span className="big-ico">{s.icon}</span>
          <span className="grow"><b>{s.title}</b><small className="dim">{s.sub}</small></span>
          <span>›</span>
        </button>
      ))}
    </>
  );
}
