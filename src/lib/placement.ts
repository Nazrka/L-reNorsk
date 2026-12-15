// Тест уровня: блоки по 8 заданий от A1 вверх. Блок сдан (≥ 6 из 8) — идём на уровень выше.
import { bare, genderOf, LEVELS, loadBuild, loadGrammar, loadVerbLevels, loadVerbs, loadWords, type Word } from './content';
import { buildEx, canHear, fromPractice, genderEx, listenTypeEx, pickN, shuffle, tenseEx, typeWordEx, type Ex, type Verb } from './exercises';
import type { Level } from './store';

export const BLOCK = 8;
export const PASS = 6;

export const TAG_NAMES: Record<string, string> = {
  words: 'слова',
  gender: 'en / ei / et',
  listen: 'понимание на слух',
  order: 'порядок слов',
  grammar: 'грамматика',
  past: 'прошедшее время',
  perfect: 'perfektum («уже сделал»)',
  future: 'будущее время',
  present: 'настоящее время',
};

const TENSES: Record<Level, ['past' | 'perfect' | 'future' | 'present', 'past' | 'perfect' | 'future' | 'present']> = {
  A1: ['present', 'future'],
  A2: ['past', 'future'],
  B1: ['past', 'perfect'],
  B2: ['perfect', 'past'],
  C1: ['past', 'perfect'],
};

// частые слова уровня надёжнее редких: берём из первой половины списка уровня
const common = (ws: Word[]) => ws.slice(0, Math.max(40, Math.floor(ws.length / 2)));

export async function levelBlock(lv: Level): Promise<Ex[]> {
  const [words, g, verbs, vlevel, build] = await Promise.all([loadWords(), loadGrammar(), loadVerbs(), loadVerbLevels(), loadBuild()]);
  const ws = common(words.filter(w => w.level === lv && w.ru.length < 40));
  const nouns = ws.filter(w => genderOf(w.no));
  const other = ws.filter(w => !genderOf(w.no) && !bare(w.no).includes(' '));
  const used = new Set<string>();
  const take = (list: Word[]) => {
    const w = shuffle(list).find(x => !used.has(x.no)) ?? list[0];
    used.add(w.no);
    return w;
  };

  const out: Ex[] = [typeWordEx(take(nouns)), typeWordEx(take(other.length ? other : ws)), genderEx(take(nouns))];

  // слух: слово, для которого есть запись или голос
  let heard: Ex | null = null;
  for (const w of shuffle(ws).slice(0, 25)) {
    if (!used.has(w.no) && (await canHear(w.no))) {
      used.add(w.no);
      heard = listenTypeEx(w);
      break;
    }
  }
  out.push(heard ?? typeWordEx(take(ws)));

  // порядок слов
  const sents = build.filter(b => b.lv === lv);
  const s = sents.length
    ? pickN(sents, 1)[0]
    : (() => {
        const w = pickN(words.filter(x => x.level === lv && x.ex && x.ex.split(' ').length >= 4 && x.ex.split(' ').length <= 9), 1)[0];
        return { no: w.ex, ru: w.exRu };
      })();
  out.push(buildEx(s.no, s.ru, ws.slice(0, 30).map(w => bare(w.no))));

  // грамматика уровня (если тем нет — из уровня ниже)
  const lvIdx = LEVELS.indexOf(lv);
  const topics = g.topics.filter(t => t.pr?.length && LEVELS.indexOf(t.lv) <= lvIdx && LEVELS.indexOf(t.lv) >= lvIdx - 1);
  const t = pickN(topics.filter(x => x.lv === lv).length ? topics.filter(x => x.lv === lv) : topics, 1)[0];
  out.push(fromPractice(pickN(t.pr, 1)[0], 'grammar', ws.slice(0, 30).map(w => bare(w.no))));

  // времена глагола
  const names = new Set(vlevel[lv] ?? vlevel.A1);
  // только глаголы из одного слова: «gå ut», «vaske seg» в такой форме задания сбивают с толку
  const single = (verbs as Verb[]).filter(v => !v[0].includes(' '));
  const vs = single.filter(v => names.has(v[0]));
  const [t1, t2] = TENSES[lv];
  const [v1, v2] = pickN(vs.length >= 2 ? vs : single.slice(0, 40), 2);
  out.push(tenseEx(v1, t1), tenseEx(v2, t2));
  return out;
}

export type PlacementResult = { level: Level | null; start: Level; weak: string[]; byTag: Record<string, [ok: number, n: number]>; wrongWords: string[] };

export function summarize(blocks: { lv: Level; answers: { ex: Ex; ok: boolean }[] }[]): PlacementResult {
  let level: Level | null = null;
  const byTag: Record<string, [number, number]> = {};
  const wrongWords: string[] = [];
  for (const b of blocks) {
    const ok = b.answers.filter(a => a.ok).length;
    if (ok >= PASS) level = b.lv;
    for (const a of b.answers) {
      const t = a.ex.tag ?? 'words';
      byTag[t] ??= [0, 0];
      byTag[t][1]++;
      if (a.ok) byTag[t][0]++;
      else if (a.ex.word) wrongWords.push(a.ex.word);
    }
  }
  const idx = level ? LEVELS.indexOf(level) : -1;
  const start = LEVELS[Math.min(idx + 1, LEVELS.length - 1)];
  const weak = Object.entries(byTag).filter(([, [ok, n]]) => ok / n < 0.6).map(([t]) => t);
  return { level, start, weak, byTag, wrongWords: [...new Set(wrongWords)] };
}
