// Перенесено из старого сайта (checker.js) почти без изменений: мягкая проверка короткого текста.
// Данные передаются через initChecker(), а не через глобальные переменные.
/* eslint-disable */
let allWords = () => [], WORDS, STORIES, DIALOGS, SENTENCES, BUILD, MYDAY_PARTS, isFem = () => false;
export function initChecker(d) {
  const w = d.words || [];
  if (d.isFem) isFem = d.isFem;
  allWords = () => w; WORDS = w; STORIES = d.stories; DIALOGS = d.dialogs; SENTENCES = d.sentences; BUILD = d.build; MYDAY_PARTS = d.myday;
}
// ===== checker.js: мягкая проверка короткого текста («Мой день на норвежском») =====
// Это НЕ полноценный грамматический анализатор. Он ищет только типичные ошибки учеников по понятным признакам
// и всегда говорит «возможно»: смысл важнее правильности. Ничего не списывает и не штрафует.
// Результат: CHK.check(text) -> { sents: [{ raw, hints: [{ id, found, better, why, rule }] }], unknown: [{ w, sug }], words, hintCount }
// Чтобы добавить правило: допиши детектор в DETECTORS (получает { tk, lw, cur, raw }, возвращает подсказки).
export const CHK = (() => {
  const SUBJ = new Set(["jeg", "du", "han", "hun", "vi", "dere", "de", "man", "det", "den"]);
  const SUBJ_P = new Set(["jeg", "du", "han", "hun", "vi", "dere", "de"]);
  const MODALS = new Set(["kan", "vil", "skal", "må", "bør", "kunne", "ville", "skulle", "måtte"]);
  const ADV = new Set(["ikke", "alltid", "aldri", "ofte", "også", "bare", "nå", "jo", "vel", "nok", "kanskje", "snart", "gjerne", "sikkert", "egentlig", "virkelig", "veldig"]);
  const SUBORD = new Set(["at", "fordi", "som", "hvis", "når", "mens", "siden", "da", "om", "før", "dersom", "hvor", "hva", "hvem", "hvorfor", "hvordan", "hvilken", "hvilket", "slik", "enn", "så"]);
  const FRONT = [["i", "dag"], ["i", "går"], ["i", "morgen"], ["i", "kveld"], ["i", "natt"], ["i", "helgen"], ["i", "fjor"], ["om", "morgenen"], ["om", "kvelden"], ["om", "ettermiddagen"], ["om", "dagen"], ["hver", "dag"], ["noen", "ganger"], ["forrige", "uke"], ["denne", "uken"], ["nå"], ["først"], ["etterpå"], ["senere"], ["snart"], ["ofte"], ["vanligvis"]];
  const LIKE = new Set(["liker", "elsker", "hater", "begynner", "prøver", "glemmer", "pleier", "slutter", "orker", "likte", "begynte", "prøvde", "glemte", "pleide", "sluttet"]);
  const NUM2 = new Set(["to", "tre", "fire", "fem", "seks", "sju", "syv", "åtte", "ni", "ti", "elleve", "tolv", "mange", "flere"]);
  const NUMWORD = /^(\d+|en|to|tre|fire|fem|seks|sju|syv|åtte|ni|ti|elleve|tolv|tretten|fjorten|femten|seksten|sytten|atten|nitten|hundre|(tjue|tretti|førti|femti|seksti|sytti|åtti|nitti)(en|to|tre|fire|fem|seks|sju|syv|åtte|ni)?)$/;
  const CITIES = new Set(["oslo", "bergen", "trondheim", "tromsø", "stavanger", "kristiansand", "drammen", "bodø", "norge", "sverige", "danmark", "finland", "ukraina", "polen", "tyskland", "england", "frankrike", "spania", "italia", "russland"]);
  const NOCAP = new Set(["norsk", "engelsk", "russisk", "ukrainsk", "svensk", "dansk", "tysk", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag", "januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"]);
  const FIN = new Set(["har", "er", "var", "hadde", "blir", "ble", "får", "fikk", "ser", "hører", "lar", "så", "hørte", "lot", "la", "gjør", "gikk", "går"]);
  const IRR_PRES = { "være": "er", "vite": "vet", "gjøre": "gjør", "si": "sier", "spørre": "spør" };
  const COORD = new Set(["og", "men", "eller", "for", "så"]);
  const DOUBT = new Set(["kompromiss"]); // слова, где данные словаря и нормы расходятся: не ругаем
  const SAME_PL = new Set(["ting", "eldre", "ansatte", "voksne", "unge"]);
  const IRR_PL = { mann: "menn", bok: "bøker", fot: "føtter", bror: "brødre", "hånd": "hender", mor: "mødre", tann: "tenner", datter: "døtre", natt: "netter", "tå": "tær" };
  const POSS = { min: "min", mi: "min", mitt: "min", mine: "min", din: "din", di: "din", ditt: "din", dine: "din", sin: "sin", si: "sin", sitt: "sin", sine: "sin" };
  const POSS_FORMS = { min: { en: "min", ei: "mi", et: "mitt" }, din: { en: "din", ei: "di", et: "ditt" }, sin: { en: "sin", ei: "si", et: "sitt" } };
  // служебные и неправильные формы, которые считаем «знакомыми»
  const CLOSED = new Set(("jeg du han hun det den vi dere de meg deg ham henne oss dem min mi mitt mine din di ditt dine sin si sitt sine hans hennes vår vårt våre deres er var har hadde kan kunne vil ville skal skulle må måtte bør blir ble blitt ikke og men eller så at som hvis når da mens fordi om i på til fra med av for over under ved etter før mot uten hos mellom gjennom en ei et her der hva hvem hvor hvordan hvorfor hvilken ja nei takk litt mye lite mange noen noe alle alt veldig også bare ofte alltid aldri nå snart senere først etterpå dag går morgen kveld natt uke helg i dag god bra dårlig stor liten ny gammel").split(" "));

  // стоит ли перед позицией i конечный глагол (значит, порядок «глагол – подлежащее» или это объект, а не подлежащее)
  const afterVerb = (lw, i) => i > 0 && (MODALS.has(lw[i - 1]) || FIN.has(lw[i - 1]) || (PRES && PRES.has(lw[i - 1])));
  let ready = false, VERBS, NOUNS, PRES, INF2PRES, KF;
  function build() {
    if (ready) return; ready = true;
    VERBS = new Set(); NOUNS = new Map(); PRES = new Map(); INF2PRES = new Map(); KF = new Set();
    const words = (typeof allWords === "function") ? allWords() : [];
    words.forEach(w => {
      const no = String(w.no).toLowerCase();
      if (no.startsWith("å ")) { const v = no.slice(2).split(/[ \/]/)[0]; if (v) VERBS.add(v); }
      else if (/^(en|ei|et) /.test(no)) {
        const g = no.slice(0, 2), rest = no.slice(3).split(" ")[0].replace(/[,;]/g, "");
        String(rest).split("/").forEach(n => { if (!n) return; if (!NOUNS.has(n)) NOUNS.set(n, new Set()); NOUNS.get(n).add(g); });
      }
    });
    VERBS.forEach(v => { if (v.endsWith("s")) return; /* trives, synes: форма не меняется */ const p = IRR_PRES[v] || (v + "r"); if (!NOUNS.has(p) && !PRES.has(p)) PRES.set(p, v); if (!INF2PRES.has(v)) INF2PRES.set(v, p); });
    // знакомые формы: все латинские слова из базы, примеров, историй, диалогов и тем «Моего дня»
    const sources = [typeof WORDS !== "undefined" ? WORDS : null, typeof STORIES !== "undefined" ? STORIES : null, typeof DIALOGS !== "undefined" ? DIALOGS : null,
      typeof SENTENCES !== "undefined" ? SENTENCES : null, typeof BUILD !== "undefined" ? BUILD : null, typeof MYDAY_PARTS !== "undefined" ? MYDAY_PARTS : null];
    sources.forEach(src => { if (!src) return; try { (JSON.stringify(src).match(WORD_RE) || []).forEach(t => KF.add(t.toLowerCase())); } catch (e) {} });
  }
  const WORD_RE = /[A-Za-zÆØÅæøåéèêóòôüöäÀ-ÿ]+(?:-[A-Za-zÆØÅæøå]+)*/g;
  const TOK_RE = /[A-Za-zÆØÅæøåéèêóòôüöäÀ-ÿ0-9]+(?:-[A-Za-zÆØÅæøå0-9]+)*/g;

  const splitSent = t => (String(t).match(/[^.!?\n]+[.!?]*/g) || []).map(s => s.trim()).filter(s => /[A-Za-zÆØÅæøå]/.test(s));
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const mk = (cur, end) => cap(cur.join(" ")) + (end || ".");
  const hint = (id, raw, better, why, rule) => ({ id, found: raw, better, why, rule: rule || null });

  // --- детекторы ---
  const DETECTORS = [
    // 1. порядок слов после «I dag», «nå»…: глагол должен быть вторым
    ({ lw, cur, raw, end }) => {
      for (const f of FRONT) {
        if (!f.every((w, k) => lw[k] === w)) continue;
        const L = f.length, S = lw[L];
        if (!S || !SUBJ.has(S) || lw.length <= L + 1) return [];
        let iv = L + 1; while (iv < lw.length && ADV.has(lw[iv])) iv++;
        let better = null;
        if (iv < lw.length) { const out = cur.slice(0, L).concat([cur[iv], cur[L]], cur.slice(L + 1, iv), cur.slice(iv + 1)); better = mk(out, end); }
        return [hint("v2", raw, better, "Глагол должен быть вторым элементом: после «" + f.join(" ") + "» сразу глагол, потом подлежащее.", "v2")];
      }
      return [];
    },
    // 2. «Jeg ikke liker» -> «Jeg liker ikke» (только в главном предложении)
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 2 < lw.length; i++) {
        if (!SUBJ_P.has(lw[i]) || lw[i + 1] !== "ikke") continue;
        if (lw.slice(0, i).some(w => SUBORD.has(w)) || afterVerb(lw, i) || !(i === 0 || COORD.has(lw[i - 1]))) continue;
        let better = null;
        if (!ADV.has(lw[i + 2])) better = mk(cur.slice(0, i + 1).concat([cur[i + 2], "ikke"], cur.slice(i + 3)), end);
        return [hint("neg", raw, better, "В главном предложении «ikke» стоит сразу после глагола.", "neg")];
      }
      return [];
    },
    // 3. «Jeg vil å spise» -> «Jeg vil spise»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 2 < lw.length; i++) if (MODALS.has(lw[i]) && lw[i + 1] === "å") return [hint("modal-aa", raw, mk(cur.slice(0, i + 1).concat(cur.slice(i + 2)), end), "После kan, vil, skal, må «å» не нужно.", "inf")];
      return [];
    },
    // 4. «Jeg liker lese» -> «Jeg liker å lese»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 1 < lw.length; i++) if (LIKE.has(lw[i]) && VERBS.has(lw[i + 1]) && !NOUNS.has(lw[i + 1]) && !PRES.has(lw[i + 1])) return [hint("no-aa", raw, mk(cur.slice(0, i + 1).concat(["å"], cur.slice(i + 1)), end), "После «" + lw[i] + "» перед глаголом нужен «å».", "inf")];
      return [];
    },
    // 5. «Jeg kan spiser» -> «Jeg kan spise»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 1 < lw.length; i++) if (MODALS.has(lw[i]) && PRES.has(lw[i + 1]) && !NOUNS.has(lw[i + 1]) && !MODALS.has(lw[i + 1])) { const o = cur.slice(); o[i + 1] = PRES.get(lw[i + 1]); return [hint("modal-pres", raw, mk(o, end), "После модального глагола второй глагол стоит в инфинитиве, без -r.", "modal")]; }
      return [];
    },
    // 6. «Jeg spise» -> «Jeg spiser»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 1 < lw.length; i++) {
        const v = lw[i + 1];
        if (SUBJ_P.has(lw[i]) && !afterVerb(lw, i) && VERBS.has(v) && !NOUNS.has(v) && !PRES.has(v) && !["la", "for", "er", "si"].includes(v) && INF2PRES.has(v)) { const o = cur.slice(); o[i + 1] = INF2PRES.get(v); return [hint("verb-form", raw, mk(o, end), "После «" + lw[i] + "» глагол стоит в форме настоящего времени (" + INF2PRES.get(v) + "), а не в инфинитиве.", "vpres")]; }
      }
      return [];
    },
    // 7. род артикля: «et bil» -> «en bil»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 1 < lw.length; i++) {
        if (!["en", "ei", "et"].includes(lw[i])) continue;
        let j = i + 1;
        if (!NOUNS.has(lw[j]) && lw[j + 1] && NOUNS.has(lw[j + 1]) && !VERBS.has(lw[j]) ) j = i + 2;
        const G = NOUNS.get(lw[j]); if (!G || DOUBT.has(lw[j])) continue;
        if (G.has(lw[i]) || (lw[i] !== "et" && G.has("ei")) || (lw[i] === "ei" && G.has("en"))) continue;
        // женский род (в словаре записан с en): ei и en верны, et — нет
        if (lw[i] === "et" && isFem("en " + lw[j])) { const o = cur.slice(); o[i] = "ei"; return [hint("gender", raw, mk(o, end), "«" + lw[j] + "» — женского рода: «ei " + lw[j] + "» или «en " + lw[j] + "», но не «et».", "art")]; }
        if (lw[i] === "et" && G.size === 1 && G.has("et")) continue;
        const fix = G.has("et") && !G.has("en") && !G.has("ei") ? "et" : "en";
        const o = cur.slice(); o[i] = fix;
        return [hint("gender", raw, mk(o, end), "Слово «" + lw[j] + "» — " + [...G].join("/") + "-слово, поэтому артикль «" + fix + "».", "art")];
      }
      return [];
    },
    // 8. притяжательное и род: «mitt bil» -> «min bil»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 1 < lw.length; i++) {
        const fam = POSS[lw[i]]; if (!fam) continue;
        let j = i + 1; if (!NOUNS.has(lw[j]) && lw[j + 1] && NOUNS.has(lw[j + 1]) && !VERBS.has(lw[j])) j = i + 2;
        const G = NOUNS.get(lw[j]); if (!G) continue;
        const allowed = new Set(); if (G.has("en")) allowed.add(POSS_FORMS[fam].en); if (G.has("ei")) { allowed.add(POSS_FORMS[fam].ei); allowed.add(POSS_FORMS[fam].en); } if (G.has("et")) { allowed.add(POSS_FORMS[fam].et); allowed.add(fam === "min" ? "mine" : fam === "din" ? "dine" : "sine"); }
        if (allowed.has(lw[i])) continue;
        const fix = G.has("en") ? POSS_FORMS[fam].en : G.has("ei") ? POSS_FORMS[fam].ei : POSS_FORMS[fam].et;
        const o = cur.slice(); o[i] = fix;
        return [hint("poss", raw, mk(o, end), "Слово «" + lw[j] + "» — " + [...G].join("/") + "-слово, поэтому «" + fix + "».", fam === "sin" ? "sin" : "poss")];
      }
      return [];
    },
    // 9. «på Oslo» -> «i Oslo»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 1 < lw.length; i++) if (lw[i] === "på" && CITIES.has(lw[i + 1])) { const o = cur.slice(); o[i] = "i"; return [hint("prep", raw, mk(o, end), "Города и страны — с «i»: i " + cur[i + 1] + ".", "prep")]; }
      return [];
    },
    // 10. «Jeg har 20 år» -> «Jeg er 20 år gammel»
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 2 < lw.length; i++) if (lw[i] === "har" && NUMWORD.test(lw[i + 1]) && lw[i + 2] === "år") {
        const o = cur.slice(); o[i] = "er"; if (lw[i + 3] !== "gammel") o.splice(i + 3, 0, "gammel");
        return [hint("age", raw, mk(o, end), "Возраст: «Jeg er 20 år gammel», а не «har».", null)];
      }
      return [];
    },
    // 11. «i går» + «har …» -> прошедшее простое
    ({ lw, raw }) => {
      const t = lw.join(" ");
      if (/\b(i går|i fjor|forrige uke|i forrige uke)\b/.test(t) && lw.includes("har") && !lw.includes("ikke har")) return [hint("past", raw, null, "С точным временем в прошлом («i går», «i fjor») обычно нужен простой прошедший (spiste), а не «har + причастие».", "past")];
      return [];
    },
    // 12. «to bil» -> форма множественного числа
    ({ lw, cur, raw, end }) => {
      for (let i = 0; i + 1 < lw.length; i++) {
        const G = NOUNS.get(lw[i + 1]);
        if (NUM2.has(lw[i]) && G && !G.has("et") && !SAME_PL.has(lw[i + 1]) && !(lw[i + 2] && NOUNS.has(lw[i + 2]))) {
          const n = lw[i + 1]; let pl = IRR_PL[n] || (/(er|el|en)$/.test(n) ? null : n.endsWith("e") ? n + "r" : n + "er");
          const better = pl ? mk(cur.slice(0, i + 1).concat([pl], cur.slice(i + 2)), end) : null;
          return [hint("plural", raw, better, "После «" + lw[i] + "» слово обычно во множественном числе: проверь форму «" + n + "».", "plur")];
        }
      }
      return [];
    },
    // 13. заглавные буквы: «Jeg» посреди предложения, «Norsk», «mandag»…
    ({ tk, lw, cur, raw, end }) => {
      for (let i = 1; i < tk.length; i++) {
        if (tk[i] !== lw[i] && (NOCAP.has(lw[i]) || tk[i] === "Jeg")) return [hint("caps", raw, mk(cur, end), "«" + tk[i] + "» посреди предложения пишется с маленькой буквы: " + lw[i] + ".", null)];
      }
      return [];
    }
  ];

  const lev = (a, b) => {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const m = []; for (let i = 0; i <= a.length; i++) { m[i] = [i]; } for (let j = 1; j <= b.length; j++) m[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  };
  const SUF = ["ene", "ere", "est", "ste", "er", "en", "et", "ne", "te", "de", "a", "e", "r", "t", "s"];
  function known(w) {
    if (CLOSED.has(w) || KF.has(w) || /^\d+$/.test(w) || w.length < 2) return true;
    for (const s of SUF) if (w.endsWith(s) && w.length > s.length + 1) { const st = w.slice(0, -s.length); if (KF.has(st) || KF.has(st + "e") || KF.has(st + "a") || KF.has(st + "t")) return true; }
    return false;
  }
  function suggest(w) {
    if (w.length < 4) return null;
    const maxd = w.length >= 7 ? 2 : 1; let best = null, bd = 9;
    for (const k of KF) { if (k[0] !== w[0] && k[1] !== w[1]) continue; const d = lev(w, k); if (d < bd && d <= maxd && d > 0) { bd = d; best = k; } }
    return best;
  }

  function check(text) {
    build();
    const res = { sents: [], unknown: [], words: 0, hintCount: 0 }, seen = new Set();
    splitSent(text).forEach(raw => {
      const tk = raw.match(TOK_RE) || [], lw = tk.map(t => t.toLowerCase()), endM = raw.match(/[.!?]+$/), end = endM ? endM[0] : ".";
      const cur = tk.map((t, i) => (i > 0 && t[0] !== t[0].toLowerCase() && !NOCAP.has(lw[i]) && lw[i] !== "jeg") ? t : lw[i]);
      res.words += tk.filter(t => /[A-Za-zÆØÅæøå]/.test(t)).length;
      let hints = [];
      DETECTORS.forEach(d => { try { hints = hints.concat(d({ tk, lw, cur, raw, end }) || []); } catch (e) {} });
      res.hintCount += hints.length;
      res.sents.push({ raw, hints });
      tk.forEach((t, i) => {
        const w = lw[i];
        if (i > 0 && t[0] !== t[0].toLowerCase()) return;          // имена собственные
        if (seen.has(w) || !/^[a-zæøåéèêóòôüöäà-]+$/.test(w) || known(w)) return;
        seen.add(w); res.unknown.push({ w, sug: suggest(w) });
      });
    });
    res.unknown = res.unknown.slice(0, 8);
    return res;
  }
  return { check, build, sets: () => ({ VERBS, NOUNS, PRES, KF }), known, suggest };
})();
