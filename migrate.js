// ===== migrate.js: схема данных и настройки новых функций =====
// ПРАВИЛО: старые поля S (done, doneIds, known, mistakes, stats, gdone, ...) никогда не переименовываем и не удаляем.
// Каждый этап только ДОБАВЛЯЕТ поля со значениями по умолчанию. Номер схемы нужен, чтобы будущие этапы знали, что уже сделано.
//   схема 1 — то, что было до обновлений (поля S.schema нет)
//   схема 2 — этап 1: S.set, S.basics, S.phon
const SCHEMA = 2;
function migrate() {
  S.schema = S.schema || 1;
  S.set = Object.assign({ phon: true }, S.set || {});
  S.basics = S.basics || {}; S.basics.done = S.basics.done || {};
  S.phon = S.phon || {}; S.phon.stat = S.phon.stat || {}; S.phon.weak = S.phon.weak || {};
  if (S.schema < SCHEMA) S.schema = SCHEMA;
  save();
}
migrate();

// ---------- Блок в «Настройках»: транскрипция и резервные копии ----------
function settingsExtra() {
  const copies = (window.SAFE ? SAFE.list() : []);
  return `<h2>Транскрипция</h2><div class="card"><p class="small dim">Приблизительное чтение русскими буквами и подсветка ударного слога. Это подсказка, а не точная фонетика: слушай 🔊.</p>
    <div class="chips"><button class="chip ${S.set.phon ? "on" : ""}" id="setPhon">${S.set.phon ? "✓ " : ""}Показывать у слов</button></div></div>
    <h2>Резервные копии</h2><div class="card"><p class="small dim">Приложение само сохраняет копию прогресса. Если после обновления что-то пошло не так, можно вернуть данные.</p>
    ${copies.length ? `<div class="chips">${copies.map(c => `<button class="btn ghost sm" data-bk="${c.id}">${esc(c.label)}</button>`).join("")}</div>` : '<p class="small dim">Копий пока нет: они появятся после первого сохранения прогресса.</p>'}</div>`;
}
function bindSettingsExtra() {
  const sp = document.getElementById("setPhon");
  if (sp) sp.onclick = () => { S.set.phon = !S.set.phon; save(); viewSettings(); };
  app.querySelectorAll("[data-bk]").forEach(b => b.onclick = () => {
    if (!confirm("Вернуть данные из этой копии? Текущий прогресс будет заменён.")) return;
    if (SAFE.restore(b.dataset.bk)) location.reload(); else toast("Не получилось восстановить копию");
  });
}
