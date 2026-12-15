// Задания. Правило проекта: задание проверяет только то, что уже было объяснено.
// Выбор из вариантов — только для первого знакомства; «выучено» засчитывается за ответ без вариантов.
import { bare, genderOf, type Practice, type Word } from './content';
import { hasRecording, hasPhoneVoice } from './audio';
import { isFem, type Verdict } from './check';
import type { Part } from './syntax';

export type ExKind = 'choice' | 'type' | 'build' | 'listen-choice' | 'listen-type' | 'gender';

export type Ex = {
  kind: ExKind;
  /** Инструкция по-русски */
  prompt: string;
  /** Что показываем (вопрос) */
  q?: string;
  /** Картинка из эмодзи над заданием */
  pic?: string;
  sub?: string;
  /** Что озвучить */
  audio?: string;
  a: string;
  alts?: string[];
  opts?: string[];
  /** Плитки для сборки (с лишними словами) */
  tiles?: string[];
  typo?: boolean;
  needArticle?: boolean;
  /** Слово для интервальных повторений */
  word?: string;
  /** Категория (для теста уровня и слабых мест) */
  tag?: string;
  exp?: string;
  /** Засчитывается как «выучил» (ответ без вариантов) */
  recall?: boolean;
  /** Раскрашенный разбор правильного предложения */
  parts?: Part[];
  /** Своя проверка ответа (с объяснением ошибки) */
  judge?: (input: string) => Verdict;
  /** Показать вопрос как предложение с ошибкой */
  strike?: boolean;
};

export const shuffle = <T>(a: T[]) => a.map(x => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map(p => p[1]);
export const pickN = <T>(a: T[], n: number) => shuffle(a).slice(0, n);

/** Можно ли дать задание на слух: есть запись или норвежский голос телефона */
export async function canHear(text: string) {
  return hasPhoneVoice() || (await hasRecording(text));
}

const tokens = (s: string) => s.split(/\s+/).map(t => t.replace(/[.,!?;:«»"]/g, '')).filter(Boolean);

export function buildEx(no: string, ru: string, extraPool: string[], tag = 'order'): Ex {
  const tk = tokens(no);
  const lower = new Set(tk.map(t => t.toLowerCase()));
  const extra = pickN([...new Set(extraPool.flatMap(tokens))].filter(t => !lower.has(t.toLowerCase())), 2);
  return { kind: 'build', prompt: 'Собери предложение', q: ru, a: no, tiles: shuffle([...tk, ...extra]), audio: no, tag };
}

export const typeWordEx = (w: Word, tag = 'words'): Ex => ({
  kind: 'type',
  prompt: genderOf(w.no) ? 'Напиши по-норвежски вместе с артиклем' : 'Напиши по-норвежски',
  q: w.ru,
  a: w.no,
  alts: genderOf(w.no) ? [] : [bare(w.no)],
  typo: true,
  needArticle: !!genderOf(w.no),
  word: w.no,
  audio: w.no,
  recall: true,
  tag,
});

export const listenTypeEx = (w: Word, tag = 'listen'): Ex => ({
  kind: 'listen-type',
  prompt: 'Послушай и напиши, что услышал',
  audio: w.no,
  a: bare(w.no),
  alts: [w.no],
  typo: true,
  word: w.no,
  exp: `${w.no} — ${w.ru}`,
  recall: true,
  tag,
});

export const genderEx = (w: Word, tag = 'gender'): Ex => ({
  kind: 'gender',
  prompt: 'Какой артикль?',
  q: bare(w.no),
  sub: w.ru,
  a: genderOf(w.no)!,
  word: w.no,
  audio: w.no,
  exp: isFem(w.no) ? `${w.no} — ${w.ru}. Женский род: можно и «ei ${bare(w.no)}».` : `${w.no} — ${w.ru}`,
  tag,
});

/** Задания урока «новые слова»: знакомство → слух → сборка → письмо без подсказок */
export async function wordLessonItems(ws: Word[], pool: Word[]): Promise<Ex[]> {
  const others = (w: Word, n: number) => pickN(pool.filter(x => x.no !== w.no && x.ru !== w.ru), n);
  const hear = (await Promise.all(ws.map(w => canHear(w.no)))).map((ok, i) => (ok ? ws[i] : null)).filter(Boolean) as Word[];

  const meet: Ex[] = shuffle(ws).map(w => ({
    kind: 'choice', prompt: 'Что это значит?', q: w.no, audio: w.no, a: w.ru, opts: shuffle([w.ru, ...others(w, 3).map(x => x.ru)]), word: w.no,
  }));
  const listen: Ex[] = shuffle(hear).slice(0, 4).map(w => ({
    kind: 'listen-choice', prompt: 'Какое слово прозвучало?', audio: w.no, a: w.no,
    opts: shuffle([w.no, ...pickN(ws.filter(x => x.no !== w.no), 3).map(x => x.no)]), word: w.no,
  }));
  const gender = shuffle(ws.filter(w => genderOf(w.no))).map(w => genderEx(w));
  const build = shuffle(ws.filter(w => w.ex && tokens(w.ex).length >= 3 && tokens(w.ex).length <= 9))
    .slice(0, 2)
    .map(w => ({ ...buildEx(w.ex, w.exRu, ws.flatMap(x => [x.ex || bare(x.no)])), word: w.no }));
  const write = shuffle(ws).map(w => typeWordEx(w));
  const dict = shuffle(hear).slice(0, 3).map(w => listenTypeEx(w));
  return [...meet, ...listen, ...gender, ...build, ...write, ...dict];
}

/** Повторение: только ответы без вариантов, по уже знакомым словам */
export async function reviewItems(ws: Word[]): Promise<Ex[]> {
  const out: Ex[] = [];
  for (const [i, w] of shuffle(ws).entries()) {
    if (i % 3 === 2 && (await canHear(w.no))) out.push(listenTypeEx(w));
    else out.push(typeWordEx(w));
    if (genderOf(w.no) && i % 4 === 1) out.push(genderEx(w));
  }
  return out;
}

/** Задания из старой проверки к правилу: пропуск → вписать, «что верно» → собрать из слов, иначе выбор */
export function fromPractice(p: Practice, tag = 'grammar', pool: string[] = []): Ex {
  const words = p.a.trim().split(/\s+/);
  if (p.q.includes('___') && words.length <= 2 && !/[.!?]$/.test(p.a)) {
    // «___ jente»: для слов женского рода подходят и ei, и en
    const noun = p.q.match(/^___ (\S+)$/)?.[1];
    const alts = noun && (p.a === 'en' || p.a === 'ei') && isFem(noun) ? [p.a === 'en' ? 'ei' : 'en'] : undefined;
    return { kind: 'type', prompt: 'Впиши пропущенное', q: p.q, a: p.a, alts, exp: p.exp, tag };
  }
  if (words.length >= 3 && /[.!?]$/.test(p.a) && p.opts.every(o => tokens(o).length === words.length)) {
    const hint = /^Что/.test(p.q) ? 'Собери правильное предложение' : p.q;
    return { ...buildEx(p.a, hint, pool), exp: p.exp, tag };
  }
  return { kind: 'choice', prompt: p.hint || 'Выбери правильный вариант', q: p.q, a: p.a, opts: shuffle(p.opts), exp: p.exp, tag };
}

/** Времена глагола: verbs.json = [инфинитив, настоящее, прошедшее, перфект, повелительное, перевод] */
export type Verb = [string, string, string, string, string, string];
export function tenseEx(v: Verb, which: 'past' | 'perfect' | 'future' | 'present'): Ex {
  const [inf, pres, pret, perf, , ru] = v;
  switch (which) {
    case 'past':
      return { kind: 'type', prompt: 'Прошедшее время (вчера)', q: `I går ___ jeg. (å ${inf} — ${ru})`, a: pret, tag: 'past', exp: `I går ${pret} jeg. Preteritum: что было и закончилось. Глагол на 2-м месте.` };
    case 'perfect':
      return { kind: 'type', prompt: 'Уже сделал (perfektum)', q: `Jeg har allerede ___. (å ${inf} — ${ru})`, a: perf, tag: 'perfect', exp: `har + ${perf}: «уже», результат важен сейчас.` };
    case 'future':
      return { kind: 'type', prompt: 'Будущее (план на завтра)', q: `I morgen ___ jeg. (å ${inf} — ${ru}; 2 слова)`, a: `skal ${inf}`, alts: [`vil ${inf}`, `kommer til å ${inf}`], tag: 'future', exp: `I morgen skal jeg ${inf}. План — skal + инфинитив, глагол skal на 2-м месте.` };
    default:
      return { kind: 'type', prompt: 'Настоящее время', q: `Jeg ___ hver dag. (å ${inf} — ${ru})`, a: pres, tag: 'present', exp: `Jeg ${pres}: в настоящем у всех лиц одна форма на -r.` };
  }
}
