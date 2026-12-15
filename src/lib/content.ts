// Учебные материалы. Данные перенесены из старого сайта скриптом tools/extract.cjs.
// Большие файлы грузятся по требованию, чтобы приложение открывалось быстро.
import type { Level } from './store';

export type Word = { no: string; ru: string; topic: string; ex: string; exRu: string; level: Level | 'talk'; ph: string };
export type Practice = { type: 'choice'; hint: string; q: string; a: string; opts: string[]; exp?: string };
export type Topic = { id: string; sec: string; lv: Level; title: string; lead: string; html: string; tip?: string; pr: Practice[] };
export type Grammar = {
  sections: [id: string, title: string, short: string][];
  topics: Topic[];
  where: Record<string, { yes?: string[]; no?: string[]; cmp?: unknown }>;
  tenseHelp: [string, string, string][];
  a1min: [string, string][];
};
export type Story = { id: string; title: string; ru: string; level: Level; no: string; tr: string; vocab: [string, string][] };

export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const LEVEL_INFO: Record<Level, [string, string]> = {
  A1: ['Старт', 'Самые нужные слова и фразы'],
  A2: ['База', 'Повседневное общение'],
  B1: ['Средний', 'Уверенная речь'],
  B2: ['Выше среднего', 'Сложные темы'],
  C1: ['Продвинутый', 'Свободное владение'],
};

const once = <T>(f: () => Promise<{ default: unknown }>) => {
  let p: Promise<T> | null = null;
  return () => (p ??= f().then(m => m.default as T));
};

export const loadWords = once<Word[]>(() => import('../data/words.json'));
export const loadGrammar = once<Grammar>(() => import('../data/grammar.json'));
export const loadStories = once<Story[]>(() => import('../data/stories.json'));
export const loadVerbs = once<[string, string, string, string, string, string][]>(() => import('../data/verbs.json'));
export const loadVerbLevels = once<Record<Level, string[]>>(() => import('../data/vlevel.json'));
export const loadBuild = once<{ no: string; ru: string; lv: Level; rule: string }[]>(() => import('../data/build.json'));

export const bare = (no: string) => no.replace(/^(en|ei|et|å) /, '');
export const genderOf = (no: string) => {
  const a = no.split(' ')[0];
  return ['en', 'ei', 'et'].includes(a) && no.includes(' ') ? (a as 'en' | 'ei' | 'et') : null;
};
