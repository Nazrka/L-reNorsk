// Проверка рассказа «о себе»: типичные ошибки по предложениям, время, незнакомые слова, длина.
import type { Focus, TalkTopic } from '../data/topics';
import { loadVerbs } from './content';
import { checkText, type CheckResult } from './textcheck';

let forms: Promise<{ pres: Set<string>; past: Set<string>; perf: Set<string> }> | null = null;
const verbForms = () =>
  (forms ??= loadVerbs().then(vs => ({
    pres: new Set([...vs.map(v => v[1]), 'er', 'har']),
    past: new Set([...vs.map(v => v[2]), 'var', 'hadde']),
    perf: new Set(vs.map(v => v[3])),
  })));

export const MIN_WORDS = { A1: 15, A2: 30 } as const;

export type TalkResult = CheckResult & { notes: string[]; good: string[]; tenses: { pres: number; past: number; fut: number } };

export async function checkTalk(text: string, t: TalkTopic): Promise<TalkResult> {
  const [r, f] = await Promise.all([checkText(text), verbForms()]);
  const w = text.toLowerCase().replace(/[.,!?;:«»"]/g, ' ').split(/\s+/).filter(Boolean);
  const tenses = {
    pres: w.filter(x => f.pres.has(x)).length,
    past: w.filter(x => f.past.has(x) && !f.pres.has(x)).length,
    fut: w.filter(x => x === 'skal' || x === 'vil').length + (text.toLowerCase().match(/kommer til å/g)?.length ?? 0),
  };
  const notes: string[] = [], good: string[] = [];
  const need: Record<Exclude<Focus, 'mix'>, [keyof typeof tenses, string]> = {
    pres: ['pres', 'Тема про «сейчас / обычно»: используй настоящее время (jobber, bor, liker).'],
    past: ['past', 'Тема про прошлое: нужен preteritum (jobbet, spiste, var). Пока я не вижу ни одного глагола в прошедшем.'],
    fut: ['fut', 'Тема про планы: используй «skal + глагол» (Jeg skal reise…).'],
  };
  if (t.focus === 'mix') {
    const used = (['pres', 'past', 'fut'] as const).filter(k => tenses[k] > 0);
    if (used.length >= 2) good.push('Ты используешь разные времена — отлично.');
    else notes.push('В этой теме попробуй рассказать и про «раньше» (прошедшее), и про «сейчас» или «потом» (skal …).');
  } else {
    const [k, msg] = need[t.focus];
    if (tenses[k] > 0) good.push({ pres: 'Настоящее время на месте.', past: 'Прошедшее время на месте.', fut: 'Планы через skal — правильно.' }[k]);
    else notes.push(msg);
  }
  const min = MIN_WORDS[t.lv];
  if (r.words < min) notes.push(`Пока ${r.words} слов. Попробуй написать хотя бы ${min}: ответь на все вопросы.`);
  else good.push(`${r.words} слов — хороший объём.`);
  if (r.hintCount === 0 && r.words >= 5) good.push('Типичных ошибок не нашёл.');
  return { ...r, notes, good, tenses };
}
