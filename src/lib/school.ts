// Школьная проверка (Prøve): задания как в школьных тестах A1 — свои тексты, по тому же образцу.
// Количество и форма существительных, определённая форма, семья, hans/hennes, min/mi/mitt/mine, вопросы, цены.
import { norm } from './check';
import { pickN, shuffle, type Ex } from './exercises';

type Gen = 'en' | 'ei' | 'et';
type Noun = {
  g: Gen;
  sg: string; // без артикля
  def: string; // определённая форма (ед.)
  defAlt?: string; // вторая допустимая (ei-слова: -a / -en)
  pl: string; // неопределённая форма (мн.)
  defPl: string;
  pic: string;
  ru: string;
};

const FOOD: Noun[] = [
  { g: 'en', sg: 'tomat', def: 'tomaten', pl: 'tomater', defPl: 'tomatene', pic: '🍅', ru: 'помидор' },
  { g: 'en', sg: 'banan', def: 'bananen', pl: 'bananer', defPl: 'bananene', pic: '🍌', ru: 'банан' },
  { g: 'et', sg: 'eple', def: 'eplet', pl: 'epler', defPl: 'eplene', pic: '🍎', ru: 'яблоко' },
  { g: 'en', sg: 'potet', def: 'poteten', pl: 'poteter', defPl: 'potetene', pic: '🥔', ru: 'картофелина' },
  { g: 'en', sg: 'vannmelon', def: 'vannmelonen', pl: 'vannmeloner', defPl: 'vannmelonene', pic: '🍉', ru: 'арбуз' },
  { g: 'et', sg: 'egg', def: 'egget', pl: 'egg', defPl: 'eggene', pic: '🥚', ru: 'яйцо' },
  { g: 'en', sg: 'kylling', def: 'kyllingen', pl: 'kyllinger', defPl: 'kyllingene', pic: '🍗', ru: 'курица' },
  { g: 'en', sg: 'sjokolade', def: 'sjokoladen', pl: 'sjokolader', defPl: 'sjokoladene', pic: '🍫', ru: 'шоколад' },
  { g: 'en', sg: 'pære', def: 'pæren', pl: 'pærer', defPl: 'pærene', pic: '🍐', ru: 'груша' },
  { g: 'et', sg: 'brød', def: 'brødet', pl: 'brød', defPl: 'brødene', pic: '🍞', ru: 'хлеб' },
  { g: 'en', sg: 'ost', def: 'osten', pl: 'oster', defPl: 'ostene', pic: '🧀', ru: 'сыр' },
  { g: 'en', sg: 'appelsin', def: 'appelsinen', pl: 'appelsiner', defPl: 'appelsinene', pic: '🍊', ru: 'апельсин' },
  { g: 'en', sg: 'agurk', def: 'agurken', pl: 'agurker', defPl: 'agurkene', pic: '🥒', ru: 'огурец' },
  { g: 'en', sg: 'gulrot', def: 'gulroten', pl: 'gulrøtter', defPl: 'gulrøttene', pic: '🥕', ru: 'морковь' },
  { g: 'en', sg: 'is', def: 'isen', pl: 'is', defPl: 'isene', pic: '🍦', ru: 'мороженое' },
  { g: 'ei', sg: 'handlevogn', def: 'handlevogna', defAlt: 'handlevogen', pl: 'handlevogner', defPl: 'handlevognene', pic: '🛒', ru: 'тележка' },
];

const FAMILY: Noun[] = [
  { g: 'en', sg: 'bror', def: 'broren', pl: 'brødre', defPl: 'brødrene', pic: '👦', ru: 'брат' },
  { g: 'ei', sg: 'søster', def: 'søstera', defAlt: 'søsteren', pl: 'søstre', defPl: 'søstrene', pic: '👧', ru: 'сестра' },
  { g: 'en', sg: 'sønn', def: 'sønnen', pl: 'sønner', defPl: 'sønnene', pic: '👦', ru: 'сын' },
  { g: 'ei', sg: 'datter', def: 'dattera', defAlt: 'datteren', pl: 'døtre', defPl: 'døtrene', pic: '👧', ru: 'дочь' },
  { g: 'en', sg: 'mann', def: 'mannen', pl: 'menn', defPl: 'mennene', pic: '👨', ru: 'муж / мужчина' },
  { g: 'ei', sg: 'kone', def: 'kona', defAlt: 'konen', pl: 'koner', defPl: 'konene', pic: '👩', ru: 'жена' },
  { g: 'en', sg: 'far', def: 'faren', pl: 'fedre', defPl: 'fedrene', pic: '👨', ru: 'отец' },
  { g: 'ei', sg: 'mor', def: 'mora', defAlt: 'moren', pl: 'mødre', defPl: 'mødrene', pic: '👩', ru: 'мать' },
  { g: 'en', sg: 'venn', def: 'vennen', pl: 'venner', defPl: 'vennene', pic: '🧑', ru: 'друг' },
  { g: 'et', sg: 'barn', def: 'barnet', pl: 'barn', defPl: 'barna', pic: '🧒', ru: 'ребёнок' },
];

const NUM = ['', '', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti'];

type Person = { name: string; pic: string; she: boolean };
const PEOPLE: Person[] = [
  { name: 'Halina', pic: '👩', she: true },
  { name: 'Mali', pic: '👩🏻', she: true },
  { name: 'Anne', pic: '👩🏼', she: true },
  { name: 'Safia', pic: '👩🏽', she: true },
  { name: 'Ali', pic: '👨🏿', she: false },
  { name: 'Kåre', pic: '👨🏼', she: false },
  { name: 'Farid', pic: '🧔', she: false },
  { name: 'Jan', pic: '👨', she: false },
];
const NAMES = ['Pavel', 'Fadumo', 'Isak', 'Simon', 'Daria', 'Ole', 'Pål', 'Linn', 'Ina', 'Vera', 'Jan', 'Anne', 'Tor', 'Mira'];

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const defs = (n: Noun) => [n.def, ...(n.defAlt ? [n.defAlt] : [])];
const article = (n: Noun) => `${n.g} ${n.sg}`;

function typed(prompt: string, q: string, a: string, extra: Partial<Ex> = {}): Ex {
  return { kind: 'type', prompt, q, a, tag: 'school', typo: false, ...extra };
}

// ---------- 1. Сколько? ----------
export function countSet(n = 8): Ex[] {
  return pickN(FOOD, n).map(f => {
    const k = Math.random() < 0.35 ? 1 : 2 + Math.floor(Math.random() * 9);
    const a = k === 1 ? `${f.g} ${f.sg}` : `${NUM[k]} ${f.pl}`;
    return typed(
      'Сколько? Напиши число и слово (для одного — с en / ei / et)',
      '',
      a,
      {
        pic: Array(k).fill(f.pic).join(' '),
        sub: `${f.ru}: ${article(f)}`,
        exp: k === 1 ? `Один предмет — ${article(f)}.` : `${NUM[k]} — число, после него слово во множественном числе: ${f.pl}.`,
      },
    );
  });
}

// ---------- 2. Определённая форма ----------
export function definiteSet(n = 8): Ex[] {
  return pickN(FOOD, n).map((f, i) => {
    const p = PEOPLE[i % PEOPLE.length];
    const pron = p.she ? 'Hun' : 'Han';
    const tail = ['legger ___ i kurven.', 'tar ___ med hjem.', 'setter ___ på bordet.'][i % 3];
    const verb = ['kjøper', 'ser', 'vil ha'][i % 3];
    return typed(
      'Впиши слово в определённой форме (bestemt form)',
      `${p.name} ${verb} ${f.g} ${f.sg}. ${pron} ${tail}`,
      f.def,
      {
        alts: f.defAlt ? [f.defAlt] : [],
        pic: f.pic,
        exp: `Определённая форма: ${f.g === 'en' ? 'en → -en' : f.g === 'ei' ? 'ei → -a (или -en)' : 'et → -et'}. ${article(f)} → ${f.def}.`,
      },
    );
  });
}

// ---------- 3. Семья ----------
export function familySet(n = 8): Ex[] {
  const out: Ex[] = [];
  const pool = shuffle(FAMILY);
  for (let i = 0; out.length < n; i++) {
    const many = i % 2 === 1;
    // во мн. числе только дети, братья/сёстры, друзья (не «три мамы»)
    const f = many ? pool.filter(x => !['far', 'mor', 'mann', 'kone'].includes(x.sg))[Math.floor(i / 2) % 6] : pool[i % pool.length];
    const p = PEOPLE[(i * 3) % PEOPLE.length];
    const num = 2 + (i % 3);
    const names = pickN(NAMES, 2).join(' og ');
    if (!many) {
      out.push(
        typed('Впиши слово в нужной форме', `${p.name} har ${f.g} ___. ___ til ${p.name} heter ${names.split(' og ')[0]}.`, `${f.sg}, ${f.def}`, {
          pic: `${p.pic} ${f.pic}`,
          sub: 'Напиши два слова через запятую: сначала «один человек», потом «этот человек» (определённая форма).',
          judge: v => {
            const [x = '', y = ''] = v.split(/[,;/]+/).map(s => norm(s));
            const okX = x === norm(f.sg);
            const okY = defs(f).map(norm).includes(y);
            if (okX && okY) return { ok: true };
            return { ok: false, note: okX ? 'Второе слово — определённая форма.' : okY ? 'Первое слово — просто слово без артикля.' : undefined };
          },
          exp: `${f.g} ${f.sg} → ${f.def}. ${f.g === 'ei' ? 'Слова женского рода: -a или -en.' : ''}`,
        }),
      );
    } else {
      out.push(
        typed('Впиши слово во множественном числе', `${p.name} har ${NUM[num]} ___. ___ til ${p.name} bor i Thailand.`, `${f.pl}, ${f.defPl}`, {
          pic: `${p.pic} ${Array(num).fill(f.pic).join('')}`,
          sub: 'Два слова через запятую: «несколько» и «эти» (определённая форма мн. числа).',
          judge: v => {
            const [x = '', y = ''] = v.split(/[,;/]+/).map(s => norm(s));
            const okX = x === norm(f.pl);
            const okY = y === norm(f.defPl);
            if (okX && okY) return { ok: true };
            return { ok: false, note: okX ? 'Второе слово — определённая форма мн. числа (-ene / -a).' : okY ? 'Первое слово — неопределённое мн. число.' : undefined };
          },
          exp: `Мн. число: ${f.pl}, определённое: ${f.defPl}.`,
        }),
      );
    }
  }
  return out;
}

// ---------- 4. hans / hennes ----------
const REL: [Gen, string, string, string][] = [
  ['en', 'mann', 'mannen', 'en mann'],
  ['ei', 'kone', 'kona', 'ei kone'],
  ['en', 'sønn', 'sønnen', 'en sønn'],
  ['ei', 'datter', 'dattera', 'ei datter'],
  ['en', 'bror', 'broren', 'en bror'],
  ['ei', 'søster', 'søstera', 'ei søster'],
  ['et', 'barnebarn', 'barnebarnet', 'et barnebarn'],
  ['en', 'venn', 'vennen', 'en venn'],
];

export function hansSet(n = 8): Ex[] {
  return Array.from({ length: n }, () => {
    const p = PEOPLE[Math.floor(Math.random() * PEOPLE.length)];
    let r = REL[Math.floor(Math.random() * REL.length)];
    // муж у женщины, жена у мужчины — как в школьном тесте
    if (r[1] === 'mann' && !p.she) r = REL[1];
    if (r[1] === 'kone' && p.she) r = REL[0];
    const name = pickN(NAMES.filter(x => x !== p.name), 1)[0];
    const a = p.she ? 'hennes' : 'hans';
    return typed('Впиши: hans (его) или hennes (её)', `${p.name} har ${r[3]}. ${cap(r[2])} ___ heter ${name}.`, a, {
      pic: p.pic,
      exp: `${p.name} — ${p.she ? 'женщина → hennes (её)' : 'мужчина → hans (его)'}. Слово после существительного не меняется: hans / hennes всегда одинаковы.`,
    });
  });
}

// ---------- 5. min / mi / mitt / mine, din / di / ditt / dine ----------
type PN = { def: string; g: Gen | 'pl'; ru: string };
const POSS_NOUNS: PN[] = [
  { def: 'navnet', g: 'et', ru: 'имя' },
  { def: 'morsmålet', g: 'et', ru: 'родной язык' },
  { def: 'barnet', g: 'et', ru: 'ребёнок' },
  { def: 'mannen', g: 'en', ru: 'муж' },
  { def: 'faren', g: 'en', ru: 'отец' },
  { def: 'broren', g: 'en', ru: 'брат' },
  { def: 'sønnen', g: 'en', ru: 'сын' },
  { def: 'kona', g: 'ei', ru: 'жена' },
  { def: 'dattera', g: 'ei', ru: 'дочь' },
  { def: 'mora', g: 'ei', ru: 'мать' },
  { def: 'søstera', g: 'ei', ru: 'сестра' },
  { def: 'sønnene', g: 'pl', ru: 'сыновья' },
  { def: 'døtrene', g: 'pl', ru: 'дочери' },
  { def: 'søsknene', g: 'pl', ru: 'братья и сёстры' },
  { def: 'brødrene', g: 'pl', ru: 'братья' },
];
const FORMS = { mine: { en: 'min', ei: 'mi', et: 'mitt', pl: 'mine' }, yours: { en: 'din', ei: 'di', et: 'ditt', pl: 'dine' } };
const TXT: Record<string, string> = {
  navnet: 'er', morsmålet: 'er', barnet: 'heter Isak', mannen: 'heter Pavel', faren: 'bor i Thailand', broren: 'bor i Oslo', sønnen: 'heter Simon',
  kona: 'heter Anne', dattera: 'heter Vera', mora: 'bor i Thailand', søstera: 'jobber i butikk', sønnene: 'heter Ole og Pål',
  døtrene: 'heter Linn og Ina', søsknene: 'bor i Thailand', brødrene: 'bor i Tyrkia',
};

export function possSet(n = 10): Ex[] {
  return pickN(POSS_NOUNS, n).map((w, i) => {
    const who = i % 2 === 0 ? 'mine' : 'yours';
    const right = FORMS[who][w.g];
    const alt = w.g === 'ei' ? [FORMS[who].en] : []; // «kona mi» и «kona min» — оба верно
    const speaker = who === 'mine' ? ['Halina', 'Kåre', 'Mali'][i % 3] + ' sier' : ['Farid', 'Ali', 'Halina'][i % 3] + ' spør';
    const line =
      who === 'mine'
        ? w.def === 'navnet' ? `Navnet ___ er ${speaker.startsWith('Kåre') ? 'Kåre' : 'Halina'}.` : w.def === 'morsmålet' ? 'Morsmålet ___ er thai.' : `${cap(w.def)} ___ ${TXT[w.def]}.`
        : w.def === 'navnet' ? 'Hva er navnet ___?' : w.def === 'morsmålet' ? 'Hva er morsmålet ___?' : `Hvor bor ${w.def} ___?`;
    return typed('Впиши: min / mi / mitt / mine или din / di / ditt / dine', `${speaker}: «${line}»`, right, {
      alts: alt,
      sub: who === 'mine' ? 'Говорит человек про СВОЁ → min / mi / mitt / mine.' : 'Спрашивают про ЧУЖОЕ («твой») → din / di / ditt / dine.',
      exp:
        w.g === 'pl'
          ? `${w.def} — мн. число (-ene), поэтому ${right}.`
          : `${w.def} — слово рода «${w.g}» → ${right}.${w.g === 'ei' ? ' У слов женского рода можно и «' + FORMS[who].en + '».' : ''}`,
    });
  });
}

// ---------- 6. Вопросы к ответу ----------
type Q = { says: string; qs: string[]; hint: string; pic: string };
const QUESTIONS: Q[] = [
  { says: 'Kona mi heter Fadumo.', qs: ['Hva heter kona di', 'Hva heter kona din', 'Hva er navnet på kona di'], hint: 'Hva heter … + kona di (у слов женского рода: di).', pic: '👨🏿' },
  { says: 'Jeg har tre barn.', qs: ['Hvor mange barn har du'], hint: 'Hvor mange + слово + глагол har + du. Глагол — на 2-м месте после «Hvor mange barn».', pic: '👨🏿' },
  { says: 'Jeg har to sønner.', qs: ['Hvor mange sønner har du'], hint: 'После «Hvor mange» нужно слово (sønner), а потом har du.', pic: '👨🏿' },
  { says: 'Dattera mi heter Safia.', qs: ['Hva heter dattera di', 'Hva er navnet på dattera di', 'Hva er navnet til dattera di'], hint: 'Hva heter dattera di? / Hva er navnet på dattera di? («på», а не пропуск).', pic: '👨🏿' },
  { says: 'Safia er 19 år.', qs: ['Hvor gammel er Safia'], hint: 'Hvor gammel + er + имя.', pic: '👩🏽' },
  { says: 'Jeg har sju søsken.', qs: ['Hvor mange søsken har du', 'Har du søsken', 'Har du mange søsken'], hint: 'Hvor mange søsken har du? Или вопрос без вопросительного слова: Har du søsken?', pic: '👨🏿' },
  { says: 'Søsknene mine bor i Somalia.', qs: ['Hvor bor søsknene dine'], hint: 'Hvor bor + søsknene dine (мн. число → dine).', pic: '👨🏿' },
  { says: 'Jeg heter Ali.', qs: ['Hva heter du'], hint: 'Hva heter du?', pic: '👨🏿' },
  { says: 'Jeg er 45 år.', qs: ['Hvor gammel er du'], hint: 'Hvor gammel er du?', pic: '👨🏿' },
  { says: 'Jeg bor i Oslo.', qs: ['Hvor bor du'], hint: 'Hvor bor du?', pic: '👨🏿' },
  { says: 'Faren min bor i Thailand.', qs: ['Hvor bor faren din'], hint: 'Hvor bor + faren din (слово en → din).', pic: '👩🏻' },
  { says: 'Moren min heter Vera.', qs: ['Hva heter moren din', 'Hva heter mora di'], hint: 'Hva heter + moren din / mora di.', pic: '👩🏻' },
  { says: 'Jeg snakker thai og norsk.', qs: ['Hvilke språk snakker du', 'Hva snakker du', 'Snakker du norsk'], hint: 'Hvilke språk snakker du? — глагол на 2-м месте.', pic: '👩🏻' },
  { says: 'Jeg jobber i en butikk.', qs: ['Hvor jobber du', 'Jobber du i en butikk'], hint: 'Hvor jobber du?', pic: '👩🏻' },
];

export function questionSet(n = 7): Ex[] {
  return pickN(QUESTIONS, n).map(q =>
    typed('Напиши вопрос к ответу', q.says, q.qs[0] + '?', {
      pic: q.pic,
      judge: v => {
        const got = norm(v.replace(/[?¿]/g, ''));
        if (q.qs.some(x => norm(x) === got)) return { ok: true };
        const note = /[?]/.test(v) ? q.hint : `${q.hint} Не забудь «?» в конце.`;
        return { ok: false, note };
      },
      exp: q.hint,
    }),
  );
}

// ---------- 7. Цены ----------
export function priceSet(n = 8): Ex[] {
  return pickN(FOOD, n).map(f => {
    const price = [5, 8, 9, 12, 15, 19, 25, 30, 39, 40, 59, 95, 99][Math.floor(Math.random() * 13)];
    return typed('Напиши слово в определённой форме (bestemt form)', `___ koster ${price} kroner.`, cap(f.def), {
      alts: f.defAlt ? [cap(f.defAlt)] : [],
      pic: `${f.pic}  ${price} kr`,
      sub: `${f.ru}: ${article(f)}`,
      exp: `Говорим про конкретный предмет на картинке → определённая форма: ${f.def}.`,
    });
  });
}


// ---------- 8. Собери правильное предложение ----------
const SENT: [string, string][] = [
  ['Mali handler mat.', 'Мали покупает продукты.'],
  ['Mali går på butikken etter norskkurset.', 'Мали идёт в магазин после курса норвежского.'],
  ['Mali finner ikke ris.', 'Мали не находит рис.'],
  ['Mali legger alle varene i handlevogna.', 'Мали кладёт все продукты в тележку.'],
  ['Mali kommer hjem klokka kvart over tre.', 'Мали приходит домой в четверть четвёртого.'],
  ['Mali begynner å lage middag klokka fire.', 'Мали начинает готовить ужин в четыре часа.'],
  ['Mali gjør lekser etter middagen.', 'Мали делает уроки после ужина.'],
  ['Mali tenker hver dag på familien.', 'Мали каждый день думает о семье.'],
  ['Farid spiser bollen i pausen.', 'Фарид ест булочку на перемене.'],
  ['Ali bor i Oslo.', 'Али живёт в Осло.'],
  ['Halina kjøper brød i butikken.', 'Халина покупает хлеб в магазине.'],
  ['Kåre går på norskkurs hver dag.', 'Коре ходит на курс норвежского каждый день.'],
  ['Mali betaler i kassa.', 'Мали платит в кассе.'],
  ['Farid lager middag klokka fem.', 'Фарид готовит ужин в пять часов.'],
];
export function sentenceSet(n = 8): Ex[] {
  return pickN(SENT, n).map(([no, ru]) => {
    const words = no.replace('.', '').split(' ');
    return {
      kind: 'build' as const,
      tag: 'school',
      prompt: 'Составь правильное предложение. Начни с большой буквы, в конце точка.',
      q: ru,
      a: no,
      tiles: shuffle(words),
      audio: no,
      exp: 'Глагол стоит на 2-м месте. Если предложение начинается не с «кто», то «кто» идёт после глагола. ikke — после глагола.',
    };
  });
}

// ---------- 9. Слова перед чтением (Før lesing) ----------
const PRE: [string, string][] = [
  ['føler', 'чувствует'],
  ['gjøre folk rundt seg fornøyde', 'радовать окружающих людей'],
  ['så strenge', 'такие строгие'],
  ['kontrollerer', 'контролирует'],
  ['i begynnelsen', 'вначале, в начале'],
  ['fanget', 'в ловушке, пойманный'],
  ['skam', 'стыд'],
  ['skjuler', 'скрывает, прячет'],
  ['annerledes', 'по-другому, иначе'],
  ['enklere', 'проще'],
  ['ikke være stygg mot noen', 'не обижать, не быть злым с кем-то'],
  ['travelt', 'в спешке, занят'],
  ['skade', 'вред, навредить'],
  ['tvangsekteskap', 'принудительный брак'],
  ['støtte', 'поддержка'],
  ['anonym', 'анонимный'],
];
export function preSet(n = 8): Ex[] {
  return pickN(PRE, n).map(([no, ru]) => {
    const wrong = pickN(PRE.filter(p => p[0] !== no), 3).map(p => p[1]);
    return {
      kind: 'choice' as const,
      tag: 'school',
      prompt: 'Что значит это слово или выражение?',
      q: no,
      a: ru,
      opts: shuffle([ru, ...wrong]),
      audio: no,
      exp: `${no} — ${ru}`,
    };
  });
}

// ---------- Разделы ----------
export type Section = { id: string; icon: string; title: string; sub: string; make: () => Ex[] };
export const SECTIONS: Section[] = [
  { id: 'count', icon: '🍅', title: 'Сколько? Один и много', sub: 'en tomat → fem tomater', make: () => countSet(8) },
  { id: 'def', icon: '🛒', title: 'Определённая форма', sub: 'et eple → eplet, en bolle → bollen', make: () => definiteSet(8) },
  { id: 'fam', icon: '👨‍👩‍👧', title: 'Семья в нужной форме', sub: 'ei søster → søstera, to søstre → søstrene', make: () => familySet(8) },
  { id: 'hans', icon: '👩', title: 'hans или hennes', sub: 'Halina har en mann → mannen hennes', make: () => hansSet(8) },
  { id: 'poss', icon: '💬', title: 'min / mi / mitt / mine', sub: 'и din / di / ditt / dine', make: () => possSet(10) },
  { id: 'ask', icon: '❓', title: 'Напиши вопрос', sub: 'Safia er 19 år → Hvor gammel er Safia?', make: () => questionSet(7) },
  { id: 'sent', icon: '🧱', title: 'Собери предложение', sub: 'handler · mat · Mali → Mali handler mat.', make: () => sentenceSet(8) },
  { id: 'pre', icon: '📚', title: 'Слова перед чтением', sub: 'føler, skam, støtte, anonym…', make: () => preSet(8) },
  { id: 'price', icon: '💰', title: 'Цены', sub: 'Bananen koster 5 kroner', make: () => priceSet(8) },
];

/** Полная проверка: по 3–4 задания из каждого раздела, как в школьной Prøve */
export function fullTest(): Ex[] {
  return [countSet(3), definiteSet(3), familySet(3), hansSet(3), possSet(4), questionSet(3), priceSet(3), sentenceSet(3)].flat();
}
