// Вопросы к истории: делаются из самого текста (предложение ↔ перевод, пропущенное слово).
import { pickN, shuffle, type Ex } from './exercises';
import type { Story } from './content';

const sents = (t: string) => t.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) ?? [t];
const words = (s: string) => s.match(/[A-Za-zÆØÅæøå]+(?:-[A-Za-zÆØÅæøå]+)*/g) ?? [];
const STOP = new Set(['jeg', 'hun', 'han', 'det', 'den', 'det', 'og', 'men', 'som', 'på', 'er', 'var', 'har', 'har', 'til', 'fra', 'med', 'for', 'ikke', 'vi', 'de', 'så', 'når', 'hver']);

export function storyQuiz(s: Story, n = 8): Ex[] {
  const no = sents(s.no);
  const ru = sents(s.tr);
  if (no.length !== ru.length || no.length < 4) return [];
  const idx = shuffle(no.map((_, i) => i));
  const out: Ex[] = [];
  const tag = 'story';

  // 1) что значит предложение
  for (const i of idx.slice(0, 3)) {
    const others = pickN(ru.filter((_, j) => j !== i), 3);
    out.push({ kind: 'choice', tag, prompt: 'Что значит это предложение?', q: no[i], audio: no[i], a: ru[i], opts: shuffle([ru[i], ...others]), exp: `${no[i]} — ${ru[i]}` });
  }
  // 2) вставь пропущенное слово
  const pool = [...new Set(no.flatMap(words).map(w => w.toLowerCase()))].filter(w => w.length >= 4 && !STOP.has(w));
  for (const i of idx.slice(3)) {
    if (out.length >= n - 2) break;
    const cand = words(no[i]).filter(w => w.length >= 4 && !STOP.has(w.toLowerCase()));
    if (!cand.length) continue;
    const w = cand[Math.floor(Math.random() * cand.length)];
    const wrong = pickN(pool.filter(p => p !== w.toLowerCase()), 3);
    if (wrong.length < 3) continue;
    out.push({
      kind: 'choice', tag, prompt: 'Вставь пропущенное слово', q: no[i].replace(new RegExp(`\\b${w}\\b`), '___'), sub: ru[i], a: w.toLowerCase(),
      opts: shuffle([w.toLowerCase(), ...wrong]), exp: `${no[i]} — ${ru[i]}`,
    });
  }
  // 3) как это по-норвежски
  for (const i of idx) {
    if (out.length >= n) break;
    if (out.some(e => e.exp?.startsWith(no[i]))) continue;
    const others = pickN(no.filter((_, j) => j !== i), 3);
    out.push({ kind: 'choice', tag, prompt: 'Как это сказано в тексте?', q: ru[i], a: no[i], opts: shuffle([no[i], ...others]), audio: no[i], exp: `${no[i]} — ${ru[i]}` });
  }
  return shuffle(out);
}
