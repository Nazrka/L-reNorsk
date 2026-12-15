// ===== safety.js: страховка прогресса. Подключается ПЕРВЫМ скриптом в index.html =====
// Что делает:
//  1) до любых изменений копирует текущий прогресс (localStorage["norsk"]) в «norsk_backup_v1» — один раз, навсегда;
//  2) раз в день обновляет «norsk_backup_last» (состояние на начало дня) — защита от ошибок в новых версиях;
//  3) просит браузер не удалять данные при нехватке места (navigator.storage.persist).
// Основной ключ «norsk» этот файл НЕ меняет и ничего в нём не удаляет.
(() => {
  const KEY = "norsk", B1 = "norsk_backup_v1", BL = "norsk_backup_last";
  const day = () => new Date().toLocaleDateString("sv");
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      if (!localStorage.getItem(B1)) localStorage.setItem(B1, JSON.stringify({ at: new Date().toISOString(), data: raw }));
      const last = read(BL);
      if (!last || last.day !== day()) localStorage.setItem(BL, JSON.stringify({ day: day(), at: new Date().toISOString(), data: raw }));
    }
  } catch (e) { /* нет места или хранилище закрыто: приложение продолжит работать как раньше */ }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}

  window.SAFE = {
    // список доступных копий: [{id, label, at}]
    list() {
      const out = [];
      const a = read(B1), b = read(BL);
      if (a && a.data) out.push({ id: B1, label: "Первая копия (до обновления)", at: a.at });
      if (b && b.data) out.push({ id: BL, label: "Копия на начало дня " + (b.day || ""), at: b.at });
      return out;
    },
    // вернуть сохранённые данные из копии; страницу после этого нужно перезагрузить
    restore(id) {
      const c = read(id);
      if (!c || !c.data) return false;
      try { JSON.parse(c.data); localStorage.setItem(KEY, c.data); return true; } catch (e) { return false; }
    }
  };
})();
