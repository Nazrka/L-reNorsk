// ===== 🌱 Азы: пошаговый старт для новичка =====
// Прогресс: S.basics.done[id шага] = { at: "дата", score: % } или { at, skipped: 1 }.
// Контент шагов — в basics-data.js.

const basicsDone = () => BASICS.filter(s => S.basics.done[s.id]).length;

// Карточка на экране «Путь»: у новичка — заметная, у тех, кто уже далеко ушёл, — компактная
function basicsCard() {
  const d = basicsDone(), all = d === BASICS.length, veteran = (S.done || 0) >= 10 && d === 0;
  if (all) return `<div class="chips"><button class="chip" id="bsc">🌱 Азы пройдены ✓ · повторить</button></div>`;
  if (veteran) return `<div class="chips"><button class="chip" id="bsc">🌱 Азы для новичков · открыть</button></div>`;
  return `<div class="hero basics-hero"><small>🌱 Новичок? Начни здесь</small><b>Азы: с чего начинать</b><p class="sub">${d} из ${BASICS.length} шагов · по 10–12 минут</p><button class="btn" id="bsc">${d ? "Продолжить" : "Открыть"}</button></div>`;
}
const bindBasicsCard = () => { const b = document.getElementById("bsc"); if (b) b.onclick = () => go("basics"); };

function bCard(c) {
  let ex = "";
  if (c.ex && c.compact) ex = `<div class="chips">${c.ex.map(e => `<button class="chip" data-say="${esc(e[0])}">${esc(e[0])} <small class="dim">${esc(e[1])}</small></button>`).join("")}</div>`;
  else if (c.ex) ex = `<div class="exl">${c.ex.map(e => `<div class="exr"><button class="ib sm" data-say="${esc(e[0])}" aria-label="Озвучить">🔊</button>${slowBtn(e[0])}<div><b class="no">${esc(e[0])}</b>${phonLine(e[0], true)}<small>${esc(e[1])}</small></div></div>`).join("")}</div>`;
  return `<div class="card bcard"><h3>${c.t}</h3>${c.b ? `<p>${c.b}</p>` : ""}${ex}</div>`;
}

function runBasicsAct(act) {
  if (act === "phon") return openPhon("basics");
  if (act === "myday") return go("myday");
  if (act === "dialogs") { go("games"); return viewDialogs(); }
  if (act.startsWith("rule:")) return openRule(act.slice(5));
  if (act.startsWith("tab:")) return go(act.slice(4));
}

function viewBasics() {
  const d = basicsDone(), next = BASICS.findIndex(s => !S.basics.done[s.id]);
  app.innerHTML = `<button class="btn ghost sm" id="bk">← К пути</button><h1 style="margin-top:14px">Азы: с чего начинать</h1>
    <p class="sub">Пять коротких шагов для новичка. Лучше идти по порядку, но можно открыть любой.</p>
    <div class="card"><div class="res"><b>${d} из ${BASICS.length} шагов</b><span class="dim small">${d === BASICS.length ? "всё пройдено 🎉" : "≈ " + BASICS.filter(s => !S.basics.done[s.id]).reduce((a, s) => a + s.min, 0) + " мин осталось"}</span></div><div class="bar" style="margin:8px 0 0"><div style="width:${d / BASICS.length * 100}%"></div></div></div>
    ${BASICS.map((s, i) => {
      const dn = S.basics.done[s.id];
      return `<button class="node bstep ${dn ? "bs-done" : i === next ? "bs-next" : ""}" data-i="${i}"><i>${dn ? "✓" : s.icon}</i><span>${i + 1}. ${s.title}<br><small style="color:var(--dim)">${s.cards.length} карточек · ≈ ${s.min} мин${dn && dn.skipped ? " · отмечен без проверки" : dn ? " · проверка " + dn.score + "%" : ""}</small></span></button>`;
    }).join("")}
    <h2>Что дальше</h2><div class="chips"><button class="btn ghost sm" id="gp">🗺️ Уроки на «Пути»</button><button class="btn ghost sm" id="gs">🔊 Произношение</button></div>`;
  $("#bk").onclick = () => go("path");
  $("#gp").onclick = () => go("path");
  $("#gs").onclick = () => openPhon("basics");
  app.querySelectorAll("[data-i]").forEach(b => b.onclick = () => openBasicsStep(+b.dataset.i));
}

function openBasicsStep(i) {
  const s = BASICS[i], dn = S.basics.done[s.id];
  app.innerHTML = `<button class="btn ghost sm" id="bk">← К шагам</button>
    <div class="lessonmeta" style="margin-top:14px"><span class="pill">Шаг ${i + 1} из ${BASICS.length}</span><span class="pill">≈ ${s.min} мин</span>${dn ? '<span class="pill">✓ пройден</span>' : ""}</div>
    <h1>${s.icon} ${s.title}</h1><p class="sub">${s.lead}</p>
    ${s.cards.map(bCard).join("")}
    ${s.go && s.go.length ? `<div class="chips">${s.go.map((g, k) => `<button class="btn ghost sm" data-go="${k}">${g.label}</button>`).join("")}</div>` : ""}
    <button class="btn big" id="chk">Проверить себя</button>
    <button class="btn ghost" id="skip" style="margin-top:8px">${dn ? "Сбросить отметку" : "Уже знаю: отметить пройденным"}</button>`;
  $("#bk").onclick = viewBasics;
  app.querySelectorAll("[data-say]").forEach(b => b.onclick = () => say(b.dataset.say));
  app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => runBasicsAct(s.go[+b.dataset.go].act));
  $("#skip").onclick = () => {
    if (dn) delete S.basics.done[s.id]; else S.basics.done[s.id] = { at: todayKey(), skipped: 1 };
    save(); openBasicsStep(i);
  };
  $("#chk").onclick = () => {
    const items = shuffle(s.check());
    runQuiz(items, (ok, n) => {
      const pct = Math.round(ok / n * 100);
      if (pct >= 70) {
        const prev = S.basics.done[s.id];
        if (!prev) addXp(15);
        if (!prev || prev.skipped || (prev.score || 0) < pct) S.basics.done[s.id] = { at: todayKey(), score: pct };
        save();
      }
      endScreen(ok, n, viewBasics, "К шагам");
    }, () => openBasicsStep(i));
  };
}
