// ===== 🔊 Произношение: звуки, ударение, тренажёры, проверка слова =====
// Прогресс: S.phon.stat[вид] = { ok, n }; S.phon.weak[id слова] = сколько раз ошибся (слабые места подмешиваются в тренировки).
// Контент — в phonetics-data.js, движок транскрипции — в phonetics.js.

let phTab = "sounds", phFrom = "basics";
const PH_TABS = [["sounds", "Звуки"], ["stress", "Ударение"], ["train", "Тренажёр"], ["check", "Проверить слово"]];
function openPhon(from) { if (from) phFrom = from; go("phon"); }

// Обработчик кнопок «[ ]» у примеров (общий для всех экранов): показывает транскрипцию под строкой
document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-ph]"); if (!b) return;
  const host = b.closest(".exr, .sent"); if (!host) return;
  const txt = host.querySelector("div"); if (!txt) return;
  const old = txt.querySelector(".phbox");
  if (old) { old.remove(); return; }
  const box = document.createElement("div"); box.className = "phbox phon"; box.innerHTML = PH.html(b.dataset.ph); txt.appendChild(box);
});

const exRows = list => `<div class="exl">${list.map(e => `<div class="exr"><button class="ib sm" data-say="${esc(e[0])}" aria-label="Озвучить">🔊</button>${slowBtn(e[0])}<div><b class="no">${esc(e[0])}</b>${phonLine(e[0], true)}<small>${esc(e[1])}</small></div></div>`).join("")}</div>`;

function viewPhon() {
  app.innerHTML = `<button class="btn ghost sm" id="bk">← ${phFrom === "games" ? "К играм" : "К азам"}</button><h1 style="margin-top:14px">Произношение</h1>
    <p class="sub">Звуки, ударение и тренажёры. Транскрипция приблизительная: главное — слушать 🔊.</p>
    <div class="chips">${PH_TABS.map(t => `<button class="chip ${phTab === t[0] ? "on" : ""}" data-pt="${t[0]}">${t[1]}</button>`).join("")}</div><div id="pbody"></div>`;
  $("#bk").onclick = () => phFrom === "games" ? go("games") : go("basics");
  app.querySelectorAll("[data-pt]").forEach(b => b.onclick = () => { phTab = b.dataset.pt; viewPhon(); });
  ({ sounds: phSounds, stress: phStress, train: phTrain, check: phCheck })[phTab]($("#pbody"));
}
const bindSay = box => box.querySelectorAll("[data-say]").forEach(b => b.onclick = () => say(b.dataset.say));

// ---------- Звуки ----------
function phSounds(box) {
  let h = `<div class="tipbox">${PH_LEGEND}</div>`, grp = "";
  PH_SOUNDS.forEach(c => {
    if (c.grp !== grp) { grp = c.grp; h += `<h2>${grp}</h2>`; }
    h += `<div class="card bcard"><h3>${c.t}</h3><p>${c.b}</p>${exRows(c.ex)}${whereHTML({ yes: c.yes, no: c.no })}</div>`;
  });
  box.innerHTML = h; bindSay(box);
}

// ---------- Ударение ----------
function phStress(box) {
  let h = `<p class="sub">В норвежском ударный слог обычно первый. Исключения повторяются, поэтому их можно выучить как правила.</p>`;
  PH_STRESS_RULES.forEach(r => {
    h += `<div class="card bcard"><h3>${r.t}</h3>${exRows(r.ex.map(w => [w, ""]))}${whereHTML(r.w, { yes: "✅ Где работает", no: "⛔ Где НЕ работает · осторожно", cmp: "Верное ударение / неверное" })}</div>`;
  });
  h += `<button class="btn big" id="gt">Потренировать ударение</button>`;
  box.innerHTML = h; bindSay(box);
  $("#gt").onclick = () => phRun(phPick(STRESS_ITEMS, x => "st:" + x[0], 10).map(stressItem));
}

// ---------- Задания ----------
function phTrack(kind, id, good) {
  const st = S.phon.stat[kind] = S.phon.stat[kind] || { ok: 0, n: 0 };
  st.n++; if (good) st.ok++;
  const w = S.phon.weak;
  if (good) { if (w[id]) { w[id]--; if (w[id] <= 0) delete w[id]; } } else w[id] = (w[id] || 0) + 1;
  save();
}
const wordQ = (w, ru) => `<span class="no">${esc(w)}</span><br><small class="dim">${esc(ru)}</small>`;
function stressItem(it) {
  const syl = it[2].split("-"), idx = it[3] - 1, rule = PH_STRESS_RULES.find(r => r.id === it[4]);
  return { type: "choice", hint: "Где ударение?", q: wordQ(it[0], it[1]), say: it[0], a: syl[idx], opts: syl.slice(), fixed: true,
    exp: `Ударение: ${syl.map((s, k) => k === idx ? s.toUpperCase() : s).join("-")}.${rule ? " Правило: " + rule.t + "." : ""}`, track: g => phTrack("stress", "st:" + it[0], g) };
}
function readItem(it) {
  return { type: "choice", hint: "Как читается это слово?", q: wordQ(it[0], it[1]), say: it[0], a: it[2], opts: [it[2], ...it[3].split("|")],
    exp: it[4], track: g => phTrack("read", "rd:" + it[0], g) };
}
const LEN_PAIR = { tak: "takk", takk: "tak", mat: "matt", matt: "mat", hat: "hatt", hatt: "hat", pen: "penn", penn: "pen", vet: "vett", vett: "vet" };
function lenItem(it) {
  const pair = LEN_PAIR[it[0]];
  return { type: "choice", hint: "Гласная долгая или краткая?", q: wordQ(it[0], it[1]), say: it[0], a: it[2] ? "долгая" : "краткая", opts: ["долгая", "краткая"], fixed: true,
    exp: (it[2] ? "После гласной одна согласная: гласная долгая." : "После гласной две согласные: гласная краткая.") + (pair ? ` Пара: ${it[0]} и ${pair} — разные слова.` : ""),
    track: g => phTrack("len", "ln:" + it[0], g) };
}
// выбираем задания: слабые места из прошлых ошибок идут первыми (не больше трети набора)
function phPick(list, idOf, n) {
  const weak = S.phon.weak, w = list.filter(x => weak[idOf(x)]), rest = shuffle(list.filter(x => !weak[idOf(x)]));
  return shuffle([...shuffle(w).slice(0, Math.ceil(n / 3)), ...rest].slice(0, n));
}
function weakItems() {
  const out = [];
  Object.keys(S.phon.weak).forEach(id => {
    const k = id.slice(3);
    if (id.startsWith("st:")) { const it = STRESS_ITEMS.find(x => x[0] === k); if (it) out.push(stressItem(it)); }
    else if (id.startsWith("rd:")) { const it = READ_ITEMS.find(x => x[0] === k); if (it) out.push(readItem(it)); }
    else if (id.startsWith("ln:")) { const it = LEN_ITEMS.find(x => x[0] === k); if (it) out.push(lenItem(it)); }
  });
  return shuffle(out).slice(0, 12);
}
function phRun(items) {
  phTab = "train";
  runQuiz(items, (ok, n) => { S.phon.last = todayKey(); save(); endScreen(ok, n, viewPhon, "К тренажёру", true); }, viewPhon);
}

// ---------- Тренажёр ----------
function phTrain(box) {
  const st = S.phon.stat, line = k => st[k] && st[k].n ? `правильно ${st[k].ok} из ${st[k].n}` : "ещё не пробовал";
  const weakN = weakItems().length;
  box.innerHTML = `<p class="sub">Ошибки запоминаются: слова, в которых ты ошибся, чаще попадаются в следующих тренировках.</p>
    <button class="node" id="t1"><i>🎯</i><span>Где ударение?<br><small style="color:var(--dim)">${line("stress")}</small></span></button>
    <button class="node" id="t2"><i>🗣️</i><span>Как читается слово?<br><small style="color:var(--dim)">${line("read")}</small></span></button>
    <button class="node" id="t3"><i>↔️</i><span>Долгая или краткая гласная?<br><small style="color:var(--dim)">${line("len")}</small></span></button>
    <button class="node" id="t4"><i>🔀</i><span>Всё вперемешку<br><small style="color:var(--dim)">12 заданий разных видов</small></span></button>
    ${weakN ? `<button class="btn big" id="t5">Повторить слабые места · ${weakN}</button>` : ""}`;
  $("#t1").onclick = () => phRun(phPick(STRESS_ITEMS, x => "st:" + x[0], 10).map(stressItem));
  $("#t2").onclick = () => phRun(phPick(READ_ITEMS, x => "rd:" + x[0], 10).map(readItem));
  $("#t3").onclick = () => phRun(phPick(LEN_ITEMS, x => "ln:" + x[0], 10).map(lenItem));
  $("#t4").onclick = () => phRun(shuffle([...phPick(STRESS_ITEMS, x => "st:" + x[0], 4).map(stressItem), ...phPick(READ_ITEMS, x => "rd:" + x[0], 4).map(readItem), ...phPick(LEN_ITEMS, x => "ln:" + x[0], 4).map(lenItem)]));
  if ($("#t5")) $("#t5").onclick = () => phRun(weakItems());
}

// ---------- Проверить любое слово ----------
function phCheck(box) {
  box.innerHTML = `<p class="sub">Впиши слово или фразу: приложение покажет приблизительное чтение и ударный слог. Для редких слов автоматика может ошибаться, ориентируйся на 🔊.</p>
    <input type="text" id="pw" class="search" placeholder="Например: universitet, kjøre, hyggelig" autocomplete="off" autocapitalize="off" spellcheck="false">
    <div id="pres"></div>`;
  const draw = () => {
    const v = $("#pw").value.trim();
    $("#pres").innerHTML = v ? `<div class="card"><div class="res"><b class="no">${esc(v)}</b><button class="ib" id="ps" aria-label="Озвучить">🔊</button></div>${phonLine(v, true) || '<p class="sub">Нет букв для транскрипции.</p>'}<p class="small dim">Транскрипция строится по правилам и приблизительна. Подсвечен ударный слог.</p></div>` : "";
    if (v && $("#ps")) $("#ps").onclick = () => say(v);
  };
  $("#pw").oninput = draw; $("#pw").focus();
}
