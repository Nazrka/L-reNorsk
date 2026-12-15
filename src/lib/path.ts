// Путь: уровни → юниты → узлы (новые слова, правило, повторение юнита).
import type { Grammar, Word } from './content';
import { LEVELS } from './content';
import type { Level } from './store';
import { TOPICS } from '../data/topics';

export type PathNode = {
  id: string;
  lv: Level;
  unit: number;
  kind: 'words' | 'rule' | 'review' | 'live';
  title: string;
  words?: Word[];
  topicId?: string;
  /** Живое задание: картинки или рассказ о себе */
  live?: 'pic' | 'talk';
  talkId?: string;
};
export type Unit = { lv: Level; n: number; title: string; nodes: PathNode[] };

const LESSON = 6;
const PER_UNIT = 5;

const topicTitle = (ws: Word[]) => {
  const c = new Map<string, number>();
  ws.forEach(w => w.topic && c.set(w.topic, (c.get(w.topic) ?? 0) + 1));
  return [...c.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'разное';
};

let cache: { units: Unit[]; nodes: PathNode[] } | null = null;

export function buildPath(words: Word[], g: Grammar) {
  if (cache) return cache;
  const units: Unit[] = [];
  const secOrder = g.sections.map(s => s[0]);
  for (const lv of LEVELS) {
    const seen = new Set<string>();
    const ws = words.filter(w => w.level === lv && !seen.has(w.no.toLowerCase()) && seen.add(w.no.toLowerCase()));
    const lessons: Word[][] = [];
    for (let i = 0; i < ws.length; i += LESSON) lessons.push(ws.slice(i, i + LESSON));
    const nUnits = Math.ceil(lessons.length / PER_UNIT);
    const rules = g.topics.filter(t => t.lv === lv).sort((a, b) => secOrder.indexOf(a.sec) - secOrder.indexOf(b.sec));
    for (let u = 0; u < nUnits; u++) {
      const ls = lessons.slice(u * PER_UNIT, (u + 1) * PER_UNIT);
      const nodes: PathNode[] = [];
      // правила уровня равномерно по юнитам, в начале юнита: сначала объяснение, потом слова
      rules.forEach((t, i) => {
        if (Math.floor((i * nUnits) / rules.length) === u)
          nodes.push({ id: `${lv}-r-${t.id}`, lv, unit: u, kind: 'rule', title: t.title.split(' — ')[0], topicId: t.id });
      });
      ls.forEach((l, k) => {
        const n = u * PER_UNIT + k + 1;
        nodes.push({ id: `${lv}-w${n}`, lv, unit: u, kind: 'words', title: `Слова: ${topicTitle(l)}`, words: l });
        // после 3-го урока — живое задание: по очереди «опиши картинку» и «расскажи о себе»
        if (k === 2) {
          const talks = TOPICS.filter(t => t.lv === (lv === 'A1' ? 'A1' : 'A2'));
          const t = talks[Math.floor(u / 2) % talks.length];
          nodes.push(u % 2 === 0
            ? { id: `${lv}-l${u + 1}`, lv, unit: u, kind: 'live', live: 'pic', title: 'Опиши картинки' }
            : { id: `${lv}-l${u + 1}`, lv, unit: u, kind: 'live', live: 'talk', talkId: t.id, title: `Расскажи: ${t.title}` });
        }
      });
      nodes.push({ id: `${lv}-u${u + 1}`, lv, unit: u, kind: 'review', title: 'Повторение юнита', words: ls.flat() });
      units.push({ lv, n: u + 1, title: [...new Set(ls.map(topicTitle))].slice(0, 3).join(', '), nodes });
    }
  }
  return (cache = { units, nodes: units.flatMap(u => u.nodes) });
}
