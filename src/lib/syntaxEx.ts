// Задания из движка предложений: собрать, найти ошибку, пересказать в другом времени.
// У каждого задания есть раскрашенный разбор (parts) и объяснение «почему так».
import { lev, norm, type Verdict } from './check';
import { shuffle, type Ex } from './exercises';
import { assemble, breakSentence, explain, randomSentence, TIMES, verbForms, type Sentence, type Spec, type Tense } from './syntax';

const tokens = (s: string) => s.split(/\s+/).map(t => t.replace(/[.,!?;:«»"]/g, '')).filter(Boolean);
/** Плитки с маленькой буквы, чтобы заглавная не подсказывала первое слово (имена оставляем). */
const tile = (t: string, i: number) => (i === 0 && !/^(Ola|Kari)$/.test(t) ? t.toLowerCase() : t);

/** Собрать предложение из плиток; лишняя плитка — неправильная форма того же глагола. */
export function syntaxBuildEx(s: Sentence, tag = 'order'): Ex {
  const tk = tokens(s.no).map(tile);
  const have = new Set(tk.map(t => t.toLowerCase()));
  const wrongForm = shuffle(verbForms(s.spec.verb).filter(f => !have.has(f)))[0];
  const extra = [wrongForm, !s.spec.neg && Math.random() < 0.4 ? 'ikke' : ''].filter(Boolean);
  return {
    kind: 'build', prompt: 'Собери предложение', q: s.ru, a: s.no, audio: s.no,
    tiles: shuffle([...tk, ...extra]), parts: s.parts, exp: explain(s).join(' '), tag,
  };
}

/** «Найди ошибку»: показываем предложение с ошибкой, собрать правильное. */
export function findErrorEx(s: Sentence, tag = 'error'): Ex | null {
  const b = breakSentence(s);
  if (!b) return null;
  const tk = tokens(s.no).map(tile);
  const have = new Set(tk.map(t => t.toLowerCase()));
  const extra = tokens(b.no).filter(t => !have.has(t.toLowerCase())).map(t => t.toLowerCase());
  return {
    kind: 'build', prompt: 'Здесь есть ошибка. Собери правильно', q: b.no, sub: s.ru, strike: true, a: s.no, audio: s.no,
    tiles: shuffle([...tk, ...extra]), parts: s.parts, exp: b.why, tag,
  };
}

const variants = (spec: Spec) => {
  const out = [assemble({ ...spec, kind: 'inv' }).no, assemble({ ...spec, kind: 'stmt' }).no];
  if (spec.tense === 'fut') {
    const [inv, stmt] = out;
    out.push(inv.replace(/\bskal\b/, 'vil'), stmt.replace(/\bskal\b/, 'vil'));
    // «I morgen kommer jeg til å …», «Jeg kommer til å …»
    if (!spec.neg) out.push(inv.replace(/\bskal (\S+)/, 'kommer $1 til å'), stmt.replace(/\bskal\b/, 'kommer til å'));
  }
  return out;
};

/** «Скажи то же самое про вчера / завтра»: пишешь всё предложение сам. */
export function transformEx(to: 'past' | 'fut' | 'perf', base?: Sentence, tag = to): Ex {
  const src = base ?? randomSentence({ tense: 'pres', kind: 'inv', neg: false, modal: '' });
  const time = to === 'perf' ? undefined : TIMES[to][0];
  const spec: Spec = { ...src.spec, tense: to, time, kind: time ? 'inv' : 'stmt', neg: src.spec.neg, modal: '' };
  const srcSpec: Spec = { ...src.spec, time: to === 'perf' ? undefined : ['i dag', 'сегодня'], kind: to === 'perf' ? 'stmt' : 'inv', tense: 'pres', modal: '' };
  const from = assemble(srcSpec);
  const tgt = assemble(spec);
  const alts = variants(spec);
  const v = spec.verb;
  const when = to === 'past' ? 'про вчера: начни с «I går»' : to === 'fut' ? 'про завтра: начни с «I morgen»' : 'со словом «уже»: har + форма глагола';
  const judge = (input: string): Verdict => {
    const n = norm(input);
    if (alts.some(a => norm(a) === n)) return { ok: true };
    if (alts.some(a => norm(a).length > 10 && lev(n, norm(a)) === 1)) return { ok: true, note: `Почти! Опечатка: правильно «${tgt.no}».` };
    const w = n.split(' ');
    const has = (f: string) => w.includes(f);
    if (to === 'past' && has('har') && has(v.perf)) return { ok: false, note: `«har ${v.perf}» значит «уже сделал». С точным прошлым временем («i går») нужен простой прошедший: «${v.past}».` };
    if (to !== 'perf' && has(v.pres) && !has(v.past)) return { ok: false, note: `Ты оставил настоящее «${v.pres}». ${to === 'past' ? `Про вчера нужно прошедшее «${v.past}».` : `Про завтра — «skal ${v.inf}» (план).`}` };
    if (to === 'fut' && has('skal') && !has(v.inf)) return { ok: false, note: `После «skal» глагол в начальной форме: «skal ${v.inf}».` };
    if (to === 'perf' && !has('har')) return { ok: false, note: `«Уже сделал» — это perfektum: «har ${v.perf}».` };
    if (to === 'perf' && has('har') && !has(v.perf)) return { ok: false, note: `После «har» нужна форма perfektum: «har ${v.perf}».` };
    if (time && w[0] === 'i' && w.length > 2 && w[2] === norm(src.spec.subj.no))
      return { ok: false, note: `Начал с «${time[0]}» — значит, глагол сразу на 2-м месте, а «${src.spec.subj.no}» после него.` };
    return { ok: false };
  };
  return {
    kind: 'type', prompt: `Скажи то же самое ${when}`, q: from.no, sub: from.ru, a: tgt.no, alts, judge, audio: tgt.no,
    parts: tgt.parts, exp: explain(tgt).slice(-1)[0], tag,
  };
}

/** Набор заданий на одно время (или на всё вперемешку). */
export function tenseSet(t: Tense | 'mix', n = 10): Ex[] {
  const pickT = (): Tense => (t === 'mix' ? shuffle<Tense>(['pres', 'past', 'perf', 'fut'])[0] : t);
  const out: Ex[] = [];
  for (let i = 0; out.length < n && i < n * 3; i++) {
    const tense = pickT();
    const s = randomSentence({ tense, modal: '', neg: Math.random() < 0.2 });
    const k = i % 3;
    if (k === 0) out.push(syntaxBuildEx(s, tense));
    else if (k === 1 && tense !== 'pres') out.push(transformEx(tense as 'past' | 'fut' | 'perf'));
    else {
      const e = findErrorEx(s, tense);
      if (e) out.push(e);
    }
  }
  return out;
}

/** Порядок слов: инверсия, вопросы, ikke, модальные глаголы. */
export function orderSet(n = 10): Ex[] {
  const out: Ex[] = [];
  for (let i = 0; out.length < n && i < n * 3; i++) {
    const s = randomSentence({ modal: i % 4 === 3 ? (Math.random() < 0.5 ? 'kan' : 'vil') : '', neg: i % 3 === 1 });
    const e = i % 2 ? findErrorEx(s) : syntaxBuildEx(s);
    if (e) out.push(e);
  }
  return out;
}
