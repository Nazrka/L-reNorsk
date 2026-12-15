// ===== 🎮 Практики прямо в ленте «Пути» =====
// Узел практики стоит в ленте после каждого 6-го урока уровня и НЕ блокирует путь: следующий урок открывается независимо.
// Материал: слова из пройденных уроков и отметки «Знаю» в «Словах». Если выученного мало, добавляются слова из начала курса.
// Слова с ошибками и ещё не закреплённые выбираются чаще. Ошибки попадают в блокнот (S.mistakes), то есть в повторения.
// Прогресс: S.pp = { done: {id узла: {at, score, type}}, stat: {вид: {ok, n}}, rf: {слово: сколько раз вспомнил верно},
//                    dlg: {диалог: сколько раз пройден}, timed: «найди пару» на время }
// Старые поля (S.doneIds, S.done, S.mistakes, ...) здесь не меняются, поэтому прогресс уроков и «Знаю» не затрагиваются.

const PP_EVERY = 6, PP_BONUS = 15;
const PP_TYPES = [
  { id: "gender", icon: "🎯", title: "Угадай род", about: "Выбери артикль en, ei или et для слов, которые ты уже учил. После каждого ответа короткий разбор." },
  { id: "recall", icon: "🧠", title: "Вспомни слово", about: "Вспомни выученное слово по переводу и подсказке или по контексту предложения. Сначала вспоминай, потом проверяй." },
  { id: "match", icon: "🧩", title: "Найди пару", about: "Соедини слова или фразы с переводом. Можно на время или без таймера." },
  { id: "dialog", icon: "🗨️", title: "Диалог", about: "Короткая сценка: выбирай реплики. Подбираем диалог, где больше всего знакомых тебе слов." },
  { id: "myday", icon: "🗣️", title: "Расскажи свой день", about: "Расскажи о дне коротко: текстом или голосом. Рядом лежат твои выученные слова; чего не хватило, можно быстро сохранить." }
];
let PPX = null, PPX_W = [];                                  // PPX — узел, из которого открыт «Мой день»

const PP_FUNC = new Set("jeg du han hun det den vi dere de meg deg ham henne oss dem er var har hadde ikke og men eller så at som for fra av om til med på i en et ei hva hvor hvem hvordan hvorfor når ja nei takk bra god litt mye også bare kan vil skal må".split(" "));
const ppTok = t => (String(t).toLowerCase().match(/[a-zæøåéèêóòôüöäà]+/g) || []);

// ---------- Узлы в ленте ----------
let _PN = null, _PNL = -1;
function ppTypeFor(lv, k) {
  const hasD = DIALOGS.some(d => d.lv === lv), list = PP_TYPES.filter(t => t.id !== "dialog" || hasD);
  return list[k % list.length].id;
}
// Map: id урока, после которого стоит узел -> узел
function ppNodes() {
  const L = lessons(); if (_PN && _PNL === L.length) return _PN;
  const map = new Map();
  LEVELS.forEach(lv => {
    const ll = L.filter(l => l.lv === lv); let k = 0;
    ll.forEach((l, i) => { if ((i + 1) % PP_EVERY === 0 && i < ll.length - 1) { map.set(l.id, { id: "pp:" + l.id, after: l.id, lv, n: k, type: ppTypeFor(lv, k) }); k++; } });
  });
  _PNL = L.length; return _PN = map;
}
const ppById = id => { for (const n of ppNodes().values()) if (n.id === id) return n; return null; };
const ppIsDone = n => !!(S.pp && S.pp.done[n.id]);
const ppIsOpen = n => !!S.openAll || isDone(lessons().find(l => l.id === n.after) || {});
const ppType = n => PP_TYPES.find(t => t.id === n.type);

// камешек практики сразу после урока l (вызывается из viewPath)
function ppStone(l) {
  const n = ppNodes().get(l.id); if (!n) return "";
  const t = ppType(n), st = ppIsDone(n) ? "done" : ppIsOpen(n) ? "open" : "lock";
  return `<button class="stone k-pp ${st}" data-pp="${n.id}" ${st === "lock" ? "disabled" : ""} title="${esc(t.title)}">${st === "done" ? "✓" : t.icon}</button>`;
}
// подсказка над лентой: ближайшая открытая практика
function ppHero() {
  let pick = null;
  for (const n of ppNodes().values()) { if (ppIsOpen(n) && !ppIsDone(n) && (!pick || (n.lv === pathLv && pick.lv !== pathLv))) { pick = n; if (n.lv === pathLv) break; } }
  if (!pick) return "";
  const t = ppType(pick);
  return `<div class="pp-hero"><i>${t.icon}</i><div><b>Практика: ${t.title}</b><small>по твоим словам, между уроками</small></div><button class="btn sm" data-pp="${pick.id}">Начать</button></div>`;
}

// ---------- Материал: что я уже выучил ----------
function ppLearned() {
  const seen = new Set(), out = [], byNo = new Map(allWords().map(w => [w.no, w]));
  const add = w => { if (w && !seen.has(w.no)) { seen.add(w.no); out.push({ no: w.no, ru: w.ru, ex: w.ex || "", exRu: w.exRu || "" }); } };
  lessons().forEach(l => { if (l.kind === "words" && isDone(l)) l.ws.forEach(add); });
  (S.known || []).forEach(no => add(byNo.get(no)));
  return out;
}
// выученные слова; если мало (меньше minN), добираем слова из начала курса. pred — условие для добираемых (например, «существительное»)
function ppWords(minN, pred) {
  const learned = ppLearned().filter(w => !pred || pred(w)), have = new Set(learned.map(w => w.no)), words = learned.slice();
  let base = 0;
  outer: for (const l of lessons()) {
    if (words.length >= minN) break;
    if (l.kind !== "words") continue;
    for (const w of l.ws) { if (words.length >= minN) break outer; if (!have.has(w.no) && (!pred || pred(w))) { have.add(w.no); words.push(Object.assign({ base: 1 }, w)); base++; } }
  }
  return { words, learned: learned.length, base };
}
const ppNote = m => m.base ? `Выученных слов пока мало (${m.learned}), поэтому добавили ${m.base} базовых из начала курса.` : `Слова из твоих пройденных уроков и отметок «Знаю»: ${m.learned}.`;
// выбор n слов: непрочные и с ошибками чаще, недавно закреплённые реже
function ppPick(words, n, pred) {
  const pool = (pred ? words.filter(pred) : words).slice(), now = Date.now();
  const due = new Set(S.mistakes.filter(m => (m.due || 0) <= now).map(m => m.no)), noted = new Set(S.mistakes.map(m => m.no));
  const wt = w => Math.max(.2, 1 + (due.has(w.no) ? 3 : noted.has(w.no) ? 1.5 : 0) + ((S.pp.rf[w.no] || 0) === 0 ? 1 : 0) - Math.min(.7, (S.pp.rf[w.no] || 0) * .15));
  const out = [];
  while (out.length < n && pool.length) { const tot = pool.reduce((s, w) => s + wt(w), 0); let r = Math.random() * tot, k = 0; for (; k < pool.length - 1; k++) { r -= wt(pool[k]); if (r <= 0) break; } out.push(pool.splice(k, 1)[0]); }
  return out;
}

// ---------- Учёт ----------
function ppTrack(kind, w, good) {
  const st = S.pp.stat[kind] = S.pp.stat[kind] || { ok: 0, n: 0 };
  st.n++; if (good) { st.ok++; S.pp.rf[w.no] = (S.pp.rf[w.no] || 0) + 1; }
  save();
}
// отметить узел пройденным (один раз даёт бонус). Возвращает true, если бонус выдан сейчас
function ppComplete(n, pass, ok, total) {
  const pp = S.pp, was = pp.done[n.id];
  if (pass && !was) {
    pp.done[n.id] = { at: todayKey(), score: Math.round(ok / Math.max(1, total) * 100), type: n.type };
    addXp(PP_BONUS); S.stats.games = (S.stats.games || 0) + 1; save(); achCheck();
    toast(`🎮 Практика пройдена · +${PP_BONUS} XP`); return true;
  }
  if (pass && was) { was.score = Math.max(was.score || 0, Math.round(ok / Math.max(1, total) * 100)); save(); }
  return false;
}
const ppFixed = () => Object.values(S.pp.rf).filter(v => v >= 2).length;

// ---------- Вход в практику: короткий экран, потом игра ----------
function openPractice(id) {
  const n = ppById(id); if (!n) return;
  PPX = null; const t = ppType(n);
  let extra = "", start;
  if (n.type === "dialog") {
    const pk = ppPickDialog(n); start = () => ppRunDialog(pk.d, n);
    extra = `<div class="card"><h3>${pk.d.icon} ${esc(pk.d.title)}</h3><p class="small dim">${pk.d.steps.length} реплик · знакомых слов: ${Math.round(pk.cov * 100)}%</p></div>`;
  } else {
    const m = ppWords(n.type === "gender" ? 10 : 12, n.type === "gender" ? w => genderOf(w.no) : null);
    const sample = ppPick(m.words, 8);
    extra = `<div class="card"><h3>Твой материал</h3><p class="small dim">${ppNote(m)}</p><div class="chips">${sample.map(w => `<button class="chip" data-say="${esc(w.no)}">${esc(bare(w.no))}</button>`).join("")}</div></div>`;
    if (n.type === "match") extra += `<div class="chips"><button class="chip ${S.pp.timed ? "on" : ""}" id="tm">${S.pp.timed ? "✓ " : ""}На время · 60 с</button></div>`;
    start = { gender: ppGender, recall: ppRecall, match: ppMatch, myday: ppMyDay }[n.type].bind(null, n);
  }
  app.innerHTML = `<button class="btn ghost sm" id="bk">← К пути</button><div class="lessonmeta" style="margin-top:14px"><span class="pill">${n.lv}</span><span class="pill">практика</span>${ppIsDone(n) ? '<span class="pill">✓ пройдена</span>' : ""}</div>
    <h1>${t.icon} ${t.title}</h1><p class="sub">${t.about}</p>${extra}
    <p class="small dim">За первое прохождение: +${PP_BONUS} XP. Ошибки сохраняются в блокнот и вернутся в повторениях. Закреплено слов: ${ppFixed()}.</p>
    <button class="btn big" id="go">Начать</button>`;
  $("#bk").onclick = viewPath;
  app.querySelectorAll("[data-say]").forEach(b => b.onclick = () => say(b.dataset.say));
  if ($("#tm")) $("#tm").onclick = () => { S.pp.timed = !S.pp.timed; save(); openPractice(id); };
  $("#go").onclick = start;
}

// ---------- 🎯 Угадай род ----------
const PP_GHINT = [[/ing$/, "en", "Слова на -ing почти всегда en."], [/het$/, "ei", "Слова на -het обычно ei."], [/else$/, "en", "Слова на -else — en."], [/dom$/, "en", "Слова на -dom — en."], [/ment$/, "et", "Слова на -ment — et."], [/skap$/, "et", "Слова на -skap обычно et."], [/um$/, "et", "Слова на -um обычно et."]];
function ppGenderExp(w) {
  const g = genderOf(w.no), b = bare(w.no).toLowerCase(), h = PP_GHINT.find(x => x[1] === g && x[0].test(b));
  return `<b>${esc(w.no)}</b> — ${esc(w.ru)}.${h ? " " + h[2] : ""} ` + (g === "ei" ? "Слово с ei можно употреблять и с en (en bok = ei bok), а вот et для него не подходит." : g === "et" ? "Слова с et — «средний род»: у них свои формы (et hus → huset)." : "Если не уверен, ставь en: так ошибёшься реже всего.");
}
function ppGender(n) {
  const m = ppWords(10, w => genderOf(w.no)), ws = ppPick(m.words, 8, w => genderOf(w.no));
  if (!ws.length) { toast("Пока нет существительных для этой практики"); return viewPath(); }
  const items = ws.map(w => ({ type: "choice", hint: "Какой артикль?", q: `${esc(bare(w.no))}<br><small class="dim">${esc(w.ru)}</small>`, say: bare(w.no), a: genderOf(w.no), opts: ["en", "ei", "et"], fixed: true, no: w.no, ru: w.ru, exp: ppGenderExp(w), track: g => ppTrack("gender", w, g) }));
  ppQuiz(n, items);
}

// ---------- 🧠 Вспомни слово ----------
function ppRecall(n) {
  const m = ppWords(12), ws = ppPick(m.words, 8);
  const items = ws.map(w => {
    const ex = w.ex ? `<br><span class="dim">${esc(w.ex)}<br>${esc(w.exRu)}</span>` : "", c = clozeFor(w);
    if (c) { c.hint = "Вспомни слово по контексту"; c.exp = `<b>${esc(w.no)}</b> — ${esc(w.ru)}${ex}`; c.track = g => ppTrack("recall", w, g); return c; }
    const pat = bare(w.no).split(" ").map(p => p[0] + "·".repeat(Math.max(0, p.length - 1))).join(" ");
    return { type: "type", hint: "Вспомни слово по-норвежски", q: `${esc(w.ru)}<br><small class="dim">подсказка: ${esc(pat)}</small>`, a: w.no, alts: [bare(w.no)], no: w.no, ru: w.ru, exp: `<b>${esc(w.no)}</b> — ${esc(w.ru)}${ex}`, track: g => ppTrack("recall", w, g) };
  });
  ppQuiz(n, items);
}

// общий запуск заданий: ≥70% — узел пройден
function ppQuiz(n, items) {
  runQuiz(items, (ok, tot) => { ppComplete(n, ok / tot >= .7, ok, tot); endScreen(ok, tot, viewPath, "К пути"); }, viewPath);
}

// ---------- 🧩 Найди пару ----------
function ppMatch(n) {
  const m = ppWords(12), withEx = m.words.filter(w => w.ex && w.exRu), phrases = n.n % 2 === 1 && withEx.length >= 6;
  const A = w => phrases ? w.ex : w.no, B = w => phrases ? w.exRu : w.ru, timed = !!S.pp.timed, LIM = 60;
  // на экране не должно быть двух одинаковых карточек (в базе бывают слова с одним переводом): берём только пары с уникальными текстами
  const sa = new Set(), sb = new Set(), ws = [];
  for (const w of ppPick(m.words, 30, phrases ? w => w.ex && w.exRu : null)) {
    const a = A(w).toLowerCase(), b = B(w).toLowerCase(); if (sa.has(a) || sb.has(b)) continue;
    sa.add(a); sb.add(b); ws.push(w); if (ws.length === 6) break;
  }
  if (ws.length < 3) { toast("Пока мало слов для этой практики"); return viewPath(); }
  const cards = shuffle(ws.flatMap((w, k) => [{ k, t: A(w), s: 0 }, { k, t: B(w), s: 1 }]));
  let sel = null, got = 0, wrong = 0, sec = 0, over = false; const bad = ws.map(() => 0), matched = ws.map(() => false);
  app.innerHTML = `<button class="btn ghost" id="bk">← К пути</button><h1 style="margin-top:14px">🧩 Найди пару</h1><p class="sub">${phrases ? "Фраза и её перевод." : "Слово и его перевод."} ${timed ? `Осталось: <b id="mt">${LIM}</b> с` : `Время: <b id="mt">0</b> с`} · ошибок: <b id="mw">0</b></p><div class="grid">${cards.map((c, i) => `<button class="opt ${phrases ? "pp-sm" : ""}" data-n="${i}" data-k="${c.k}">${esc(c.t)}</button>`).join("")}</div>`;
  const tick = setInterval(() => { const el = document.getElementById("mt"); if (!el) return clearInterval(tick); sec++; el.textContent = timed ? Math.max(0, LIM - sec) : sec; if (timed && sec >= LIM) finish(true); }, 1000);
  $("#bk").onclick = () => { clearInterval(tick); over = true; viewPath(); };
  const btns = [...app.querySelectorAll(".grid .opt")];
  function finish(timeout) {
    if (over) return; over = true; clearInterval(tick);
    const firstTry = ws.filter((w, k) => matched[k] && bad[k] === 0).length;
    ws.forEach((w, k) => { if (bad[k] >= 2 || !matched[k]) addMistake(w.no, w.ru); else if (bad[k] === 0) ppTrack("match", w, true); });
    const st = S.pp.stat.match = S.pp.stat.match || { ok: 0, n: 0 }; st.n += ws.length; st.ok += firstTry;
    const pass = got === ws.length && wrong <= ws.length;
    activity(pass); ppComplete(n, pass, firstTry, ws.length); save();
    setTimeout(() => endScreen(firstTry, ws.length, viewPath, "К пути", true), 700);
  }
  btns.forEach((b, i) => b.onclick = () => {
    if (over || b.classList.contains("gone")) return;
    const c = cards[i];
    if (sel && sel.i === i) { b.classList.remove("sel"); sel = null; return; }
    if (!sel) { sel = { i, c }; b.classList.add("sel"); return; }
    if (sel.c.s === c.s) { btns[sel.i].classList.remove("sel"); sel = { i, c }; b.classList.add("sel"); return; }
    const a = btns[sel.i];
    if (sel.c.k === c.k) { [a, b].forEach(x => { x.classList.remove("sel"); x.classList.add("gone"); }); matched[c.k] = true; got++; if (got === ws.length) finish(false); }
    else { [a, b].forEach(x => { x.classList.remove("sel"); x.classList.add("bad"); setTimeout(() => x.classList.remove("bad"), 450); }); bad[sel.c.k]++; bad[c.k]++; wrong++; const mw = document.getElementById("mw"); if (mw) mw.textContent = wrong; }
    sel = null;
  });
}

// ---------- 🗨️ Диалог ----------
function ppPickDialog(n) {
  const known = new Set(PP_FUNC), L = ppLearned();
  L.concat(ppWords(12).words).forEach(w => { ppTok(w.no).forEach(t => known.add(t)); ppTok(w.ex).forEach(t => known.add(t)); });
  let list = DIALOGS.filter(d => d.lv === n.lv); if (!list.length) list = DIALOGS.filter(d => d.lv === "A1");
  const scored = list.map(d => { const toks = d.steps.flatMap(st => ppTok(st[0] + " " + st[2][0])), cov = toks.length ? toks.filter(t => known.has(t)).length / toks.length : 0; return { d, cov, score: cov - .3 * (S.pp.dlg[d.title] || 0) + Math.random() * .05 }; });
  return scored.sort((a, b) => b.score - a.score)[0];
}
function ppRunDialog(d, n) {
  let i = 0, wrong = 0, tr = false; const log = [];
  const draw = () => {
    const st = d.steps[i];
    let h = `<button class="btn ghost" id="bk">← К пути</button> <button class="btn ghost" id="trb">🌐 ${tr ? "Скрыть перевод" : "Показать перевод"}</button><h1 style="margin-top:14px">${d.icon} ${esc(d.title)}</h1><p class="sub">Нажми на реплику, чтобы увидеть перевод.</p><div class="${tr ? "" : "hide-tr"}"><div class="chat">${log.map(x => `<div class="bub ${x.me ? "me" : ""}">${esc(x.no)}<small>${esc(x.ru)}</small></div>`).join("")}`;
    if (st) h += `<div class="bub">${esc(st[0])}<small>${esc(st[1])}</small></div></div>` + shuffle([st[2], st[3], st[4]]).map(o => `<button class="opt" data-ok="${o === st[2] ? 1 : 0}"><span>${esc(o[0])}</span><small>${esc(o[1])}</small></button>`).join("") + `</div>`;
    else {
      const total = d.steps.length, ok = Math.max(0, total - wrong), pass = wrong <= Math.max(2, Math.floor(total / 2)), first = ppComplete(n, pass, ok, total);
      S.pp.dlg[d.title] = (S.pp.dlg[d.title] || 0) + 1; save();
      h += `</div><div class="fb ${pass ? "ok" : "no"}">${pass ? "Диалог пройден!" : "Диалог пройден, но с ошибками. Попробуй ещё раз позже."} ${wrong ? "Ошибок: " + wrong + "." : "Без ошибок!"}${first ? " +" + PP_BONUS + " XP" : ""}</div><button class="btn" id="fin">К пути</button></div>`;
    }
    app.innerHTML = h; $("#bk").onclick = viewPath; $("#trb").onclick = () => { tr = !tr; draw(); };
    app.querySelectorAll(".bub").forEach(b => b.onclick = () => b.classList.toggle("open"));
    if ($("#fin")) { $("#fin").onclick = viewPath; return; }
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (b.dataset.ok === "1") { const o = st[2]; log.push({ no: st[0], ru: st[1] }, { me: 1, no: o[0], ru: o[1] }); i++; activity(true); say(o[0]); draw(); }
      else { b.classList.add("bad"); b.disabled = true; wrong++; addMistake(st[2][0], st[2][1]); activity(false); toast("Попробуй ещё · фраза в блокноте"); }
    });
  };
  draw();
}

// ---------- 🗣️ Расскажи свой день ----------
function ppMyDay(n) {
  const cnt = S.myday.count || {}; let best = 0, bv = 1e9;
  MYDAY_PARTS.forEach((p, i) => { const v = (cnt[p.id] || 0) * 10 + ((n.n + i) % MYDAY_PARTS.length); if (v < bv) { bv = v; best = i; } });
  PPX = n; PPX_W = ppPick(ppWords(12).words, 8); openMyDay(best);
}
// блок «Твои слова» на экране «Мой день» (только если открыт из «Пути»)
function ppWordChips() {
  if (!PPX || !PPX_W.length) return "";
  return `<div class="card"><h3>Твои слова</h3><p class="small dim">Выученные слова. Нажми, чтобы вставить в текст.</p><div class="chips">${PPX_W.map((w, k) => `<button class="chip md-ch" data-pw="${k}"><b>${esc(bare(w.no))}</b><small>${esc(w.ru)}</small></button>`).join("")}</div></div>`;
}
// вызывается из mdFeedback: засчитывает узел, если написано хотя бы 8 слов; возвращает HTML-заметку
function ppAfterMyDay(r) {
  if (!PPX) return "";
  const pass = r.words >= 8, first = ppComplete(PPX, pass, pass ? 1 : 0, 1);
  return `<div class="card"><p style="margin:0">${pass ? "🎮 Практика отмечена на «Пути»" + (first ? ` · +${PP_BONUS} XP` : "") + "." : "Чтобы практика засчиталась, напиши хотя бы 8 слов. Можно вернуться и дописать."}</p></div>`;
}
