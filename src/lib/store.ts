// Прогресс ученика. Хранится на телефоне (localStorage), можно выгрузить в файл и загрузить обратно.
import { useSyncExternalStore } from 'react';

export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type Theme = 'dark' | 'light';
export type SrsItem = { due: number; streak: number; wrong: number };

export type Progress = {
  version: 1;
  theme: Theme;
  /** Итог теста уровня. start — уровень, с которого начинается путь (всё ниже считается пройденным тестом) */
  placement: { level: Level | null; start: Level; at: number; weak: string[] } | null;
  /** пройденные узлы пути: id -> когда */
  done: Record<string, number>;
  /** интервальные повторения: только слова, которые были в уроках или в которых ошибся */
  srs: Record<string, SrsItem>;
  saved: string[];
  rulesRead: Record<string, number>;
  stats: { xp: number; streak: number; lastDay: string };
  /** по дням: очки и число ответов */
  days: Record<string, { xp: number; n: number }>;
  /** точность по видам заданий (только ответы с первого раза): [верно, всего] */
  tags: Record<string, [number, number]>;
};

const KEY = 'laere-norsk';
const fresh = (): Progress => ({
  version: 1,
  theme: 'dark',
  placement: null,
  done: {},
  srs: {},
  saved: [],
  rulesRead: {},
  stats: { xp: 0, streak: 0, lastDay: '' },
  days: {},
  tags: {},
});

const load = (): Progress => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...fresh(), ...JSON.parse(raw) } : fresh();
  } catch {
    return fresh();
  }
};

let state = load();
const subs = new Set<() => void>();

export const getProgress = () => state;
export function update(fn: (s: Progress) => Progress) {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* нет места: продолжаем без сохранения */
  }
  subs.forEach(f => f());
}
export const useProgress = () =>
  useSyncExternalStore(
    f => {
      subs.add(f);
      return () => subs.delete(f);
    },
    getProgress,
  );

// ---------- Интервальные повторения ----------
const DAY = 86_400_000;
const INTERVALS = [0.007, 1, 3, 7, 16, 35, 80]; // в днях; 0.007 ≈ 10 минут

/** Отметить ответ по слову. ok=true за ответ без вариантов двигает слово дальше по интервалам. */
export function learn(word: string, ok: boolean) {
  update(s => {
    const cur = s.srs[word] ?? { due: 0, streak: 0, wrong: 0 };
    const next: SrsItem = ok
      ? { ...cur, streak: cur.streak + 1, due: Date.now() + INTERVALS[Math.min(cur.streak + 1, INTERVALS.length - 1)] * DAY }
      : { streak: 0, wrong: cur.wrong + 1, due: Date.now() + INTERVALS[0] * DAY };
    return { ...s, srs: { ...s.srs, [word]: next } };
  });
}
export const dueWords = (s: Progress, now = Date.now()) =>
  Object.entries(s.srs)
    .filter(([, v]) => v.due <= now)
    .sort((a, b) => b[1].wrong - a[1].wrong || a[1].due - b[1].due)
    .map(([k]) => k);

// ---------- Очки и серия дней ----------
const today = () => new Date().toLocaleDateString('sv');
export function addXp(n: number) {
  update(s => {
    const t = today();
    const y = new Date(Date.now() - DAY).toLocaleDateString('sv');
    const streak = s.stats.lastDay === t ? s.stats.streak : s.stats.lastDay === y ? s.stats.streak + 1 : 1;
    const d = s.days[t] ?? { xp: 0, n: 0 };
    return { ...s, stats: { xp: s.stats.xp + n, streak, lastDay: t }, days: { ...s.days, [t]: { ...d, xp: d.xp + n } } };
  });
}

/** Запомнить первый ответ на задание: для статистики и «слабых мест» */
export function recordAnswer(tag: string | undefined, ok: boolean) {
  update(s => {
    const t = today();
    const d = s.days[t] ?? { xp: 0, n: 0 };
    const cur = tag ? s.tags[tag] ?? [0, 0] : null;
    return {
      ...s,
      days: { ...s.days, [t]: { ...d, n: d.n + 1 } },
      tags: tag && cur ? { ...s.tags, [tag]: [cur[0] + (ok ? 1 : 0), cur[1] + 1] } : s.tags,
    };
  });
}
export const markDone = (id: string) => update(s => ({ ...s, done: { ...s.done, [id]: Date.now() } }));

// ---------- Резервная копия ----------
export const exportProgress = () => JSON.stringify(state, null, 1);
export function importProgress(text: string) {
  const data = JSON.parse(text);
  if (!data || data.version !== 1) throw new Error('Это не файл прогресса Lære norsk');
  update(() => ({ ...fresh(), ...data }));
}
export const resetProgress = () => update(s => ({ ...fresh(), theme: s.theme }));
