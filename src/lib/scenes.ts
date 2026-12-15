// «Посмотри на картинку и скажи, что он делает»: сцена = кто + действие + когда.
// Проверка: есть ли «кто», правильная ли форма глагола для времени, плюс типичные ошибки из textcheck.
import { checkText, type Hint } from './textcheck';
import { assemble, SUBJECTS, VERBS, type Sentence } from './syntax';

type Subj = (typeof SUBJECTS)[number];
type Verb = (typeof VERBS)[number];
export type SceneTense = 'pres' | 'past' | 'fut';
export type Scene = { subj: Subj; verb: Verb; obj?: [string, string, string?]; tense: SceneTense; pic: string; model: Sentence; alt: string[] };

export const WHEN: Record<SceneTense, [icon: string, ru: string, no: string]> = {
  pres: ['🕒', 'сейчас', 'nå'],
  past: ['⏪', 'вчера', 'i går'],
  fut: ['⏩', 'завтра', 'i morgen'],
};

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const people = SUBJECTS.filter(s => s.emoji);
const doable = VERBS.filter(v => v.emoji || v.objs.some(o => o[2]));

export function randomScene(tense?: SceneTense): Scene {
  const subj = pick(people);
  const verb = pick(doable);
  const objs = verb.objs.filter(o => o[2]);
  const obj = objs.length ? pick(objs) : undefined;
  const t = tense ?? pick<SceneTense>(['pres', 'past', 'fut']);
  const time: [string, string] | undefined = t === 'pres' ? undefined : t === 'past' ? ['i går', 'вчера'] : ['i morgen', 'завтра'];
  const spec = { subj, verb, obj, time, tense: t, kind: time ? 'inv' : 'stmt', neg: false, modal: '' } as const;
  const model = assemble(spec);
  const alt = [assemble({ ...spec, kind: 'stmt' }).no];
  return { subj, verb, obj, tense: t, pic: obj?.[2] ?? verb.emoji ?? '', model, alt };
}

export type SceneResult = { ok: boolean; notes: string[]; tips: string[]; hints: Hint[]; unknown: { w: string; sug: string | null }[]; good: string[] };

const words = (s: string) => s.toLowerCase().replace(/[.,!?;:«»"]/g, ' ').split(/\s+/).filter(Boolean);
const PRON = { m: 'han', f: 'hun', pl: 'de' } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export async function checkScene(input: string, sc: Scene): Promise<SceneResult> {
  const w = words(input);
  const notes: string[] = [], good: string[] = [], tips: string[] = [];
  const { subj, verb: v, tense } = sc;
  const [, ruWhen] = WHEN[tense];

  // 1. кто
  const subjOk = w.includes(subj.no.toLowerCase()) || w.includes(PRON[subj.g]) || w.some(x => x.startsWith(subj.no.toLowerCase().slice(0, 4)));
  if (subjOk) good.push('Понятно, кто это.');
  else notes.push(`Скажи, кто на картинке: «${subj.no}» или «${PRON[subj.g]}».`);

  // 2. глагол и время
  const has = (f: string) => w.includes(f);
  let verbOk = false;
  const before = notes.length;
  if (tense === 'pres') {
    if (has(v.pres)) verbOk = true;
    else if (has(v.past)) notes.push(`Это происходит ${ruWhen}: нужна форма «${v.pres}», а у тебя прошедшее «${v.past}».`);
    else if (has(v.inf)) notes.push(`После «${subj.no}» нужна форма настоящего времени «${v.pres}», а не «${v.inf}».`);
  } else if (tense === 'past') {
    if (has(v.past) && !has('har')) verbOk = true;
    else if (has('har') && has(v.perf)) notes.push(`«har ${v.perf}» — это «уже сделал». Про вчера говорят простым прошедшим: «${v.past}».`);
    else if (has(v.pres)) notes.push(`Это было ${ruWhen}: нужно прошедшее «${v.past}», а у тебя «${v.pres}».`);
    else if (has(v.inf)) notes.push(`Про вчера нужна форма прошедшего «${v.past}», а не «${v.inf}».`);
  } else {
    const aux = ['skal', 'vil'].some(has) || input.toLowerCase().includes('kommer til å');
    if (aux && has(v.inf)) verbOk = true;
    else if (aux && has(v.pres)) notes.push(`После «skal» глагол в начальной форме: «skal ${v.inf}», а не «${v.pres}».`);
    else if (has(v.pres)) { verbOk = true; tips.push(`«${v.pres}» с «i morgen» тоже можно сказать, но план обычно: «skal ${v.inf}».`); }
    else if (has(v.past)) notes.push(`Это будет ${ruWhen}: нужно «skal ${v.inf}», а у тебя прошедшее «${v.past}».`);
  }
  if (verbOk) good.push(`Глагол в нужном времени: ${tense === 'fut' ? `skal ${v.inf}` : tense === 'past' ? v.past : v.pres}.`);
  else if (notes.length === before) notes.push(`Не вижу нужного глагола. Подсказка: å ${v.inf} — ${v.ru[0]}.`);

  // 3. глагол на 2-м месте (проверка текста ловит это только для местоимений, а у нас и имена)
  const fin = new Set([v.pres, v.past, 'skal', 'vil', 'kommer', 'har']);
  let orderOk = true;
  const T = ['i går', 'i morgen', 'i dag', 'nå'].find(t => w.slice(0, t.split(' ').length).join(' ') === t);
  if (T) {
    const nx = w[T.split(' ').length];
    if (nx && !fin.has(nx) && w.some(x => fin.has(x))) {
      orderOk = false;
      notes.push(`Начал с «${T}» — значит, глагол сразу на 2-м месте, а потом «кто»: «${cap(T)} ${sc.model.parts[1].no} ${subj.no} …».`);
    }
  } else if (w.length > 2 && !fin.has(w[1]) && w.some(x => fin.has(x)) && (w[0] === subj.no.toLowerCase() || w[0] === PRON[subj.g])) {
    orderOk = false;
    notes.push(`Глагол стоит на 2-м месте, сразу после «${w[0]}».`);
  }

  // 4. время названо?
  if (tense !== 'pres' && !input.toLowerCase().includes(WHEN[tense][2])) tips.push(`Можно добавить, когда: «${WHEN[tense][2]}» (${ruWhen}).`);

  const r = await checkText(input);
  // одну и ту же ошибку порядка слов не показываем дважды
  const hints = r.sents.flatMap(s => s.hints).filter(h => orderOk || h.id !== 'v2');
  return { ok: subjOk && verbOk && orderOk && hints.length === 0, notes, tips, hints, unknown: r.unknown, good };
}
