// Правила A1–A2, часть 2: формы слов (существительные, местоимения, прилагательные, глаголы).
import { p, ch, ty, gd } from './rulesKit';
import type { ClearRule } from './rulesKit';

export const MORE1: Record<string, ClearRule> = {
  // ---------------------------------------------------------------- «те самые»
  defpl: {
    why: 'Когда много предметов и они уже известны («те самые машины»), к слову во множественном числе добавляют хвостик -ene. Артикля нет.',
    yes: ['Много известных предметов: Bilene er røde. Jeg liker bøkene.', 'Хвостик ставится на множественное число, а не на «bil»: biler → bilene.'],
    no: ['Если «просто много машин» — хвостика не нужно: Jeg har to biler.', 'Одно слово — один хвостик: не «bilerene», а «bilene».'],
    formula: [
      ['Большинство слов', '-er → -ene', 'biler → bilene, jenter → jentene'],
      ['Слова на -e', '-er → -ene', 'epler → eplene, gater → gatene'],
      ['et-слова без окончания', '+ -ene', 'hus → husene'],
      ['Особое слово', 'выучить', 'barn → barna, menn → mennene'],
    ],
    breakdown: [
      { ru: 'Машины красные.', parts: [p('S', 'bilene'), p('V', 'er'), p('O', 'røde')], end: '.' },
      { ru: 'Я люблю эти книги.', parts: [p('S', 'jeg'), p('V', 'liker'), p('O', 'bøkene')], end: '.' },
    ],
    mistakes: [
      ['Bilerene er røde.', 'Bilene er røde.', 'Хвостик ставится вместо -er, а не после.'],
      ['Bilene er rød.', 'Bilene er røde.', 'Прилагательное тоже во мн. числе: +e.'],
      ['Jeg ser husa.', 'Jeg ser husene.', 'Для hus правильно husene.'],
    ],
    practice: () => [
      ty('to biler → «те самые машины»', 'bilene', 'biler → bilene'),
      ty('tre jenter → «те самые девочки»', 'jentene', 'jenter → jentene'),
      ty('to hus → «те самые дома»', 'husene', 'hus → husene'),
      ty('fire epler → «те самые яблоки»', 'eplene', 'epler → eplene'),
      ty('to bøker → «те самые книги»', 'bøkene', 'bøker → bøkene'),
      ty('to barn → «те самые дети»', 'barna', 'barn → barna (особое слово)'),
    ],
  },

  // ---------------------------------------------------------------- я / меня
  pron: {
    why: 'У местоимений две формы: кто делает (jeg) и кого/что затронуло действие (meg). В русском это «я» и «меня». Норвежский смотрит на роль в предложении.',
    yes: ['Кто делает — jeg, du, han, hun, vi, dere, de: Jeg ser deg.', 'Кого / что — meg, deg, ham, henne, oss, dere, dem: Du ser meg.', 'После предлога тоже форма «кого»: Jeg bor hos deg. Hun går med oss.'],
    no: ['Нельзя ставить jeg там, где «меня»: «Han ser jeg» — ошибка.', 'dere (вы) и de (они) в роли «кого» меняются: dere остаётся dere, de → dem.'],
    formula: [
      ['я → меня', 'jeg → meg', 'Han ser meg.'],
      ['ты → тебя', 'du → deg', 'Jeg ser deg.'],
      ['он → его / она → её', 'han → ham, hun → henne', 'Jeg ser ham. Jeg ser henne.'],
      ['мы → нас / они → их', 'vi → oss, de → dem', 'Hun ser oss. Vi ser dem.'],
    ],
    breakdown: [
      { ru: 'Я вижу тебя.', parts: [p('S', 'jeg'), p('V', 'ser'), p('O', 'deg')], end: '.' },
      { ru: 'Она помогает нам.', parts: [p('S', 'hun'), p('V', 'hjelper'), p('O', 'oss')], end: '.' },
    ],
    mistakes: [
      ['Han ser jeg.', 'Han ser meg.', 'Здесь «меня», нужно meg.'],
      ['Meg heter Ola.', 'Jeg heter Ola.', 'Кто делает — jeg.'],
      ['Jeg liker du.', 'Jeg liker deg.', '«Тебя» — deg.'],
    ],
    practice: () => [
      ch('Hun ser ___. (меня)', 'meg', ['meg', 'jeg', 'deg'], '«Меня» — meg'),
      ch('Jeg ser ___. (тебя)', 'deg', ['deg', 'du', 'meg'], '«Тебя» — deg'),
      ch('Jeg kjenner ___. (его)', 'ham', ['ham', 'han', 'henne'], '«Его» — ham'),
      ch('Han hjelper ___. (нас)', 'oss', ['oss', 'vi', 'dem'], '«Нас» — oss'),
      ch('___ heter Mali. (она)', 'Hun', ['Hun', 'Henne', 'Ham'], 'Кто делает — hun'),
      ch('Jeg ser ___. (их)', 'dem', ['dem', 'de', 'oss'], '«Их» — dem'),
    ],
  },

  // ---------------------------------------------------------------- den / det
  den: {
    why: 'Про вещи в русском «он / она / оно» зависит от рода. В норвежском проще: для en-слов (и ei-слов) говорят den, для et-слов — det.',
    yes: ['en bil → den: Bilen er ny. Den er rød.', 'ei bok → den: Boka er god. Den er ny.', 'et hus → det: Huset er stort. Det er gammelt.', 'Про людей говорят han / hun: Mannen er lærer. Han er snill.'],
    no: ['Нельзя ставить den про et-слово: «Huset er stort. Den er gammelt» — ошибка.', 'В «Det regner» и «Det er kaldt» det — просто пустое слово, ни про какой предмет.'],
    formula: [
      ['en / ei-слово', 'den', 'Bilen er ny. Den er rød.'],
      ['et-слово', 'det', 'Huset er stort. Det er gammelt.'],
      ['Много предметов', 'de', 'Bilene er nye. De er røde.'],
    ],
    breakdown: [
      { ru: 'Машина новая. Она красная.', parts: [p('S', 'den'), p('V', 'er'), p('O', 'rød')], end: '.' },
      { ru: 'Дом большой. Он старый.', parts: [p('S', 'det'), p('V', 'er'), p('O', 'gammelt')], end: '.' },
    ],
    mistakes: [
      ['Huset er stort. Den er gammelt.', 'Huset er stort. Det er gammelt.', 'hus — et-слово, значит det.'],
      ['Bilen er ny. Det er rød.', 'Bilen er ny. Den er rød.', 'bil — en-слово, значит den.'],
      ['Bilene er nye. Den er røde.', 'Bilene er nye. De er røde.', 'Много — de.'],
    ],
    practice: () => [
      ch('Bilen er ny. ___ er rød.', 'Den', ['Den', 'Det', 'De'], 'bil — en-слово'),
      ch('Huset er stort. ___ er gammelt.', 'Det', ['Det', 'Den', 'De'], 'hus — et-слово'),
      ch('Boka er ny. ___ er god.', 'Den', ['Den', 'Det', 'De'], 'bok — ei-слово'),
      ch('Eplet er rødt. ___ er godt.', 'Det', ['Det', 'Den', 'De'], 'eple — et-слово'),
      ch('Bilene er nye. ___ er røde.', 'De', ['De', 'Den', 'Det'], 'Много предметов'),
    ],
  },

  // ---------------------------------------------------------------- sin / si / sitt
  sin: {
    why: 'В русском «свой» заменяет «его / её / их», когда речь про того, кто делает. В норвежском для этого есть sin, si, sitt, sine. Они показывают: «чья вещь — моя / его / её (того же человека)».',
    yes: ['Хозяин — подлежащее (кто делает) и это 3-е лицо: Ola vasker sin bil (свою).', 'Формы как у min: sin (en), si (ei), sitt (et), sine (мн. число).'],
    no: ['Если вещь чужая — hans / hennes: Ola ser Per. Han ser hans bil (Пера).', 'Для jeg и du всегда min / din: Jeg vasker min bil.', 'Само подлежащее не может содержать sin: «Sin bil er ny» — ошибка.'],
    formula: [
      ['en-слово', 'sin', 'Hun vasker sin bil.'],
      ['ei-слово', 'si', 'Hun leser si bok.'],
      ['et-слово', 'sitt', 'Han har sitt hus.'],
      ['Много', 'sine', 'De har sine bøker.'],
    ],
    breakdown: [
      { ru: 'Она моет свою машину.', parts: [p('S', 'hun'), p('V', 'vasker'), p('O', 'sin bil')], end: '.' },
      { ru: 'Он любит свою маму.', parts: [p('S', 'han'), p('V', 'elsker'), p('O', 'sin mor')], end: '.' },
    ],
    mistakes: [
      ['Sin bil er ny.', 'Hans bil er ny.', 'sin нельзя ставить в подлежащем.'],
      ['Jeg vasker sin bil.', 'Jeg vasker min bil.', 'С jeg — только min.'],
      ['Hun har sin hus.', 'Hun har sitt hus.', 'hus — et-слово, значит sitt.'],
    ],
    practice: () => [
      ch('Ola vasker ___ bil. (свою)', 'sin', ['sin', 'si', 'sitt'], 'bil — en-слово'),
      ch('Anna leser ___ bok. (свою)', 'si', ['si', 'sin', 'sitt'], 'bok — ei-слово'),
      ch('Han har ___ hus. (своё)', 'sitt', ['sitt', 'sin', 'si'], 'hus — et-слово'),
      ch('De har ___ bøker. (свои)', 'sine', ['sine', 'sin', 'sitt'], 'Много — sine'),
      ch('Jeg vasker ___ bil. (мою)', 'min', ['min', 'sin', 'hans'], 'С jeg — min'),
      ch('Ola ser Per. Han ser ___ bil. (Пера)', 'hans', ['hans', 'sin', 'min'], 'Чужая вещь — hans'),
    ],
  },

  // ---------------------------------------------------------------- den store bilen
  adjdef: {
    why: 'Когда говорят про «ту самую» вещь с прилагательным, норвежский ставит слово «den / det / de» перед прилагательным и хвостик на существительное. Прилагательное везде получает -e.',
    yes: ['en / ei: den store bilen, den røde boka.', 'et: det store huset.', 'Много: de store bilene.'],
    no: ['Без den/det/de нельзя: «store bilen» — ошибка.', 'Прилагательное не меняется по роду: всегда -e.', 'liten меняется особо: den lille gutten, det lille barnet, de små barna.'],
    formula: [
      ['en / ei', 'den + прил.-e + слово+хвостик', 'den store bilen'],
      ['et', 'det + прил.-e + слово+хвостик', 'det store huset'],
      ['Много', 'de + прил.-e + слово+хвостик', 'de store bilene'],
    ],
    breakdown: [
      { ru: 'Большая машина красная.', parts: [p('S', 'den store bilen'), p('V', 'er'), p('O', 'rød')], end: '.' },
      { ru: 'Я вижу тот большой дом.', parts: [p('S', 'jeg'), p('V', 'ser'), p('O', 'det store huset')], end: '.' },
    ],
    mistakes: [
      ['store bilen', 'den store bilen', 'Нужен den (det, de).'],
      ['den stor bilen', 'den store bilen', 'После den — всегда -e.'],
      ['den store bil', 'den store bilen', 'На слове нужен хвостик.'],
    ],
    practice: () => [
      ty('den ___ bilen (stor)', 'store', 'После den: +e'),
      ty('det ___ huset (ny)', 'nye', 'После det: +e'),
      ty('de ___ bøkene (gammel)', 'gamle', 'gammel → gamle'),
      ty('den ___ boka (rød)', 'røde', '+e'),
      ty('det ___ barnet (liten)', 'lille', 'liten — особое слово: lille'),
    ],
  },

  // ---------------------------------------------------------------- сравнение
  comp: {
    why: 'Чтобы сказать «больше / самый большой», к прилагательному добавляют окончания. Для «чем» ставят enn.',
    yes: ['Больше: +ere: ny → nyere, rask → raskere.', 'Самый: +est: ny → nyest, rask → raskest.', 'Чем: enn: Oslo er større enn Bergen.'],
    no: ['Не ставь «mer» перед прилагательным: «mer stor» — ошибка.', 'Для «чем» не «som», а «enn»: større enn.', 'Некоторые слова неправильные, их выучи.'],
    formula: [
      ['Обычно', '+ere, +est', 'rask → raskere → raskest'],
      ['Особые', 'выучить', 'stor → større → størst; liten → mindre → minst'],
      ['Ещё особые', 'выучить', 'god → bedre → best; mange → flere → flest'],
      ['Чем', 'enn', 'Oslo er større enn Bergen.'],
    ],
    breakdown: [
      { ru: 'Осло больше Бергена.', parts: [p('S', 'Oslo'), p('V', 'er'), p('O', 'større enn Bergen')], end: '.' },
      { ru: 'Это самый лучший день.', parts: [p('S', 'det'), p('V', 'er'), p('O', 'den beste dagen')], end: '.' },
    ],
    mistakes: [
      ['Oslo er mer stor enn Bergen.', 'Oslo er større enn Bergen.', '«Больше» — окончание, а не слово mer.'],
      ['Jeg er høyere som deg.', 'Jeg er høyere enn deg.', '«Чем» — enn.'],
      ['Han er godere enn meg.', 'Han er bedre enn meg.', 'god → bedre.'],
    ],
    practice: () => [
      ty('rask → «быстрее»', 'raskere', '+ere'),
      ty('billig → «дешевле»', 'billigere', '+ere'),
      ty('billig → «самый дешёвый»', 'billigst', '+st: слово на -ig'),
      ty('stor → «больше»', 'større', 'Особое слово'),
      ty('god → «лучше»', 'bedre', 'Особое слово'),
      ty('Oslo er større ___ Bergen.', 'enn', '«Чем» — enn'),
    ],
  },

  // ---------------------------------------------------------------- инфинитив и å
  inf: {
    why: 'Инфинитив — это словарная форма глагола («есть», «читать»). В норвежском перед ним обычно стоит маленькое слово å, как русское «-ть» уже включено.',
    yes: ['Обычно: å + глагол: å spise, å lese, å reise.', 'После liker, har lyst til, det er lett/vanskelig: Jeg liker å lese. Det er vanskelig å lære norsk.', 'После предлога: Jeg har lyst til å reise.'],
    no: ['После помощников kan, vil, skal, må, bør «å» нет: Jeg kan svømme.', 'После «la» и «se/høre + кто-то»: Jeg lar deg gå — «å» нет.'],
    formula: [
      ['Обычно', 'å + глагол', 'Jeg liker å lese.'],
      ['После kan / vil / skal / må', 'без å', 'Jeg kan lese.'],
      ['После предлога', 'å + глагол', 'Jeg har lyst til å reise.'],
    ],
    breakdown: [
      { ru: 'Я люблю читать.', parts: [p('S', 'jeg'), p('V', 'liker'), p('INF', 'å lese')], end: '.' },
      { ru: 'Я могу читать.', parts: [p('S', 'jeg'), p('V', 'kan'), p('INF', 'lese')], end: '.' },
    ],
    mistakes: [
      ['Jeg kan å svømme.', 'Jeg kan svømme.', 'После kan «å» не нужен.'],
      ['Jeg liker lese.', 'Jeg liker å lese.', 'После liker — å.'],
      ['Jeg må å jobbe.', 'Jeg må jobbe.', 'После må — без å.'],
    ],
    practice: () => [
      ch('Jeg kan ___.', 'svømme', ['svømme', 'å svømme', 'svømmer'], 'После kan — без å'),
      ch('Jeg liker ___.', 'å lese', ['å lese', 'lese', 'leser'], 'После liker — å'),
      ch('Jeg må ___.', 'jobbe', ['jobbe', 'å jobbe', 'jobber'], 'После må — без å'),
      ch('Det er vanskelig ___ norsk.', 'å lære', ['å lære', 'lære', 'lærer'], 'После vanskelig — å'),
      ch('Jeg har lyst til ___.', 'å reise', ['å reise', 'reise', 'reiser'], 'После предлога — å'),
    ],
  },

  // ---------------------------------------------------------------- повелительное
  imp: {
    why: 'Приказ, просьба, совет. В русском: «Ешь! Приходи!» В норвежском глагол просто отбрасывает -e, никаких окончаний.',
    yes: ['Взять инфинитив и убрать -e: spise → spis, komme → kom, lese → les.', 'Глагол на гласную остаётся таким: gå → gå!', 'Для вежливости: «Vær så snill» — пожалуйста.'],
    no: ['Не добавляй -er: «Spiser!» — ошибка.', 'Для запрета: Ikke + глагол: Ikke spis!', 'Не ставь «å»: «Å spise!» — ошибка.'],
    formula: [
      ['Обычно', 'инфинитив без -e', 'spise → Spis!'],
      ['Особые', 'выучить', 'være → Vær!, komme → Kom!'],
      ['Запрет', 'Ikke + глагол', 'Ikke spis!'],
    ],
    breakdown: [
      { ru: 'Иди сюда!', parts: [p('V', 'kom'), p('P', 'hit')], end: '!' },
      { ru: 'Не ешь!', parts: [p('NEG', 'ikke'), p('V', 'spis')], end: '!' },
    ],
    mistakes: [
      ['Spiser!', 'Spis!', 'Приказ — глагол без окончания.'],
      ['Å komme hit!', 'Kom hit!', 'Без å.'],
      ['Spis ikke!', 'Ikke spis!', 'Запрет: ikke ставится первым.'],
    ],
    practice: () => [
      ty('spise → «Ешь!»', 'spis', 'Убрать -e'),
      ty('komme → «Приди!»', 'kom', 'komme → kom'),
      ty('lese → «Читай!»', 'les', 'Убрать -e'),
      ty('vente → «Подожди!»', 'vent', 'Убрать -e'),
      ty('være → «Будь!»', 'vær', 'være → vær'),
      ty('Запрет: «Не ешь!»', 'ikke spis', 'Ikke + глагол'),
    ],
  },

  // ---------------------------------------------------------------- слабые и сильные
  strong: {
    why: 'Слабые глаголы получают правильные окончания (jobbe → jobbet). У сильных меняется гласная внутри слова, как в русском «несу — нёс». Эти формы нужно запомнить.',
    yes: ['Слабые: jobbe → jobbet → jobbet; kjøpe → kjøpte → kjøpt.', 'Сильные: gå → gikk → gått; se → så → sett; komme → kom → kommet.'],
    no: ['Не добавляй окончания к сильным: «gådde» — ошибка, нужно «gikk».', 'Сильных глаголов около 100, но самых частых — 15–20. Начни с них.'],
    formula: [
      ['gå', 'gikk, gått', 'I går gikk jeg. Jeg har gått.'],
      ['se', 'så, sett', 'I går så jeg en film. Jeg har sett.'],
      ['komme', 'kom, kommet', 'I fjor kom vi hit. Vi har kommet.'],
      ['skrive', 'skrev, skrevet', 'Han skrev en bok. Han har skrevet.'],
    ],
    breakdown: [
      { ru: 'Вчера я видел фильм.', parts: [p('T', 'i går'), p('V', 'så'), p('S', 'jeg'), p('O', 'en film')], end: '.' },
      { ru: 'Я уже видел его.', parts: [p('S', 'jeg'), p('V', 'har'), p('INF', 'sett'), p('O', 'den')], end: '.' },
    ],
    mistakes: [
      ['Jeg gådde til skolen.', 'Jeg gikk til skolen.', 'gå — сильный глагол: gikk.'],
      ['Jeg har sedd en film.', 'Jeg har sett en film.', 'se → sett.'],
      ['Han kommet i går.', 'Han kom i går.', 'Для прошлого — kom, без har — не kommet.'],
    ],
    practice: () => [
      ty('Jeg ___ en film i går. (se)', 'så', 'se → så'),
      ty('Hun ___ til skolen. (gå, вчера)', 'gikk', 'gå → gikk'),
      ty('Vi ___ til Norge i fjor. (komme)', 'kom', 'komme → kom'),
      ty('Han ___ en bok. (skrive, вчера)', 'skrev', 'skrive → skrev'),
      ty('Jeg har ___ en film. (se)', 'sett', 'se → sett'),
      ty('Jeg har ___ en bok. (skrive)', 'skrevet', 'skrive → skrevet'),
    ],
  },

  // ---------------------------------------------------------------- 4 формы
  forms: {
    why: 'У каждого существительного четыре формы: один / много, и «просто» / «тот самый». Эту таблицу полезно знать наизусть для каждого слова.',
    yes: ['Один, просто: en bil. Один, тот самый: bilen.', 'Много, просто: biler. Много, те самые: bilene.', 'Учи слово сразу четырьмя формами.'],
    no: ['Не ставь артикль после хвостика: «en bilen» — ошибка.', 'У некоторых слов множественное число такое же: et hus → hus → husene.'],
    formula: [
      ['en-слово', 'bil, bilen, biler, bilene', 'en bil, bilen, to biler, bilene'],
      ['ei-слово', 'bok, boka, bøker, bøkene', 'ei bok, boka, to bøker, bøkene'],
      ['et-слово', 'hus, huset, hus, husene', 'et hus, huset, to hus, husene'],
      ['et-слово на -e', 'eple, eplet, epler, eplene', 'et eple, eplet, to epler, eplene'],
    ],
    breakdown: [
      { ru: 'У меня машина. Машина красная.', parts: [p('S', 'bilen'), p('V', 'er'), p('O', 'rød')], end: '.' },
      { ru: 'Машины красные.', parts: [p('S', 'bilene'), p('V', 'er'), p('O', 'røde')], end: '.' },
    ],
    mistakes: [
      ['to bilene', 'to biler', 'Просто «две машины» — без хвостика.'],
      ['Huset er stor.', 'Huset er stort.', 'Прилагательное среднего рода: +t.'],
      ['Jeg ser bil.', 'Jeg ser en bil.', 'Одна машина — нужен артикль.'],
    ],
    practice: () => [
      ty('en gutt → «много мальчиков»: to ___', 'gutter', '+er'),
      ty('en gutt → «те самые мальчики»: ___', 'guttene', '+ene'),
      ty('et barn → «те самые дети»: ___', 'barna', 'barn → barna'),
      ty('ei bok → «та самая книга»: ___', 'boka', 'ei-слово: +a', { alts: ['boken'] }),
      ty('et eple → «те самые яблоки»: ___', 'eplene', 'epler → eplene'),
      ty('en gate → «те самые улицы»: ___', 'gatene', 'gater → gatene'),
    ],
  },

  // ---------------------------------------------------------------- род по окончанию
  gendhint: {
    why: 'Род слова почти всегда нужно просто выучить. Но у многих слов по окончанию можно угадать его почти точно, это экономит много времени.',
    yes: ['en: -ing (en forklaring), -sjon (en stasjon), -tet (en kvalitet), -else (en følelse), -er у профессий (en lærer).', 'et: -skap (et vennskap), -ment (et argument), -um (et museum), -eri (et bakeri).', 'Для слов, которых нет в списке, учи с артиклем сразу.'],
    no: ['У правил есть исключения: очень короткие слова (en, ei, et) не угадаются.', 'Не полагайся только на «звучит как».'],
    formula: [
      ['en', '-ing, -sjon, -tet, -else, -er (человек)', 'en løsning, en stasjon, en kvalitet'],
      ['et', '-skap, -ment, -um, -eri', 'et vennskap, et museum, et bakeri'],
    ],
    breakdown: [
      { ru: 'У меня есть решение.', parts: [p('S', 'jeg'), p('V', 'har'), p('O', 'en løsning')], end: '.' },
      { ru: 'Я иду в музей.', parts: [p('S', 'jeg'), p('V', 'går'), p('P', 'til museet')], end: '.' },
    ],
    mistakes: [
      ['et stasjon', 'en stasjon', '-sjon → en.'],
      ['en museum', 'et museum', '-um → et.'],
      ['et lærer', 'en lærer', 'Профессия на -er → en.'],
    ],
    practice: () => [
      gd('en stasjon', 'станция'), gd('en kvalitet', 'качество'), gd('en løsning', 'решение'),
      gd('et vennskap', 'дружба'), gd('et museum', 'музей'), gd('et argument', 'довод'),
      gd('et bakeri', 'пекарня'), gd('en lærer', 'учитель'),
    ],
  },

  // ---------------------------------------------------------------- составные слова
  compound: {
    why: 'В норвежском любят склеивать слова в одно длинное. Правило простое: род и артикль всего слова берутся от последней части.',
    yes: ['en kaffe + en kopp = en kaffekopp.', 'en bil + et dekk = et bildekk (род берётся от dekk).', 'Учи последнюю часть — и ты знаешь род всего слова.'],
    no: ['Первая часть на род не влияет.', 'Склеивай слова без пробела: «kaffe kopp» — ошибка, нужно kaffekopp.'],
    formula: [
      ['Последняя — en-слово', 'en + составное', 'en tannbørste (børste — en)'],
      ['Последняя — et-слово', 'et + составное', 'et norskkurs (kurs — et)'],
      ['Последняя — ei-слово', 'ei / en', 'ei/en kjøkkendør (dør — ei-слово)'],
    ],
    breakdown: [
      { ru: 'Я пью из чашки для кофе.', parts: [p('S', 'jeg'), p('V', 'drikker'), p('P', 'av kaffekoppen')], end: '.' },
      { ru: 'Я хожу на курс норвежского.', parts: [p('S', 'jeg'), p('V', 'går'), p('P', 'på norskkurset')], end: '.' },
    ],
    mistakes: [
      ['et kaffekopp', 'en kaffekopp', 'kopp — en-слово.'],
      ['en norskkurs', 'et norskkurs', 'kurs — et-слово.'],
      ['kaffe kopp', 'kaffekopp', 'Составное слово пишется слитно.'],
    ],
    practice: () => [
      gd('en barnehage', 'детский сад'), gd('et bildekk', 'шина'), gd('en tannbørste', 'зубная щётка'),
      gd('et norskkurs', 'курс норвежского'), gd('en kaffekopp', 'кофейная чашка'), gd('en skolesekk', 'школьный рюкзак'),
    ],
  },

  // ---------------------------------------------------------------- принадлежность
  genitiv: {
    why: 'Чтобы сказать «машина Олы», в норвежском нет падежей. Просто добавляют -s к владельцу и ставят его перед вещью.',
    yes: ['Имя + s: Olas bil, Annas bok.', 'Слово с хвостиком + s: bilens farge, husets tak.', 'Можно и так: bilen til Ola.'],
    no: ['Апостроф не нужен: «Ola\'s» — ошибка.', 'Не меняй порядок: «bil Olas» — ошибка.', 'Если имя на -s: Hans\' bil (апостроф).'],
    formula: [
      ['Имя', 'имя + s + вещь', 'Olas bil'],
      ['Предмет', 'слово+хвостик + s + вещь', 'bilens farge'],
      ['Вариант', 'вещь + til + владелец', 'bilen til Ola'],
    ],
    breakdown: [
      { ru: 'Машина Олы новая.', parts: [p('S', 'Olas bil'), p('V', 'er'), p('O', 'ny')], end: '.' },
      { ru: 'Цвет машины красный.', parts: [p('S', 'bilens farge'), p('V', 'er'), p('O', 'rød')], end: '.' },
    ],
    mistakes: [
      ['Ola\'s bil er ny.', 'Olas bil er ny.', 'Апостроф не нужен.'],
      ['Bil Olas er ny.', 'Olas bil er ny.', 'Владелец идёт перед вещью.'],
      ['Bilen farge er rød.', 'Bilens farge er rød.', 'Не забудь -s.'],
    ],
    practice: () => [
      ty('Машина Олы: ___ bil', 'Olas', 'Ola + s'),
      ty('Книга Анны: ___ bok', 'Annas', 'Anna + s'),
      ty('Цвет машины: ___ farge', 'bilens', 'bilen + s'),
      ty('Крыша дома: ___ tak', 'husets', 'huset + s'),
      ty('Игрушка ребёнка: ___ leke', 'barnets', 'barnet + s'),
    ],
  },

  // ---------------------------------------------------------------- -t
  adjt: {
    why: 'Прилагательное к et-слову получает -t (stor → stort). Но есть исключения: слова на гласную, на -ig и на -sk меняются иначе.',
    yes: ['Обычно +t: rød → rødt, god → godt, kald → kaldt.', 'На гласную: удвоение: blå → blått, grå → grått, ny → nytt.', '-nn → -nt: grønn → grønt; ещё ren → rent.'],
    no: ['-ig и -sk не меняются: et vanlig hus, et norsk hus.', 'В слове на -ll убирают одну l: snill → snilt.'],
    formula: [
      ['Обычно', '+t', 'rød → rødt, god → godt'],
      ['На гласную', '+tt', 'blå → blått, ny → nytt'],
      ['-nn и особые', '-nn → -nt; ren → rent', 'grønn → grønt, ren → rent'],
      ['-ig, -sk', 'без изменений', 'et vanlig hus, et norsk hus'],
    ],
    breakdown: [
      { ru: 'Дом синий.', parts: [p('S', 'huset'), p('V', 'er'), p('O', 'blått')], end: '.' },
      { ru: 'У неё красное яблоко.', parts: [p('S', 'hun'), p('V', 'har'), p('O', 'et rødt eple')], end: '.' },
    ],
    mistakes: [
      ['et blå hus', 'et blått hus', 'На гласную: +tt.'],
      ['et nyt hus', 'et nytt hus', 'ny → nytt, два t.'],
      ['et norskt hus', 'et norsk hus', '-sk не меняется.'],
    ],
    practice: () => [
      ty('et ___ hus (blå)', 'blått', 'blå → blått'),
      ty('et ___ hus (ny)', 'nytt', 'ny → nytt'),
      ty('et ___ eple (grønn)', 'grønt', '-nn → -nt'),
      ty('et ___ hus (norsk)', 'norsk', '-sk не меняется'),
      ty('et ___ barn (snill)', 'snilt', 'snill → snilt'),
      ty('et ___ rom (ren)', 'rent', 'ren → rent'),
    ],
  },

  // ---------------------------------------------------------------- наречие
  advadj: {
    why: 'В норвежском прилагательное и наречие часто выглядят одинаково. Чтобы сказать «как делает», берут форму на -t (как для среднего рода).',
    yes: ['Прилагательное +t: høy → høyt: Han snakker høyt.', 'vakker → vakkert, rask → raskt, god → godt.', '-ig остаётся: Hun snakker tydelig.'],
    no: ['Не оставляй форму прилагательного: «Han snakker høy» — ошибка.', 'Не путай: «Han er høy» (он высокий) и «Han snakker høyt» (громко).'],
    formula: [
      ['Обычно', 'прилагательное + t', 'høy → høyt, rask → raskt'],
      ['vakker, god', 'vakkert, godt', 'Hun synger vakkert. Han spiller godt.'],
      ['-ig', 'без изменений', 'Hun skriver tydelig.'],
    ],
    breakdown: [
      { ru: 'Он говорит громко.', parts: [p('S', 'han'), p('V', 'snakker'), p('O', 'høyt')], end: '.' },
      { ru: 'Она поёт красиво.', parts: [p('S', 'hun'), p('V', 'synger'), p('O', 'vakkert')], end: '.' },
    ],
    mistakes: [
      ['Han snakker høy.', 'Han snakker høyt.', 'Как делает — форма на -t.'],
      ['Hun synger vakker.', 'Hun synger vakkert.', 'vakker → vakkert.'],
      ['Han spiller god.', 'Han spiller godt.', 'god → godt.'],
    ],
    practice: () => [
      ty('Han snakker ___. (høy)', 'høyt', 'høy → høyt'),
      ty('Hun synger ___. (vakker)', 'vakkert', 'vakker → vakkert'),
      ty('Han kjører ___. (rask)', 'raskt', 'rask → raskt'),
      ty('Han spiller ___. (god)', 'godt', 'god → godt'),
      ty('Hun skriver ___. (tydelig)', 'tydelig', '-ig не меняется'),
    ],
  },

  // ---------------------------------------------------------------- 4 группы глаголов
  vgroups: {
    why: 'Чтобы образовать прошедшее время, нужно знать «группу» глагола. Их четыре. Три правильных и сильные.',
    yes: ['1 группа: -et, -et. jobbe → jobbet → jobbet.', '2 группа: -te, -t. kjøpe → kjøpte → kjøpt.', '3 группа: -de, -d. bo → bodde → bodd.', '4 группа: сильные, выучить: gå → gikk → gått.'],
    no: ['Нельзя ставить окончание от другой группы: «jobbte» — ошибка.', 'Новый глагол: спроси словарь, к какой группе он относится.'],
    formula: [
      ['1 группа', '-et / -et', 'jobbe → jobbet → jobbet'],
      ['2 группа', '-te / -t', 'kjøpe → kjøpte → kjøpt'],
      ['3 группа', '-de / -d', 'bo → bodde → bodd'],
      ['4 группа', 'выучить', 'gå → gikk → gått'],
    ],
    breakdown: [
      { ru: 'Вчера я работал.', parts: [p('T', 'i går'), p('V', 'jobbet'), p('S', 'jeg')], end: '.' },
      { ru: 'Вчера я купил хлеб.', parts: [p('T', 'i går'), p('V', 'kjøpte'), p('S', 'jeg'), p('O', 'brød')], end: '.' },
    ],
    mistakes: [
      ['I går jobbte jeg.', 'I går jobbet jeg.', 'jobbe — 1 группа: -et.'],
      ['Jeg har kjøpet brød.', 'Jeg har kjøpt brød.', 'kjøpe — 2 группа: -t.'],
      ['Han bote i Oslo.', 'Han bodde i Oslo.', 'bo — 3 группа: -dde.'],
    ],
    practice: () => [
      ty('I går ___ jeg. (jobbe)', 'jobbet', '1 группа: -et'),
      ty('I går ___ jeg brød. (kjøpe)', 'kjøpte', '2 группа: -te'),
      ty('I fjor ___ vi i Oslo. (bo)', 'bodde', '3 группа: -dde'),
      ty('Jeg har ___ brød. (kjøpe)', 'kjøpt', '2 группа: -t'),
      ty('Jeg har ___. (jobbe)', 'jobbet', '1 группа: -et'),
      ty('Jeg har ___ i Oslo. (bo)', 'bodd', '3 группа: -dd'),
    ],
  },
};
