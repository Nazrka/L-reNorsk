// Понятные правила A1–A2 по одному шаблону:
// зачем → когда (и когда нет) → формула → разбор предложения → частые ошибки → тренировка.
// Ключ — id темы из старого курса: новое правило заменяет её текст (старый текст остаётся в «Подробнее»).
import type { Ex } from '../lib/exercises';
export { buildEx } from '../lib/exercises';
import type { Part, Role } from '../lib/syntax';

export type ClearRule = {
  why: string;
  yes: string[];
  no: string[];
  /** [название шага по-русски, схема, пример] */
  formula: [string, string, string][];
  breakdown: { ru: string; parts: Part[]; end?: string }[];
  mistakes: [bad: string, good: string, why: string][];
  practice: () => Ex[];
};

export const p = (role: Role, no: string): Part => ({ role, no });
export const ch = (q: string, a: string, opts: string[], exp: string, prompt = 'Выбери правильный вариант'): Ex => ({ kind: 'choice', prompt, q, a, opts, exp, tag: 'rule' });
export const ty = (q: string, a: string, exp: string, o: Partial<Ex> = {}): Ex => ({ kind: 'type', prompt: 'Впиши пропущенное слово', q, a, exp, tag: 'rule', typo: false, ...o });
export const gd = (no: string, ru: string): Ex => ({
  kind: 'gender', prompt: 'Какой артикль?', q: no.replace(/^(en|ei|et) /, ''), sub: ru, a: no.split(' ')[0], word: no, audio: no, exp: `${no} — ${ru}`, tag: 'rule',
});

