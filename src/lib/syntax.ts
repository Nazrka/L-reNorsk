// Движок предложений: собирает правильные норвежские предложения из частей с известными ролями.
// Поэтому можно раскрасить части, объяснить порядок слов и сделать «ошибочную» версию с понятным разбором.

export type Role = 'T' | 'S' | 'V' | 'NEG' | 'INF' | 'O' | 'P';
export type Part = { role: Role; no: string };
export type Tense = 'pres' | 'past' | 'perf' | 'fut';
export type Kind = 'stmt' | 'inv' | 'q';
export type Modal = '' | 'kan' | 'vil';

export const ROLE_INFO: Record<Role, [string, string]> = {
  T: ['время', 'когда'],
  S: ['кто', 'подлежащее'],
  V: ['глагол', 'спрягаемый глагол — всегда 2-е место'],
  NEG: ['не', 'ikke'],
  INF: ['2-й глагол', 'инфинитив или причастие'],
  O: ['что', 'дополнение'],
  P: ['где', 'место'],
};

// ---------- Словарь ----------
type Subj = { no: string; ru: string; p: 0 | 1 | 2 | 3 | 4 | 5; g: 'm' | 'f' | 'pl'; emoji?: string };
export const SUBJECTS: Subj[] = [
  { no: 'jeg', ru: 'я', p: 0, g: 'm' },
  { no: 'du', ru: 'ты', p: 1, g: 'm' },
  { no: 'han', ru: 'он', p: 2, g: 'm', emoji: '👨' },
  { no: 'hun', ru: 'она', p: 2, g: 'f', emoji: '👩' },
  { no: 'vi', ru: 'мы', p: 3, g: 'pl' },
  { no: 'de', ru: 'они', p: 5, g: 'pl' },
  { no: 'Ola', ru: 'Ула', p: 2, g: 'm', emoji: '👨' },
  { no: 'Kari', ru: 'Кари', p: 2, g: 'f', emoji: '👩' },
  { no: 'jenta', ru: 'девочка', p: 2, g: 'f', emoji: '👧' },
  { no: 'gutten', ru: 'мальчик', p: 2, g: 'm', emoji: '👦' },
  { no: 'bestemor', ru: 'бабушка', p: 2, g: 'f', emoji: '👵' },
  { no: 'bestefar', ru: 'дедушка', p: 2, g: 'm', emoji: '👴' },
];

type Verb = {
  inf: string; pres: string; past: string; perf: string;
  /** русский: инфинитив, настоящее по лицам (я, ты, он, мы, вы, они), прошедшее м/ж/мн */
  ru: [inf: string, pres: string[], past: [string, string, string]];
  objs: [no: string, ru: string, emoji?: string][];
  emoji?: string;
};
const V = (inf: string, pres: string, past: string, perf: string, ruInf: string, ruPres: string, ruPast: string, objs: Verb['objs'] = [], emoji?: string): Verb => ({
  inf, pres, past, perf, ru: [ruInf, ruPres.split(' '), ruPast.split(' ') as [string, string, string]], objs, emoji,
});

export const VERBS: Verb[] = [
  V('spise', 'spiser', 'spiste', 'spist', 'есть', 'ем ешь ест едим едите едят', 'ел ела ели', [['fisk', 'рыбу', '🐟'], ['frokost', 'завтрак', '🥣'], ['middag', 'ужин', '🍽️'], ['en banan', 'банан', '🍌']]),
  V('drikke', 'drikker', 'drakk', 'drukket', 'пить', 'пью пьёшь пьёт пьём пьёте пьют', 'пил пила пили', [['kaffe', 'кофе', '☕'], ['te', 'чай', '🍵'], ['vann', 'воду', '💧'], ['melk', 'молоко', '🥛']]),
  V('lese', 'leser', 'leste', 'lest', 'читать', 'читаю читаешь читает читаем читаете читают', 'читал читала читали', [['en bok', 'книгу', '📖'], ['avisen', 'газету', '📰']]),
  V('se', 'ser', 'så', 'sett', 'смотреть', 'смотрю смотришь смотрит смотрим смотрите смотрят', 'смотрел смотрела смотрели', [['en film', 'фильм', '🎬'], ['på TV', 'телевизор', '📺']]),
  V('kjøpe', 'kjøper', 'kjøpte', 'kjøpt', 'покупать', 'покупаю покупаешь покупает покупаем покупаете покупают', 'купил купила купили', [['mat', 'еду', '🛒'], ['brød', 'хлеб', '🍞'], ['en ny jakke', 'новую куртку', '🧥']]),
  V('lage', 'lager', 'laget', 'laget', 'готовить', 'готовлю готовишь готовит готовим готовите готовят', 'готовил готовила готовили', [['middag', 'ужин', '🍳'], ['pizza', 'пиццу', '🍕']]),
  V('lære', 'lærer', 'lærte', 'lært', 'учить', 'учу учишь учит учим учите учат', 'учил учила учили', [['norsk', 'норвежский', '🇳🇴']]),
  V('snakke', 'snakker', 'snakket', 'snakket', 'говорить', 'говорю говоришь говорит говорим говорите говорят', 'говорил говорила говорили', [['norsk', 'по-норвежски', '🗣️'], ['i telefonen', 'по телефону', '📞']]),
  V('skrive', 'skriver', 'skrev', 'skrevet', 'писать', 'пишу пишешь пишет пишем пишете пишут', 'писал писала писали', [['et brev', 'письмо', '✉️'], ['en melding', 'сообщение', '💬']]),
  V('spille', 'spiller', 'spilte', 'spilt', 'играть', 'играю играешь играет играем играете играют', 'играл играла играли', [['fotball', 'в футбол', '⚽'], ['gitar', 'на гитаре', '🎸']]),
  V('høre', 'hører', 'hørte', 'hørt', 'слушать', 'слушаю слушаешь слушает слушаем слушаете слушают', 'слушал слушала слушали', [['på musikk', 'музыку', '🎧'], ['på radio', 'радио', '📻']]),
  V('vaske', 'vasker', 'vasket', 'vasket', 'мыть', 'мою моешь моет моем моете моют', 'мыл мыла мыли', [['bilen', 'машину', '🚗'], ['opp', 'посуду', '🧽']]),
  V('besøke', 'besøker', 'besøkte', 'besøkt', 'навещать', 'навещаю навещаешь навещает навещаем навещаете навещают', 'навещал навещала навещали', [['en venn', 'друга', '🧑‍🤝‍🧑'], ['familien', 'семью', '👨‍👩‍👧']]),
  V('trene', 'trener', 'trente', 'trent', 'тренироваться', 'тренируюсь тренируешься тренируется тренируемся тренируетесь тренируются', 'тренировался тренировалась тренировались', [], '🏋️'),
  V('jobbe', 'jobber', 'jobbet', 'jobbet', 'работать', 'работаю работаешь работает работаем работаете работают', 'работал работала работали', [], '💼'),
  V('sove', 'sover', 'sov', 'sovet', 'спать', 'сплю спишь спит спим спите спят', 'спал спала спали', [], '😴'),
  V('svømme', 'svømmer', 'svømte', 'svømt', 'плавать', 'плаваю плаваешь плавает плаваем плаваете плавают', 'плавал плавала плавали', [], '🏊'),
  V('sykle', 'sykler', 'syklet', 'syklet', 'ездить на велосипеде', 'езжу_на_велосипеде ездишь_на_велосипеде ездит_на_велосипеде ездим_на_велосипеде ездите_на_велосипеде ездят_на_велосипеде', 'ездил_на_велосипеде ездила_на_велосипеде ездили_на_велосипеде', [], '🚲'),
  V('løpe', 'løper', 'løp', 'løpt', 'бегать', 'бегаю бегаешь бегает бегаем бегаете бегают', 'бегал бегала бегали', [], '🏃'),
];

const PLACES: [string, string][] = [['hjemme', 'дома'], ['på jobben', 'на работе'], ['i byen', 'в городе'], ['på kafeen', 'в кафе'], ['på skolen', 'в школе']];
export const TIMES: Record<Tense, [string, string][]> = {
  pres: [['i dag', 'сегодня'], ['hver dag', 'каждый день'], ['nå', 'сейчас']],
  past: [['i går', 'вчера'], ['i forrige uke', 'на прошлой неделе'], ['i fjor', 'в прошлом году']],
  perf: [['i dag', 'сегодня']],
  fut: [['i morgen', 'завтра'], ['neste uke', 'на следующей неделе'], ['i kveld', 'сегодня вечером']],
};
const RU_BUDU = ['буду', 'будешь', 'будет', 'будем', 'будете', 'будут'];
const RU_MODAL: Record<'kan' | 'vil', string[]> = {
  kan: ['могу', 'можешь', 'может', 'можем', 'можете', 'могут'],
  vil: ['хочу', 'хочешь', 'хочет', 'хотим', 'хотите', 'хотят'],
};

// ---------- Сборка ----------
export type Spec = {
  subj: Subj; verb: Verb; obj?: [string, string, string?]; place?: [string, string]; time?: [string, string];
  tense: Tense; kind: Kind; neg: boolean; modal: Modal;
};
export type Sentence = { parts: Part[]; no: string; ru: string; spec: Spec };

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const ruSubjPast = (s: Subj, v: Verb) => {
  const [m, f, pl] = v.ru[2];
  const form = s.g === 'pl' ? pl : s.g === 'f' ? f : s.p <= 1 ? `${m}(а)` : m;
  return form.replace(/_/g, ' ');
};

/** Разложить предложение по местам (порядок слов зависит от типа). */
export function assemble(spec: Spec): Sentence {
  const { subj, verb, obj, place, time, tense, kind, neg, modal } = spec;
  // спрягаемый глагол и второй глагол
  let fin: string, second = '';
  if (modal) { fin = modal; second = verb.inf; }
  else if (tense === 'pres') fin = verb.pres;
  else if (tense === 'past') fin = verb.past;
  else if (tense === 'perf') { fin = 'har'; second = verb.perf; }
  else { fin = 'skal'; second = verb.inf; }

  const S: Part = { role: 'S', no: subj.no }, Vf: Part = { role: 'V', no: fin };
  const rest: Part[] = [];
  if (second) rest.push({ role: 'INF', no: second });
  if (obj) rest.push({ role: 'O', no: obj[0] });
  if (place) rest.push({ role: 'P', no: place[0] });
  const neg_: Part[] = neg ? [{ role: 'NEG', no: 'ikke' }] : [];
  const T: Part[] = time ? [{ role: 'T', no: time[0] }] : [];

  let parts: Part[];
  if (kind === 'inv' && time) parts = [...T, Vf, S, ...neg_, ...rest];
  else if (kind === 'q') parts = [Vf, S, ...neg_, ...rest, ...T];
  else parts = [S, Vf, ...neg_, ...rest, ...T];

  const words = parts.map(p => p.no);
  const no = cap(words.join(' ')) + (kind === 'q' ? '?' : '.');

  // русский перевод
  const p = subj.p;
  let ruVerb: string;
  if (modal) ruVerb = `${RU_MODAL[modal][p]} ${verb.ru[0]}`;
  else if (tense === 'pres') ruVerb = verb.ru[1][p].replace(/_/g, ' ');
  else if (tense === 'fut') ruVerb = `${RU_BUDU[p]} ${verb.ru[0]}`;
  else ruVerb = (tense === 'perf' ? (neg ? 'ещё' : 'уже') + ' ' : '') + ruSubjPast(subj, verb);
  const ruNeg = neg ? (tense === 'perf' && !modal ? '' : 'не') : '';
  if (neg && tense === 'perf' && !modal) ruVerb = ruVerb.replace('ещё ', 'ещё не ');
  const ru = [time && kind !== 'q' ? cap(time[1]) : '', time && kind !== 'q' ? subj.ru : cap(subj.ru), ruNeg, ruVerb, obj?.[1] ?? '', place?.[1] ?? '', time && kind === 'q' ? time[1] : '']
    .filter(Boolean).join(' ') + (kind === 'q' ? '?' : '.');
  return { parts, no, ru, spec };
}

const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** Случайное предложение. */
export function randomSentence(o: Partial<Pick<Spec, 'tense' | 'kind' | 'neg' | 'modal'>> & { subj?: Subj; verb?: Verb } = {}): Sentence {
  const verb = o.verb ?? pick(VERBS);
  // kan/vil + инфинитив — только в настоящем (иначе «I går kan jeg» было бы неверно)
  const tense = o.modal ? 'pres' : o.tense ?? pick<Tense>(['pres', 'past', 'fut']);
  const kind = o.kind ?? pick<Kind>(['stmt', 'inv', 'q']);
  const obj = verb.objs.length ? pick(verb.objs) : undefined;
  return assemble({
    subj: o.subj ?? pick(SUBJECTS.slice(0, 8)),
    verb,
    obj,
    place: !obj || Math.random() < 0.3 ? pick(PLACES) : undefined,
    time: kind === 'stmt' && Math.random() < 0.4 ? undefined : pick(TIMES[tense]),
    tense,
    kind,
    neg: o.neg ?? Math.random() < 0.25,
    modal: o.modal ?? '',
  });
}

/** Все формы глагола, чтобы подложить «неправильную» плитку */
export const verbForms = (v: Verb) => [v.inf, v.pres, v.past, v.perf];

// ---------- Ошибки ----------
export type Broken = { no: string; why: string };
/** Испортить предложение одной типичной ошибкой и объяснить её. */
export function breakSentence(s: Sentence): Broken | null {
  const { parts, spec } = s;
  const join = (ps: Part[]) => cap(ps.map(p => p.no).join(' ')) + (spec.kind === 'q' ? '?' : '.');
  const options: (() => Broken | null)[] = [
    // 1. после времени в начале нет инверсии
    () => {
      if (spec.kind !== 'inv') return null;
      const [t, v, sb, ...rest] = parts;
      return { no: join([t, sb, v, ...rest]), why: `Предложение начинается с «${t.no}», поэтому глагол «${v.no}» должен стоять на 2-м месте, сразу после времени, а «${sb.no}» — после глагола.` };
    },
    // 2. вопрос без инверсии
    () => {
      if (spec.kind !== 'q') return null;
      const [v, sb, ...rest] = parts;
      return { no: join([sb, v, ...rest]), why: `В вопросе без вопросительного слова глагол «${v.no}» идёт первым: «${cap(v.no)} ${sb.no} …?».` };
    },
    // 3. ikke не на месте
    () => {
      if (!spec.neg || spec.kind !== 'stmt') return null;
      const [sb, v, ng, ...rest] = parts;
      return { no: join([sb, ng, v, ...rest]), why: `«ikke» ставится после спрягаемого глагола: «${sb.no} ${v.no} ikke …», а не перед ним, как в русском «не».` };
    },
    // 4. не то время при маркере времени (только там, где ошибка однозначна:
    //    «I dag så du» и «Jeg reiser i morgen» — нормальный норвежский, поэтому их ошибкой не делаем)
    () => {
      if (spec.modal || !spec.time || spec.tense === 'perf' || spec.time[0] === 'i dag') return null;
      const wrong = spec.tense === 'pres' ? spec.verb.past : spec.tense === 'past' ? spec.verb.pres : spec.verb.past;
      if (spec.tense === 'fut') {
        const ps = parts.filter(p => p.role !== 'INF').map(p => (p.role === 'V' ? { ...p, no: wrong } : p));
        return { no: join(ps), why: `«${spec.time[0]}» — это будущее, а «${wrong}» — прошедшее. План: «skal ${spec.verb.inf}».` };
      }
      const ps = parts.map(p => (p.role === 'V' ? { ...p, no: wrong } : p));
      return { no: join(ps), why: spec.tense === 'past'
        ? `«${spec.time[0]}» — прошлое: нужна форма прошедшего «${spec.verb.past}», а не «${wrong}».`
        : `«${spec.time[0]}» — настоящее: нужна форма «${spec.verb.pres}», а не прошедшее «${wrong}».` };
    },
    // 5. инфинитив вместо формы настоящего
    () => {
      if (spec.modal || spec.tense !== 'pres') return null;
      const ps = parts.map(p => (p.role === 'V' ? { ...p, no: spec.verb.inf } : p));
      return { no: join(ps), why: `После «${spec.subj.no}» нужна форма настоящего времени «${spec.verb.pres}» (инфинитив + r), а не «${spec.verb.inf}».` };
    },
    // 6. после модального глагола — «å» или спряжение
    () => {
      if (!spec.modal) return null;
      const ps = parts.map(p => (p.role === 'INF' ? { ...p, no: spec.verb.pres } : p));
      return { no: join(ps), why: `После «${spec.modal}» второй глагол стоит в начальной форме без «å»: «${spec.modal} ${spec.verb.inf}», а не «${spec.verb.pres}».` };
    },
  ];
  const avail = options.map(f => f()).filter(Boolean) as Broken[];
  return avail.length ? pick(avail) : null;
}

/** Короткое объяснение, почему части стоят именно так. */
export function explain(s: Sentence) {
  const { spec } = s;
  const lines: string[] = [];
  if (spec.kind === 'stmt') lines.push('Обычный порядок: кто → глагол → остальное. Глагол на 2-м месте.');
  if (spec.kind === 'inv') lines.push(`На 1-м месте время («${spec.time![0]}»), глагол всё равно 2-й, поэтому «${spec.subj.no}» уходит за глагол.`);
  if (spec.kind === 'q') lines.push('Вопрос «да/нет»: глагол на 1-м месте, потом кто.');
  if (spec.neg) lines.push(spec.kind === 'stmt' ? '«ikke» — сразу после спрягаемого глагола.' : '«ikke» — после «кто», потому что глагол уже стоит перед ним.');
  if (spec.modal) lines.push(`«${spec.modal}» — спрягаемый глагол (2-е место), второй глагол «${spec.verb.inf}» в начальной форме, без å.`);
  else if (spec.tense === 'pres') lines.push(`Настоящее: «${spec.verb.pres}» — одна форма для всех лиц.`);
  else if (spec.tense === 'past') lines.push(`Прошедшее (preteritum): «${spec.verb.past}» — было и закончилось.`);
  else if (spec.tense === 'perf') lines.push(`Perfektum: «har ${spec.verb.perf}» — сделано, и результат важен сейчас. «har» на 2-м месте.`);
  else lines.push(`Будущее: «skal ${spec.verb.inf}» — план. «skal» на 2-м месте, инфинитив дальше.`);
  return lines;
}
