// Понятные правила A1–A2 по одному шаблону:
// зачем → когда (и когда нет) → формула → разбор предложения → частые ошибки → тренировка.
// Ключ — id темы из старого курса: новое правило заменяет её текст (старый текст остаётся в «Подробнее»).
import type { Ex } from '../lib/exercises';
import { buildEx } from '../lib/exercises';
import type { Part, Role } from '../lib/syntax';
import { orderSet } from '../lib/syntaxEx';

export type ClearRule = {
  why: string;
  yes: string[];
  no: string[];
  /** [название шага по-русски, схема, пример] */
  formula: [string, string, string][];
  breakdown: { ru: string; parts: Part[]; end?: string }[];
  mistakes: [bad: string, good: string, why: string][];
  practice: () => Ex[];
};

const p = (role: Role, no: string): Part => ({ role, no });
const ch = (q: string, a: string, opts: string[], exp: string, prompt = 'Выбери правильный вариант'): Ex => ({ kind: 'choice', prompt, q, a, opts, exp, tag: 'rule' });
const ty = (q: string, a: string, exp: string, o: Partial<Ex> = {}): Ex => ({ kind: 'type', prompt: 'Впиши пропущенное слово', q, a, exp, tag: 'rule', typo: false, ...o });
const gd = (no: string, ru: string): Ex => ({
  kind: 'gender', prompt: 'Какой артикль?', q: no.replace(/^(en|ei|et) /, ''), sub: ru, a: no.split(' ')[0], word: no, audio: no, exp: `${no} — ${ru}`, tag: 'rule',
});

export const CLEAR: Record<string, ClearRule> = {
  // ---------------------------------------------------------------- en / ei / et
  art: {
    why: 'В норвежском перед существительным почти всегда стоит «ярлык»: en, ei или et. Он показывает род слова и нужен, чтобы назвать один предмет («какая-то машина»). Если не знать ярлык, не получится правильно сказать ни bilen, ни min bil, ни stor bil.',
    yes: ['Когда говоришь про один предмет: en bil, ei bok, et hus.', 'Учи каждое слово сразу вместе с артиклем: не «bil», а «en bil».'],
    no: ['Во множественном числе артикля нет: biler (а не «en biler»).', 'После «Jeg er» для профессии артикль не нужен: Jeg er lærer.', 'Женский род (ei) в bokmål можно заменить на en: «en bok» тоже верно. А вот et-слова менять нельзя.'],
    formula: [
      ['Мужской и общий', 'en + слово', 'en bil, en gutt, en stol'],
      ['Женский (их мало)', 'ei + слово', 'ei bok, ei jente, ei dør'],
      ['Средний', 'et + слово', 'et hus, et barn, et eple'],
    ],
    breakdown: [
      { ru: 'У меня есть машина.', parts: [p('S', 'jeg'), p('V', 'har'), p('O', 'en bil')], end: '.' },
      { ru: 'У неё есть книга.', parts: [p('S', 'hun'), p('V', 'har'), p('O', 'ei bok')], end: '.' },
      { ru: 'У него есть дом.', parts: [p('S', 'han'), p('V', 'har'), p('O', 'et hus')], end: '.' },
    ],
    mistakes: [
      ['Jeg har et bil.', 'Jeg har en bil.', 'bil — слово с «en».'],
      ['Jeg har en hus.', 'Jeg har et hus.', 'hus — слово с «et». Артикль нужно знать наизусть.'],
      ['Jeg er en lærer.', 'Jeg er lærer.', 'Профессия после «er» — без артикля.'],
    ],
    practice: () => [
      gd('en bil', 'машина'), gd('et hus', 'дом'), gd('ei bok', 'книга'), gd('et barn', 'ребёнок'), gd('en stol', 'стул'), gd('et eple', 'яблоко'),
      ch('Jeg har ___ hus.', 'et', ['en', 'et', 'ei'], 'hus — слово с «et».'),
      ch('Jeg er ___ (профессия: учитель)', 'lærer', ['en lærer', 'lærer', 'et lærer'], 'Профессия после «er» — без артикля.'),
    ],
  },

  // ---------------------------------------------------------------- определённая форма
  def: {
    why: 'В русском есть «этот самый», в норвежском такого слова нет. Вместо него к концу существительного приклеивают «хвостик». Так говорят про то, что уже известно: «машина», о которой уже шла речь.',
    yes: ['Предмет уже назван или понятен из ситуации: Jeg har en bil. Bilen er rød.', 'Предмет один на всех: solen, månen, byen.'],
    no: ['Когда предмет называешь впервые: Jeg kjøper en bil (не «bilen»).', 'Нельзя ставить и артикль, и хвостик вместе: «en bilen» — ошибка.'],
    formula: [
      ['en-слова', 'слово + -en', 'bil → bilen, gutt → gutten'],
      ['ei-слова', 'слово + -a (или -en)', 'bok → boka, jente → jenta'],
      ['et-слова', 'слово + -et', 'hus → huset, barn → barnet'],
      ['Слово уже на -e', 'только -n (en/ei) или -t (et)', 'gate → gaten, eple → eplet'],
    ],
    breakdown: [
      { ru: 'Машина красная.', parts: [p('S', 'bilen'), p('V', 'er'), p('O', 'rød')], end: '.' },
      { ru: 'Я читаю книгу.', parts: [p('S', 'jeg'), p('V', 'leser'), p('O', 'boka')], end: '.' },
    ],
    mistakes: [
      ['Jeg ser en bilen.', 'Jeg ser bilen.', 'Артикль и хвостик вместе не ставятся.'],
      ['Huset er stor.', 'Huset er stort.', 'К «hus» (et-слово) подходит stort. Это уже правило про прилагательные.'],
      ['Eplen er rødt.', 'Eplet er rødt.', 'eple — et-слово, значит eplet.'],
    ],
    practice: () => [
      ty('en bil → «та самая машина»', 'bilen', 'en-слово: +en'),
      ty('et hus → «тот самый дом»', 'huset', 'et-слово: +et'),
      ty('ei bok → «та самая книга»', 'boka', 'ei-слово: +a', { alts: ['boken'] }),
      ty('et eple → «то самое яблоко»', 'eplet', 'Слово уже на -e: добавляем только -t'),
      ty('en gate → «та самая улица»', 'gaten', 'Слово уже на -e: добавляем только -n'),
      ty('et barn → «тот самый ребёнок»', 'barnet', 'et-слово: +et'),
    ],
  },

  // ---------------------------------------------------------------- множественное число
  plur: {
    why: 'Чтобы сказать «много», слову меняют конец. Падежей нет, поэтому форма одна на все случаи жизни.',
    yes: ['Когда предметов больше одного: to biler, mange bøker, tre epler.'],
    no: ['После числа артикля нет: to biler (не «to en biler»).', 'У многих et-слов с одним слогом множественное число не меняется: et hus → to hus, et barn → to barn.'],
    formula: [
      ['Большинство слов', '+ -er', 'bil → biler, jente → jenter'],
      ['Слово на -e', '+ -r', 'gate → gater, eple → epler'],
      ['et-слова из одного слога', 'без окончания', 'hus → hus, barn → barn, egg → egg'],
      ['Неправильные (нужно выучить)', '', 'en bok → bøker, en mann → menn, en bror → brødre'],
    ],
    breakdown: [
      { ru: 'У меня две машины.', parts: [p('S', 'jeg'), p('V', 'har'), p('O', 'to biler')], end: '.' },
      { ru: 'У нас три комнаты.', parts: [p('S', 'vi'), p('V', 'har'), p('O', 'tre rom')], end: '.' },
    ],
    mistakes: [
      ['to bil', 'to biler', 'После числа слово во множественном числе.'],
      ['to huser', 'to hus', 'У этого et-слова множественное число не меняется.'],
      ['to boker', 'to bøker', 'Неправильное слово: bok → bøker.'],
    ],
    practice: () => [
      ty('en bil → две ...: to ___', 'biler', '+er'),
      ty('ei jente → три ...: tre ___', 'jenter', '+er'),
      ty('en gate → две ...: to ___', 'gater', 'Слово на -e: +r'),
      ty('et eple → четыре ...: fire ___', 'epler', 'Слово на -e: +r'),
      ty('et hus → пять ...: fem ___', 'hus', 'Односложное et-слово: без окончания'),
      ty('en bok → две ...: to ___', 'bøker', 'Неправильное слово: bok → bøker'),
    ],
  },

  // ---------------------------------------------------------------- min / mi / mitt
  poss: {
    why: '«Мой» и «твой» в норвежском меняются по роду слова, а не по тому, кто владеет. Нужно только знать артикль существительного.',
    yes: ['Когда говоришь «мой / твой»: bilen min, huset ditt, boka mi.', 'Обычно ставят после слова в определённой форме: bilen min.'],
    no: ['Для «его» и «её» другие слова: hans и hennes — они не меняются: mannen hennes, kona hans.', 'Не путай «min» и «mi»: mi — только к ei-словам (или нужно сказать min).'],
    formula: [
      ['en-слово', 'min / din', 'bilen min, bilen din'],
      ['ei-слово', 'mi / di (min / din тоже можно)', 'boka mi, kona di'],
      ['et-слово', 'mitt / ditt', 'huset mitt, navnet ditt'],
      ['Много', 'mine / dine', 'bilene mine, bøkene dine'],
    ],
    breakdown: [
      { ru: 'Моя машина стоит здесь.', parts: [p('S', 'bilen min'), p('V', 'står'), p('P', 'her')], end: '.' },
      { ru: 'Как зовут твою жену?', parts: [p('O', 'hva'), p('V', 'heter'), p('S', 'kona di')], end: '?' },
    ],
    mistakes: [
      ['Huset min er stort.', 'Huset mitt er stort.', 'hus — et-слово: mitt.'],
      ['Bilene min er røde.', 'Bilene mine er røde.', 'Много предметов — mine.'],
      ['Halina har en mann. Mannen hans heter Pavel.', 'Halina har en mann. Mannen hennes heter Pavel.', 'Halina — женщина, значит hennes (её). Про мужчину — hans.'],
    ],
    practice: () => [
      ty('Navnet ___ er Ali. (моё имя)', 'mitt', 'navn — et-слово.'),
      ty('Bilen ___ er rød. (моя машина)', 'min', 'bil — en-слово.'),
      ty('Boka ___ er ny. (моя книга)', 'mi', 'bok — ei-слово.', { alts: ['min'] }),
      ty('Bøkene ___ er nye. (мои книги)', 'mine', 'Много — mine.'),
      ty('Hva heter huset ___? (твой дом)', 'ditt', 'hus — et-слово.'),
      ty('Ali har ei kone. Kona ___ heter Fadumo.', 'hans', 'Про мужчину — hans.'),
    ],
  },

  // ---------------------------------------------------------------- настоящее время
  vpres: {
    why: 'В русском глагол меняется по лицам: я ем, ты ешь, он ест. В норвежском настоящее время одно для всех: jeg spiser, du spiser, de spiser. Это самое лёгкое время.',
    yes: ['Когда говоришь о том, что происходит сейчас или происходит регулярно: Jeg spiser. Jeg bor i Oslo.', 'Часто — и о ближайшем будущем: Jeg reiser i morgen.'],
    no: ['Не ставь «å» перед глаголом в личной форме: «Jeg å spiser» — ошибка.', 'Не добавляй окончание для «он / она»: «Han spisen» — ошибка.'],
    formula: [
      ['Большинство глаголов', 'основа + -er', 'spise → spiser, lese → leser'],
      ['Глагол на ударный гласный', 'основа + -r', 'bo → bor, gå → går'],
      ['Особые', 'выучить', 'være → er, ha → har'],
    ],
    breakdown: [
      { ru: 'Я ем рыбу.', parts: [p('S', 'jeg'), p('V', 'spiser'), p('O', 'fisk')], end: '.' },
      { ru: 'Она живёт в Осло.', parts: [p('S', 'hun'), p('V', 'bor'), p('P', 'i Oslo')], end: '.' },
    ],
    mistakes: [
      ['Jeg å spiser fisk.', 'Jeg spiser fisk.', 'Перед личным глаголом «å» не нужно.'],
      ['Han spise fisk.', 'Han spiser fisk.', 'Настоящее время: -er для всех лиц.'],
      ['Vi er bor i Oslo.', 'Vi bor i Oslo.', 'Один глагол — без er.'],
    ],
    practice: () => [
      ty('Jeg ___ fisk. (spise)', 'spiser', 'основа + er'),
      ty('Hun ___ i Oslo. (bo)', 'bor', 'bo → bor'),
      ty('Vi ___ på skole. (gå)', 'går', 'gå → går'),
      ty('De ___ norsk. (lese)', 'leser', 'основа + er'),
      ty('Han ___ lærer. (være)', 'er', 'være → er'),
      ty('Jeg ___ en bil. (ha)', 'har', 'ha → har'),
    ],
  },

  // ---------------------------------------------------------------- V2
  v2: {
    why: 'Это главное правило порядка слов. В русском слова можно переставлять почти как угодно, в норвежском — нет: изменённый глагол всегда на втором месте.',
    yes: ['Обычное предложение: кто → глагол → остальное: Jeg spiser fisk.', 'Начинаешь с времени или места — подлежащее уходит после глагола: I dag spiser jeg fisk.'],
    no: ['Глагол не может быть третьим: «I dag jeg spiser» — ошибка.', 'Второе место — это второй «кусок» предложения, а не второе слово: «I går kveld spiste jeg» — «I går kveld» один кусок.'],
    formula: [
      ['Обычный порядок', 'кто + глагол + что', 'Jeg spiser fisk.'],
      ['Начало со времени', 'когда + глагол + кто + что', 'I går spiste jeg fisk.'],
      ['Начало с места', 'где + глагол + кто', 'Her bor jeg.'],
    ],
    breakdown: [
      { ru: 'Я ем рыбу сегодня.', parts: [p('S', 'jeg'), p('V', 'spiser'), p('O', 'fisk'), p('T', 'i dag')], end: '.' },
      { ru: 'Сегодня я ем рыбу.', parts: [p('T', 'i dag'), p('V', 'spiser'), p('S', 'jeg'), p('O', 'fisk')], end: '.' },
    ],
    mistakes: [
      ['I dag jeg spiser fisk.', 'I dag spiser jeg fisk.', 'Глагол должен быть на 2-м месте.'],
      ['Nå jeg bor i Oslo.', 'Nå bor jeg i Oslo.', 'После «nå» сразу глагол.'],
      ['Jeg i dag spiser fisk.', 'Jeg spiser fisk i dag.', 'Глагол — сразу после «jeg».'],
    ],
    practice: () => orderSet(6),
  },

  // ---------------------------------------------------------------- вопросы
  q: {
    why: 'Чтобы задать вопрос, не нужно особых слов: достаточно поменять местами «кто» и глагол. С вопросительным словом (hva, hvor) глагол остаётся на 2-м месте.',
    yes: ['Вопрос «да / нет»: глагол в начале. Spiser du fisk?', 'Вопрос со словом: вопросительное слово → глагол → кто. Hva spiser du?'],
    no: ['Не добавляй «do» как в английском: «Gjør du spiser?» — нет.', 'В вопросе со словом не ставь «кто» перед глаголом: «Hva du spiser?» — ошибка.'],
    formula: [
      ['Да / нет', 'глагол + кто + что?', 'Spiser du fisk?'],
      ['С вопросительным словом', 'слово + глагол + кто + ...?', 'Hva spiser du?'],
      ['Слова', 'hva, hvor, hvem, hvorfor, når, hvordan, hvor mange', 'Hvor bor du?'],
    ],
    breakdown: [
      { ru: 'Ты ешь рыбу?', parts: [p('V', 'spiser'), p('S', 'du'), p('O', 'fisk')], end: '?' },
      { ru: 'Что ты ешь?', parts: [p('O', 'hva'), p('V', 'spiser'), p('S', 'du')], end: '?' },
    ],
    mistakes: [
      ['Du spiser fisk? (как вопрос)', 'Spiser du fisk?', 'В вопросе глагол в начале.'],
      ['Hva du spiser?', 'Hva spiser du?', 'После вопросительного слова сразу глагол.'],
      ['Hvor du bor?', 'Hvor bor du?', 'Глагол на 2-м месте.'],
    ],
    practice: () => [
      buildEx('Spiser du fisk?', 'Ты ешь рыбу?', ['Du spiser fisk', 'Er du fisk']),
      buildEx('Hva heter du?', 'Как тебя зовут?', ['Hva du heter', 'Hvor']),
      buildEx('Hvor bor du?', 'Где ты живёшь?', ['Hvor du bor', 'Hva']),
      buildEx('Hvor mange barn har du?', 'Сколько у тебя детей?', ['Hva', 'bor']),
      buildEx('Har du søsken?', 'У тебя есть братья и сёстры?', ['Hva', 'Du har']),
      buildEx('Hvor gammel er du?', 'Сколько тебе лет?', ['Hva', 'bor']),
    ],
  },

  // ---------------------------------------------------------------- ikke
  neg: {
    why: 'Слово «ikke» — это «не». Оно ставится на строго определённое место, а не перед глаголом, как в русском.',
    yes: ['В обычном предложении: после глагола. Jeg spiser ikke fisk.', 'Если есть помощник (kan, vil, skal, må): после него. Jeg kan ikke spise.', 'В вопросе: после «кто». Spiser du ikke fisk?'],
    no: ['Не ставь «ikke» перед глаголом: «Jeg ikke spiser» — ошибка (так говорят по-русски, но не по-норвежски).', 'Для «никакой, ни одного» есть «ingen»: Jeg har ingen bil.'],
    formula: [
      ['Обычное предложение', 'кто + глагол + ikke + что', 'Jeg liker ikke kaffe.'],
      ['С помощником', 'кто + kan + ikke + глагол', 'Jeg kan ikke spise.'],
      ['Начало со времени', 'время + глагол + кто + ikke', 'I dag spiser jeg ikke.'],
    ],
    breakdown: [
      { ru: 'Я не ем рыбу.', parts: [p('S', 'jeg'), p('V', 'spiser'), p('NEG', 'ikke'), p('O', 'fisk')], end: '.' },
      { ru: 'Я не могу есть рыбу.', parts: [p('S', 'jeg'), p('V', 'kan'), p('NEG', 'ikke'), p('INF', 'spise'), p('O', 'fisk')], end: '.' },
    ],
    mistakes: [
      ['Jeg ikke liker kaffe.', 'Jeg liker ikke kaffe.', '«ikke» стоит после глагола.'],
      ['Jeg ikke kan spise.', 'Jeg kan ikke spise.', '«ikke» — после kan.'],
      ['I dag jeg spiser ikke.', 'I dag spiser jeg ikke.', 'Сначала глагол (2-е место), потом «кто», потом ikke.'],
    ],
    practice: () => [
      buildEx('Jeg liker ikke kaffe.', 'Я не люблю кофе.', ['ikke liker', 'Jeg ikke']),
      buildEx('Hun spiser ikke fisk.', 'Она не ест рыбу.', ['ikke spiser']),
      buildEx('Jeg kan ikke spise.', 'Я не могу есть.', ['ikke kan']),
      buildEx('Vi bor ikke i Oslo.', 'Мы не живём в Осло.', ['ikke bor']),
      buildEx('I dag spiser jeg ikke.', 'Сегодня я не ем.', ['jeg ikke']),
    ],
  },

  // ---------------------------------------------------------------- модальные
  modal: {
    why: 'Kan, vil, skal, må — «помощники»: могу, хочу, буду / должен (по плану), должен. Они ставятся перед обычным глаголом и сами решают, что мы хотим сказать.',
    yes: ['kan — могу / умею: Jeg kan svømme.', 'vil — хочу: Jeg vil spise.', 'skal — собираюсь, по плану: Jeg skal reise i morgen.', 'må — должен, обязан: Jeg må jobbe.'],
    no: ['После помощника «å» не нужно: Jeg kan spise (не «å spise»).', 'Помощник не меняется по лицам: jeg kan, han kan, de kan.', 'Второй глагол — в начальной форме (инфинитив), без окончаний: kan spise (не «kan spiser»).'],
    formula: [
      ['Схема', 'кто + помощник + глагол (инфинитив)', 'Jeg vil spise fisk.'],
      ['Вопрос', 'помощник + кто + глагол', 'Kan du hjelpe meg?'],
      ['Отрицание', 'помощник + ikke + глагол', 'Jeg kan ikke komme.'],
    ],
    breakdown: [
      { ru: 'Я хочу есть рыбу.', parts: [p('S', 'jeg'), p('V', 'vil'), p('INF', 'spise'), p('O', 'fisk')], end: '.' },
      { ru: 'Завтра я должен работать.', parts: [p('T', 'i morgen'), p('V', 'må'), p('S', 'jeg'), p('INF', 'jobbe')], end: '.' },
    ],
    mistakes: [
      ['Jeg kan å spise.', 'Jeg kan spise.', 'После kan «å» не нужно.'],
      ['Jeg kan spiser.', 'Jeg kan spise.', 'После помощника — инфинитив (spise).'],
      ['Han kaner svømme.', 'Han kan svømme.', 'Помощник не меняется по лицам.'],
    ],
    practice: () => [
      ch('Jeg ___ spise fisk. (хочу)', 'vil', ['vil', 'kan', 'må'], 'vil — хочу'),
      ch('Jeg ___ jobbe i dag. (должен)', 'må', ['må', 'vil', 'er'], 'må — должен'),
      ch('Jeg kan ___ norsk. (snakke)', 'snakke', ['snakke', 'snakker', 'å snakke'], 'После kan — инфинитив без «å».'),
      ch('Vi skal ___ i morgen. (reise)', 'reise', ['reise', 'reiser', 'å reise'], 'После skal — инфинитив без «å».'),
      buildEx('Jeg kan ikke komme.', 'Я не могу прийти.', ['å', 'kommer']),
      buildEx('Kan du hjelpe meg?', 'Ты можешь мне помочь?', ['å', 'hjelper']),
    ],
  },

  // ---------------------------------------------------------------- прошедшее
  past: {
    why: 'В норвежском два основных «прошлых» времени. Выбор простой: названо точное время в прошлом — preteritum (spiste), говоришь «уже» или «хоть раз» — perfektum (har spist).',
    yes: ['preteritum (spiste) — точное время: i går, i fjor, for to dager siden. I går spiste jeg fisk.', 'perfektum (har spist) — «уже», «когда-нибудь», связь с сегодня: Jeg har spist. Har du vært i Norge?'],
    no: ['С точным временем perfektum не ставят: «I går har jeg spist» — ошибка.', 'Для «живу до сих пор» берут perfektum: Jeg har bodd her i to år.', 'Pluskvamperfekt (hadde spist) — «ещё раньше», нужен позже.'],
    formula: [
      ['Preteritum, группа 1', 'основа + -et', 'jobbe → jobbet, bruke → brukte'],
      ['Preteritum, группа 2', 'основа + -te / -de', 'spise → spiste, bo → bodde'],
      ['Сильные (меняют гласную)', 'выучить', 'gå → gikk, se → så, komme → kom'],
      ['Perfektum', 'har + причастие', 'har spist, har bodd, har gått'],
    ],
    breakdown: [
      { ru: 'Вчера я ел рыбу.', parts: [p('T', 'i går'), p('V', 'spiste'), p('S', 'jeg'), p('O', 'fisk')], end: '.' },
      { ru: 'Я уже поел.', parts: [p('S', 'jeg'), p('V', 'har'), p('INF', 'spist')], end: '.' },
    ],
    mistakes: [
      ['I går har jeg spist fisk.', 'I går spiste jeg fisk.', 'Со словом «вчера» — preteritum.'],
      ['Jeg spiste allerede.', 'Jeg har allerede spist.', '«Уже» — perfektum.'],
      ['I går jeg spiste fisk.', 'I går spiste jeg fisk.', 'И в прошедшем глагол на 2-м месте.'],
    ],
    practice: () => [
      ty('I går ___ jeg fisk. (spise)', 'spiste', 'Точное время → preteritum'),
      ty('Hun ___ i Oslo i fjor. (bo)', 'bodde', 'bo → bodde'),
      ty('I fjor ___ vi til Norge. (reise)', 'reiste', 'reise → reiste'),
      ty('Han ___ til skolen i går. (gå)', 'gikk', 'gå → gikk (сильный глагол)'),
      ty('Jeg har allerede ___. (spise)', 'spist', 'har + причастие'),
      ty('Har du noen gang ___ i Norge? (være)', 'vært', 'være → har vært'),
    ],
  },

  // ---------------------------------------------------------------- будущее
  fut: {
    why: 'Отдельной формы будущего времени в норвежском нет. Говорят с помощью «skal», «vil», «kommer til å» или просто настоящим временем с указанием на завтра.',
    yes: ['skal — план, решение: I morgen skal jeg jobbe.', 'vil — желание или обещание: Jeg vil hjelpe deg.', 'kommer til å — прогноз, «скорее всего»: Det kommer til å regne.', 'Просто настоящее время + время: Jeg reiser i morgen.'],
    no: ['После skal и vil — инфинитив без «å»: Jeg skal reise (не «å reise»).', 'После «kommer til» ставится «å»: kommer til å regne.'],
    formula: [
      ['План', 'кто + skal + глагол', 'Jeg skal spise.'],
      ['Желание', 'кто + vil + глагол', 'Jeg vil spise.'],
      ['Прогноз', 'кто + kommer til å + глагол', 'Det kommer til å regne.'],
      ['Быстро', 'настоящее + i morgen', 'Jeg spiser i morgen.'],
    ],
    breakdown: [
      { ru: 'Завтра я поеду в Осло.', parts: [p('T', 'i morgen'), p('V', 'skal'), p('S', 'jeg'), p('INF', 'reise'), p('P', 'til Oslo')], end: '.' },
      { ru: 'Будет дождь.', parts: [p('S', 'det'), p('V', 'kommer'), p('INF', 'til å regne')], end: '.' },
    ],
    mistakes: [
      ['Jeg skal å reise.', 'Jeg skal reise.', 'После skal «å» не нужно.'],
      ['I morgen jeg skal jobbe.', 'I morgen skal jeg jobbe.', 'Глагол (skal) — на 2-м месте.'],
      ['Det kommer til regne.', 'Det kommer til å regne.', 'После «kommer til» нужно «å».'],
    ],
    practice: () => [
      ch('I morgen ___ jeg reise. (по плану)', 'skal', ['skal', 'kan', 'har'], 'skal — план'),
      ch('Jeg skal ___ i morgen.', 'jobbe', ['jobbe', 'jobber', 'å jobbe'], 'После skal — инфинитив без «å»'),
      ch('Det ___ til å regne i morgen.', 'kommer', ['kommer', 'kommer til', 'skal til'], 'kommer til å + инфинитив'),
      buildEx('I morgen skal jeg jobbe.', 'Завтра я буду работать.', ['jeg skal', 'å']),
      buildEx('Jeg reiser til Oslo i morgen.', 'Я еду в Осло завтра.', ['skal', 'å']),
    ],
  },

  // ---------------------------------------------------------------- предлоги
  prep: {
    why: 'Предлоги в норвежском не всегда совпадают с русскими. Лучше выучить несколько частых связок целиком: bo i Oslo, jobbe på skole, reise til Norge.',
    yes: ['i — внутри: i Oslo, i Norge, i huset, i byen.', 'på — на поверхности и «на работе / в школе / на курсе»: på bordet, på jobb, på skolen, på norskkurs.', 'til — «куда» (направление): reise til Norge, gå til butikken.', 'fra — «откуда»: komme fra Ukraina.', 'med — «с»: kaffe med melk.'],
    no: ['Не говори «på Oslo» или «på Norge»: города и страны — с «i».', 'Для места, где ты учишься или работаешь, часто «på»: på skolen, på jobb — а не «i skolen».', 'Направление «куда» — не «i», а «til»: «Jeg reiser i Norge» — ошибка.'],
    formula: [
      ['Где (город, страна)', 'i + место', 'Jeg bor i Oslo.'],
      ['Где (школа, работа, курс)', 'på + место', 'Jeg er på skolen. Jeg er på jobb.'],
      ['Куда', 'til + место', 'Jeg reiser til Norge.'],
      ['Откуда', 'fra + место', 'Jeg kommer fra Ukraina.'],
    ],
    breakdown: [
      { ru: 'Я живу в Осло.', parts: [p('S', 'jeg'), p('V', 'bor'), p('P', 'i Oslo')], end: '.' },
      { ru: 'Я иду в школу.', parts: [p('S', 'jeg'), p('V', 'går'), p('P', 'på skolen')], end: '.' },
    ],
    mistakes: [
      ['Jeg bor på Oslo.', 'Jeg bor i Oslo.', 'Город — с «i».'],
      ['Jeg er i skolen.', 'Jeg er på skolen.', 'Школа, работа, курс — «på».'],
      ['Jeg reiser i Norge.', 'Jeg reiser til Norge.', 'Направление — «til».'],
    ],
    practice: () => [
      ch('Jeg bor ___ Oslo.', 'i', ['i', 'på', 'til'], 'Город — i'),
      ch('Jeg er ___ jobb.', 'på', ['på', 'i', 'til'], 'på jobb — на работе'),
      ch('Jeg reiser ___ Norge. (куда)', 'til', ['til', 'i', 'fra'], 'Направление — til'),
      ch('Jeg kommer ___ Ukraina. (откуда)', 'fra', ['fra', 'til', 'i'], 'Откуда — fra'),
      ch('Mali er ___ norskkurs.', 'på', ['på', 'i', 'til'], 'på norskkurs — на курсе'),
      ch('Kaffe ___ melk. (с)', 'med', ['med', 'på', 'i'], 'med — с'),
    ],
  },

  // ---------------------------------------------------------------- прилагательные
  adj: {
    why: 'Прилагательное согласуется с существительным, как и в русском, но по-своему: форма зависит от рода и числа. К среднему роду добавляют -t, ко множественному — -e.',
    yes: ['en-слово и ei-слово: слово без окончания: en stor bil, ei stor bok.', 'et-слово: +t: et stort hus.', 'Много: +e: store biler, store hus.'],
    no: ['К среднему роду нельзя ставить форму без -t: «et stor hus» — ошибка.', 'Есть особые слова: liten → en liten bil, et lite hus, во мн. числе: små biler. Их выучи отдельно.', 'В определённой форме перед словом нужен «двойной» артикль: den store bilen. Это уже следующий уровень.'],
    formula: [
      ['en / ei', 'слово без окончания', 'en stor bil, ei stor bok'],
      ['et', '+ -t', 'et stort hus'],
      ['Много', '+ -e', 'store biler, store hus'],
    ],
    breakdown: [
      { ru: 'У меня большая машина.', parts: [p('S', 'jeg'), p('V', 'har'), p('O', 'en stor bil')], end: '.' },
      { ru: 'У неё большой дом.', parts: [p('S', 'hun'), p('V', 'har'), p('O', 'et stort hus')], end: '.' },
    ],
    mistakes: [
      ['et stor hus', 'et stort hus', 'hus — среднего рода → stort.'],
      ['en store bil', 'en stor bil', 'Для одного en-слова окончание не нужно.'],
      ['store hus (про один дом)', 'et stort hus', 'Один предмет — без -e.'],
    ],
    practice: () => [
      ty('en ___ bil (stor)', 'stor', 'en-слово: без окончания'),
      ty('et ___ hus (stor)', 'stort', 'et-слово: +t'),
      ty('to ___ biler (stor)', 'store', 'Много: +e'),
      ty('ei ___ bok (ny)', 'ny', 'ei-слово: без окончания'),
      ty('et ___ eple (rød)', 'rødt', 'et-слово: +t'),
      ty('tre ___ hus (stor)', 'store', 'Много: +e'),
    ],
  },
};
