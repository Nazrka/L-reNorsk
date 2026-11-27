// ===== phonetics.js: приблизительная транскрипция и ударение (восточнонорвежский стандарт) =====
// Это ПРАВИЛА, а не словарь: они работают для любого слова, но иногда ошибаются.
// Слова, где правила ошибаются, добавляй в PH_EXC (чтение) и PH_STRESS (ударение): они имеют приоритет.
// Запись чтения: слоги через «.», перед ударным слогом «'», «ː» — долгая гласная. Пример: 'ску:лэ → "'скуː.лэ"
// Условные буквы: ү — норв. u (губы как для «у», язык как для «и»); ю — норв. y (как ü);
// щ — звук [ç], мягкое «хь» (нем. ich); нг — как в англ. sing; э, ё, и не смягчают предыдущую согласную.

const PH_EXC = {
  jeg: "яй", meg: "май", deg: "дай", seg: "сай", de: "ди", det: "дэ", dere: "'деː.рэ", du: "дүː", han: "хан", hun: "хүн",
  den: "дэн", dem: "дэм", ham: "хам", henne: "'хэ.нэ", vi: "виː", og: "о", av: "аː", "å": "о", en: "эн", et: "эт", ei: "эй",
  kan: "кан", skal: "скал", vil: "вил", til: "тил", at: "ат", om: "ом", for: "фор", med: "мэː", men: "мэн", som: "сом", kom: "ком",
  hjem: "йэм", hvem: "вэм", god: "гуː", ned: "нэː", min: "мин", din: "дин", sin: "син", fem: "фэм", hver: "вэр",
  hvordan: "'вуːр.ан", hvorfor: "'вуːр.фор", bord: "буːр", ord: "уːр", jord: "йуːр", "gård": "гоːр",
  gitar: "ги.'таːр", kiosk: "'щиоск", ikke: "'и.кэ", eller: "'эл.эр", noe: "'нуː.э", noen: "'нуː.эн",
  mange: "'ман.нгэ", mye: "'мюː.э", fra: "фраː", "på": "поː", "må": "моː", "gå": "гоː", "nå": "ноː",
  takk: "так", tak: "таːк", norsk: "ношк", "først": "фёшт", bare: "'баː.рэ", "være": "'вэː.рэ", "hei": "хэй", nei: "нэй",
  "sjø": "шёː", sju: "шүː", tjue: "'щүː.э", "åtte": "'от.тэ", "kjøre": "'щёː.рэ", "gjøre": "'йёː.рэ", "kjære": "'щэː.рэ"
};

// Ударный слог (счёт с 1) там, где правила дают не первый слог.
const PH_STRESS = {
  familie: 2, adresse: 2, alene: 2, banan: 2, butikk: 2, musikk: 2, mobil: 2, hotell: 2, "kafé": 2, kafe: 2, student: 2,
  telefon: 3, appelsin: 3, sjokolade: 3, bibliotek: 4, politi: 3, tomat: 2, potet: 2, problem: 2, person: 2, kontor: 2,
  toalett: 3, billett: 2, kalender: 2, turist: 2, "frisør": 2, "sjåfør": 2, restaurant: 3,
  "besøk": 2, beskjed: 2, bestemt: 2, begynnelse: 2, betydning: 2, forklaring: 2, behov: 2, erfaring: 2,
  fortsette: 1, forberede: 3, bedre: 1, beite: 1
};

// Короткие служебные слова: гласную не помечаем как долгую, даже если согласная одна.
const PH_NOLEN = new Set("han hun den dem ham men som kan skal vil til at om for min din sin kom hjem hvem fem hver frem ikke en et".split(" "));

const PH = (() => {
  const VOW = "aeiouyæøå";
  const NORM = { "é": "e", "è": "e", "ê": "e", "ó": "o", "ò": "o", "ô": "o", "ü": "y", "ö": "ø", "ä": "æ", "à": "a", "á": "a" };
  const CONS = { b: "б", d: "д", f: "ф", g: "г", h: "х", j: "й", k: "к", l: "л", m: "м", n: "н", p: "п", r: "р", s: "с", t: "т", v: "в", w: "в", z: "с", q: "к", x: "кс" };
  const VCYR = { a: "а", e: "э", i: "и", o: "о", u: "ү", y: "ю", "æ": "э", "ø": "ё", "å": "о" };
  const LETTER = /[a-zæøåéèêóòôüöäàá]+/gi;

  const clean = w => w.toLowerCase().replace(/[éèêóòôüöäàá]/g, c => NORM[c]);

  // --- 1. буквы -> звуки ---
  function tokenize(w) {
    const u = [], n = w.length;
    const push = (k, o, r, ex) => u.push(Object.assign({ k, o, r }, ex));
    let i = 0;
    while (i < n) {
      const c = w[i], d = w[i + 1] || "", e = w[i + 2] || "", rest = w.slice(i);
      const cons = (o, r, ex) => { push("c", o, r, ex); i += o.length; };
      if (VOW.includes(c)) {
        if (c === "e" && (d === "i" || d === "y")) { push("v", c + d, "эй", { di: 1 }); i += 2; }
        else if (c === "ø" && d === "y") { push("v", "øy", "ёй", { di: 1 }); i += 2; }
        else if (c === "a" && d === "u") { push("v", "au", "эү", { di: 1 }); i += 2; }
        else { push("v", c, VCYR[c]); i++; }
        continue;
      }
      if (rest.startsWith("skj")) cons("skj", "ш");
      else if (rest.startsWith("sj")) cons("sj", "ш");
      else if (c === "s" && d === "k" && (e === "i" || e === "y" || e === "ø")) cons("sk", "ш");
      else if (rest.startsWith("kj")) cons("kj", "щ");
      else if (i === 0 && rest.startsWith("tj")) cons("tj", "щ");
      else if (i === 0 && rest.startsWith("hj")) cons("hj", "й");
      else if (i === 0 && rest.startsWith("hv")) cons("hv", "в");
      else if (rest.startsWith("gj")) cons("gj", "й");
      else if (rest.startsWith("ng")) cons("ng", "нг");
      else if (rest.startsWith("nk")) cons("nk", "нк");
      else if (rest.startsWith("rs")) cons("rs", "ш");
      else if (rest.startsWith("rt")) cons("rt", "т");
      else if (rest.startsWith("rd")) cons("rd", "р");
      else if (rest.startsWith("rn")) cons("rn", "н");
      else if (rest.startsWith("rl")) cons("rl", "л");
      else if (rest.startsWith("ck")) cons("ck", "к", { dbl: 1 });
      else if (c === d && CONS[c]) cons(c + c, CONS[c], { dbl: 1 });
      else if (c === "k" && (d === "i" || d === "y")) cons("k", "щ");
      else if (c === "g" && (d === "i" || d === "y" || (d === "e" && e === "i") || (d === "ø" && e === "y"))) cons("g", "й");
      else if (c === "c") cons("c", (d === "e" || d === "i" || d === "y") ? "с" : "к");
      else if (c === "d" && i === n - 1 && u.length && /^[ln]$/.test(u[u.length - 1].o)) { u[u.length - 1].cl = 1; i++; } // land, kald: d молчит, но гласная остаётся краткой
      else if (CONS[c]) cons(c, CONS[c]);
      else i++; // неизвестный символ пропускаем
    }
    // окончание -ig: g не читается (viktig, hyggelig)
    const nuc = u.filter(x => x.k === "v").length;
    if (u.length >= 2 && nuc >= 2 && u[u.length - 1].o === "g" && u[u.length - 2].o === "i") u.pop();
    return u;
  }

  // --- 2. какой слог ударный (счёт с 0) ---
  function stressOf(w, n, verb) {
    if (n < 2) return 0;
    if (PH_STRESS[w]) return Math.min(PH_STRESS[w], n) - 1;
    if (verb && /ere$/.test(w) && n >= 3) return n - 2;                       // studere, parkere
    if (verb && /^(be|for)(?![iy])/.test(w)) return 1;                        // forstå, betale
    if (/tet$/.test(w) && n >= 3) return n - 1;                               // universitet
    if (/sjon$/.test(w)) return n - 1;                                         // stasjon, informasjon
    if (/eri$/.test(w) && n >= 3) return n - 1;                                // bakeri
    if (/(ør|ist)$/.test(w) && n >= 2) return n - 1;                           // frisør, turist
    return 0;
  }

  // --- 3. сборка записи «'слог.слог» ---
  function auto(w, verb) {
    const u = tokenize(w);
    const nucIdx = u.map((x, i) => x.k === "v" ? i : -1).filter(i => i >= 0);
    const n = nucIdx.length;
    if (!n) return u.map(x => x.r).join("");
    const si = stressOf(w, n, verb), sPos = nucIdx[si];
    // долгая ли ударная гласная: после неё нет согласной или одна простая согласная; иначе не помечаем
    const sv = u[sPos];
    let long = false;
    if (!sv.di && !PH_NOLEN.has(w)) {
      const after = []; for (let j = sPos + 1; j < u.length && u[j].k === "c"; j++) after.push(u[j]);
      long = after.length === 0 || (after.length === 1 && after[0].o.length === 1 && after[0].o !== "x" && !after[0].cl);
    }
    nucIdx.forEach((p, k) => {
      const x = u[p];
      if (k === si) { x.r = (x.o === "o" && long) ? "у" : x.r; if (long) x.r += "ː"; }
      else if (x.o === "o" && p === u.length - 1) x.r = "у";
    });
    // границы слогов и сборка записи
    return rebuild(u, nucIdx, si);
  }

  // чистая пересборка слогов (onset следующему, coda предыдущему)
  function rebuild(u, nucIdx, si) {
    const n = nucIdx.length, parts = Array.from({ length: n }, () => ({ on: "", v: "", co: "" }));
    nucIdx.forEach((p, k) => parts[k].v = u[p].r);
    for (let k = 0; k <= n; k++) {
      const a = k === 0 ? 0 : nucIdx[k - 1] + 1, b = k === n ? u.length : nucIdx[k];
      const cl = u.slice(a, b);
      if (!cl.length) continue;
      if (k === 0) cl.forEach(x => parts[0].on += x.r);
      else if (k === n) cl.forEach(x => parts[n - 1].co += x.r);
      else if (cl.length === 1) { if (cl[0].dbl) parts[k - 1].co += cl[0].r; else parts[k].on += cl[0].r; }
      else { parts[k - 1].co += cl[0].r; cl.slice(1).forEach(x => parts[k].on += x.r); }
    }
    return parts.map((p, k) => (n > 1 && k === si ? "'" : "") + p.on + p.v + p.co).join(".");
  }

  const cache = new Map();
  function note(raw, verb) {
    const w = clean(raw).replace(/[^a-zæøå]/g, "");
    if (!w) return "";
    const key = (verb ? "v:" : "") + w;
    if (cache.has(key)) return cache.get(key);
    const res = PH_EXC[w] !== undefined ? PH_EXC[w] : auto(w, verb);
    cache.set(key, res);
    return res;
  }

  // запись -> слоги [{t, s}]
  const parse = nt => nt.split(".").map(s => s.startsWith("'") ? { t: s.slice(1), s: true } : { t: s, s: false });

  // фраза -> [{w, nt}] (артикль перед единственным словом и «å» перед глаголом не транскрибируем)
  function tokens(text) {
    let ws = (String(text).match(LETTER) || []);
    let verb = false;
    if (ws.length === 2 && /^(en|ei|et)$/i.test(ws[0])) ws = ws.slice(1);
    else if (ws.length === 2 && /^å$/i.test(ws[0])) { ws = ws.slice(1); verb = true; }
    const out = [];
    ws.forEach((w, i) => {
      const isVerb = verb || (i > 0 && /^å$/i.test(ws[i - 1]));
      out.push({ w, nt: note(w, isVerb) });
    });
    return out;
  }

  const esc2 = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function html(text) {
    const t = tokens(text); if (!t.length) return "";
    return "[" + t.map(x => {
      const sy = parse(x.nt);
      return sy.length === 1 ? esc2(sy[0].t) : sy.map(s => s.s ? `<b class="st">${esc2(s.t)}</b>` : esc2(s.t)).join('<i class="dot">·</i>');
    }).join(" ") + "]";
  }
  const plain = text => tokens(text).map(x => x.nt.replace(/'/g, "").replace(/\./g, "")).join(" ");
  return { note, parse, tokens, html, plain, tokenize, stressOf };
})();

// Строка для показа под словом. Пустая, если транскрипция выключена в «Настройках».
function phonLine(text, force) {
  if (!force && typeof S !== "undefined" && S.set && S.set.phon === false) return "";
  const h = PH.html(text);
  return h ? `<div class="phon" title="Приблизительная транскрипция">${h}</div>` : "";
}
// Кнопка «[ ]» для примеров: по нажатию показывает транскрипцию под строкой (обработчик общий, см. view-phon.js)
const phToggle = text => `<button class="ib sm phb" data-ph="${esc(text)}" aria-label="Транскрипция">[ ]</button>`;
