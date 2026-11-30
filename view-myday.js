// ===== 🗣️ Мой день на норвежском =====
// Идея: рассказать о своём дне короткими фразами (текстом или голосом) без оценок и штрафов.
// После рассказа — мягкие подсказки «смысл понятен, естественнее так» (см. checker.js).
// Прогресс: S.myday = { days: [записи], gaps: [слова, которых не хватило], weak: { правило: сколько раз }, draft: { часть: текст },
//                       count: { часть: раз }, stat: { sessions, words }, time: секунд на таймере }
// Здесь НИЧЕГО не снимается: XP только начисляется, блокнот пополняется только словами, которые ты сам выбрал.

let mdTimer = null, mdRecorder = null, mdUrl = null, mdRecog = null;
const MD_LABEL = { age: "возраст: «Jeg er 20 år gammel»", caps: "заглавные буквы (norsk, mandag)" };

function mdCleanup() {
  if (mdTimer) { clearInterval(mdTimer); mdTimer = null; }
  try { if (mdRecorder && mdRecorder.state === "recording") mdRecorder.stop(); } catch (e) {}
  try { if (mdRecog) mdRecog.stop(); } catch (e) {}
  mdRecorder = null; mdRecog = null;
  if (mdUrl) { URL.revokeObjectURL(mdUrl); mdUrl = null; }
}
const mdPart = i => MYDAY_PARTS[i];
const mdWeakLabel = k => { const t = (typeof GTOPICS !== "undefined") && GTOPICS.find(x => x.id === k); return t ? t.title : (MD_LABEL[k] || k); };
const mdBare = no => no.replace(/^(å|en|ei|et) /, "");

// ---------- Главный экран ----------
function viewMyDay() {
  mdCleanup();
  if (typeof PPX !== "undefined") PPX = null;
  const M = S.myday, weak = Object.entries(M.weak).sort((a, b) => b[1] - a[1]).slice(0, 3);
  app.innerHTML = `<button class="btn ghost sm" id="bk">← К играм</button><h1 style="margin-top:14px">Мой день на норвежском</h1>
    <p class="sub">Расскажи о своём дне короткими фразами: текстом или голосом. Здесь нет оценок и штрафов: смысл важнее правильности, а подсказки покажут, как сказать естественнее.</p>
    ${MYDAY_PARTS.map((p, i) => `<button class="node" data-p="${i}"><i>${p.icon}</i><span>${p.title}<br><small style="color:var(--dim)">${(M.count[p.id] || 0) ? "рассказывал(а) " + M.count[p.id] + " раз" : "ещё не пробовал(а)"}${M.draft[p.id] ? " · есть черновик" : ""}</small></span></button>`).join("")}
    <h2>Мои материалы</h2>
    <div class="chips"><button class="btn ghost sm" id="lg">📓 Мои записи · ${M.days.length}</button><button class="btn ghost sm" id="gp">🧩 Слова, которых не хватило · ${M.gaps.length}</button></div>
    ${weak.length ? `<h2>Мои частые ловушки</h2><div class="card">${weak.map(([k, n]) => `<div class="res"><span>${mdWeakLabel(k)} <span class="dim small">· ${n}×</span></span>${GTOPICS.some(t => t.id === k) ? `<button class="btn ghost sm" data-r="${k}">📘 Правило</button>` : ""}</div>`).join("")}</div>` : ""}`;
  $("#bk").onclick = () => go("games");
  $("#lg").onclick = viewMyDayLog; $("#gp").onclick = viewMyDayGaps;
  app.querySelectorAll("[data-p]").forEach(b => b.onclick = () => openMyDay(+b.dataset.p));
  app.querySelectorAll("[data-r]").forEach(b => b.onclick = () => openRule(b.dataset.r));
}

// ---------- Поиск слова по-русски в словаре ----------
const mdRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function dictSearch(q) {
  q = q.toLowerCase().trim(); if (q.length < 2) return [];
  const stem = q.length > 5 ? q.slice(0, -2) : q.length > 3 ? q.slice(0, -1) : q, re = new RegExp("(^|[\\s,;(/])" + mdRe(stem));
  const out = [];
  allWords().forEach(w => { const r = String(w.ru).toLowerCase(); const hit = r === q ? 0 : r.startsWith(q) ? 1 : re.test(r) ? 2 : -1; if (hit >= 0) out.push([hit, w]); });
  return out.sort((a, b) => a[0] - b[0] || a[1].ru.length - b[1].ru.length).slice(0, 8).map(x => x[1]);
}
// показывает результаты поиска; onPick(слово) вызывается по нажатию
function mdLookup(box, ru, onPick, onSkip) {
  const res = dictSearch(ru);
  box.innerHTML = (res.length ? `<div class="chips">${res.map((w, i) => `<button class="chip md-ch" data-w="${i}"><b>${esc(w.no)}</b><small>${esc(w.ru)}</small></button>`).join("")}</div>` : `<p class="small dim">В словаре не нашлось. Можно сохранить слово и найти позже.</p>`) +
    (ru.trim().length >= 2 ? `<button class="btn ghost sm" id="mdskip">Сохранить без перевода</button>` : "");
  box.querySelectorAll("[data-w]").forEach(b => b.onclick = () => onPick(res[+b.dataset.w]));
  const sk = box.querySelector("#mdskip"); if (sk) sk.onclick = () => onSkip(ru.trim());
}
function mdAddGap(ru, w) {
  const g = S.myday.gaps.find(x => x.ru.toLowerCase() === ru.toLowerCase());
  if (w) { addMistake(w.no, w.ru); if (g) g.no = w.no; else S.myday.gaps.unshift({ ru, no: w.no, at: todayKey() }); }
  else if (!g) S.myday.gaps.unshift({ ru, at: todayKey() });
  S.myday.gaps = S.myday.gaps.slice(0, 100); save();
}

// ---------- Практика ----------
function openMyDay(i) {
  mdCleanup();
  const p = mdPart(i), M = S.myday, secs = M.time === undefined ? 90 : M.time;
  app.innerHTML = `<button class="btn ghost sm" id="bk">← К дню</button>
    <div class="lessonmeta" style="margin-top:14px"><span class="pill">${p.icon} ${p.title}</span></div>
    <h1>${p.icon} ${p.title}</h1><p class="sub">${p.prompt}</p>
    <div class="card"><h3>Опорные фразы</h3><p class="small dim">Нажми на фразу: она добавится в текст и прозвучит. Можно менять её под себя.</p>
      <div class="chips">${p.chunks.map((c, k) => `<button class="chip md-ch" data-ch="${k}"><b>${esc(c[0])}</b><small>${esc(c[1])}</small></button>`).join("")}</div></div>
    ${typeof ppWordChips === "function" ? ppWordChips() : ""}
    <div class="md-bar"><div class="chips" id="mdtimes">${MYDAY_TIMES.map(t => `<button class="chip ${secs === t[0] ? "on" : ""}" data-t="${t[0]}">${t[1]}</button>`).join("")}</div>
      <div class="md-timerow"><button class="btn ghost sm" id="tgo">▶ Старт</button><span class="md-time" id="mdt">${secs ? fmtT(secs) : "—"}</span></div></div>
    <textarea id="mdtxt" class="md-text" placeholder="Skriv her … (пиши по-норвежски, даже если не всё получается)" spellcheck="false" autocapitalize="sentences">${esc(M.draft[p.id] || "")}</textarea>
    <div class="chips"><button class="btn ghost sm" id="rec">🎤 Записать голос</button><button class="btn ghost sm" id="stt">🗣️ Голос → текст</button><button class="btn ghost sm" id="gap">➕ Не хватило слова</button></div>
    <div id="recbox"></div><div id="gapbox"></div>
    <button class="btn big" id="done">Готово: показать подсказки</button>
    <p class="small dim" style="margin-top:10px">Запись голоса хранится только пока открыт этот экран и никуда не отправляется. «Голос → текст» использует распознавание речи браузера: оно может работать через интернет и не на всех телефонах.</p>`;
  const txt = $("#mdtxt");
  let saveT = null;
  txt.oninput = () => { clearTimeout(saveT); saveT = setTimeout(() => { M.draft[p.id] = txt.value; save(); }, 600); };
  const add = s => { txt.value = (txt.value && !/\s$/.test(txt.value) ? txt.value + " " : txt.value) + s + " "; M.draft[p.id] = txt.value; save(); txt.focus(); };
  $("#bk").onclick = () => { M.draft[p.id] = txt.value; save(); (typeof PPX !== "undefined" && PPX) ? viewPath() : viewMyDay(); };
  app.querySelectorAll("[data-pw]").forEach(b => b.onclick = () => { const w = PPX_W[+b.dataset.pw]; add(bare(w.no)); say(w.no); });
  app.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { const c = p.chunks[+b.dataset.ch]; add(c[0]); say(c[0]); });
  // таймер: мягкий, только подсказывает темп
  app.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { M.time = +b.dataset.t; save(); openMyDayKeep(i, txt.value); });
  let left = secs;
  $("#tgo").onclick = () => {
    if (!secs) return toast("Таймер выключен: говори в своём темпе");
    if (mdTimer) { clearInterval(mdTimer); mdTimer = null; left = secs; $("#tgo").textContent = "▶ Старт"; $("#mdt").textContent = fmtT(secs); return; }
    left = secs; $("#tgo").textContent = "⏹ Стоп"; $("#mdt").classList.remove("over");
    mdTimer = setInterval(() => {
      const el = document.getElementById("mdt"); if (!el) { clearInterval(mdTimer); mdTimer = null; return; }
      left--; el.textContent = fmtT(Math.max(0, left));
      if (left <= 0) { clearInterval(mdTimer); mdTimer = null; el.classList.add("over"); toast("Время вышло. Можно дописать мысль"); const g = document.getElementById("tgo"); if (g) g.textContent = "▶ Ещё раз"; }
    }, 1000);
  };
  $("#rec").onclick = () => mdToggleRec($("#rec"), $("#recbox"));
  $("#stt").onclick = () => mdToggleStt($("#stt"), s => add(s));
  $("#gap").onclick = () => {
    const box = $("#gapbox");
    if (box.innerHTML) { box.innerHTML = ""; return; }
    box.innerHTML = `<div class="card"><h3>Не хватило слова?</h3><p class="small dim">Напиши его по-русски: я поищу в словаре. Слово попадёт в блокноте на повторение.</p><input type="text" id="gru" class="search" placeholder="например: расчёска" autocomplete="off"><div id="gres"></div></div>`;
    const inp = $("#gru"); inp.focus();
    inp.oninput = () => mdLookup($("#gres"), inp.value, w => { mdAddGap(inp.value.trim() || w.ru, w); add(mdBare(w.no)); toast("Добавлено в блокнот: " + w.no); $("#gapbox").innerHTML = ""; }, ru => { mdAddGap(ru); toast("Слово сохранено в «Не хватило»"); $("#gapbox").innerHTML = ""; });
  };
  $("#done").onclick = () => { M.draft[p.id] = txt.value; save(); mdFeedback(i, txt.value); };
}
const fmtT = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
function openMyDayKeep(i, text) { S.myday.draft[mdPart(i).id] = text; save(); openMyDay(i); }

// ---------- Запись голоса и распознавание ----------
async function mdToggleRec(btn, box) {
  if (mdRecorder && mdRecorder.state === "recording") { mdRecorder.stop(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return toast("Запись голоса здесь недоступна. Пиши текстом");
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), parts = [];
    mdRecorder = new MediaRecorder(stream);
    mdRecorder.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
    mdRecorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      if (mdUrl) URL.revokeObjectURL(mdUrl);
      mdUrl = URL.createObjectURL(new Blob(parts, { type: (mdRecorder && mdRecorder.mimeType) || "audio/webm" }));
      if (document.body.contains(box)) { box.innerHTML = `<div class="card"><audio controls src="${mdUrl}" style="width:100%"></audio><p class="small dim">Послушай себя и сравни с образцом: нажми на опорную фразу, чтобы услышать, как она звучит.</p></div>`; btn.textContent = "🎤 Записать ещё"; }
    };
    mdRecorder.start(); btn.textContent = "⏹ Стоп";
  } catch (e) { toast("Нет доступа к микрофону. Проверь разрешение"); }
}
function mdToggleStt(btn, onText) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast("Распознавание речи здесь недоступно. Пиши текстом");
  if (mdRecog) { try { mdRecog.stop(); } catch (e) {} return; }
  try {
    const r = new SR(); mdRecog = r; r.lang = "nb-NO"; r.interimResults = false; r.continuous = true;
    r.onresult = ev => { for (let k = ev.resultIndex; k < ev.results.length; k++) if (ev.results[k].isFinal) onText(ev.results[k][0].transcript.trim()); };
    r.onerror = () => toast("Не получилось распознать речь. Попробуй ещё раз или пиши текстом");
    r.onend = () => { mdRecog = null; if (document.body.contains(btn)) btn.textContent = "🗣️ Голос → текст"; };
    r.start(); btn.textContent = "⏹ Стоп";
  } catch (e) { mdRecog = null; toast("Распознавание речи не запустилось. Пиши текстом"); }
}

// ---------- Обратная связь: мягко, без штрафов ----------
function mdFeedback(i, text) {
  mdCleanup();
  const p = mdPart(i), M = S.myday, t = String(text || "").trim();
  if (!/[A-Za-zÆØÅæøå]{2}/.test(t)) {
    app.innerHTML = `<button class="btn ghost sm" id="bk">← Вернуться</button><h1 style="margin-top:14px">Пока пусто</h1><p class="sub">Попробуй написать хотя бы одну фразу. Подойдёт любая из опорных. Ошибки здесь не страшны.</p><button class="btn big" id="again">Вернуться к рассказу</button>`;
    $("#bk").onclick = $("#again").onclick = () => openMyDay(i); return;
  }
  const r = CHK.check(t);
  // сохраняем запись один раз; XP только начисляется
  M.days.unshift({ d: todayKey(), p: p.id, t: t.slice(0, 800), h: r.hintCount, w: r.words });
  M.days = M.days.slice(0, 40);
  M.stat.sessions = (M.stat.sessions || 0) + 1; M.stat.words = (M.stat.words || 0) + r.words;
  M.count[p.id] = (M.count[p.id] || 0) + 1;
  r.sents.forEach(s => s.hints.forEach(h => { const k = h.rule || h.id; M.weak[k] = (M.weak[k] || 0) + 1; }));
  delete M.draft[p.id]; save(); activity(true);
  const ppNote = typeof ppAfterMyDay === "function" ? ppAfterMyDay(r) : "";   // если открыто из «Пути» — засчитываем узел
  const back = (typeof PPX !== "undefined" && PPX) ? viewPath : viewMyDay;

  const fixes = r.sents.filter(s => s.hints.length);
  app.innerHTML = `<button class="btn ghost sm" id="bk">← К дню</button><h1 style="margin-top:14px">Готово 🎉</h1>
    <div class="card"><div class="res"><b>${r.sents.length} ${plural(r.sents.length, "предложение", "предложения", "предложений")} · ${r.words} ${plural(r.words, "слово", "слова", "слов")}</b><span class="dim small">+10 XP</span></div>
      <p class="sub" style="margin:8px 0 0">Ты рассказал(а) о дне по-норвежски. Это главное. Ниже подсказки: как сказать естественнее.</p></div>
    ${ppNote}
    ${fixes.length ? `<h2>Смысл понятен, но можно естественнее</h2>${fixes.map((s, k) => s.hints.map((h, m) => `<div class="card md-fix"><p class="small dim">Ты написал(а):</p><div class="nw md-was">${esc(s.raw)}</div>${h.better ? `<p class="small dim" style="margin-top:8px">Возможно, естественнее так:</p><div class="nw md-better">${esc(h.better)}</div>` : ""}<p class="small" style="margin:8px 0 0">${esc(h.why)}</p><div class="chips" style="margin-top:8px">${h.better ? `<button class="ib sm" data-say="${esc(h.better)}" aria-label="Озвучить">🔊</button>` : ""}${h.rule ? `<button class="btn ghost sm" data-r="${h.rule}">📘 Правило</button>` : ""}</div></div>`).join("")).join("")}`
      : `<div class="card"><p style="margin:0">Подозрительных мест я не нашёл. Это не гарантия, но звучит неплохо. Попробуй рассказать ещё немного или другую часть дня.</p></div>`}
    ${r.unknown.length ? `<h2>Слова, которых нет в моём словаре</h2><div class="card"><p class="small dim">Это не обязательно ошибка. Проверь написание.</p>${r.unknown.map(u => `<div class="res"><span class="nw">${esc(u.w)}</span><span class="dim small">${u.sug ? "возможно: <b>" + esc(u.sug) + "</b>" : ""}</span></div>`).join("")}</div>` : ""}
    <button class="btn big" id="again">Рассказать ещё раз</button>
    <button class="btn ghost" id="other" style="margin-top:8px">Другая часть дня</button>`;
  $("#bk").onclick = $("#other").onclick = back;
  $("#again").onclick = () => openMyDay(i);
  bindSay(app);
  app.querySelectorAll("[data-r]").forEach(b => b.onclick = () => openRule(b.dataset.r));
}
const plural = (n, a, b, c) => { const m = n % 100, d = n % 10; return m >= 11 && m <= 14 ? c : d === 1 ? a : d >= 2 && d <= 4 ? b : c; };

// ---------- Мои записи ----------
function viewMyDayLog() {
  mdCleanup();
  const M = S.myday;
  app.innerHTML = `<button class="btn ghost sm" id="bk">← Назад</button><h1 style="margin-top:14px">Мои записи</h1>
    <p class="sub">Последние рассказы о дне. Хранятся только на этом устройстве.</p>
    ${M.days.length ? M.days.map((d, k) => { const p = MYDAY_PARTS.find(x => x.id === d.p) || { icon: "🗣️", title: "Рассказ" }; return `<details class="card"><summary>${p.icon} ${p.title} · ${d.d} <span class="dim small">· ${d.w} ${plural(d.w, "слово", "слова", "слов")}${d.h ? " · подсказок: " + d.h : ""}</span></summary><p style="white-space:pre-wrap;margin:10px 0">${esc(d.t)}</p><button class="btn ghost sm" data-del="${k}">Удалить запись</button></details>`; }).join("") : `<div class="card"><p style="margin:0" class="dim">Пока нет записей. Расскажи о своём дне.</p></div>`}`;
  $("#bk").onclick = viewMyDay;
  app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { M.days.splice(+b.dataset.del, 1); save(); viewMyDayLog(); });
}

// ---------- Слова, которых не хватило ----------
function viewMyDayGaps() {
  mdCleanup();
  const M = S.myday;
  app.innerHTML = `<button class="btn ghost sm" id="bk">← Назад</button><h1 style="margin-top:14px">Слова, которых не хватило</h1>
    <p class="sub">Сюда попадают слова, которые ты искал(а) во время рассказа. Найденные слова сразу идут в блокнот на повторение.</p>
    <input type="text" id="gru" class="search" placeholder="Найти слово по-русски" autocomplete="off"><div id="gres"></div>
    <h2>Сохранённые</h2>
    ${M.gaps.length ? `<div class="card">${M.gaps.map((g, k) => `<div class="res"><span>${esc(g.ru)} ${g.no ? `<span class="nw">→ ${esc(g.no)}</span> <span class="dim small">в блокноте</span>` : `<span class="dim small">перевода пока нет</span>`}</span><span>${g.no ? "" : `<button class="ib sm" data-f="${k}" aria-label="Найти">🔎</button>`}<button class="ib sm" data-d="${k}" aria-label="Удалить">✕</button></span></div>`).join("")}</div>` : `<div class="card"><p class="dim" style="margin:0">Пока пусто.</p></div>`}`;
  $("#bk").onclick = viewMyDay;
  const inp = $("#gru"), find = ru => mdLookup($("#gres"), ru, w => { mdAddGap(inp.value.trim() || ru, w); toast("Добавлено в блокнот: " + w.no); viewMyDayGaps(); }, r => { mdAddGap(r); viewMyDayGaps(); });
  inp.oninput = () => inp.value.trim().length >= 2 ? find(inp.value) : ($("#gres").innerHTML = "");
  app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { inp.value = M.gaps[+b.dataset.f].ru; find(inp.value); inp.scrollIntoView(); });
  app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { M.gaps.splice(+b.dataset.d, 1); save(); viewMyDayGaps(); });
}
