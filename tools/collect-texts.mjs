// Собирает все норвежские фразы, у которых в приложении есть кнопка озвучки → tools/texts.json
import { createServer } from 'vite';
import fs from 'fs';
import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const srv = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const S = new Map(); // text -> {slow:boolean}
const add = (t, slow = true) => {
  if (typeof t !== 'string') return;
  t = t.replace(/[«»]/g, '').replace(/\s+/g, ' ').trim();
  if (!t || t.length > 220 || /[А-Яа-яЁё]/.test(t) || !/[A-Za-zÆØÅæøå]{2}/.test(t)) return;
  const k = t;
  const o = S.get(k);
  if (!o) S.set(k, { slow });
  else if (slow) o.slow = true;
};
const walk = (v, f, d = 0) => {
  if (d > 8) return;
  if (typeof v === 'string') f(v);
  else if (Array.isArray(v)) v.forEach(x => walk(x, f, d + 1));
  else if (v && typeof v === 'object') Object.values(v).forEach(x => walk(x, f, d + 1));
};
const rd = p => JSON.parse(fs.readFileSync(path.join(root, 'src/data', p), 'utf8'));
const sentences = t => t.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) ?? [t];
const cleanW = w => w.toLowerCase().replace(/[.,!?«»:;]/g, '');

// слова и примеры, все уровни
for (const w of rd('words.json')) { add(w.no); add(w.ex); }
// истории
for (const s of rd('stories.json')) {
  sentences(s.no).forEach(x => add(x, false));
  (s.vocab || []).forEach(([no]) => add(no, false));
}
// глаголы
for (const v of rd('verbs.json')) {
  const [inf, pres, pret, perf, imp] = v;
  [`å ${inf}`, `jeg ${pres}`, `jeg ${pret}`, `jeg har ${perf}`, `jeg skal ${inf}`, imp].forEach(x => add(x, false));
}
// диалоги, основы, фонетика, остальное: любые норвежские многословные строки (+ одиночные слова из phonetics/basics)
for (const f of ['dialogs.json', 'basics.json', 'phonetics.json', 'myday.json', 'build.json', 'sentences.json', 'grammar.json']) {
  walk(rd(f), s => { if (/\s/.test(s) || f === 'phonetics.json') add(s); });
}
// модули .ts: диалоги2, сказки, правила, темы, глоссарии
for (const m of ['dialogs2', 'tales', 'tales2', 'rules', 'rules2', 'rules3', 'topics']) {
  let mod; try { mod = await srv.ssrLoadModule(`/src/data/${m}.ts`); } catch (e) { console.error('skip', m, e.message); continue; }
  walk(mod, s => { if (/\s/.test(s)) add(s); });
  if (m.startsWith('tales')) {
    for (const t of [...(mod.BASE_TALES || []), ...(mod.MORE_TALES || [])])
      for (const sc of t.scenes) { add(sc.no); sc.no.split(/\s+/).forEach(w => add(cleanW(w), false)); }
  }
}
for (const m of ['scenes', 'talk']) {
  try { const mod = await srv.ssrLoadModule(`/src/lib/${m}.ts`); walk(mod, s => { if (/\s/.test(s)) add(s); }); } catch (e) { console.error('skip', m, e.message); }
}
try {
  const { PICS } = await srv.ssrLoadModule('/src/data/pics.ts');
  for (const p of PICS) { add(p.model); p.hints.forEach(([no]) => add(no, false)); }
} catch (e) { console.error('skip pics', e.message); }
await srv.close();
const out = [...S].map(([t, o]) => [t, o.slow ? 1 : 0]);
fs.writeFileSync(path.join(root, 'tools/texts.json'), JSON.stringify(out));
console.log(out.length, 'фраз');
