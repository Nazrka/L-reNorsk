// Путь: уровни → юниты → шаги. В Пути есть всё из Практики: диалоги, истории, сказки, фото, рассказы о себе,
// картинки, артикли, порядок слов, времена, ошибки, школьная проверка, мини-тесты, глаголы, произношение, азы.
// Перед каждым заданием — урок «Слова к заданию» с теми словами задания, которые ещё не встречались в Пути.
import type { Grammar, Story, Word } from './content';
import { LEVELS, bare, genderOf, loadGrammar, loadStories, loadVerbs, loadWords } from './content';
import type { Level } from './store';
import { TOPICS } from '../data/topics';
import { TALES } from '../data/tales';
import { PICS } from '../data/pics';
import { MORE_DIALOGS, type Dialog } from '../data/dialogs2';
import { buildLex, glossWord, listWord, tokens, vocabOf, type Lex } from './vocab';
import type { Ex } from './exercises';
import { orderSet, tenseSet, findErrorEx } from './syntaxEx';
import { randomSentence } from './syntax';
import { randomScene } from './scenes';
import { SECTIONS } from './school';

export type TaskKind =
  | 'basics' | 'sounds' | 'len' | 'read' | 'stress' | 'rec' | 'builder'
  | 'dialog' | 'story' | 'tale' | 'photo' | 'talk' | 'pic'
  | 'gender' | 'order' | 'tense' | 'error' | 'school' | 'mini' | 'verbs';

export type PathNode = {
  id: string;
  lv: Level;
  unit: number;
  kind: 'words' | 'rule' | 'review' | 'prep' | 'task';
  title: string;
  words?: Word[];
  topicId?: string;
  task?: TaskKind;
  /** id задания внутри своего вида (название диалога, id истории, id темы…) */
  ref?: string;
};
export type Unit = { lv: Level; n: number; title: string; nodes: PathNode[] };

export const TASK_ICON: Record<TaskKind, string> = {
  basics: '🚀', sounds: '🔊', len: '⏱️', read: '👂', stress: '🎵', rec: '🎤', builder: '🧩',
  dialog: '🗨️', story: '📖', tale: '🧚', photo: '📷', talk: '💬', pic: '🖼️',
  gender: '🏷️', order: '🔤', tense: '⏳', error: '🕵️', school: '📝', mini: '🎯', verbs: '🔁',
};

const LESSON = 6;
const PER_UNIT = 5;
const PREP_MAX = 6;

type Verb = [string, string, string, string, string, string];
export type PathData = { words: Word[]; g: Grammar; stories: Story[]; dialogs: Dialog[]; verbs: Verb[] };

export const loadDialogs = () => import('../data/dialogs.json').then(m => [...(m.default as unknown as Dialog[]), ...MORE_DIALOGS]);

let dataP: Promise<PathData> | null = null;
export const loadPathData = () =>
  (dataP ??= Promise.all([loadWords(), loadGrammar(), loadStories(), loadDialogs(), loadVerbs()]).then(([words, g, stories, dialogs, verbs]) => ({ words, g, stories, dialogs, verbs: verbs as Verb[] })));

const topicTitle = (ws: Word[]) => {
  const c = new Map<string, number>();
  ws.forEach(w => w.topic && c.set(w.topic, (c.get(w.topic) ?? 0) + 1));
  return [...c.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'разное';
};

/** Текст заданий из генератора: собираем несколько раз, чтобы узнать, какие слова там бывают. */
const sampleText = (make: () => (Ex | null)[], times = 6) => {
  let s = '';
  for (let i = 0; i < times; i++) for (const e of make()) if (e) s += ` ${e.q ?? ''} ${e.a} ${(e.opts ?? []).join(' ')} ${(e.tiles ?? []).join(' ')}`;
  return s;
};

/** Задание на уровне: после какого урока оно стоит и какие в нём слова. */
type Item = { task: TaskKind; ref: string; title: string; vocab: Word[]; at: number; auto: boolean };

/** Слова задания: общий словарь + особые слова (сказочный словарь, список слов истории, подсказки к фото). */
function itemVocab(text: string, lex: Lex, lv: Level, extra: [string, string][] = [], gloss = false): Word[] {
  const out = vocabOf(text, lex);
  const have = new Set(out.flatMap(w => [w.no.toLowerCase(), bare(w.no).toLowerCase()]));
  for (const [no, ru] of extra) {
    const low = no.toLowerCase();
    if (have.has(low) || have.has(bare(low))) continue;
    const found = tokens(no).length === 1 ? vocabOf(no, lex) : [];
    if (found.length === 1) {
      if (!have.has(found[0].no.toLowerCase())) { out.push(found[0]); have.add(found[0].no.toLowerCase()); }
      continue;
    }
    out.push(listWord(no, ru, lv, 'к заданию'));
    have.add(low);
  }
  if (gloss) {
    for (const t of tokens(text)) {
      if (lex.form.has(t) || have.has(t)) continue;
      const w = glossWord(t, lv);
      if (w) { out.push(w); have.add(t); }
    }
  }
  return out;
}

let cache: { units: Unit[]; nodes: PathNode[]; extra: Word[] } | null = null;

/** Путь должен быть одинаковым при каждом запуске (от него зависят отметки «пройдено»),
 *  а примеры для подсчёта слов делают генераторы со случайностью — на время сборки подменяем её на повторяемую. */
export function buildPath(d: PathData) {
  if (cache) return cache;
  const rnd = Math.random;
  let seed = 20261216;
  Math.random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  try {
    return (cache = build(d));
  } finally {
    Math.random = rnd;
  }
}

function build(d: PathData) {
  const lex = buildLex(d.words, d.verbs);
  const units: Unit[] = [];
  const secOrder = d.g.sections.map(s => s[0]);
  const taught = new Set<string>(); // слова, которые Путь уже научил (и все слова уровней ниже)
  const known = new Set(d.words.map(w => w.no));
  const extra = new Map<string, Word>(); // особые слова (не из общего словаря) — чтобы их можно было повторять
  const syntaxText = sampleText(() => [...orderSet(10), ...tenseSet('mix', 10), ...Array.from({ length: 6 }, () => findErrorEx(randomSentence()))], 8) +
    ' ' + Array.from({ length: 80 }, () => randomScene().model.no).join(' ');
  const syntaxVocab = vocabOf(syntaxText, lex);

  for (const lv of LEVELS) {
    const seen = new Set<string>();
    const ws = d.words.filter(w => w.level === lv && !seen.has(w.no.toLowerCase()) && seen.add(w.no.toLowerCase()));
    const pos = new Map(ws.map((w, i) => [w.no, i]));
    const lessons: Word[][] = [];
    for (let i = 0; i < ws.length; i += LESSON) lessons.push(ws.slice(i, i + LESSON));
    const L = lessons.length;
    const nUnits = Math.ceil(L / PER_UNIT);
    const rules = d.g.topics.filter(t => t.lv === lv).sort((a, b) => secOrder.indexOf(a.sec) - secOrder.indexOf(b.sec));

    // ---------- задания уровня ----------
    const items: Item[] = [];
    const auto = (task: TaskKind, ref: string, title: string, vocab: Word[], min = 2) => {
      // место: урок, после которого знакомы ≥75% слов задания этого уровня (остальные выучим перед заданием)
      const ps = vocab.map(w => pos.get(w.no)).filter((x): x is number => x !== undefined).sort((a, b) => a - b);
      const need = ps.length ? ps[Math.max(0, Math.ceil(ps.length * 0.75) - 1)] : 0;
      items.push({ task, ref, title, vocab, at: Math.min(L - 1, Math.max(min, Math.floor(need / LESSON))), auto: true });
    };
    const fixed = (task: TaskKind, ref: string, title: string, at: number, vocab: Word[] = []) => {
      if (at < L) items.push({ task, ref, title, vocab, at, auto: false });
    };
    const every = (task: TaskKind, from: number, step: number, title: string, ref = (k: number) => String(k)) => {
      for (let at = from, k = 1; at < L; at += step, k++) fixed(task, ref(k), title, at);
    };

    for (const dl of d.dialogs.filter(x => x.lv === lv))
      auto('dialog', dl.title, `Диалог: ${dl.title}`, itemVocab(dl.steps.map(s => `${s[0]} ${s[2][0]}`).join(' '), lex, lv));
    for (const s of d.stories.filter(x => x.level === lv))
      auto('story', s.id, `История: ${s.title}`, itemVocab(s.no, lex, lv, s.vocab), 3);
    for (const t of TALES.filter(x => x.level === lv))
      auto('tale', t.id, `Сказка: ${t.title}`, itemVocab(t.scenes.map(s => s.no).join(' '), lex, lv, [], true), 3);
    for (const p of PICS.filter(x => x.level === lv))
      auto('photo', p.id, `Фото: ${p.title}`, itemVocab(p.model, lex, lv, p.hints), 3);
    // рассказ о прошлом — только после урока о прошедшем времени, о планах — после будущего
    const focusMin: Record<string, number> = lv === 'A1' ? { pres: 4, past: 61, fut: 81, mix: 101 } : { pres: 4, past: 4, fut: 4, mix: 9 };
    for (const t of TOPICS.filter(x => x.lv === lv))
      auto('talk', t.id, `Расскажи: ${t.title}`, itemVocab([...t.q, ...t.phr].map(x => x[0]).join(' '), lex, lv), focusMin[t.focus]);

    if (lv === 'A1') {
      const basics: [string, string][] = [['sounds', 'Звуки и буквы'], ['words', 'Первые слова'], ['frame', 'Как строится фраза'], ['listen', 'Слушаем и понимаем'], ['speak', 'Говорим вслух']];
      basics.forEach(([id, t]) => fixed('basics', id, `Азы: ${t}`, -1));
      fixed('sounds', '1', 'Произношение: звуки и буквы', 0);
      fixed('len', '1', 'Произношение: долго или кратко', 3);
      fixed('read', '1', 'Произношение: как читается', 6);
      fixed('builder', '1', 'Конструктор предложений', 30, syntaxVocab);
      fixed('stress', '1', 'Произношение: ударение', 12);
      fixed('rec', '1', 'Запиши свой голос', 18);
      fixed('tense', 'pres', 'Времена: настоящее', 38, syntaxVocab);
      fixed('tense', 'past', 'Времена: прошедшее', 60, syntaxVocab);
      fixed('tense', 'fut', 'Времена: будущее', 80, syntaxVocab);
      fixed('tense', 'mix', 'Времена: всё вместе', 105, syntaxVocab);
      [34, 55, 85, 100].forEach((at, k) => fixed('order', String(k + 1), 'Порядок слов', at, syntaxVocab));
      [48, 70, 92, 112].forEach((at, k) => fixed('error', String(k + 1), 'Найди ошибку', at, syntaxVocab));
      SECTIONS.forEach((s, k) => fixed('school', s.id, `Школьная проверка: ${s.title}`, 22 + k * 10, vocabOf(sampleText(s.make, 6), lex)));
      // картинки: времена — только уже пройденные (прошедшее с урока 61, будущее с 81)
      every('pic', 42, 12, 'Опиши картинку', k => { const at = 42 + (k - 1) * 12; return `${k}-${at > 80 ? 'pres.past.fut' : at > 60 ? 'pres.past' : 'pres'}`; });
    } else if (lv === 'A2') {
      fixed('tense', 'perf', 'Времена: «уже» (perfektum)', 8, syntaxVocab);
      [30, 80, 130].forEach((at, k) => fixed('tense', 'mix' + (k + 1), 'Времена: всё вместе', at, syntaxVocab));
      [15, 70, 120].forEach((at, k) => fixed('order', String(k + 1), 'Порядок слов', at, syntaxVocab));
      [45, 100, 150].forEach((at, k) => fixed('error', String(k + 1), 'Найди ошибку', at, syntaxVocab));
      every('pic', 12, 18, 'Опиши картинку', k => `${k}-pres.past.fut`);
    } else {
      every('tense', 20, 40, 'Времена: всё вместе', k => 'mix' + k);
      every('error', 40, 40, 'Найди ошибку');
    }
    if (lv === 'A1' || lv === 'A2') every('gender', lv === 'A1' ? 9 : 5, 12, 'Артикли en / ei / et');
    every('mini', 7, 8, 'Мини-тест по словам');
    every('verbs', lv === 'A1' ? 25 : 10, lv === 'A1' || lv === 'A2' ? 16 : 24, 'Глаголы: формы и времена');

    // задания одного вида не идут подряд (между рассказами о себе — минимум 3 урока и т.д.),
    // и после одного урока — не больше двух заданий «по словам»
    const GAP: Partial<Record<TaskKind, number>> = { talk: 3, photo: lv === 'A2' ? 4 : 3, dialog: 2, story: 4, tale: 6 };
    items.sort((a, b) => a.at - b.at);
    const load = new Map<number, number>();
    const unitLoad = new Map<number, number>();
    const lastAt = new Map<TaskKind, number>();
    // и в одном юните — не намного больше среднего
    const cap = Math.ceil(items.filter(i => i.auto).length / nUnits) + 2;
    for (const it of items) {
      if (!it.auto) continue;
      it.at = Math.min(L - 1, Math.max(it.at, (lastAt.get(it.task) ?? -99) + (GAP[it.task] ?? 1)));
      for (;;) {
        if (it.at >= L - 1) break;
        if ((unitLoad.get(Math.floor(it.at / PER_UNIT)) ?? 0) >= cap) { it.at = (Math.floor(it.at / PER_UNIT) + 1) * PER_UNIT; continue; }
        if ((load.get(it.at) ?? 0) >= 2) { it.at++; continue; }
        break;
      }
      it.at = Math.min(it.at, L - 1);
      load.set(it.at, (load.get(it.at) ?? 0) + 1);
      unitLoad.set(Math.floor(it.at / PER_UNIT), (unitLoad.get(Math.floor(it.at / PER_UNIT)) ?? 0) + 1);
      lastAt.set(it.task, it.at);
    }
    items.sort((a, b) => a.at - b.at || Number(a.auto) - Number(b.auto));

    // ---------- раскладываем по юнитам ----------
    const emit = (nodes: PathNode[], u: number, it: Item, unitWords: Word[]) => {
      const fresh = it.vocab.filter(w => !taught.has(w.no));
      for (let i = 0; i < fresh.length; i += PREP_MAX)
        nodes.push({ id: `${lv}-p-${it.task}-${it.ref}-${i / PREP_MAX}`, lv, unit: u, kind: 'prep', title: `Слова к заданию: ${it.title}`, words: fresh.slice(i, i + PREP_MAX), task: it.task, ref: it.ref });
      fresh.forEach(w => { taught.add(w.no); unitWords.push(w); if (!known.has(w.no)) extra.set(w.no, w); });
      nodes.push({ id: `${lv}-t-${it.task}-${it.ref}`, lv, unit: u, kind: 'task', title: it.title, task: it.task, ref: it.ref });
    };
    let k = 0;
    for (let u = 0; u < nUnits; u++) {
      const nodes: PathNode[] = [];
      const unitWords: Word[] = [];
      if (u === 0) while (k < items.length && items[k].at < 0) emit(nodes, u, items[k++], unitWords);
      rules.forEach((t, i) => {
        if (Math.floor((i * nUnits) / rules.length) === u)
          nodes.push({ id: `${lv}-r-${t.id}`, lv, unit: u, kind: 'rule', title: t.title.split(' — ')[0], topicId: t.id });
      });
      const ls = lessons.slice(u * PER_UNIT, (u + 1) * PER_UNIT);
      ls.forEach((l, j) => {
        const li = u * PER_UNIT + j;
        const fresh = l.filter(w => !taught.has(w.no));
        if (fresh.length) nodes.push({ id: `${lv}-w${li + 1}`, lv, unit: u, kind: 'words', title: `Слова: ${topicTitle(l)}`, words: fresh });
        fresh.forEach(w => taught.add(w.no));
        unitWords.push(...fresh);
        while (k < items.length && items[k].at <= li) emit(nodes, u, items[k++], unitWords);
      });
      if (unitWords.length >= 4) nodes.push({ id: `${lv}-u${u + 1}`, lv, unit: u, kind: 'review', title: 'Повторение юнита', words: unitWords });
      units.push({ lv, n: u + 1, title: [...new Set(ls.map(topicTitle))].slice(0, 3).join(', '), nodes });
    }
    ws.forEach(w => taught.add(w.no));
  }
  return { units, nodes: units.flatMap(u => u.nodes), extra: [...extra.values()] };
}

/** Слова, которые Путь показал до этого шага: все или из последних уроков уровня. */
export function wordsBefore(nodes: PathNode[], id: string, lv: Level, lastLessons = 0): Word[] {
  const i = nodes.findIndex(n => n.id === id);
  const prev = nodes.slice(0, i).filter(n => (n.kind === 'words' || n.kind === 'prep') && n.words);
  const src = lastLessons ? prev.filter(n => n.lv === lv && n.kind === 'words').slice(-lastLessons) : prev;
  return src.flatMap(n => n.words!);
}

export const isNoun = (w: Word) => !!genderOf(w.no);
