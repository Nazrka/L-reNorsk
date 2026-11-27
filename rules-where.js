// ===== rules-where.js: «Где применяется» / «Где НЕ применяется» / «так работает — так не работает» =====
// Данные лежат отдельно от тем (grammar-*.js), поэтому тексты правил не менялись.
// Как добавить блок к теме: допиши RULE_WHERE.<id темы> = { yes: [...], no: [...], cmp: [[верно, неверно, почему], ...] }.
//   yes — типовые случаи, no — исключения и «ловушки», cmp — пары «так работает / так не работает».
// Эти же данные в следующих этапах используются для проверки правил («распознай ловушку»).
const NW = s => `<span class="nw">${s}</span>`;
const RULE_WHERE = {
  art: {
    yes: [`Перед <b>существительным в единственном числе</b>: ${NW("en bil")}, ${NW("ei bok")}, ${NW("et hus")}.`, `Когда предмет «какой-то», один из многих: ${NW("Jeg har en bil.")}`],
    no: [`<b>Множественное число</b> — артикля нет: ${NW("biler")} (машины), ${NW("mange bøker")}.`, `<b>Профессия</b> без прилагательного: ${NW("Jeg er lærer.")} Но с прилагательным артикль нужен: ${NW("Han er en god lærer.")}`, `<b>Вещество вообще</b> — без артикля: ${NW("Jeg liker kaffe.")} (а ${NW("Jeg tar en kaffe.")} — одну чашку).`],
    cmp: [["et hus", "en hus", "Слово hus — только с et."], ["bøker", "en bøker", "Во множественном числе артикль не ставят."]]
  },
  def: {
    yes: [`Когда речь о <b>конкретном, уже известном</b> предмете: ${NW("Bilen er rød.")} (та самая машина).`, `Хвостик ставится <b>в конец слова</b>: en → -en, ei → -a, et → -et.`],
    no: [`<b>Вообще, про всё сразу</b> — без хвостика: ${NW("Jeg liker kaffe.")}`, `<b>С прилагательным</b> перед словом нужен ещё отдельный артикль: ${NW("den store bilen")}.`, `<b>С притяжательным перед словом</b> хвостик не нужен: ${NW("min bil")}, а не «min bilen».`],
    cmp: [["huset", "husen", "Слово с et получает -et, а не -en."], ["min bil · bilen min", "min bilen", "Притяжательное стоит либо перед словом, либо после него, но не с обеих сторон."], ["Jeg liker kaffe.", "Jeg liker kaffen.", "«Kaffen» значит «тот самый кофе»; о кофе вообще хвостик не нужен."]]
  },
  plur: {
    yes: [`Большинство слов: <b>+er</b> (${NW("bil → biler")}); на -e: <b>+r</b> (${NW("gate → gater")}).`, `Короткие слова с <b>et</b> часто <b>не меняются</b>: ${NW("et hus → to hus")}, ${NW("et barn → to barn")}.`],
    no: [`<b>Особые слова</b> меняют корень: ${NW("mann → menn")}, ${NW("bok → bøker")}, ${NW("fot → føtter")}, ${NW("bror → brødre")}.`, `<b>Артикль</b> во множественном числе не ставят: ${NW("biler")} — «машины».`, `После числа 2 и больше слово — <b>во множественном</b>: ${NW("to biler")}.`],
    cmp: [["to biler", "to bil", "После «два» и больше нужна форма множественного числа."], ["to hus", "to huser", "Короткие слова с et остаются без изменений."], ["mange bøker", "mange boker", "Особая форма: bok → bøker."]]
  },
  pron: {
    yes: [`<b>jeg, du, han, hun, vi, dere, de</b> — когда они сами делают действие: ${NW("Jeg ser deg.")}`, `<b>meg, deg, ham, henne, oss, dere, dem</b> — когда действие на них направлено и после предлогов: ${NW("Hun gir meg en bok.")} · ${NW("med deg")}`],
    no: [`<b>dere</b> не меняется: ${NW("Dere ser meg.")} · ${NW("Jeg ser dere.")}`, `<b>Вежливое «вы»</b> — обычно просто ${NW("du")}: формальное «De» сегодня почти не используют.`, `<b>Притяжательные</b> (min, din) — отдельные слова, не путай с meg, deg.`],
    cmp: [["Jeg ser deg.", "Jeg ser du.", "После глагола — форма «объект»: deg."], ["Hun gir meg en bok.", "Hun gir jeg en bok.", "«Кому?» — тоже meg, а не jeg."], ["med dem", "med de", "После предлога — dem («с ними»)."]]
  },
  den: {
    yes: [`Вместо слова с <b>en / ei</b> — <b>den</b>: ${NW("Bilen er ny. Den er rød.")}`, `Вместо слова с <b>et</b> — <b>det</b>: ${NW("Huset er stort. Det er gult.")}`, `Во множественном — <b>de</b>: ${NW("Bilene er nye. De er røde.")}`],
    no: [`<b>Безличное det</b> без существительного: ${NW("Det regner.")} (идёт дождь), это не «оно» про вещь.`, `<b>Det er …</b> — «это …» для предмета любого рода: ${NW("Det er en bil.")}`, `Про <b>людей</b> — han / hun, а не den: ${NW("Gutten er stor. Han er ti år.")}`],
    cmp: [["Boka er ny. Den er rød.", "Boka er ny. Det er rød.", "Boka — слово с ei/en, значит den."], ["Det er en bil.", "Den er en bil.", "Когда называем предмет, всегда det."], ["Det regner.", "Den regner.", "Погода — безличное det."]]
  },
  poss: {
    yes: [`Форма зависит от <b>предмета</b>, а не от владельца: ${NW("min bil · mi bok · mitt hus · mine biler")}.`, `После слова с хвостиком — очень частый вариант: ${NW("bilen min")}, ${NW("huset mitt")}.`],
    no: [`<b>hans, hennes, deres</b> не меняются: ${NW("hans bil, hans hus, hans biler")}.`, `<b>mitt / ditt / sitt</b> — только для слов с <b>et</b>: ${NW("mitt hus")}. Для en/ei — min / mi.`],
    cmp: [["mitt hus", "min hus", "hus — слово с et, значит mitt."], ["hans biler", "hanse biler", "hans не меняется по числу."], ["bilen min", "min bilen", "Притяжательное либо перед словом, либо после, но не с обеих сторон."]]
  },
  sin: {
    yes: [`Владелец — <b>подлежащее этого же предложения</b> (он / она / они): ${NW("Anna leser boka si.")} — свою книгу.`, `Формы как у min: ${NW("sin bil · si bok · sitt hus · sine biler")}.`],
    no: [`<b>Я, ты, мы</b> — sin не работает: ${NW("Jeg leser boka mi.")}`, `<b>Чужой владелец</b> — hans / hennes: ${NW("Anna leser boka hennes.")} — книгу другой женщины.`, `<b>Внутри подлежащего</b> sin не ставят: ${NW("Hans bil er ny.")}`],
    cmp: [["Han tar jakka si.", "Han tar jakka hans.", "Своя куртка — sin; hans значит куртку другого человека."], ["Jeg tar jakka mi.", "Jeg tar jakka si.", "sin только для 3-го лица."]]
  },
  adj: {
    yes: [`Прилагательное <b>согласуется</b> с существительным: ${NW("en stor bil · et stort hus · store biler")}.`, `После <b>være</b> тоже: ${NW("Huset er stort. Bilene er store.")}`],
    no: [`<b>-t не добавляем</b> к словам на -sk и -ig: ${NW("et norsk hus")}, ${NW("et viktig møte")}.`, `Если слово уже кончается на <b>-t</b>: ${NW("et svart hus")}.`, `Во множественном числе и в определённой форме — всегда <b>-e</b>, какой бы ни был род.`],
    cmp: [["et stort hus", "et stor hus", "Слову с et нужно прилагательное с -t."], ["et norsk hus", "et norskt hus", "К -sk не добавляют -t."], ["store biler", "stor biler", "Во множественном числе — на -e."]]
  },
  adjdef: {
    yes: [`Прилагательное между <b>den / det / de</b> и словом с хвостиком: ${NW("den store bilen")}, ${NW("det store huset")}, ${NW("de store bilene")}.`, `Форма прилагательного — на <b>-e</b>, как во множественном числе.`],
    no: [`<b>С притяжательным</b> — без den и без хвостика: ${NW("min store bil")}.`, `<b>Без артикля</b> — обычная форма: ${NW("en stor bil")}, ${NW("store biler")}.`],
    cmp: [["den store bilen", "den store bil", "Определённость выражена дважды: и den, и -en."], ["min store bil", "min store bilen", "После притяжательного хвостик не нужен."], ["de store husene", "de stor husene", "Во множественном числе прилагательное — на -e."]]
  },
  comp: {
    yes: [`Короткие слова: <b>+ere / +est</b>: ${NW("rask → raskere → raskest")}.`, `«Чем» — <b>enn</b>: ${NW("Bilen er raskere enn sykkelen.")}`, `«Такой же, как» — <b>like … som</b>: ${NW("like høy som meg")}.`],
    no: [`<b>Особые слова</b> меняют корень: ${NW("god → bedre → best")}, ${NW("liten → mindre → minst")}, ${NW("mange → flere → flest")}.`, `<b>Длинные слова</b> (3+ слога): <b>mer / mest</b> вместо суффикса: ${NW("mer interessant")}.`, `После <b>like</b> сравнение с <b>som</b>, а не с enn.`],
    cmp: [["Han er større enn meg.", "Han er mer stor enn meg.", "Короткое прилагательное — суффикс, а не mer."], ["Hun er bedre enn ham.", "Hun er godere enn ham.", "god — особая форма bedre."], ["Dette er mer interessant.", "Dette er interessantere.", "Длинное слово — с mer (так обычно говорят)."]]
  },
  vpres: {
    yes: [`Все лица одинаково: ${NW("jeg / du / han / vi / de spiser")}.`, `Правило: <b>инфинитив без å + -r</b>: ${NW("å spise → spiser")}, ${NW("å bo → bor")}, ${NW("å gå → går")}.`],
    no: [`<b>Модальные</b> не получают -r: ${NW("Han kan snakke.")}`, `<b>Особые формы</b>: ${NW("å være → er")}, ${NW("å ha → har")}, ${NW("å gjøre → gjør")}, ${NW("å vite → vet")}.`, `После модального второй глагол — <b>инфинитив</b>, а не форма на -r: ${NW("Jeg vil spise.")}`],
    cmp: [["Han spiser fisk.", "Han spise fisk.", "Нужно -r: spiser."], ["Jeg kan svømme.", "Jeg kaner svømme.", "Модальный глагол не меняется."], ["Hun vet det.", "Hun viter det.", "Особая форма: vite → vet."]]
  },
  inf: {
    yes: [`<b>å</b> + инфинитив, как русское «-ть»: ${NW("å spise, å lese")}.`, `После <b>liker, begynner, prøver, glemmer</b> и похожих: ${NW("Jeg liker å lese.")}`],
    no: [`После <b>kan, vil, skal, må, bør</b> — <b>без å</b>: ${NW("Jeg kan lese.")}`, `После <b>la, se, høre</b> тоже без å: ${NW("Jeg hører henne synge.")}`],
    cmp: [["Jeg vil spise.", "Jeg vil å spise.", "После vil «å» не нужно."], ["Jeg liker å lese.", "Jeg liker lese.", "После liker нужен «å»."], ["Jeg skal reise.", "Jeg skal å reise.", "После skal «å» не нужно."]]
  },
  modal: {
    yes: [`Модальный + <b>инфинитив без å</b>: ${NW("Jeg kan snakke norsk.")}`, `Форма <b>одинакова для всех лиц</b>: ${NW("jeg / han / vi kan")}.`],
    no: [`Главный глагол <b>не спрягается</b>: ${NW("Hun vil spise.")}`, `Если направление понятно, <b>глагол движения можно опустить</b>: ${NW("Jeg må hjem.")} · ${NW("Jeg skal til Oslo.")}`],
    cmp: [["Hun kan svømme.", "Hun kan svømmer.", "После kan — инфинитив."], ["Han skal reise.", "Han skaler reise.", "skal не меняется по лицам."], ["Jeg må gå hjem.", "Jeg må går hjem.", "После må — инфинитив."]]
  },
  imp: {
    yes: [`Одному человеку: <b>инфинитив без å и без последней -e</b>: ${NW("Spis! Kom! Les!")}`, `Вежливо: ${NW("Vær så snill å vente.")} или вопросом: ${NW("Kan du hjelpe meg?")}`],
    no: [`<b>Особые формы</b>: ${NW("å være → Vær!")}`, `<b>Отрицание</b> — перед глаголом: ${NW("Ikke gå!")}`, `Форма <b>одна</b> и для «ты», и для «вы»: ${NW("Spis!")}`],
    cmp: [["Spis!", "Å spise!", "Команда: без å и без -e."], ["Vær så snill!", "Være så snill!", "å være → vær."]]
  },
  past: {
    yes: [`<b>spiste</b> (preteritum) — когда названо <b>точное время</b> в прошлом: ${NW("I går spiste jeg fisk.")}`, `<b>har spist</b> (perfektum) — «уже сделал», «был когда-нибудь», связь с сегодняшним днём: ${NW("Jeg har spist.")} · ${NW("Jeg har vært i Bergen.")}`],
    no: [`<b>Perfektum не сочетается</b> с точным прошлым временем: «i går», «i fjor», «i 2020».`, `Для «жил и до сих пор живу» нужен <b>perfektum</b>: ${NW("Jeg har bodd her i to år.")}`],
    cmp: [["I fjor reiste vi til Norge.", "I fjor har vi reist til Norge.", "Если названо «i fjor», нужен preteritum."], ["Jeg har bodd her i to år.", "Jeg bodde her i to år.", "Первое: живу и сейчас. Второе: уже не живу (другой смысл)."]]
  },
  fut: {
    yes: [`<b>Настоящее время + слово времени</b> — обычный способ сказать о будущем: ${NW("I morgen reiser jeg.")}`, `<b>skal</b> — план: ${NW("Jeg skal reise i morgen.")} · <b>kommer til å</b> — прогноз: ${NW("Det kommer til å regne.")}`],
    no: [`<b>vil</b> — не просто «буду», а «хочу / обещаю»: ${NW("Jeg vil lære norsk.")}`, `Отдельной формы будущего времени <b>нет</b>: не нужно искать аналог английского «will» в каждом предложении.`],
    cmp: [["Jeg skal reise i morgen.", "Jeg skal reiser i morgen.", "После skal — инфинитив (reise)."]]
  },
  v2: {
    yes: [`Любое <b>простое утвердительное предложение</b>: глагол — второй элемент: ${NW("Jeg bor i Oslo.")}`, `Если вперёд вынесли время или место, <b>подлежащее уходит за глагол</b>: ${NW("I dag bor jeg i Oslo.")}`],
    no: [`<b>Вопрос «да/нет»</b> — глагол первый: ${NW("Bor du i Oslo?")}`, `<b>Придаточное</b> (at, fordi, når…): подлежащее перед глаголом, как в русском: ${NW("…fordi jeg bor i Oslo.")}`, `<b>og, men, eller, for</b> не считаются «первым местом»: ${NW("Jeg bor i Oslo, men jeg jobber i Bergen.")}`],
    cmp: [["I dag spiser jeg fisk.", "I dag jeg spiser fisk.", "После «I dag» сразу глагол, потом подлежащее."], ["Jeg bor i Oslo, men jeg jobber i Bergen.", "Jeg bor i Oslo, men jobber jeg i Bergen.", "После men порядок обычный: jeg jobber."]]
  },
  q: {
    yes: [`<b>Да/нет</b>: глагол первым — ${NW("Snakker du norsk?")}`, `<b>С вопросительным словом</b>: слово, потом глагол, потом подлежащее — ${NW("Hvor bor du?")}`],
    no: [`<b>Нет вспомогательного «do»</b>, как в английском: просто ${NW("Bor du her?")}`, `<b>Косвенный вопрос</b> — обычный порядок слов: ${NW("Jeg vet ikke hvor du bor.")}`, `<b>В разговоре</b> вопрос можно задать интонацией: ${NW("Du snakker norsk?")}`],
    cmp: [["Hvor bor du?", "Hvor du bor?", "В прямом вопросе глагол стоит перед подлежащим."], ["Jeg vet ikke hvor du bor.", "Jeg vet ikke hvor bor du.", "Косвенный вопрос — прямой порядок слов."]]
  },
  neg: {
    yes: [`В главном предложении <b>ikke</b> стоит <b>сразу после глагола</b>: ${NW("Jeg liker ikke kaffe.")}`, `С составным сказуемым — после первого глагола: ${NW("Jeg har ikke spist.")} · ${NW("Hun kan ikke svømme.")}`],
    no: [`<b>В придаточном</b> ikke стоит <b>перед</b> глаголом: ${NW("…at han ikke kommer.")}`, `<b>«Никакой»</b> — это ${NW("ingen")}, и ikke рядом не нужно: ${NW("Jeg har ingen bil.")}`],
    cmp: [["Jeg spiser ikke fisk.", "Jeg ikke spiser fisk.", "В главном предложении ikke идёт после глагола."], ["Jeg vet at han ikke kommer.", "Jeg vet at han kommer ikke.", "В придаточном ikke ставят перед глаголом."], ["Jeg har ingen bil.", "Jeg har ikke ingen bil.", "Двойное отрицание не нужно: ingen уже значит «никакой»."]]
  },
  prep: {
    yes: [`<b>i</b> — страны, города, «внутри»: ${NW("i Norge, i Oslo, i huset")}`, `<b>på</b> — школа, работа, магазин, кафе, острова: ${NW("på skolen, på jobb, på kafé")}`, `<b>til</b> — куда, <b>fra</b> — откуда: ${NW("til Bergen, fra Ukraina")}`],
    no: [`<b>Города — не «på»</b>: ${NW("i Oslo")}.`, `<b>Направление</b> — til, а не i: ${NW("Jeg reiser til Norge.")}`, `Небольшие населённые пункты и острова часто с <b>på</b>: ${NW("på Setermoen, på Svalbard")} (просто запоминаем).`],
    cmp: [["Jeg bor i Oslo.", "Jeg bor på Oslo.", "Город — i."], ["Jeg er på skolen.", "Jeg er i skolen.", "Школа как место — på (i skolen значит «внутри здания», это редкость)."], ["Jeg skal til Bergen.", "Jeg skal i Bergen.", "«Куда?» — til."]]
  },
  forms: {
    yes: [`Четыре формы: ${NW("bil · bilen · biler · bilene")} — «машина / та самая / машины / те самые».`, `Выбираем по двум вопросам: <b>один или много</b>, <b>какой-то или конкретный</b>.`],
    no: [`<b>Падежей нет</b>: форма не зависит от роли слова в предложении.`, `У <b>веществ</b> (melk, vann) обычно нет множественного числа: ${NW("mye vann")}.`, `<b>Особые слова</b> (mann → menn, bok → bøker) имеют свои формы.`],
    cmp: [["mye vann", "mye vanner", "Вещество — без множественного числа."], ["to bøker", "to boker", "Особая форма: bok → bøker."]]
  },
  adjt: {
    yes: [`Слово с <b>et</b> → прилагательное с <b>-t</b>: ${NW("stor → et stort hus")}.`, `После гласной <b>-tt</b>: ${NW("blå → blått")}, ${NW("ny → nytt")}.`],
    no: [`<b>-sk и -ig</b> — без -t: ${NW("et norsk hus")}, ${NW("et viktig spørsmål")}.`, `Уже на <b>-t</b> — не меняем: ${NW("et svart hus")}.`],
    cmp: [["et blått hus", "et blåt hus", "После гласной удваиваем: -tt."], ["et norsk hus", "et norskt hus", "К -sk не добавляют -t."], ["et svart hus", "et svartt hus", "Слово уже на -t."]]
  }
};

// Универсальный рендер: работает и для правил грамматики, и для правил ударения.
function whereHTML(w, labels) {
  if (!w) return "";
  const L = Object.assign({ yes: "✅ Где применяется", no: "⛔ Где НЕ применяется · исключения", cmp: "Так работает / так не работает" }, labels || {});
  let h = "";
  if ((w.yes && w.yes.length) || (w.no && w.no.length)) {
    h += `<div class="wh">${w.yes && w.yes.length ? `<div class="wh-col yes"><h4>${L.yes}</h4><ul>${w.yes.map(x => `<li>${x}</li>`).join("")}</ul></div>` : ""}${w.no && w.no.length ? `<div class="wh-col no"><h4>${L.no}</h4><ul>${w.no.map(x => `<li>${x}</li>`).join("")}</ul></div>` : ""}</div>`;
  }
  if (w.cmp && w.cmp.length) {
    h += `<div class="cmp"><h4>${L.cmp}</h4>${w.cmp.map(c => `<div class="cmp-row"><div class="good"><span class="mk">✓</span><span class="nw">${c[0]}</span></div><div class="bad"><span class="mk">✗</span><span class="nw">${c[1]}</span></div>${c[2] ? `<small>${c[2]}</small>` : ""}</div>`).join("")}</div>`;
  }
  return h;
}
// вызывается из ruleBody() в view-grammar.js
const whereBlock = t => whereHTML(RULE_WHERE[t.id]);
