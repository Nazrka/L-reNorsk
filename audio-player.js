// ===== audio-player.js: готовые записи норвежского голоса (обычный и медленный темп) =====
// Записи лежат в папке audio/: несколько «пачек» pack-XX.mp3 и audio/index.json.
//   index.json = { v:1, packs:["pack-01.mp3", ...], c: { <хеш фразы>: [пачка, начало_мс, длина_мс, начало_медл_мс, длина_медл_мс] } }
// Ключ фразы считают ТЕМ ЖЕ кодом (audioKey + audioHash), поэтому сборщик (tools/) берёт ключи прямо из приложения.
// Порядок воспроизведения: готовая запись -> голос телефона (если он норвежский) -> подсказка, как поставить голос.

// нормализация: без артикля/«å» в начале слова, без лишних пробелов, строчными буквами
const audioKey = t => String(t).replace(/^(en|ei|et|å) /, "").replace(/\s+/g, " ").trim().toLowerCase();
// короткий хеш (FNV-1a), чтобы ключами index.json не были длинные тексты историй
const audioHash = k => { let h = 2166136261; for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

const AP = { idx: null, ready: null, blobs: new Map(), el: null, timer: null, unlocked: false, last: { k: "", t: 0, slow: false }, warned: 0 };
const SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

function apLoadIndex() {
  if (!AP.ready) AP.ready = fetch("audio/index.json").then(r => r.ok ? r.json() : null).then(j => { AP.idx = j && j.c ? j : null; return AP.idx; }).catch(() => null);
  return AP.ready;
}
apLoadIndex();

const apElement = () => AP.el || (AP.el = Object.assign(new Audio(), { preload: "auto" }));
// на iPhone звук можно запустить только из нажатия: «будим» элемент при первом нажатии
function apUnlock() { if (AP.unlocked) return; AP.unlocked = true; try { const a = apElement(); a.src = SILENT_WAV; AP.cur = ""; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }

// пачка скачивается целиком один раз (service worker кладёт её в кэш для работы без интернета)
function apPack(i) {
  if (!AP.blobs.has(i)) AP.blobs.set(i, fetch("audio/" + AP.idx.packs[i]).then(r => { if (!r.ok) throw new Error("pack"); return r.blob(); })
    .then(b => URL.createObjectURL(b.type ? b : new Blob([b], { type: "audio/mpeg" }))).catch(e => { AP.blobs.delete(i); throw e; }));
  return AP.blobs.get(i);
}
const apWait = (el, ev, ms) => new Promise(res => { let d = false; const f = () => { if (d) return; d = true; el.removeEventListener(ev, f); res(); }; el.addEventListener(ev, f); setTimeout(f, ms); });

// true — запись нашлась и играет; false — записи нет или что-то не вышло (тогда сработает запасной вариант)
async function apPlay(key, slow) {
  try {
    const idx = AP.idx || await AP.ready; if (!idx) return false;
    const e = idx.c[audioHash(key)]; if (!e) return false;
    const useSlow = slow && e[3] !== undefined, start = (useSlow ? e[3] : e[1]) / 1000, dur = (useSlow ? e[4] : e[2]) / 1000;
    const url = await apPack(e[0]), a = apElement();
    if (AP.cur !== url) { a.src = url; AP.cur = url; await apWait(a, "loadedmetadata", 1500); }
    clearInterval(AP.timer); a.pause();
    const from = Math.max(0, start - 0.08);
    const sk = apWait(a, "seeked", 400); a.currentTime = from; await sk;
    await a.play();
    const end = start + dur + 0.15;
    AP.timer = setInterval(() => { if (a.currentTime >= end || a.ended || a.paused) { a.pause(); clearInterval(AP.timer); } }, 15);
    return true;
  } catch (err) { return false; }
}

// запасной вариант: голос телефона, но только норвежский (читать норвежский текст русским голосом хуже, чем промолчать)
function apFallback(plain, slow) {
  try {
    const vs = speechSynthesis.getVoices();
    if (vs.length && !VOICE) {
      if (Date.now() - AP.warned > 60000) { AP.warned = Date.now(); toast("Для этой фразы пока нет записи, а норвежского голоса на телефоне нет. Поставь голос Google «Norsk bokmål»: Настройки → Синтез речи"); }
      return;
    }
    tts(plain, slow);
  } catch (e) {}
}

// say(текст) — нажатие на 🔊. Повторное нажатие в течение 8 секунд переключает темп. say(текст, true) — всегда медленно.
function say(t, slow) {
  const plain = String(t).replace(/^(en|ei|et|å) /, ""), k = audioKey(t); if (!k) return;
  const now = Date.now();
  if (slow === undefined) {
    slow = !!(typeof S !== "undefined" && S.set && S.set.slow);
    if (AP.last.k === k && now - AP.last.t < 8000) slow = !AP.last.slow;
  }
  AP.last = { k, t: now, slow };
  apUnlock();
  if (slow) toast("🐢 медленно");
  apPlay(k, slow).then(ok => { if (!ok) apFallback(plain, slow); });
}

// кнопки 🐢: data-slow + data-say (или data-sl). Перехватываем нажатие раньше обычных обработчиков.
document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-slow]"); if (!b) return;
  ev.stopPropagation(); ev.preventDefault();
  const t = b.dataset.say || b.dataset.sl; if (t) say(t, true);
}, true);
const slowBtn = t => `<button class="ib sm slow" data-slow="1" data-sl="${esc(t)}" aria-label="Медленно">🐢</button>`;
