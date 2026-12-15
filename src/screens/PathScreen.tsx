import { useCallback, useEffect, useMemo, useState } from 'react';
import { Session, type Answer } from '../components/Session';
import { WordCard } from '../components/WordCard';
import { PictureTask, TalkTask } from '../components/Tasks';
import { TOPICS } from '../data/topics';
import { LEVEL_INFO, LEVELS, loadGrammar, loadWords, type Grammar, type Word } from '../lib/content';
import { fromPractice, pickN, reviewItems, wordLessonItems, type Ex } from '../lib/exercises';
import { buildPath, type PathNode } from '../lib/path';
import { levelBlock, summarize, TAG_NAMES, PASS, type PlacementResult } from '../lib/placement';
import { addXp, dueWords, getProgress, learn, markDone, update, useProgress, type Level, type Progress } from '../lib/store';
import { RuleContent } from './GrammarScreen';

type Mode =
  | { m: 'map' }
  | { m: 'placement' }
  | { m: 'node'; node: PathNode }
  | { m: 'review'; words: Word[] }
  | { m: 'done'; title: string; ok: number; n: number; learned: number; passed: boolean; node?: PathNode };

const nodeDone = (p: Progress, n: PathNode): boolean =>
  !!p.done[n.id] || (!!p.placement && LEVELS.indexOf(n.lv) < LEVELS.indexOf(p.placement.start)) ||
  // живое задание появилось позже: если следующий урок юнита уже пройден, не возвращаем назад
  (n.kind === 'live' && (!!p.done[`${n.lv}-w${n.unit * 5 + 4}`] || !!p.done[`${n.lv}-u${n.unit + 1}`]));

/** Ответы урока → интервальные повторения. «Выучил» только за ответ без вариантов. */
const track = (a: Answer) => {
  if (!a.ex.word) return;
  if (!a.ok) learn(a.ex.word, false);
  else if (a.ex.recall && a.first) learn(a.ex.word, true);
};

export function PathScreen() {
  const p = useProgress();
  const [data, setData] = useState<{ words: Word[]; g: Grammar } | null>(null);
  const [mode, setMode] = useState<Mode>({ m: 'map' });
  useEffect(() => {
    Promise.all([loadWords(), loadGrammar()]).then(([words, g]) => setData({ words, g }));
  }, []);
  const back = useCallback(() => {
    setMode({ m: 'map' });
    window.scrollTo(0, 0);
  }, []);

  if (!data) return <p className="dim">Загружаю путь…</p>;
  const { units, nodes } = buildPath(data.words, data.g);
  const byNo = new Map(data.words.map(w => [w.no, w]));

  /** Урок засчитывается, если с первого раза верно не меньше 60%. Иначе — предложим пройти ещё раз. */
  const finish = (title: string, answers: Answer[], node?: PathNode) => {
    const first = answers.filter(a => a.first);
    const ok = first.filter(a => a.ok).length;
    const passed = !first.length || ok / first.length >= 0.6;
    if (node && passed) markDone(node.id);
    if (!first.length) return back();
    addXp(ok + (ok === first.length ? 5 : 0));
    const learned = new Set(answers.filter(a => a.ok && a.ex.recall && a.ex.word).map(a => a.ex.word)).size;
    setMode({ m: 'done', title, ok, n: first.length, learned, passed, node });
  };

  if (mode.m === 'placement') return <Placement onDone={back} />;
  if (mode.m === 'node') return <NodeView node={mode.node} data={data} onExit={back} onFinish={(a) => finish(mode.node.title, a, mode.node)} />;
  if (mode.m === 'review')
    return <Loader load={() => reviewItems(mode.words)} render={items => <Session items={items} onAnswer={track} onExit={back} onFinish={a => finish('Повторение', a)} />} />;
  if (mode.m === 'done')
    return (
      <div className="endwrap">
        <div className="big">{mode.ok === mode.n ? '🎉' : mode.ok / mode.n >= 0.7 ? '👍' : '💪'}</div>
        <h1>{mode.title}</h1>
        <p>С первого раза верно: <b>{mode.ok} из {mode.n}</b></p>
        {mode.learned > 0 && <p className="dim">Слов написано без подсказок: {mode.learned}. Они вернутся в повторениях.</p>}
        {mode.node && !mode.passed && <p>Чтобы урок засчитался, нужно хотя бы 60% с первого раза.{mode.node.kind !== 'live' && ' Ошибки уже в повторениях.'} Попробуй ещё раз!</p>}
        {mode.node && !mode.passed && <button className="btn wide" onClick={() => setMode({ m: 'node', node: mode.node! })}>Пройти ещё раз</button>}
        <button className={`btn wide ${mode.node && !mode.passed ? 'ghost' : ''}`} onClick={back}>К пути</button>
      </div>
    );

  if (!p.placement) return <Welcome onTest={() => setMode({ m: 'placement' })} />;

  const curIdx = nodes.findIndex(n => !nodeDone(p, n));
  const cur = nodes[curIdx];
  const due = dueWords(p).map(no => byNo.get(no)).filter(Boolean) as Word[];
  const open = (n: PathNode) => {
    setMode({ m: 'node', node: n });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className="row">
        <h1>Путь</h1>
        <span className="dim">🔥 {p.stats.streak} · ⭐ {p.stats.xp}</span>
      </div>
      {due.length > 0 && (
        <div className="card hero due">
          <small className="dim">Пора повторить</small>
          <b>{due.length} {plural(due.length, 'слово', 'слова', 'слов')}</b>
          <p className="dim">Только то, что ты уже учил. Ответы без подсказок.</p>
          <button className="btn" onClick={() => setMode({ m: 'review', words: due.slice(0, 12) })}>Повторить {Math.min(12, due.length)}</button>
        </div>
      )}
      {cur ? (
        <div className="card hero">
          <small className="dim">Следующий урок · {cur.lv}, юнит {cur.unit + 1}</small>
          <b>{cur.title}</b>
          <button className="btn" onClick={() => open(cur)}>Продолжить →</button>
        </div>
      ) : (
        <div className="card hero"><b>Весь путь пройден! 🎉</b></div>
      )}
      <Levels units={units} p={p} curId={cur?.id} onOpen={open} />
      <div className="card">
        <b>Тест уровня</b>
        <p className="dim">
          {p.placement.level ? `Результат: ${p.placement.level}. ` : 'Начал с A1. '}
          Путь начинается с {p.placement.start}.
          {p.placement.weak.length ? ` Слабые места: ${p.placement.weak.map(t => TAG_NAMES[t] ?? t).join(', ')}.` : ''}
        </p>
        <div className="chips">
          <button className="btn ghost" onClick={() => setMode({ m: 'placement' })}>Пройти заново</button>
          <select className="search inline" value={p.placement.start} onChange={e => update(s => ({ ...s, placement: { ...s.placement!, start: e.target.value as Level } }))}>
            {LEVELS.map(l => <option key={l} value={l}>Начать с {l}</option>)}
          </select>
        </div>
      </div>
    </>
  );
}

const plural = (n: number, one: string, few: string, many: string) =>
  n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? few : many;

const ICON = { words: '📗', rule: '📘', review: '🔁', live: '🖼️' };

function Levels({ units, p, curId, onOpen }: { units: ReturnType<typeof buildPath>['units']; p: Progress; curId?: string; onOpen: (n: PathNode) => void }) {
  const curLv = units.find(u => u.nodes.some(n => n.id === curId))?.lv ?? 'A1';
  const [lv, setLv] = useState<string>(curLv);
  const [all, setAll] = useState(false);
  return (
    <>
      {LEVELS.map(l => {
        const us = units.filter(u => u.lv === l);
        const ns = us.flatMap(u => u.nodes);
        const dn = ns.filter(n => nodeDone(p, n)).length;
        const isOpen = lv === l;
        const curU = us.findIndex(u => u.nodes.some(n => n.id === curId));
        const shown = all || curU < 0 ? us : us.slice(Math.max(0, curU - 1), curU + 4);
        return (
          <section key={l}>
            <button className={`card item lvl ${isOpen ? 'on' : ''}`} onClick={() => setLv(isOpen ? '' : l)}>
              <span className="pill">{l}</span>
              <span className="grow"><b>{LEVEL_INFO[l][0]}</b><small className="dim">{LEVEL_INFO[l][1]}</small></span>
              <small className="dim">{dn}/{ns.length} {isOpen ? '▾' : '▸'}</small>
            </button>
            {isOpen && (
              <>
                {shown.map(u => (
                  <div key={u.lv + u.n} className="unit">
                    <small className="dim">Юнит {u.n}: {u.title}</small>
                    <div className="stones">
                      {u.nodes.map(n => {
                        const done = nodeDone(p, n), cur = n.id === curId;
                        return (
                          <button key={n.id} className={`stone ${done ? 'done' : ''} ${cur ? 'cur' : ''}`} disabled={!done && !cur} title={n.title} onClick={() => onOpen(n)}>
                            {done ? '✓' : n.live === 'talk' ? '💬' : ICON[n.kind]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                {shown !== us && <button className="btn ghost wide" onClick={() => setAll(true)}>Все юниты уровня ({us.length})</button>}
              </>
            )}
          </section>
        );
      })}
      <div className="legend dim">📗 новые слова · 📘 правило · 🖼️ опиши картинку · 💬 расскажи о себе · 🔁 повторение юнита · ✓ пройдено</div>
    </>
  );
}

function Welcome({ onTest }: { onTest: () => void }) {
  return (
    <>
      <h1>Lære norsk</h1>
      <p className="sub">Учим норвежский понятно и без угадывания.</p>
      <div className="card hero">
        <b>Сначала короткий тест</b>
        <p>Узнаем, что ты уже знаешь, и начнём с нужного места. Слова, en/ei/et, слух, порядок слов, настоящее, прошедшее и будущее.</p>
        <p className="dim">Около 10 минут. Отвечай честно: если не знаешь, нажимай «Не знаю».</p>
        <button className="btn wide" onClick={onTest}>Пройти тест</button>
      </div>
      <div className="card">
        <b>Совсем новичок?</b>
        <p className="dim">Начни с самого начала A1.</p>
        <button className="btn ghost" onClick={() => update(s => ({ ...s, placement: { level: null, start: 'A1', at: Date.now(), weak: [] } }))}>Начать с нуля</button>
      </div>
    </>
  );
}

function Placement({ onDone }: { onDone: () => void }) {
  const [lv, setLv] = useState<Level>('A1');
  const [items, setItems] = useState<Ex[] | null>(null);
  const [blocks, setBlocks] = useState<{ lv: Level; answers: Answer[] }[]>([]);
  const [res, setRes] = useState<PlacementResult | null>(null);
  useEffect(() => {
    setItems(null);
    levelBlock(lv).then(setItems);
  }, [lv]);

  const apply = () => {
    const r = res!;
    update(s => ({ ...s, placement: { level: r.level, start: r.start, at: Date.now(), weak: r.weak } }));
    r.wrongWords.forEach(w => getProgress().srs[w] || learn(w, false));
    onDone();
  };

  if (res)
    return (
      <div className="endwrap">
        <div className="big">🧭</div>
        <h1>{res.level ? `Твой уровень: ${res.level}` : 'Начнём с A1'}</h1>
        <p>Путь начнётся с <b>{res.start}</b>.{res.start !== 'A1' && ' Уровни ниже отмечены пройденными, их можно повторять.'}</p>
        <div className="card">
          {Object.entries(res.byTag).map(([t, [ok, n]]) => (
            <div key={t} className="row"><span>{TAG_NAMES[t] ?? t}</span><b className={ok / n < 0.6 ? 'bad' : 'good'}>{ok}/{n}</b></div>
          ))}
        </div>
        {res.weak.length > 0 && <p className="dim">Слабые места: {res.weak.map(t => TAG_NAMES[t] ?? t).join(', ')}.</p>}
        {res.wrongWords.length > 0 && <p className="dim">Слова с ошибками ({res.wrongWords.length}) добавлены в повторения.</p>}
        <button className="btn wide" onClick={apply}>Начать</button>
      </div>
    );
  if (!items) return <p className="dim">Готовлю вопросы уровня {lv}…</p>;
  return (
    <Session
      key={lv}
      items={items}
      retry={false}
      header={`Тест уровня · ${lv}`}
      onExit={onDone}
      onFinish={answers => {
        const next = [...blocks, { lv, answers }];
        setBlocks(next);
        const ok = answers.filter(a => a.ok).length;
        const i = LEVELS.indexOf(lv);
        if (ok >= PASS && i < LEVELS.length - 1) setLv(LEVELS[i + 1]);
        else setRes(summarize(next));
      }}
    />
  );
}

function NodeView({ node, data, onExit, onFinish }: { node: PathNode; data: { words: Word[]; g: Grammar }; onExit: () => void; onFinish: (a: Answer[]) => void }) {
  const [started, setStarted] = useState(node.kind === 'review');
  const pool = useMemo(() => data.words.filter(w => w.level === node.lv), [data, node.lv]);
  const topic = node.topicId ? data.g.topics.find(t => t.id === node.topicId) : undefined;

  const load = useCallback(async (): Promise<Ex[]> => {
    if (node.kind === 'words') return wordLessonItems(node.words!, pool);
    if (node.kind === 'review') return reviewItems(pickN(node.words!, 12));
    const extra = pool.slice(0, 40).map(w => w.no.replace(/^(en|ei|et|å) /, ''));
    return (topic?.pr ?? []).map(pr => fromPractice(pr, 'grammar', extra));
  }, [node, pool, topic]);

  if (node.kind === 'live') {
    const fake = (ok: boolean): Answer => ({ ex: { kind: 'type', prompt: '', a: '' }, ok, first: true });
    if (node.live === 'pic')
      return <PictureTask count={3} tenses={['pres', 'past', 'fut']} onExit={onExit} onFinish={r => onFinish(r.map(x => fake(x.ok)))} />;
    const t = TOPICS.find(x => x.id === node.talkId)!;
    return <TalkTask topic={t} onExit={onExit} onDone={() => { markDone(`talk-${t.id}`); onFinish([fake(true)]); }} />;
  }
  if (!started) {
    if (node.kind === 'rule' && topic)
      return (
        <>
          <button className="btn ghost" onClick={onExit}>← К пути</button>
          <RuleContent t={topic} where={data.g.where[topic.id]} />
          {topic.pr?.length ? (
            <button className="btn wide" onClick={() => { setStarted(true); window.scrollTo(0, 0); }}>Понятно, проверить себя →</button>
          ) : (
            <button className="btn wide" onClick={() => onFinish([])}>Понятно ✓</button>
          )}
        </>
      );
    return (
      <>
        <button className="btn ghost" onClick={onExit}>← К пути</button>
        <h1>Новые слова</h1>
        <p className="sub">{node.lv} · {node.title.replace('Слова: ', '')}. Послушай каждое слово 🔊. Существительные учи сразу с артиклем.</p>
        {node.words!.map(w => <WordCard key={w.no} w={w} />)}
        <p className="dim">Дальше: узнать слово → услышать → собрать предложение → написать без подсказок.</p>
        <button className="btn wide" onClick={() => { setStarted(true); window.scrollTo(0, 0); }}>Понятно, к заданиям →</button>
      </>
    );
  }
  return <Loader load={load} render={items => <Session items={items} onAnswer={track} onExit={onExit} onFinish={onFinish} />} />;
}

function Loader({ load, render }: { load: () => Promise<Ex[]>; render: (items: Ex[]) => React.ReactNode }) {
  const [items, setItems] = useState<Ex[] | null>(null);
  // загрузить один раз при показе
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load().then(setItems); }, []);
  return items ? <>{render(items)}</> : <p className="dim">Готовлю задания…</p>;
}
