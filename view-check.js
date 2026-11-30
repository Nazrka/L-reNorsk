// ===== ✅ Проверка знаний: пройденные темы и пройденные правила =====
// Задания без шпаргалок. Результат: «пройдено» (от 80%) или «нужно повторить».
// Прогресс: S.chk = {
//   topics: { «b:A1:0» (блок курса) или «t:еда» (тематическая группа): { at, score, st: "ok"|"redo", tries, best } },
//   rules:  { «id правила»: { at, score, st, tries, best } },
//   weak:   { «r:<id правила>:<вид><номер>»: { box, due, miss } }   — слабые места правил, повтор по SRS (1, 3, 7, 14 дней)
// }
// Слова, в которых ошибся, попадают в блокнот обычным способом (S.mistakes), поэтому возвращаются в повторениях.
// Старые поля (S.doneIds, S.gdone, S.mistakes, ...) здесь только читаются.

const CHK_PASS = .8, CHK_TOPIC_MIN = 6, CHK_BLOCK = 8, CHK_BLOCK_MIN = 12, CHK_XP = 10, CHK_SKIP = new Set(["общее"]);   // «общее» — не тема, а свалка слов
let chkTab = "topics", chkMiss = [];

// ---------- Мелочи ----------
const chkUp = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const chkClean = s => String(s).replace(/[<>&"]/g, " ").replace(/\s+/g, " ").trim();          // в вариантах ответа нет спецсимволов HTML
const chkPlain = h => chkClean(String(h).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " "));
const chkTrim = (s, n = 150) => s.length <= n ? s : s.slice(0, Math.max(20, s.lastIndexOf(" ", n))) + "…";
const chkDate = k => k ? k.slice(8, 10) + "." + k.slice(5, 7) : "";
const chkShort = t => t.title.split(" — ")[0].split(":")[0];
const chkCanHear = t => !!((typeof AP !== "undefined" && AP.idx && AP.idx.c[audioHash(audioKey(t))]) || (typeof VOICE !== "undefined" && VOICE));

// ---------- Что пройдено ----------
// выученные слова: из пройденных уроков и отметок «Знаю» (с темой из базы)
function chkLearned() {
  const byNo = new Map(allWords().map(w => [w.no, w])), seen = new Set(), out = [];
  const add = w => { if (w && !seen.has(w.no)) { seen.add(w.no); out.push(w); } };
  lessons().forEach(l => { if (l.kind === "words" && isDone(l)) l.ws.forEach(x => add(byNo.get(x.no))); });
  (S.known || []).forEach(no => add(byNo.get(no)));
  return out;
}
// Единицы проверки по словам:
//  • блок курса — 8 уроков со словами подряд (32 слова); открыт, когда выучено хотя бы 12 слов блока
//    (в начале курса почти все слова относятся к теме «общее», поэтому тематических групп там ещё нет);
//  • тематическая группа слов (еда, дом, семья…) — открыта, когда выучено достаточно слов темы.
function chkBlocks() {
  const learned = new Set(chkLearned().map(w => w.no)), byNo = new Map(allWords().map(w => [w.no, w])), out = [];
  LEVELS.forEach(lv => {
    const ws = lessons().filter(l => l.kind === "words" && l.lv === lv);
    for (let i = 0; i < ws.length; i += CHK_BLOCK) {
      const all = ws.slice(i, i + CHK_BLOCK).flatMap(l => l.ws), words = all.filter(w => learned.has(w.no)).map(w => byNo.get(w.no) || w), n = i / CHK_BLOCK, need = Math.min(CHK_BLOCK_MIN, all.length);
      out.push({ key: `b:${lv}:${n}`, kind: "block", title: `${lv} · слова ${i * 4 + 1}–${i * 4 + all.length}`, sub: all.slice(0, 4).map(w => bare(w.no)).join(", ") + "…", total: all.length, words, need, open: words.length >= need });
    }
  });
  return out;
}
function chkThemes() {
  const all = {}, got = {};
  allWords().forEach(w => { if (w.topic && !CHK_SKIP.has(w.topic)) all[w.topic] = (all[w.topic] || 0) + 1; });
  chkLearned().forEach(w => { if (all[w.topic]) (got[w.topic] = got[w.topic] || []).push(w); });
  return Object.keys(all).map(t => { const need = Math.max(4, Math.min(CHK_TOPIC_MIN, all[t])), words = got[t] || []; return { key: "t:" + t, kind: "topic", title: chkUp(t), sub: "", total: all[t], words, need, open: words.length >= need }; })
    .sort((a, b) => b.open - a.open || b.words.length - a.words.length);
}
const chkUnits = () => chkBlocks().concat(chkThemes());

// правило пройдено, если пройден его урок на «Пути» или набрано ≥70% в заданиях раздела «Грамматика»
function chkRules() {
  const ls = lessons();
  return ruleOrder().map(t => { const les = ls.find(l => l.kind === "rule" && l.topic === t.id); return { t, passed: !!(les && isDone(les)) || !!S.gdone[t.id], traps: !!(typeof RULE_WHERE !== "undefined" && RULE_WHERE[t.id]) }; });
}
const chkStat = (kind, key) => S.chk[kind][key] || null;
function chkBadge(s) {
  if (!s) return '<span class="ck ck-none">не проверено</span>';
  return s.st === "ok" ? `<span class="ck ck-ok">✓ пройдено · ${s.score}% · ${chkDate(s.at)}</span>` : `<span class="ck ck-redo">⚠ нужно повторить · ${s.score}% · ${chkDate(s.at)}</span>`;
}
const chkRedoCount = () => Object.values(S.chk.topics).filter(x => x.st === "redo").length + Object.values(S.chk.rules).filter(x => x.st === "redo").length;

// ---------- Слабые места правил (повторение по расписанию) ----------
function chkWeakMark(key, good) {
  const w = S.chk.weak, now = Date.now(), x = w[key];
  if (!good) { const y = w[key] = x || { box: 0, due: now, miss: 0 }; y.miss++; y.box = 0; y.due = now + DAY; }
  else if (x && x.due <= now) { x.box++; if (x.box >= SRS.length) delete w[key]; else x.due = now + SRS[x.box] * DAY; }
  save();
}
const chkDueCount = () => Object.values(S.chk.weak).filter(x => x.due <= Date.now()).length;

// ---------- Задания по правилу ----------
// банк: готовые задания темы (pr), пары «верно / неверно» (cmp), «почему так» (reason), ловушки (trap)
function chkRuleBank(t) {
  const id = t.id, W = (typeof RULE_WHERE !== "undefined" && RULE_WHERE[id]) || null, bank = { pr: [], cmp: [], reason: [], trap: [] };
  (t.pr || []).forEach((it, i) => bank.pr.push({ key: `r:${id}:p${i}`, item: Object.assign({}, it) }));
  if (!W) return bank;
  const whys = []; Object.entries(RULE_WHERE).forEach(([rid, d]) => (d.cmp || []).forEach(c => { if (c[2]) whys.push({ rid, why: chkClean(c[2]) }); }));
  (W.cmp || []).forEach((c, i) => {
    const good = chkClean(c[0]), bad = chkClean(c[1]);
    bank.cmp.push({ key: `r:${id}:c${i}`, item: { type: "choice", hint: "Какой вариант верный?", q: "Выбери верное предложение", a: good, opts: [good, bad], exp: `Верно: <b>${esc(c[0])}</b><br>${esc(c[2] || "")}` } });
    if (c[2]) {
      const mine = chkClean(c[2]), same = whys.filter(x => x.rid === id && x.why !== mine), other = whys.filter(x => x.rid !== id && x.why !== mine);
      const opts = [mine, ...shuffle(same).concat(shuffle(other)).map(x => x.why).filter((v, k, a) => a.indexOf(v) === k).slice(0, 2)];
      if (opts.length >= 3) bank.reason.push({ key: `r:${id}:r${i}`, item: { type: "choice", hint: "Выбери объяснение", q: `<span class="nw">${esc(c[0])}</span><br><small class="dim">Почему именно так?</small>`, a: mine, opts, exp: `Верно: ${esc(c[2])}` } });
    }
  });
  const Y = (W.yes || []).map(x => chkTrim(chkPlain(x))), N = (W.no || []).map(x => chkTrim(chkPlain(x))), name = esc(chkShort(t));
  N.forEach((x, j) => { const dis = shuffle(Y.filter(y => y !== x)).slice(0, 2); if (dis.length) bank.trap.push({ key: `r:${id}:x${j}`, item: { type: "choice", hint: "Найди ловушку", q: `Какой случай — <b>исключение</b>?<br><small class="dim">Здесь правило «${name}» не действует.</small>`, a: x, opts: [x, ...dis], exp: `Исключение: ${esc(x)}` } }); });
  Y.forEach((x, j) => { const dis = shuffle(N.filter(y => y !== x)).slice(0, 2); if (dis.length) bank.trap.push({ key: `r:${id}:y${j}`, item: { type: "choice", hint: "Применение правила", q: `Какой случай — <b>типовой</b>?<br><small class="dim">Здесь правило «${name}» действует.</small>`, a: x, opts: [x, ...dis], exp: `Типовой случай: ${esc(x)}` } }); });
  return bank;
}
const chkBankFlat = b => [...b.pr, ...b.cmp, ...b.reason, ...b.trap];
function chkRuleItem(x) { const it = x.item; it.track = g => { if (!g) chkMiss.push(it); chkWeakMark(x.key, g); }; return it; }
// n заданий по правилу: слабые места первыми; если есть блок «где да / где нет» — 4 на применение, 3 пары, 1 объяснение, 2 ловушки
function chkRuleItems(t, n = 10) {
  const bank = chkRuleBank(t), wk = k => (S.chk.weak[k] ? 1 : 0) + Math.random() * .6, take = (list, m) => list.slice().sort((a, b) => wk(b.key) - wk(a.key)).slice(0, m);
  let sel = (bank.cmp.length || bank.trap.length) ? [...take(bank.pr, 4), ...take(bank.cmp, 3), ...take(bank.reason, 1), ...take(bank.trap, 2)] : take(bank.pr, n);
  const have = new Set(sel.map(x => x.key)), rest = shuffle(chkBankFlat(bank).filter(x => !have.has(x.key)));
  while (sel.length < n && rest.length) sel.push(rest.shift());
  return shuffle(sel).slice(0, n).map(chkRuleItem);
}
// микс по всем пройденным правилам: сначала те, что «нужно повторить» и не проверялись
function chkMixItems(n = 12) {
  const rs = chkRules().filter(r => r.passed), rank = r => { const s = chkStat("rules", r.t.id); return (s ? (s.st === "redo" ? 0 : 2) : 1) + Math.random(); };
  const pick = rs.sort((a, b) => rank(a) - rank(b)).slice(0, 8), out = [];
  pick.forEach(r => out.push(...chkRuleItems(r.t, 2)));
  return shuffle(out).slice(0, n);
}
function chkWeakItems(max = 10) {
  const now = Date.now(), items = [], before = Object.keys(S.chk.weak).length;
  Object.keys(S.chk.weak).filter(k => S.chk.weak[k].due <= now).sort((a, b) => S.chk.weak[a].due - S.chk.weak[b].due).forEach(k => {
    if (items.length >= max) return;
    const m = /^r:([^:]+):[pcrxy]\d+$/.exec(k), t = m && topicById(m[1]); if (!t) { delete S.chk.weak[k]; return; }
    const x = chkBankFlat(chkRuleBank(t)).find(y => y.key === k); if (x) items.push(chkRuleItem(x)); else delete S.chk.weak[k];
  });
  if (Object.keys(S.chk.weak).length !== before) save();   // убрали устаревшие ключи (правило удалено или изменено)
  return items;
}

// ---------- Задания по теме (без шпаргалок) ----------
function chkPickWords(pool, n) {
  const now = Date.now(), due = new Set(S.mistakes.filter(m => (m.due || 0) <= now).map(m => m.no)), noted = new Set(S.mistakes.map(m => m.no));
  const left = pool.slice(), out = [], wt = w => due.has(w.no) ? 4 : noted.has(w.no) ? 2 : 1;
  while (out.length < n && left.length) { const tot = left.reduce((s, w) => s + wt(w), 0); let r = Math.random() * tot, k = 0; for (; k < left.length - 1; k++) { r -= wt(left[k]); if (r <= 0) break; } out.push(left.splice(k, 1)[0]); }
  for (let k = 0; out.length < n && pool.length; k++) out.push(pool[k % pool.length]);       // слов мало: повторяем разными заданиями
  return out;
}
const CHK_ORDER = ["recall", "read", "cloze", "hear", "gender", "recall", "build", "read", "cloze", "recall"];
function chkTopicItems(tp, n = 10) {
  const pool = tp.words, ws = chkPickWords(pool, n);
  const others = (w, k) => {
    const a = shuffle(pool.filter(x => x.ru !== w.ru)).slice(0, k);
    if (a.length < k) a.push(...shuffle(allWords().filter(x => x.topic === w.topic && x.ru !== w.ru && !a.includes(x))).slice(0, k - a.length));
    return a.map(x => x.ru).filter((v, i, arr) => arr.indexOf(v) === i);
  };
  const mk = {
    recall: w => ({ type: "type", hint: "Напиши по-норвежски", q: esc(w.ru), a: w.no, alts: [bare(w.no)], no: w.no, ru: w.ru }),
    read: w => ({ type: "choice", hint: "Что значит это слово?", q: esc(bare(w.no)), a: w.ru, opts: [w.ru, ...others(w, 3)], no: w.no, ru: w.ru }),
    hear: w => chkCanHear(w.no) ? { type: "choice", hint: "Послушай и выбери перевод", q: "🎧 Нажми 🔊 и слушай", say: w.no, a: w.ru, opts: [w.ru, ...others(w, 3)], no: w.no, ru: w.ru } : null,
    gender: w => genderOf(w.no) ? { type: "choice", hint: "Какой артикль?", q: esc(bare(w.no)), a: genderOf(w.no), opts: ["en", "ei", "et"], fixed: true, no: w.no, ru: w.ru } : null,
    cloze: w => clozeFor(w),
    build: w => (w.ex && w.exRu && w.ex.split(" ").length <= 9) ? B(w.ex, w.exRu) : null
  };
  const items = [];
  ws.forEach((w, i) => {
    for (let s = 0; s < CHK_ORDER.length; s++) {
      const it = mk[CHK_ORDER[(i + s) % CHK_ORDER.length]](w);
      if (it && (it.type !== "choice" || it.opts.length >= 2)) { it.track = g => { if (!g) chkMiss.push(it); }; items.push(it); return; }
    }
  });
  return shuffle(items);
}

// ---------- Запуск и итог ----------
function chkRun(items, onEnd) { chkMiss = []; runQuiz(items, onEnd, viewCheck); }
// записывает статус, показывает итог со статусом и кнопками «Повторить ошибки» и «Открыть …»
function chkFinish(kind, key, ok, n, open) {
  const pass = ok / n >= CHK_PASS, score = Math.round(ok / n * 100), prev = S.chk[kind][key] || {}, first = pass && prev.st !== "ok";
  S.chk[kind][key] = { at: todayKey(), score, st: pass ? "ok" : "redo", tries: (prev.tries || 0) + 1, best: Math.max(prev.best || 0, score) };
  if (first) addXp(CHK_XP);
  save();
  const miss = chkMiss.slice();
  endScreen(ok, n, viewCheck, "К проверкам", true);
  $("#b").insertAdjacentHTML("beforebegin", `<div class="card ck-end ${pass ? "ck-ok" : "ck-redo"}"><b>${pass ? "✓ Пройдено" : "⚠ Нужно повторить"}</b> · ${score}%${first ? ` · +${CHK_XP} XP` : ""}<p class="small dim" style="margin:6px 0 0">${pass ? "Статус сохранён. Проверь снова через время: так знания закрепляются." : "Порог «пройдено» — 80%. Статус сохранён, слабые места вернутся в повторениях."}</p></div>`
    + (miss.length ? `<button class="btn ghost" id="rt">Повторить ошибки · ${miss.length}</button>` : "") + (open ? `<button class="btn ghost" id="op">${open[0]}</button>` : ""));
  if ($("#rt")) $("#rt").onclick = () => chkRun(shuffle(miss), (o, m) => endScreen(o, m, viewCheck, "К проверкам", true));
  if ($("#op")) $("#op").onclick = open[1];
}
function chkStartTopic(key) {
  const tp = chkUnits().find(x => x.key === key); if (!tp || !tp.open) return;
  const items = chkTopicItems(tp, 10); if (items.length < 4) { toast("Пока мало заданий для этой темы"); return; }
  chkRun(items, (ok, n) => chkFinish("topics", key, ok, n, ["📝 Открыть блокнот", () => go("notebook")]));
}
function chkStartRule(id) {
  const t = topicById(id); if (!t) return;
  chkRun(chkRuleItems(t, 10), (ok, n) => chkFinish("rules", id, ok, n, ["📘 Открыть правило", () => openRule(id)]));
}
function chkStartMixTopics() {
  const open = chkUnits().filter(x => x.open); if (!open.length) return toast("Пока нет пройденных тем");
  const items = shuffle(open.flatMap(tp => chkTopicItems(tp, 3))).slice(0, 12);
  chkRun(items, (ok, n) => endScreen(ok, n, viewCheck, "К проверкам", true));
}
function chkStartMixRules() {
  const items = chkMixItems(12); if (!items.length) return toast("Пока нет пройденных правил");
  chkRun(items, (ok, n) => endScreen(ok, n, viewCheck, "К проверкам", true));
}
function chkStartWeak() {
  const items = chkWeakItems(10); if (!items.length) { toast("Сегодня повторять нечего"); return viewCheck(); }
  chkRun(items, (ok, n) => endScreen(ok, n, viewCheck, "К проверкам", true));
}

// ---------- Экран ----------
function viewCheck() {
  const due = chkDueCount(), weakN = Object.keys(S.chk.weak).length, tp = chkUnits(), rl = chkRules();
  const nextDue = weakN && !due ? Math.max(1, Math.ceil((Math.min(...Object.values(S.chk.weak).map(x => x.due)) - Date.now()) / DAY)) : 0;
  let h = `<button class="btn ghost sm" id="bk">← К пути</button><h1 style="margin-top:14px">Проверка знаний</h1>
    <p class="sub">Задания без шпаргалок по тому, что ты уже прошёл. Результат: «пройдено» (от 80%) или «нужно повторить». Слова с ошибками попадают в блокнот, а слабые места правил возвращаются по расписанию.</p>
    ${due ? `<div class="card"><div class="res"><b>🔁 Слабых мест к повторению: ${due}</b><button class="btn sm" id="wk">Повторить</button></div></div>` : weakN ? `<p class="small dim">Слабых мест: ${weakN}. Ближайшее повторение через ${nextDue} дн.</p>` : ""}
    <div class="chips"><button class="chip ${chkTab === "topics" ? "on" : ""}" data-tab="topics">Темы</button><button class="chip ${chkTab === "rules" ? "on" : ""}" data-tab="rules">Правила</button></div>`;
  if (chkTab === "topics") {
    const open = tp.filter(x => x.open), shut = tp.filter(x => !x.open && x.words.length > 0);
    const row = x => `<div class="card ck-row"><div class="ck-main"><b>${esc(x.title)}</b><small class="dim">${x.sub ? esc(x.sub) + " · " : ""}выучено ${x.words.length} из ${x.total} слов</small>${chkBadge(chkStat("topics", x.key))}</div><button class="btn sm" data-t="${esc(x.key)}">Проверить</button></div>`;
    const blocks = open.filter(x => x.kind === "block"), themes = open.filter(x => x.kind === "topic");
    h += open.length ? `<button class="btn big" id="mix">🔀 Проверить всё пройденное</button><p class="small dim">Микс не меняет статусы.</p>` : `<div class="card"><p class="dim" style="margin:0">Пока нечего проверять. Блок курса открывается, когда выучено ${CHK_BLOCK_MIN} слов из него (три урока со словами на «Пути»), а тематическая группа — когда выучено ${CHK_TOPIC_MIN} слов темы. Можно также отмечать слова как «Знаю».</p></div>`;
    if (blocks.length) h += `<h2>Блоки курса</h2>` + blocks.map(row).join("");
    if (themes.length) h += `<h2>Тематические группы слов</h2>` + themes.map(row).join("");
    if (shut.length) h += `<details class="card"><summary>Ещё не открыто · ${shut.length}</summary>${shut.map(x => `<div class="res"><span>${esc(x.title)}</span><span class="dim small">выучено ${x.words.length} из ${x.total} · нужно ещё ${x.need - x.words.length}</span></div>`).join("")}</details>`;
  } else {
    const pass = rl.filter(x => x.passed), rest = rl.filter(x => !x.passed);
    h += pass.length ? `<button class="btn big" id="mix">🔀 Микс по пройденным правилам</button><p class="small dim">Микс не меняет статусы правил.</p>` : `<div class="card"><p class="dim" style="margin:0">Пройденных правил пока нет. Пройди урок «Правило: …» на «Пути» или набери 70% в заданиях раздела «Грамматика».</p></div>`;
    h += pass.map(x => `<div class="card ck-row"><div class="ck-main"><b>${esc(chkShort(x.t))}</b><small class="dim">${x.t.lv} · ${x.traps ? "с ловушками" : "задания по правилу"}</small>${chkBadge(chkStat("rules", x.t.id))}</div><button class="btn sm" data-r="${x.t.id}">Проверить</button></div>`).join("");
    if (rest.length) h += `<details class="card"><summary>Ещё не пройдено · ${rest.length}</summary>${rest.map(x => `<div class="res"><span>${esc(chkShort(x.t))} <span class="dim small">${x.t.lv}</span></span><button class="btn ghost sm" data-o="${x.t.id}">Открыть</button></div>`).join("")}</details>`;
  }
  app.innerHTML = h;
  $("#bk").onclick = () => go("path");
  app.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { chkTab = b.dataset.tab; viewCheck(); });
  if ($("#wk")) $("#wk").onclick = chkStartWeak;
  if ($("#mix")) $("#mix").onclick = chkTab === "topics" ? chkStartMixTopics : chkStartMixRules;
  app.querySelectorAll("[data-t]").forEach(b => b.onclick = () => chkStartTopic(b.dataset.t));
  app.querySelectorAll("[data-r]").forEach(b => b.onclick = () => chkStartRule(b.dataset.r));
  app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => openRule(b.dataset.o));
}

// ---------- Вход с «Пути» ----------
function chkCard() {
  const due = chkDueCount(), redo = chkRedoCount();
  return `<div class="chips"><button class="chip" id="ckc">✅ Проверка знаний${due ? ` · слабых мест: ${due}` : ""}${redo ? ` · повторить: ${redo}` : ""}</button></div>`;
}
const bindCheckCard = () => { const b = document.getElementById("ckc"); if (b) b.onclick = () => go("check"); };
