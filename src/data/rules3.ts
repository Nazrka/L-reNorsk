// Правила A1–A2, часть 3: предлоги, союзы, «маленькие слова», глаголы-помощники.
import { buildEx, p, ch, ty } from './rulesKit';
import type { ClearRule } from './rulesKit';

export const MORE2: Record<string, ClearRule> = {
  // ---------------------------------------------------------------- предлоги времени
  ptime: {
    why: 'Для времени в норвежском свои предлоги. Лучше выучить их парами: på mandag, i juli, om to dager, for to år siden.',
    yes: ['på + день недели: på mandag, på lørdag.', 'i + месяц, год, «сколько длилось»: i juli, i 2026, i to timer.', 'om + «через»: om to dager. И время суток по привычке: om morgenen, om kvelden.', 'for ... siden — «назад»: for to dager siden.'],
    no: ['Нельзя «i mandag» в значении «в понедельник»: нужно «på mandag».', 'Для «через» нельзя ставить «i»: om to dager, а не «i to dager» (это «в течение двух дней»).', 'Нельзя «for to dager» без siden: for to dager siden.'],
    formula: [
      ['День недели', 'på + день', 'Vi møtes på mandag.'],
      ['Месяц, год', 'i + месяц / год', 'Jeg reiser i juli.'],
      ['Через', 'om + срок', 'Jeg kommer om to dager.'],
      ['Назад', 'for + срок + siden', 'Jeg kom for to dager siden.'],
      ['Сколько длилось', 'i + срок', 'Jeg har bodd her i tre år.'],
    ],
    breakdown: [
      { ru: 'В понедельник я работаю.', parts: [p('T', 'på mandag'), p('V', 'jobber'), p('S', 'jeg')], end: '.' },
      { ru: 'Я приеду через два дня.', parts: [p('S', 'jeg'), p('V', 'kommer'), p('T', 'om to dager')], end: '.' },
    ],
    mistakes: [
      ['Jeg reiser i mandag.', 'Jeg reiser på mandag.', 'День недели — «på».'],
      ['Jeg kommer i to dager.', 'Jeg kommer om to dager.', '«Через» — om.'],
      ['Jeg kom for to dager.', 'Jeg kom for to dager siden.', '«Назад» — for … siden.'],
    ],
    practice: () => [
      ch('Vi møtes ___ mandag.', 'på', ['på', 'i', 'om'], 'День недели — på'),
      ch('Jeg reiser ___ juli.', 'i', ['i', 'på', 'om'], 'Месяц — i'),
      ch('Jeg kommer ___ to dager. (через)', 'om', ['om', 'i', 'for'], '«Через» — om'),
      ch('Jeg har bodd her ___ tre år.', 'i', ['i', 'om', 'på'], 'Сколько длилось — i'),
      ch('Jeg kom hit for to år ___.', 'siden', ['siden', 'før', 'om'], 'for … siden — «назад»'),
      ch('Jeg står opp tidlig ___ morgenen.', 'om', ['om', 'på', 'i'], 'По привычке — om morgenen'),
    ],
  },

  // ---------------------------------------------------------------- шпаргалка
  cheat: {
    why: 'Маленькие слова å, at, om, hvis, for часто путают. Вот короткая шпаргалка: какое слово в какой ситуации.',
    yes: ['å + глагол — «делать что-то»: Jeg liker å lese.', 'at — «что» (мысль, факт): Jeg tror at han kommer.', 'om — «ли» или «о»: Jeg vet ikke om han kommer. Vi snakker om været.', 'hvis — «если»: Hvis det regner, blir jeg hjemme.', 'for — «для», «слишком», «потому что»: Jeg er redd for hunder.'],
    no: ['Не говори «at» вместо «ли»: «Jeg vet ikke at han kommer» — другое значение.', 'Не говори «å» перед «at»: «å at» — ошибка.'],
    formula: [
      ['Делать что-то', 'å + глагол', 'Jeg liker å lese.'],
      ['Что', 'at + предложение', 'Jeg tror at det er riktig.'],
      ['Ли', 'om + предложение', 'Jeg vet ikke om han kommer.'],
      ['Если', 'hvis + предложение', 'Hvis det regner, blir jeg hjemme.'],
    ],
    breakdown: [
      { ru: 'Я думаю, что он придёт.', parts: [p('S', 'jeg'), p('V', 'tror'), p('O', 'at han kommer')], end: '.' },
      { ru: 'Я не знаю, придёт ли он.', parts: [p('S', 'jeg'), p('V', 'vet'), p('NEG', 'ikke'), p('O', 'om han kommer')], end: '.' },
    ],
    mistakes: [
      ['Jeg tror å han kommer.', 'Jeg tror at han kommer.', '«Что» — at.'],
      ['Om det regner, blir jeg hjemme.', 'Hvis det regner, blir jeg hjemme.', '«Если» — hvis.'],
      ['Jeg vet ikke at han kommer.', 'Jeg vet ikke om han kommer.', '«Ли» — om.'],
    ],
    practice: () => [
      ch('Jeg liker ___ lese.', 'å', ['å', 'at', 'om'], 'å + глагол'),
      ch('Jeg tror ___ det er riktig.', 'at', ['at', 'å', 'om'], '«Что» — at'),
      ch('Jeg lurer på ___ han kommer. (ли)', 'om', ['om', 'at', 'hvis'], '«Ли» — om'),
      ch('___ det regner, blir jeg hjemme.', 'Hvis', ['Hvis', 'At', 'Om'], '«Если» — hvis'),
      ch('Jeg er redd ___ hunder.', 'for', ['for', 'om', 'å'], 'redd for'),
    ],
  },

  // ---------------------------------------------------------------- и, но, или
  ogmen: {
    why: 'Эти слова соединяют две части. Хорошая новость: после них порядок слов не меняется, как в обычном предложении.',
    yes: ['og — «и»: Jeg liker kaffe og te.', 'men — «но»: Jeg er trøtt, men jeg jobber.', 'eller — «или»: Vil du ha kaffe eller te?', 'så — «поэтому»: Jeg var trøtt, så jeg gikk hjem.'],
    no: ['После og / men / eller / for / så порядок не меняется: «Jeg er trøtt, men jobber jeg» — ошибка.', 'Но если «så» значит «потом» и стоит в начале, глагол идёт сразу за ним: Så gikk jeg hjem.'],
    formula: [
      ['и', 'og', 'Jeg liker kaffe og te.'],
      ['но', 'men + кто + глагол', 'Jeg er trøtt, men jeg jobber.'],
      ['или', 'eller', 'Kaffe eller te?'],
      ['поэтому', 'så + кто + глагол', 'Jeg var trøtt, så jeg gikk hjem.'],
    ],
    breakdown: [
      { ru: 'Я устал, но я работаю.', parts: [p('S', 'jeg'), p('V', 'er'), p('O', 'trøtt, men jeg jobber')], end: '.' },
      { ru: 'Я хочу кофе или чай.', parts: [p('S', 'jeg'), p('V', 'vil'), p('INF', 'ha'), p('O', 'kaffe eller te')], end: '.' },
    ],
    mistakes: [
      ['Jeg er trøtt, men jobber jeg.', 'Jeg er trøtt, men jeg jobber.', 'После men порядок обычный.'],
      ['Jeg var trøtt, så gikk jeg hjem.', 'Jeg var trøtt, så jeg gikk hjem.', 'Здесь så = «поэтому».'],
      ['Jeg liker kaffe men te.', 'Jeg liker kaffe og te.', '«И» — og, не men.'],
    ],
    practice: () => [
      ch('Jeg liker kaffe ___ te. (и)', 'og', ['og', 'men', 'eller'], '«И» — og'),
      ch('Jeg er trøtt, ___ jeg jobber. (но)', 'men', ['men', 'og', 'så'], '«Но» — men'),
      ch('Vil du ha kaffe ___ te?', 'eller', ['eller', 'og', 'men'], '«Или» — eller'),
      buildEx('Jeg er trøtt, men jeg jobber.', 'Я устал, но я работаю.', ['og', 'eller']),
      buildEx('Jeg var trøtt, så jeg gikk hjem.', 'Я устал, поэтому пошёл домой.', ['men', 'og']),
    ],
  },

  // ---------------------------------------------------------------- at
  at: {
    why: 'Слово «at» — это «что». Им начинают вторую часть: мысль, слух, знание. Часто «at» можно опустить в разговоре.',
    yes: ['После tror, vet, synes, sier, håper: Jeg tror at han kommer.', 'В «at-части» ikke стоит перед глаголом: Jeg tror at han ikke kommer.', 'В разговоре можно без at: Jeg tror han kommer.'],
    no: ['Не ставь «å» вместо at: «Jeg tror å han kommer» — ошибка.', 'В «at»-части не используй порядок как в вопросе.'],
    formula: [
      ['Мысль', 'tror + at + кто + глагол', 'Jeg tror at han kommer.'],
      ['Знание', 'vet + at + ...', 'Jeg vet at du er her.'],
      ['С «не»', 'at + кто + ikke + глагол', 'Jeg tror at han ikke kommer.'],
    ],
    breakdown: [
      { ru: 'Я думаю, что он придёт.', parts: [p('S', 'jeg'), p('V', 'tror'), p('O', 'at han kommer')], end: '.' },
      { ru: 'Я знаю, что ты здесь.', parts: [p('S', 'jeg'), p('V', 'vet'), p('O', 'at du er her')], end: '.' },
    ],
    mistakes: [
      ['Jeg tror å han kommer.', 'Jeg tror at han kommer.', '«Что» — at.'],
      ['Jeg tror at han kommer ikke.', 'Jeg tror at han ikke kommer.', 'В at-части ikke стоит перед глаголом.'],
      ['Jeg vet at kommer han.', 'Jeg vet at han kommer.', 'В at-части: кто → глагол.'],
    ],
    practice: () => [
      ch('Jeg vet ___ du er her.', 'at', ['at', 'å', 'om'], '«Что» — at'),
      ch('Jeg tror ___ det er riktig.', 'at', ['at', 'å', 'for'], '«Что» — at'),
      buildEx('Jeg tror at han kommer.', 'Я думаю, что он придёт.', ['å', 'om']),
      buildEx('Jeg tror at han ikke kommer.', 'Я думаю, что он не придёт.', ['å', 'om']),
    ],
  },

  // ---------------------------------------------------------------- om
  om: {
    why: 'Слово «om» встречается очень часто и имеет три основных значения. Хорошо, что контекст почти всегда подсказывает, какое.',
    yes: ['«ли»: Jeg vet ikke om han kommer.', '«о / про»: Vi snakker om været. Boka handler om en gutt.', '«через»: Jeg kommer om to dager.'],
    no: ['Для «если» нельзя «om»: «Om det regner» — ошибка, нужно «hvis».', 'Для «через» нельзя «i»: om to dager.'],
    formula: [
      ['Ли', 'om + кто + глагол', 'Jeg vet ikke om han kommer.'],
      ['О чём', 'om + что', 'Vi snakker om været.'],
      ['Через', 'om + срок', 'Jeg kommer om en time.'],
    ],
    breakdown: [
      { ru: 'Мы говорим о погоде.', parts: [p('S', 'vi'), p('V', 'snakker'), p('P', 'om været')], end: '.' },
      { ru: 'Я приду через час.', parts: [p('S', 'jeg'), p('V', 'kommer'), p('T', 'om en time')], end: '.' },
    ],
    mistakes: [
      ['Jeg vet ikke hvis han kommer.', 'Jeg vet ikke om han kommer.', '«Ли» — om, а hvis — «если».'],
      ['Vi snakker på været.', 'Vi snakker om været.', '«О чём» — om.'],
      ['Jeg kommer i en time.', 'Jeg kommer om en time.', '«Через» — om.'],
    ],
    practice: () => [
      ch('Jeg vet ikke ___ han kommer.', 'om', ['om', 'hvis', 'at'], '«Ли» — om'),
      ch('Vi snakker ___ været.', 'om', ['om', 'på', 'til'], '«О чём» — om'),
      ch('Jeg kommer ___ en time.', 'om', ['om', 'i', 'for'], '«Через» — om'),
      ch('Boka handler ___ en gutt.', 'om', ['om', 'på', 'av'], 'handler om — «про»'),
    ],
  },

  // ---------------------------------------------------------------- for
  for: {
    why: '«For» похоже на швейцарский нож: у него много значений. Но в каждой ситуации лезвие понятно из контекста.',
    yes: ['«слишком»: Kaffen er for varm.', '«назад» вместе с siden: for to år siden.', '«потому что»: Jeg er trøtt, for jeg har jobbet.', '«для / за»: Takk for hjelpen. Jeg er redd for hunder.'],
    no: ['Для «в течение» не «for»: Jeg har bodd her i tre år (i, а не for).', 'for ... siden — всегда вместе: «for to år» без siden неправильно.'],
    formula: [
      ['Слишком', 'for + прилагательное', 'for stor, for varm'],
      ['Назад', 'for + срок + siden', 'for to år siden'],
      ['Потому что', 'for + предложение', 'Jeg er trøtt, for jeg har jobbet.'],
      ['Боюсь, спасибо', 'redd for, takk for', 'Takk for hjelpen.'],
    ],
    breakdown: [
      { ru: 'Кофе слишком горячий.', parts: [p('S', 'kaffen'), p('V', 'er'), p('O', 'for varm')], end: '.' },
      { ru: 'Я приехал два года назад.', parts: [p('S', 'jeg'), p('V', 'kom'), p('T', 'for to år siden')], end: '.' },
    ],
    mistakes: [
      ['Jeg har bodd her for tre år.', 'Jeg har bodd her i tre år.', '«В течение» — i.'],
      ['Jeg kom hit for to år.', 'Jeg kom hit for to år siden.', '«Назад» — for … siden.'],
      ['Kaffen er veldig for varm.', 'Kaffen er for varm.', 'for уже значит «слишком».'],
    ],
    practice: () => [
      ch('Kaffen er ___ varm. (слишком)', 'for', ['for', 'om', 'i'], '«Слишком» — for'),
      ch('Jeg kom hit for to år ___.', 'siden', ['siden', 'før', 'om'], 'for … siden'),
      ch('Jeg er redd ___ edderkopper.', 'for', ['for', 'på', 'av'], 'redd for'),
      ch('Takk ___ hjelpen.', 'for', ['for', 'til', 'av'], 'takk for'),
      ch('Jeg har bodd her ___ tre år.', 'i', ['i', 'for', 'om'], 'Сколько длилось — i'),
    ],
  },

  // ---------------------------------------------------------------- før
  før: {
    why: '«Før» — «до» и «раньше». Работает и перед словом, и перед целым предложением, и даже одно, в конце.',
    yes: ['«до» + слово: Vi møtes før lunsj.', '«прежде чем» + предложение: Jeg spiser før jeg går.', '«раньше» (одно): Jeg har sett henne før.', 'Противоположность — etter («после»): etter lunsj.'],
    no: ['Для «назад» не «før»: «for to dager siden», а не «før to dager».', 'Не ставь «å» после før: «før å gå» — ошибка. Нужно «før jeg går».'],
    formula: [
      ['До + слово', 'før + слово', 'før lunsj'],
      ['Прежде чем', 'før + кто + глагол', 'før jeg går'],
      ['Раньше', 'før (в конце)', 'Jeg har sett henne før.'],
    ],
    breakdown: [
      { ru: 'Я ем перед уходом.', parts: [p('S', 'jeg'), p('V', 'spiser'), p('T', 'før jeg går')], end: '.' },
      { ru: 'Я уже видел её раньше.', parts: [p('S', 'jeg'), p('V', 'har'), p('INF', 'sett'), p('O', 'henne'), p('T', 'før')], end: '.' },
    ],
    mistakes: [
      ['Jeg spiser før å gå.', 'Jeg spiser før jeg går.', 'После før — целое предложение.'],
      ['Jeg kom før to dager.', 'Jeg kom for to dager siden.', '«Назад» — for … siden.'],
      ['Jeg spiser etter jeg går.', 'Jeg spiser før jeg går.', 'Ты хотел «до» — это før.'],
    ],
    practice: () => [
      ch('Jeg spiser frokost ___ jeg går. (до)', 'før', ['før', 'etter', 'for'], '«До» — før'),
      ch('Vi møtes ___ lunsj. (до)', 'før', ['før', 'etter', 'for'], '«До» — før'),
      ch('Jeg har sett henne ___. (раньше)', 'før', ['før', 'etter', 'for'], '«Раньше» — før'),
      ch('Vi går på kino ___ middag. (после)', 'etter', ['etter', 'før', 'om'], '«После» — etter'),
    ],
  },

  // ---------------------------------------------------------------- когда
  nar: {
    why: '«Когда» в норвежском — три слова. Выбор зависит от времени: один раз в прошлом (da), обычно или в будущем (når), условие (hvis).',
    yes: ['da — один раз в прошлом: Da jeg var barn, bodde jeg i Oslo.', 'når — вопрос, привычка, будущее: Når kommer du? Når jeg er trøtt, drikker jeg kaffe.', 'hvis — «если»: Hvis det regner, blir jeg hjemme.'],
    no: ['В вопросе всегда «når»: Når kommer du? (а не «da»).', 'Для будущего — «når», а не «da»: Når jeg kommer hjem, ringer jeg.', '«Hvis» — это «если», а не «когда».'],
    formula: [
      ['Вопрос', 'når + глагол + кто', 'Når kommer du?'],
      ['Прошлое, один раз', 'da + кто + глагол', 'Da jeg var barn, bodde jeg i Oslo.'],
      ['Привычка, будущее', 'når + кто + глагол', 'Når jeg er trøtt, drikker jeg kaffe.'],
      ['Если', 'hvis + кто + глагол', 'Hvis det regner, blir jeg hjemme.'],
    ],
    breakdown: [
      { ru: 'Когда ты придёшь?', parts: [p('T', 'når'), p('V', 'kommer'), p('S', 'du')], end: '?' },
      { ru: 'Когда я был ребёнком, я жил в Осло.', parts: [p('T', 'da jeg var barn'), p('V', 'bodde'), p('S', 'jeg'), p('P', 'i Oslo')], end: '.' },
    ],
    mistakes: [
      ['Da kommer du?', 'Når kommer du?', 'В вопросе — når.'],
      ['Når jeg var barn, bodde jeg i Oslo.', 'Da jeg var barn, bodde jeg i Oslo.', 'Один раз в прошлом — da.'],
      ['Når det regner, blir jeg hjemme. (если)', 'Hvis det regner, blir jeg hjemme.', 'Если — hvis.'],
    ],
    practice: () => [
      ch('___ kommer du? (вопрос)', 'Når', ['Når', 'Da', 'Hvis'], 'В вопросе — når'),
      ch('Jeg bodde i Oslo ___ jeg var barn. (один раз в прошлом)', 'da', ['da', 'når', 'hvis'], 'Прошлое, один раз — da'),
      ch('___ det regner, blir jeg hjemme. (если)', 'Hvis', ['Hvis', 'Når', 'Da'], 'Условие — hvis'),
      ch('___ jeg kommer hjem i morgen, ringer jeg. (будущее)', 'Når', ['Når', 'Da', 'Hvis'], 'Будущее — når'),
    ],
  },

  // ---------------------------------------------------------------- потому что
  fordi: {
    why: '«Fordi» — «потому что» (причина). «Derfor» — «поэтому» (следствие). Они стоят в разных местах и меняют порядок слов по-разному.',
    yes: ['fordi + причина: Jeg er trøtt, fordi jeg sov dårlig.', 'derfor + глагол: Jeg sov dårlig. Derfor er jeg trøtt.', 'В fordi-части ikke стоит перед глаголом: fordi jeg ikke sov.'],
    no: ['Не ставь derfor вместо fordi: «Jeg er trøtt derfor jeg sov dårlig» — ошибка.', 'После derfor идёт глагол: Derfor er jeg trøtt (а не «Derfor jeg er»).'],
    formula: [
      ['Причина', 'fordi + кто + глагол', 'fordi jeg sov dårlig'],
      ['Следствие', 'Derfor + глагол + кто', 'Derfor er jeg trøtt.'],
      ['С «не»', 'fordi + кто + ikke + глагол', 'fordi jeg ikke sov'],
    ],
    breakdown: [
      { ru: 'Я устал, потому что плохо спал.', parts: [p('S', 'jeg'), p('V', 'er'), p('O', 'trøtt'), p('T', 'fordi jeg sov dårlig')], end: '.' },
      { ru: 'Поэтому я устал.', parts: [p('T', 'derfor'), p('V', 'er'), p('S', 'jeg'), p('O', 'trøtt')], end: '.' },
    ],
    mistakes: [
      ['Jeg er trøtt derfor jeg sov dårlig.', 'Jeg er trøtt fordi jeg sov dårlig.', '«Потому что» — fordi.'],
      ['Derfor jeg er trøtt.', 'Derfor er jeg trøtt.', 'После derfor идёт глагол.'],
      ['fordi jeg sov ikke', 'fordi jeg ikke sov', 'В придаточном ikke стоит перед глаголом.'],
    ],
    practice: () => [
      ch('Jeg er trøtt, ___ jeg sov dårlig. (потому что)', 'fordi', ['fordi', 'derfor', 'men'], '«Потому что» — fordi'),
      ch('Jeg sov dårlig. ___ er jeg trøtt. (поэтому)', 'Derfor', ['Derfor', 'Fordi', 'Men'], '«Поэтому» — derfor'),
      buildEx('Jeg blir hjemme fordi jeg er syk.', 'Я остаюсь дома, потому что болею.', ['derfor', 'men']),
      buildEx('Derfor er jeg trøtt.', 'Поэтому я устал.', ['fordi', 'men']),
    ],
  },

  // ---------------------------------------------------------------- som
  som: {
    why: '«Som» — это «который» и «как». Оно связывает: «человек, который живёт здесь», «работать как учитель», «такой же высокий, как я».',
    yes: ['«который» (когда это он делает): Jeg kjenner en mann som bor i Oslo.', '«как кто»: Hun jobber som lærer.', '«такой же … как»: Han er like høy som meg.'],
    no: ['Для «чем» не som, а enn: større enn Bergen.', 'Для «который» не «hvem / hva»: «en mann hvem bor» — ошибка.'],
    formula: [
      ['Который', 'som + глагол', 'en mann som bor her'],
      ['Как кто', 'som + профессия', 'Hun jobber som lærer.'],
      ['Такой же', 'like + прил. + som', 'like høy som meg'],
    ],
    breakdown: [
      { ru: 'Я знаю человека, который живёт в Осло.', parts: [p('S', 'jeg'), p('V', 'kjenner'), p('O', 'en mann som bor i Oslo')], end: '.' },
      { ru: 'Она работает учителем.', parts: [p('S', 'hun'), p('V', 'jobber'), p('P', 'som lærer')], end: '.' },
    ],
    mistakes: [
      ['Jeg kjenner en mann hvem bor i Oslo.', 'Jeg kjenner en mann som bor i Oslo.', '«Который» — som.'],
      ['Hun er høyere som meg.', 'Hun er høyere enn meg.', '«Чем» — enn.'],
      ['Hun jobber lærer.', 'Hun jobber som lærer.', '«Как кто» — som.'],
    ],
    practice: () => [
      ch('Jeg kjenner en mann ___ bor i Oslo.', 'som', ['som', 'hvem', 'at'], '«Который» — som'),
      ch('Hun jobber ___ lærer.', 'som', ['som', 'enn', 'på'], '«Как кто» — som'),
      ch('Han er like høy ___ meg.', 'som', ['som', 'enn', 'at'], 'like … som'),
      ch('Bergen er større ___ Trondheim.', 'enn', ['enn', 'som', 'at'], '«Чем» — enn'),
    ],
  },

  // ---------------------------------------------------------------- så
  saa: {
    why: '«Så» бывает трёх видов: «потом», «так» и «поэтому». Хорошо, что смысл всегда видно по месту в предложении.',
    yes: ['«потом», в начале: Først spiser jeg, så går jeg. Здесь глагол сразу за så.', '«так» перед прилагательным: Det er så kaldt!', '«поэтому» между частями: Jeg var trøtt, så jeg gikk hjem.'],
    no: ['Если «så» = «поэтому», глагол НЕ выносится вперёд: «så jeg gikk», а не «så gikk jeg».', '«Так» ставится перед прилагательным, а не после: så kaldt, а не «kaldt så».'],
    formula: [
      ['Потом', 'så + глагол + кто', 'Så går jeg.'],
      ['Так', 'så + прил.', 'Det er så kaldt!'],
      ['Поэтому', ', så + кто + глагол', 'Jeg var trøtt, så jeg gikk hjem.'],
    ],
    breakdown: [
      { ru: 'Потом я иду.', parts: [p('T', 'så'), p('V', 'går'), p('S', 'jeg')], end: '.' },
      { ru: 'Так холодно!', parts: [p('S', 'det'), p('V', 'er'), p('O', 'så kaldt')], end: '!' },
    ],
    mistakes: [
      ['Først spiser jeg, så jeg går.', 'Først spiser jeg, så går jeg.', 'Здесь så = «потом»: глагол сразу за så.'],
      ['Jeg var trøtt, så gikk jeg hjem.', 'Jeg var trøtt, så jeg gikk hjem.', 'Здесь så = «поэтому»: порядок обычный.'],
      ['Det er kaldt så!', 'Det er så kaldt!', 'Så стоит перед прилагательным.'],
    ],
    practice: () => [
      ch('Først spiser jeg, ___ går jeg. (потом)', 'så', ['så', 'og', 'for'], '«Потом» — så'),
      ch('Det er ___ kaldt! (так)', 'så', ['så', 'for', 'og'], '«Так» — så'),
      buildEx('Først spiser jeg, så går jeg.', 'Сначала я ем, потом иду.', ['og', 'men']),
      buildEx('Jeg var trøtt, så jeg gikk hjem.', 'Я устал, поэтому пошёл домой.', ['og', 'men']),
    ],
  },

  // ---------------------------------------------------------------- рабочие лошадки
  workhorse: {
    why: 'Пять глаголов, без которых в норвежском не обойтись: bli, få, ta, gi, gjøre. Они встречаются везде и значат много разного.',
    yes: ['bli — «стать, остаться»: Jeg blir lærer. Jeg blir hjemme.', 'få — «получить, можно»: Jeg får en gave. Du får gå.', 'ta — «взять»: Jeg tar bussen.', 'gi — «дать»: Hun gir meg en bok.', 'gjøre — «делать»: Jeg gjør leksene.'],
    no: ['Не используй «make» как в английском: «lage mat», а «gjøre leksene».', 'Все они сильные, формы выучить.'],
    formula: [
      ['bli', 'bli — ble — blitt', 'Han ble lærer.'],
      ['få', 'få — fikk — fått', 'Jeg fikk en gave.'],
      ['ta', 'ta — tok — tatt', 'Jeg tok bussen.'],
      ['gi', 'gi — ga — gitt', 'Hun ga meg en bok.'],
      ['gjøre', 'gjøre — gjorde — gjort', 'Jeg har gjort leksene.'],
    ],
    breakdown: [
      { ru: 'Я беру автобус.', parts: [p('S', 'jeg'), p('V', 'tar'), p('O', 'bussen')], end: '.' },
      { ru: 'Она дала мне книгу.', parts: [p('S', 'hun'), p('V', 'ga'), p('O', 'meg en bok')], end: '.' },
    ],
    mistakes: [
      ['Jeg tar leksene.', 'Jeg gjør leksene.', '«Делать уроки» — gjøre leksene, а не ta.'],
      ['Hun gav meg en bok.', 'Hun ga meg en bok.', 'gi → ga.'],
      ['Jeg har gjorde leksene.', 'Jeg har gjort leksene.', 'После har — gjort.'],
    ],
    practice: () => [
      ty('I går ___ jeg bussen. (ta)', 'tok', 'ta → tok'),
      ty('Hun ___ meg en bok. (gi, вчера)', 'ga', 'gi → ga'),
      ty('Jeg har ___ leksene. (gjøre)', 'gjort', 'gjøre → gjort'),
      ty('Han ___ lærer i fjor. (bli)', 'ble', 'bli → ble'),
      ty('Jeg har ___ en gave. (få)', 'fått', 'få → fått'),
    ],
  },

  // ---------------------------------------------------------------- три «думать»
  think: {
    why: 'В русском «думать» одно. В норвежском три слова: tenke, tro, synes. Выбор зависит от того, что именно ты хочешь сказать.',
    yes: ['tenke — процесс, «думать о»: Jeg tenker på deg.', 'tro — предположение, «верю»: Jeg tror at det regner.', 'synes — мнение, «по-моему»: Jeg synes at norsk er vakkert.'],
    no: ['Для мнения не tro: «Jeg tror norsk er lett» — это «предполагаю», а не «по-моему».', 'Для предположения не synes: «Jeg synes det regner» — ошибка.'],
    formula: [
      ['Процесс', 'tenke + på + кто', 'Jeg tenker på deg.'],
      ['Предположение', 'tro + at', 'Jeg tror at han kommer.'],
      ['Мнение', 'synes + at', 'Jeg synes at norsk er lett.'],
    ],
    breakdown: [
      { ru: 'Я думаю о тебе.', parts: [p('S', 'jeg'), p('V', 'tenker'), p('P', 'på deg')], end: '.' },
      { ru: 'По-моему, норвежский лёгкий.', parts: [p('S', 'jeg'), p('V', 'synes'), p('O', 'at norsk er lett')], end: '.' },
    ],
    mistakes: [
      ['Jeg tror norsk er vakkert. (по-моему)', 'Jeg synes norsk er vakkert.', 'Мнение — synes.'],
      ['Jeg synes det regner. (думаю, идёт дождь)', 'Jeg tror det regner.', 'Предположение — tro.'],
      ['Jeg synes på deg.', 'Jeg tenker på deg.', '«Думать о» — tenke på.'],
    ],
    practice: () => [
      ch('Jeg ___ norsk er lett. (по-моему)', 'synes', ['synes', 'tror', 'tenker'], 'Мнение — synes'),
      ch('Jeg ___ at han kommer i morgen. (предполагаю)', 'tror', ['tror', 'synes', 'tenker'], 'Предположение — tro'),
      ch('Jeg ___ på deg. (думаю о ком-то)', 'tenker', ['tenker', 'synes', 'tror'], 'tenke på'),
    ],
  },

  // ---------------------------------------------------------------- модальные в прошедшем
  modalpast: {
    why: 'Чтобы сказать «мог, хотел, должен был» про прошлое, помощникам нужна своя форма. Они меняются не по правилам, а как отдельные слова.',
    yes: ['kan → kunne: Jeg kunne ikke komme.', 'vil → ville: Hun ville reise.', 'skal → skulle: Vi skulle spise.', 'må → måtte: Jeg måtte jobbe.'],
    no: ['Глагол после помощника остаётся инфинитивом: «Jeg kunne å komme» — ошибка.', 'Нельзя «kan» про прошлое: «I går kan jeg ikke komme» — ошибка.'],
    formula: [
      ['kan', 'kunne', 'Jeg kunne ikke komme.'],
      ['vil', 'ville', 'Hun ville reise.'],
      ['skal', 'skulle', 'Vi skulle spise.'],
      ['må', 'måtte', 'Jeg måtte jobbe.'],
    ],
    breakdown: [
      { ru: 'Вчера я не мог прийти.', parts: [p('T', 'i går'), p('V', 'kunne'), p('S', 'jeg'), p('NEG', 'ikke'), p('INF', 'komme')], end: '.' },
      { ru: 'Вчера мне пришлось работать.', parts: [p('T', 'i går'), p('V', 'måtte'), p('S', 'jeg'), p('INF', 'jobbe')], end: '.' },
    ],
    mistakes: [
      ['I går kan jeg ikke komme.', 'I går kunne jeg ikke komme.', 'Прошлое — kunne.'],
      ['Jeg måtte å jobbe.', 'Jeg måtte jobbe.', 'После måtte — без å.'],
      ['Hun vil reise i fjor.', 'Hun ville reise i fjor.', 'Прошлое — ville.'],
    ],
    practice: () => [
      ty('I går ___ jeg jobbe. (må)', 'måtte', 'må → måtte'),
      ty('Som barn ___ jeg ikke svømme. (kan)', 'kunne', 'kan → kunne'),
      ty('Hun ___ reise i fjor. (vil)', 'ville', 'vil → ville'),
      ty('Vi ___ spise, men ... (skal)', 'skulle', 'skal → skulle'),
    ],
  },

  // ---------------------------------------------------------------- можно, нельзя
  permission: {
    why: 'Русское «нельзя» и «не надо» — две разные идеи. В норвежском для них свои слова, и если их перепутать, смысл будет обратный.',
    yes: ['får — «можно»: Du får gå nå.', 'må ikke — «нельзя»: Du må ikke røyke her.', 'trenger ikke å — «не нужно, не обязан»: Du trenger ikke å komme.'],
    no: ['«Må ikke» — не «не надо», это запрет!', 'Для «не обязан» нельзя «må ikke»: нужно «trenger ikke å».'],
    formula: [
      ['Можно', 'får + глагол', 'Du får gå nå.'],
      ['Нельзя', 'må ikke / får ikke + глагол', 'Du må ikke røyke her.'],
      ['Не нужно', 'trenger ikke å + глагол', 'Du trenger ikke å komme.'],
    ],
    breakdown: [
      { ru: 'Здесь нельзя курить.', parts: [p('S', 'du'), p('V', 'må'), p('NEG', 'ikke'), p('INF', 'røyke')], end: '.' },
      { ru: 'Тебе не нужно приходить.', parts: [p('S', 'du'), p('V', 'trenger'), p('NEG', 'ikke'), p('INF', 'å komme')], end: '.' },
    ],
    mistakes: [
      ['Du må ikke komme, jeg gjør det selv.', 'Du trenger ikke å komme, jeg gjør det selv.', '«Не нужно» — trenger ikke å.'],
      ['Du får røyke her. (запрещено)', 'Du må ikke røyke her.', 'Запрет — må ikke.'],
      ['Du trenger ikke komme.', 'Du trenger ikke å komme.', 'После trenger — å.'],
    ],
    practice: () => [
      ch('Det er forbudt. Du ___ røyke her. (нельзя)', 'må ikke', ['må ikke', 'trenger ikke å', 'vil ikke'], 'Запрет — må ikke'),
      ch('Du ___ komme i dag. Det er fridag. (не нужно)', 'trenger ikke å', ['trenger ikke å', 'må ikke', 'får ikke'], 'Не нужно — trenger ikke å'),
      ch('Du ___ gå nå. (можно)', 'får', ['får', 'må ikke', 'trenger'], 'Можно — får'),
    ],
  },

  // ---------------------------------------------------------------- порядок со словами-помощниками
  modalorder: {
    why: 'Порядок слов с помощником простой: помощник на втором месте, ikke сразу после кого-то, второй глагол в конце.',
    yes: ['Обычно: кто + помощник + ikke + глагол: Jeg kan ikke svømme.', 'Если впереди время: время + помощник + кто + глагол: I morgen må jeg jobbe.', 'Вопрос: помощник + кто + глагол: Kan du hjelpe meg?'],
    no: ['Нельзя ставить ikke в конец: «Jeg kan svømme ikke» — ошибка.', 'Помощник всегда на 2-м месте: «I morgen jeg må jobbe» — ошибка.'],
    formula: [
      ['Обычно', 'кто + помощник + ikke + глагол', 'Jeg kan ikke svømme.'],
      ['Время', 'время + помощник + кто + глагол', 'I morgen må jeg jobbe.'],
      ['Вопрос', 'помощник + кто + глагол', 'Kan du hjelpe meg?'],
    ],
    breakdown: [
      { ru: 'Я не умею плавать.', parts: [p('S', 'jeg'), p('V', 'kan'), p('NEG', 'ikke'), p('INF', 'svømme')], end: '.' },
      { ru: 'Завтра мне надо работать.', parts: [p('T', 'i morgen'), p('V', 'må'), p('S', 'jeg'), p('INF', 'jobbe')], end: '.' },
    ],
    mistakes: [
      ['Jeg kan svømme ikke.', 'Jeg kan ikke svømme.', 'ikke — перед вторым глаголом.'],
      ['I morgen jeg må jobbe.', 'I morgen må jeg jobbe.', 'Помощник — на 2-м месте.'],
      ['Kan svømme du?', 'Kan du svømme?', 'В вопросе: помощник → кто → глагол.'],
    ],
    practice: () => [
      buildEx('Jeg kan ikke svømme.', 'Я не умею плавать.', ['må', 'vil']),
      buildEx('I morgen må jeg jobbe.', 'Завтра мне надо работать.', ['kan', 'ikke']),
      buildEx('Kan du hjelpe meg?', 'Ты можешь мне помочь?', ['må', 'ikke']),
      buildEx('Jeg vil ikke spise fisk.', 'Я не хочу есть рыбу.', ['kan', 'må']),
    ],
  },

  // ---------------------------------------------------------------- skal / vil
  skalvil: {
    why: '«Skal» — это план, договорённость. «Vil» — это хочу. В русском оба часто «хочу / буду», но норвежцы эти слова не смешивают.',
    yes: ['skal — план, расписание: I morgen skal jeg på jobb. Vi skal ha ferie i juli.', 'vil — желание: Jeg vil ha en kaffe.', 'Вопрос: Skal vi gå? — «Пойдём?» (предложение). Vil du ha kaffe? — «Хочешь кофе?»'],
    no: ['Для «хочу» нельзя skal: «Jeg skal ha kaffe» — это «собираюсь взять», не просьба.', 'Для плана не vil: «Jeg vil på jobb i morgen» — звучит как «хочу».'],
    formula: [
      ['План', 'skal + глагол', 'I morgen skal jeg på jobb.'],
      ['Желание', 'vil + глагол', 'Jeg vil ha en kaffe.'],
      ['Предложить', 'Skal vi + глагол?', 'Skal vi gå?'],
      ['Спросить желание', 'Vil du + глагол?', 'Vil du ha kaffe?'],
    ],
    breakdown: [
      { ru: 'Завтра я иду на работу.', parts: [p('T', 'i morgen'), p('V', 'skal'), p('S', 'jeg'), p('P', 'på jobb')], end: '.' },
      { ru: 'Я хочу кофе.', parts: [p('S', 'jeg'), p('V', 'vil'), p('INF', 'ha'), p('O', 'kaffe')], end: '.' },
    ],
    mistakes: [
      ['Jeg skal ha en kaffe, takk. (прошу)', 'Jeg vil ha en kaffe, takk.', 'Просьба — vil.'],
      ['Jeg vil på jobb i morgen. (по плану)', 'I morgen skal jeg på jobb.', 'План — skal.'],
      ['Vil vi gå?', 'Skal vi gå?', '«Пойдём?» — skal vi.'],
    ],
    practice: () => [
      ch('Jeg ___ ha en kaffe, takk. (хочу)', 'vil', ['vil', 'skal', 'kan'], 'Желание — vil'),
      ch('I morgen ___ jeg på jobb. (по плану)', 'skal', ['skal', 'vil', 'kan'], 'План — skal'),
      ch('___ vi gå? (предлагаю: пойдём?)', 'Skal', ['Skal', 'Vil', 'Kan'], 'Предложение — Skal vi'),
      ch('___ du ha kaffe? (хочешь?)', 'Vil', ['Vil', 'Skal', 'Har'], 'Вопрос о желании — Vil du'),
    ],
  },
};
