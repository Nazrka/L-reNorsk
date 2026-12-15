// ===== migrate.js: схема данных и настройки новых функций =====
// ПРАВИЛО: старые поля S (done, doneIds, known, mistakes, stats, gdone, ...) никогда не переименовываем и не удаляем.
// Каждый этап только ДОБАВЛЯЕТ поля со значениями по умолчанию. Номер схемы нужен, чтобы будущие этапы знали, что уже сделано.
//   схема 1 — то, что было до обновлений (поля S.schema нет)
//   схема 2 — этап 1: S.set, S.basics, S.phon
//   схема 3 — этап 5: S.myday («Мой день на норвежском»)
//   схема 4 — практики в ленте «Пути»: S.pp (отдельно от S.doneIds, поэтому счётчик уроков и их прогресс не затрагиваются)
//   схема 5 — проверки пройденного: S.chk (статусы тем и правил, слабые места правил)
const SCHEMA = 5;
function migrate() {
  S.schema = S.schema || 1;
  S.set = Object.assign({ phon: true, slow: false }, S.set || {});
  S.basics = S.basics || {}; S.basics.done = S.basics.done || {};
  S.phon = S.phon || {}; S.phon.stat = S.phon.stat || {}; S.phon.weak = S.phon.weak || {};
  const M = S.myday = S.myday || {};
  M.days = M.days || []; M.gaps = M.gaps || []; M.weak = M.weak || {}; M.draft = M.draft || {}; M.count = M.count || {}; M.stat = M.stat || {};
  const P = S.pp = S.pp || {};
  P.done = P.done || {}; P.stat = P.stat || {}; P.rf = P.rf || {}; P.dlg = P.dlg || {};
  const K = S.chk = S.chk || {};
  K.topics = K.topics || {}; K.rules = K.rules || {}; K.weak = K.weak || {};
  if (S.schema < SCHEMA) S.schema = SCHEMA;
  save();
}
migrate();

// ---------- Блок в «Настройках»: транскрипция и резервные копии ----------
function settingsExtra() {
  const copies = (window.SAFE ? SAFE.list() : []);
  const nrec = (typeof AP !== "undefined" && AP.idx) ? Object.keys(AP.idx.c).length : 0;
  const voiceTxt = (typeof VOICE !== "undefined" && VOICE) ? "Голос телефона: " + esc(VOICE.name) : "Норвежского голоса на телефоне не найдено";
  return `<h2>Озвучка</h2><div class="card"><p class="small dim">🔊 — обычный темп, 🐢 — медленно. Повторное нажатие на 🔊 в течение нескольких секунд тоже переключает темп.</p>
    <div class="chips"><button class="chip ${S.set.slow ? "" : "on"}" id="spN">${S.set.slow ? "" : "✓ "}Обычный темп</button><button class="chip ${S.set.slow ? "on" : ""}" id="spS">${S.set.slow ? "✓ " : ""}Медленный темп</button></div>
    <p class="small dim" style="margin-top:10px">${nrec ? "Готовых записей: <b>" + nrec + "</b> (голос диктора)." : "Готовых записей пока нет, используется голос телефона."} ${voiceTxt}.</p>
    <button class="btn ghost sm" id="apt">▶ Проверить звук</button></div>
    <h2>Транскрипция</h2><div class="card"><p class="small dim">Приблизительное чтение русскими буквами и подсветка ударного слога. Это подсказка, а не точная фонетика: слушай 🔊.</p>
    <div class="chips"><button class="chip ${S.set.phon ? "on" : ""}" id="setPhon">${S.set.phon ? "✓ " : ""}Показывать у слов</button></div></div>
    <h2>Резервные копии</h2><div class="card"><p class="small dim">Приложение само сохраняет копию прогресса. Если после обновления что-то пошло не так, можно вернуть данные.</p>
    ${copies.length ? `<div class="chips">${copies.map(c => `<button class="btn ghost sm" data-bk="${c.id}">${esc(c.label)}</button>`).join("")}</div>` : '<p class="small dim">Копий пока нет: они появятся после первого сохранения прогресса.</p>'}</div>`;
}
function bindSettingsExtra() {
  const spN = document.getElementById("spN"), spS = document.getElementById("spS"), apt = document.getElementById("apt");
  if (spN) spN.onclick = () => { S.set.slow = false; save(); viewSettings(); };
  if (spS) spS.onclick = () => { S.set.slow = true; save(); viewSettings(); };
  if (apt) apt.onclick = () => say("Hei, hva heter du?");
  const sp = document.getElementById("setPhon");
  if (sp) sp.onclick = () => { S.set.phon = !S.set.phon; save(); viewSettings(); };
  app.querySelectorAll("[data-bk]").forEach(b => b.onclick = () => {
    if (!confirm("Вернуть данные из этой копии? Текущий прогресс будет заменён.")) return;
    if (SAFE.restore(b.dataset.bk)) location.reload(); else toast("Не получилось восстановить копию");
  });
}
