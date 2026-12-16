// Словарь по формам: из текста (диалога, истории, сказки, задания) находим слова общего словаря.
// Нужен Пути, чтобы перед заданием выучить его новые слова.
import { GLOSS } from '../data/glossary';
import { bare, genderOf, type Word } from './content';

type Verb = [string, string, string, string, string, string];

export type Lex = {
  /** форма (строчными) → слово словаря */
  form: Map<string, Word>;
  /** многословные выражения словаря: [выражение строчными, слово] */
  phrases: [string, Word][];
  /** после en/ei/et — существительное, после å — глагол (dyr: «et dyr» животное, а не «dyr» дорогой) */
  noun: Map<string, Word>;
  verb: Map<string, Word>;
  /** формы глаголов (после har/hadde — причастие: «har hatt» — от ha, а не «en hatt») */
  vform: Map<string, Word>;
};

const clean = (t: string) => t.toLowerCase().replace(/[.,!?;:«»"()…–—]/g, ' ');
export const tokens = (t: string) => clean(t).split(/\s+/).filter(x => x && /[a-zæøå]/.test(x));

const nounForms = (b: string, g: 'en' | 'ei' | 'et') => {
  const s = b.endsWith('e') ? b.slice(0, -1) : b;
  const f = [b, b + 'en', b + 'er', b + 'ene', s + 'en', s + 'er', s + 'ene', b + 'r', b + 'ne', b + 'n', b + 's'];
  if (g === 'ei') f.push(s + 'a');
  if (g === 'et') f.push(b + 'et', s + 'et', s + 'a', b + 'a', b + 't');
  // короткая гласная + одна согласная на конце: rom → rommet, venn уже двойная
  const c = b.slice(-1);
  if (/[bdfgklmnprstv]/.test(c) && !/[bdfgklmnprstv]/.test(b.slice(-2, -1))) f.push(...['en', 'et', 'er', 'ene', 'a'].map(e => b + c + e));
  return f;
};
const adjForms = (b: string) => [b, b + 't', b + 'e', b + 'ere', b + 'est', b + 'este', b + 'ste'];

/** Строим словарь форм. Если форма подходит к нескольким словам, берём слово более низкого уровня,
 *  а при равном уровне — точное совпадение, потом форму глагола, потом остальные формы. */
export function buildLex(words: Word[], verbs: Verb[]): Lex {
  const order = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const best = new Map<string, [number, Word]>();
  const phrases: [string, Word][] = [];
  const put = (f: string, w: Word, prio: number) => {
    const score = order.indexOf(w.level) * 10 + prio;
    const cur = best.get(f);
    if (!cur || score < cur[0]) best.set(f, [score, w]);
  };
  const ws = words.filter(w => w.level !== 'talk');
  const byInf = new Map<string, Word>();
  const noun = new Map<string, Word>();
  for (const w of ws) {
    const b = bare(w.no).toLowerCase();
    if (b.includes(' ')) {
      if (b.split(' ').length <= 5 && !/[…/]/.test(b)) phrases.push([b, w]);
      continue;
    }
    put(b, w, 0);
    if (w.no.startsWith('å ') && !byInf.has(b)) byInf.set(b, w);
    const g = genderOf(w.no);
    if (g && !noun.has(b)) noun.set(b, w);
    const fs = g ? nounForms(b, g) : w.no.startsWith('å ') ? [b + 'r', b + 't', b + 'et', b + 'te', b + 'de'] : adjForms(b);
    for (const f of fs) if (f !== b) put(f, w, 2);
    // слово без артикля в словаре (mat, sol, natur): определённая форма — maten, sola
    if (!g && !w.no.startsWith('å ') && b.length >= 3) for (const f of nounForms(b, 'en').concat(nounForms(b, 'et'))) if (f !== b) put(f, w, 3);
  }
  const vform = new Map<string, Word>();
  for (const v of verbs) {
    const w = byInf.get(v[0].toLowerCase());
    if (w) for (const f of v.slice(1, 5)) { put(f.toLowerCase(), w, 1); if (!vform.has(f.toLowerCase())) vform.set(f.toLowerCase(), w); }
  }
  // модальные глаголы и несколько неправильных форм, которых нет в таблице глаголов
  for (const [inf, fs] of Object.entries(EXTRA_FORMS)) {
    const w = byInf.get(inf);
    if (w) for (const f of fs) { put(f, w, 1); if (!vform.has(f)) vform.set(f, w); }
  }
  phrases.sort((a, b) => b[0].length - a[0].length);
  return { form: new Map([...best].map(([f, [, w]]) => [f, w])), phrases, noun, verb: byInf, vform };
}

const EXTRA_FORMS: Record<string, string[]> = {
  skulle: ['skal', 'skulle', 'skullet'],
  kunne: ['kan', 'kunne', 'kunnet'],
  ville: ['vil', 'ville', 'villet'],
  måtte: ['må', 'måtte', 'måttet'],
  burde: ['bør', 'burde', 'burdet'],
  høres: ['høres', 'hørtes'],
  synes: ['synes', 'syntes'],
};

// после этих слов идёт существительное; после вспомогательного глагола — причастие
const DET = new Set(['en', 'ei', 'et', 'noe', 'noen', 'ingen', 'intet', 'hvilket', 'hvilken', 'mitt', 'ditt', 'sitt', 'vårt', 'deres']);
const AUX = new Set(['har', 'hadde', 'ha', 'blir', 'ble', 'er', 'var']);
const PRON = new Set(['jeg', 'du', 'han', 'hun', 'vi', 'dere', 'de', 'det', 'man', 'ikke']);

/** Слова словаря, которые встречаются в тексте (без повторов, в порядке появления). */
export function vocabOf(text: string, lex: Lex): Word[] {
  const out: Word[] = [];
  const seen = new Set<string>();
  const add = (w: Word) => { if (!seen.has(w.no)) { seen.add(w.no); out.push(w); } };
  const low = ' ' + tokens(text).join(' ') + ' ';
  for (const [p, w] of lex.phrases) if (low.includes(' ' + p + ' ')) add(w);
  const tk = tokens(text);
  tk.forEach((t, i) => {
    const prev = tk[i - 1];
    const art = DET.has(prev);
    const aux = AUX.has(prev) || (AUX.has(tk[i - 2]) && PRON.has(prev));
    let w = art ? lex.noun.get(t) : prev === 'å' ? lex.verb.get(t) : aux ? lex.vform.get(t) : undefined;
    if (!w) {
      w = lex.form.get(t);
      // после артикля не берём прилагательное с тем же написанием (et dyr — не «дорогой»)
      if (w && art && !genderOf(w.no)) w = undefined;
    }
    if (w) add(w);
  });
  return out;
}

/** Слово из сказочного словаря, которого нет в общем: делаем «слово» для урока. */
export function glossWord(t: string, level: Word['level']): Word | null {
  const ru = GLOSS[t];
  if (!ru) return null;
  return { no: t, ru: ru.split(';')[0].replace(/\s*\(.*$/, '').trim() || ru, topic: 'сказки', ex: '', exRu: '', level, ph: '' };
}

/** Слово из готового списка (словарь истории, подсказки к фото), если его нет в общем словаре. */
export const listWord = (no: string, ru: string, level: Word['level'], topic: string): Word => ({ no, ru, topic, ex: '', exRu: '', level, ph: '' });
