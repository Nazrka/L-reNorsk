"""Новые темы грамматики (16.12.2026). Список тем сверен с курсом NTNU «Norwegian on the Web» (NoW1):
там были темы, которых не хватало в приложении. Объяснения, примеры и упражнения написаны заново, текст NTNU не копировался.
Вставляет темы в src/data/grammar.json сразу после темы из поля after. Повторный запуск заменяет их, а не дублирует."""
import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
p = root / 'src/data/grammar.json'


def ch(q, a, opts, exp=None):
    d = {'type': 'choice', 'hint': 'Выбери правильный вариант', 'q': q, 'a': a, 'opts': opts}
    if exp:
        d['exp'] = exp
    return d


def table(head, rows):
    h = ''.join(f'<th>{x}</th>' for x in head)
    r = ''.join('<tr>' + ''.join(f'<td class="no">{c}</td>' if i in no else f'<td>{c}</td>' for i, c in enumerate(row)) + '</tr>\n' for row, no in rows)
    return f'<table class="gt"><tr>{h}</tr>\n{r}</table>\n'


NEW = []

# 1. Страны, жители, языки
NEW.append(dict(
    id='nasj', sec='noun', after='forms', lv='A1',
    title='Страны, жители, языки: Norge — nordmann — norsk',
    lead='Откуда ты, кто ты и на каком языке говоришь',
    html=table(['Страна', 'Житель', 'Язык / «какой»'], [
        (['Norge', 'en nordmann (мн. nordmenn)', 'norsk'], {0, 1, 2}),
        (['Ukraina', 'en ukrainer', 'ukrainsk'], {0, 1, 2}),
        (['Russland', 'en russer', 'russisk'], {0, 1, 2}),
        (['Sverige', 'en svenske', 'svensk'], {0, 1, 2}),
        (['Danmark', 'en danske', 'dansk'], {0, 1, 2}),
        (['Tyskland', 'en tysker', 'tysk'], {0, 1, 2}),
        (['Polen', 'en polakk', 'polsk'], {0, 1, 2}),
        (['England', 'en engelskmann', 'engelsk'], {0, 1, 2}),
    ]) + '<p>Страна пишется с большой буквы, а язык и «какой» — с маленькой: <span class="no">Jeg bor i Norge og snakker norsk.</span></p>'
    '<p>Кто ты по национальности — <b>без en</b>, как и профессия: <span class="no">Han er nordmann. Jeg er ukrainer.</span> Можно и через «какой»: <span class="no">Jeg er ukrainsk.</span></p>'
    '<p>Слова на <b>-sk</b> не получают <b>-t</b>: <span class="no">norsk mat, et norsk flagg</span>, но во множественном <b>-e</b>: <span class="no">norske bøker</span>.</p>',
    tip='Три вопроса для знакомства: <i>Hvor kommer du fra? Hvor bor du? Hvilke språk snakker du?</i>',
    ex=[['Jeg kommer fra Ukraina, men jeg bor i Norge.', 'Я из Украины, но живу в Норвегии.'],
        ['Hun er svensk, men hun snakker godt norsk.', 'Она шведка, но хорошо говорит по-норвежски.'],
        ['Nordmenn liker å gå på tur.', 'Норвежцы любят ходить в походы.']],
    pr=[ch('«Я говорю по-норвежски»', 'Jeg snakker norsk.', ['Jeg snakker norsk.', 'Jeg snakker Norsk.', 'Jeg snakker Norge.'], 'язык — с маленькой буквы'),
        ch('«Он норвежец»', 'Han er nordmann.', ['Han er nordmann.', 'Han er Norge.', 'Han er nordmenn.'], 'национальность — без en, как профессия'),
        ch('«Мы из России»', 'Vi kommer fra Russland.', ['Vi kommer fra Russland.', 'Vi kommer fra russisk.', 'Vi kommer av Russland.']),
        ch('«норвежский флаг» (et flagg)', 'et norsk flagg', ['et norsk flagg', 'et norskt flagg', 'et Norsk flagg'], 'на -sk: без -t'),
        ch('«Она шведка»', 'Hun er svensk.', ['Hun er svensk.', 'Hun er Sverige.', 'Hun er svensket.']),
        ch('«норвежские книги»', 'norske bøker', ['norske bøker', 'norsk bøker', 'norskt bøker'], 'много — +e')]))

# 2. hvilken, hva slags, hvor mye
NEW.append(dict(
    id='hvilken', sec='order', after='q', lv='A1',
    title='Какой? Сколько? hvilken, hva slags, hvor mange',
    lead='Вопросы, которые не уместились в hva и hvor',
    html=table(['Слово', 'Когда', 'Пример'], [
        (['hvilken', 'какой (из нескольких), en/ei-слово', 'Hvilken buss går til sentrum?'], {0, 2}),
        (['hvilket', 'какое, et-слово', 'Hvilket hus bor du i?'], {0, 2}),
        (['hvilke', 'какие (много)', 'Hvilke språk snakker du?'], {0, 2}),
        (['hva slags', 'какой (какого вида)', 'Hva slags musikk liker du?'], {0, 2}),
        (['hvor mye', 'сколько (не посчитать: вода, время, деньги за вещь)', 'Hvor mye koster det?'], {0, 2}),
        (['hvor mange', 'сколько (можно посчитать)', 'Hvor mange barn har du?'], {0, 2}),
        (['hvor gammel', 'сколько лет', 'Hvor gammel er du?'], {0, 2}),
        (['hvor lenge', 'как долго', 'Hvor lenge har du bodd her?'], {0, 2}),
        (['hvor ofte', 'как часто', 'Hvor ofte trener du?'], {0, 2}),
    ]) + '<p><b>hvilken</b> меняется, как прилагательное: en → hvilken, et → hvilket, много → hvilke.</p>'
    '<p>Ловушка: «Как тебя зовут?» — <span class="no">Hva heter du?</span> (дословно «что ты зовёшься?»), а не hvordan.</p>',
    tip='<i>hvor</i> + слово = «насколько»: <i>hvor stor, hvor langt, hvor tidlig</i>.',
    ex=[['Hvilken dag passer for deg?', 'Какой день тебе подходит?'],
        ['Hva slags bil har du?', 'Какая у тебя машина?'],
        ['Hvor mange timer jobber du?', 'Сколько часов ты работаешь?']],
    pr=[ch('«Какой автобус идёт в центр?»', 'Hvilken buss går til sentrum?', ['Hvilken buss går til sentrum?', 'Hvilket buss går til sentrum?', 'Hvilke buss går til sentrum?'], 'en buss → hvilken'),
        ch('«В каком доме (et hus) ты живёшь?»', 'Hvilket hus bor du i?', ['Hvilket hus bor du i?', 'Hvilken hus bor du i?', 'Hvilke hus bor du i?'], 'et-слово → hvilket'),
        ch('«Сколько тебе лет?»', 'Hvor gammel er du?', ['Hvor gammel er du?', 'Hva gammel er du?', 'Hvor mye gammel er du?']),
        ch('«Сколько у тебя детей?»', 'Hvor mange barn har du?', ['Hvor mange barn har du?', 'Hvor mye barn har du?', 'Hvilke barn har du?'], 'детей можно посчитать → mange'),
        ch('«Какую музыку ты любишь?»', 'Hva slags musikk liker du?', ['Hva slags musikk liker du?', 'Hva musikk liker du?', 'Hvordan musikk liker du?']),
        ch('«Как тебя зовут?»', 'Hva heter du?', ['Hva heter du?', 'Hvordan heter du?', 'Hvem heter du?'])]))

# 3. Короткие ответы
NEW.append(dict(
    id='kortsvar', sec='order', after='hvilken', lv='A1',
    title='Короткие ответы: Ja, det gjør jeg. Jo!',
    lead='Норвежцы редко отвечают одним «да»',
    html='<p>По-русски хватает «да». Норвежцы часто добавляют короткий хвост: <b>Ja/Nei, det + глагол + кто (+ ikke)</b>. Глагол берём из вопроса, а обычные глаголы заменяем на <b>gjør</b>.</p>'
    + table(['Вопрос', 'Да', 'Нет'], [
        (['Liker du kaffe?', 'Ja, det gjør jeg.', 'Nei, det gjør jeg ikke.'], {0, 1, 2}),
        (['Er du trøtt?', 'Ja, det er jeg.', 'Nei, det er jeg ikke.'], {0, 1, 2}),
        (['Har du bil?', 'Ja, det har jeg.', 'Nei, det har jeg ikke.'], {0, 1, 2}),
        (['Kan du svømme?', 'Ja, det kan jeg.', 'Nei, det kan jeg ikke.'], {0, 1, 2}),
    ]) + '<p>Порядок — как всегда: <b>det</b> на первом месте, глагол вторым (V2).</p>'
    '<p><b>Jo</b> — это «да» на вопрос с <b>ikke</b>: <span class="no">Kommer du ikke? — Jo, det gjør jeg!</span> (Ты не придёшь? — Нет, приду!). Ответ «Ja» тут прозвучит непонятно.</p>',
    tip='er, har, kan, vil, skal, må повторяем, все остальные глаголы — <i>gjør</i>.',
    ex=[['Bor du i Oslo? — Ja, det gjør jeg.', 'Ты живёшь в Осло? — Да.'],
        ['Er du sulten? — Nei, det er jeg ikke.', 'Ты голоден? — Нет.'],
        ['Snakker du ikke norsk? — Jo, litt.', 'Ты не говоришь по-норвежски? — Говорю, немного.']],
    pr=[ch('Liker du fisk? — «Да»', 'Ja, det gjør jeg.', ['Ja, det gjør jeg.', 'Ja, det jeg gjør.', 'Ja, gjør det jeg.'], 'det → глагол → jeg'),
        ch('Er du student? — «Нет»', 'Nei, det er jeg ikke.', ['Nei, det er jeg ikke.', 'Nei, det gjør jeg ikke.', 'Nei, det ikke er jeg.'], 'в вопросе er → в ответе er'),
        ch('Har du barn? — «Да»', 'Ja, det har jeg.', ['Ja, det har jeg.', 'Ja, det gjør jeg.', 'Ja, har jeg det.']),
        ch('Kan du kjøre bil? — «Нет»', 'Nei, det kan jeg ikke.', ['Nei, det kan jeg ikke.', 'Nei, det gjør jeg ikke.', 'Nei, kan jeg ikke det.']),
        ch('Kommer du ikke? — «Приду!»', 'Jo, det gjør jeg!', ['Jo, det gjør jeg!', 'Ja, det gjør jeg!', 'Nei, det gjør jeg!'], 'на вопрос с ikke «да» = jo')]))

# 4. Который час
NEW.append(dict(
    id='klokka', sec='prep', after='prep', lv='A1',
    title='Который час? Klokka er halv tre',
    lead='Часы, «половина» и слова вроде «вчера» и «в прошлом году»',
    html='<p>Вопрос: <span class="no">Hva er klokka?</span> или <span class="no">Hvor mye er klokka?</span> Ответ: <span class="no">Klokka er …</span></p>'
    + table(['Время', 'По-норвежски', 'Как думать'], [
        (['3:00', 'tre', ''], {1}),
        (['3:05', 'fem over tre', '5 после трёх'], {1}),
        (['3:15', 'kvart over tre', 'четверть после трёх'], {1}),
        (['3:20', 'ti på halv fire', '10 до половины четвёртого'], {1}),
        (['3:30', 'halv fire', 'половина четвёртого — как по-русски!'], {1}),
        (['3:40', 'ti over halv fire', '10 после половины четвёртого'], {1}),
        (['3:45', 'kvart på fire', 'четверть до четырёх'], {1}),
        (['3:50', 'ti på fire', '10 до четырёх'], {1}),
    ]) + '<p><b>Главная ловушка:</b> <span class="no">halv fire</span> — это 3:30, а не 4:30. С 20 до 40 минут время считают от «половины».</p>'
    '<p>В расписаниях — 24 часа: <span class="no">kl. 15.30</span> («femten tretti»).</p>'
    + table(['Когда', 'По-русски'], [
        (['i dag · i går · i morgen', 'сегодня · вчера · завтра'], {0}),
        (['i forgårs · i overmorgen', 'позавчера · послезавтра'], {0}),
        (['i morges · i kveld · i natt', 'сегодня утром (уже было) · сегодня вечером · ночью'], {0}),
        (['i fjor · i år · neste år', 'в прошлом году · в этом году · в следующем году'], {0}),
        (['forrige uke · denne uka · neste uke', 'на прошлой · на этой · на следующей неделе'], {0}),
    ]),
    tip='<i>i morgen</i> (завтра) и <i>i morges</i> (сегодня утром) — разные слова!',
    ex=[['Hva er klokka? — Den er kvart over åtte.', 'Который час? — Четверть девятого.'],
        ['Bussen går klokka halv sju.', 'Автобус уходит в половине седьмого.'],
        ['I fjor bodde jeg i Kyiv.', 'В прошлом году я жил в Киеве.']],
    pr=[ch('3:30', 'Klokka er halv fire.', ['Klokka er halv fire.', 'Klokka er halv tre.', 'Klokka er tre halv.'], 'половина четвёртого'),
        ch('8:15', 'kvart over åtte', ['kvart over åtte', 'kvart på åtte', 'kvart over ni']),
        ch('6:45', 'kvart på sju', ['kvart på sju', 'kvart over seks', 'kvart på seks']),
        ch('10:20', 'ti på halv elleve', ['ti på halv elleve', 'ti over halv ti', 'ti på halv ti'], '10 минут до 10:30 = до «половины одиннадцатого»'),
        ch('«в прошлом году»', 'i fjor', ['i fjor', 'i går', 'neste år']),
        ch('«сегодня утром» (уже прошло)', 'i morges', ['i morges', 'i morgen', 'om morgenen'])]))

# 5. denne, dette, disse
NEW.append(dict(
    id='denne', sec='pron', after='poss', lv='A1',
    title='Этот и тот: denne, dette, disse',
    lead='Показываем на вещь — и слово стоит в форме «тот самый»',
    html=table(['', 'этот (рядом)', 'тот (там)'], [
        (['en / ei', 'denne bilen', 'den bilen'], {1, 2}),
        (['et', 'dette huset', 'det huset'], {1, 2}),
        (['много', 'disse bilene', 'de bilene'], {1, 2}),
    ]) + '<p>После denne / dette / disse слово стоит <b>в определённой форме</b>: <span class="no">denne bilen</span>, не «denne bil».</p>'
    '<p>«Это …» в начале предложения — всегда <b>Dette er</b> (или <b>Det er</b>), даже про много: <span class="no">Dette er Anna. Dette er vennene mine.</span></p>',
    tip='Как en → den, et → det: <i>denne</i> для en/ei-слов, <i>dette</i> для et-слов.',
    ex=[['Denne boka er veldig god.', 'Эта книга очень хорошая.'],
        ['Hvem bor i det huset?', 'Кто живёт в том доме?'],
        ['Disse skoene er for små.', 'Эти ботинки слишком маленькие.']],
    pr=[ch('«эта машина»', 'denne bilen', ['denne bilen', 'dette bilen', 'denne bil'], 'en-слово → denne + bilen'),
        ch('«этот дом» (et hus)', 'dette huset', ['dette huset', 'denne huset', 'dette hus']),
        ch('«эти книги»', 'disse bøkene', ['disse bøkene', 'disse bøker', 'dette bøkene']),
        ch('«тот мужчина»', 'den mannen', ['den mannen', 'det mannen', 'den mann']),
        ch('«Это мои друзья.»', 'Dette er vennene mine.', ['Dette er vennene mine.', 'Disse er vennene mine.', 'Denne er vennene mine.'], '«Это …» в начале — Dette er')]))

# 6. liten, annen, egen
NEW.append(dict(
    id='liten', sec='adj', after='adjt', lv='A2',
    title='Особые прилагательные: liten, annen, egen',
    lead='Три слова, которые меняются не по правилам',
    html=table(['', 'en', 'ei', 'et', 'много', 'тот самый'], [
        (['маленький', 'en liten bil', 'ei lita jente', 'et lite hus', 'små barn', 'den lille gutten, de små barna'], {1, 2, 3, 4, 5}),
        (['другой', 'en annen dag', 'ei anna bok', 'et annet hus', 'andre ganger', 'den andre'], {1, 2, 3, 4, 5}),
        (['собственный', 'min egen bil', 'mi egen bok', 'mitt eget rom', 'mine egne barn', '—'], {1, 2, 3, 4}),
    ]) + '<p><b>små</b> — «маленькие» — совсем другое слово. «Тот самый маленький» — <span class="no">den lille</span>.</p>'
    '<p><span class="no">den andre</span> — «второй» или «другой из двух»: <span class="no">Den ene er rød, den andre er blå.</span></p>',
    tip='С ei-словами многие говорят и <i>en liten jente</i>, <i>en annen bok</i> — это тоже правильно.',
    ex=[['Vi bor i et lite hus på landet.', 'Мы живём в маленьком доме в деревне.'],
        ['Kan vi møtes en annen dag?', 'Можем встретиться в другой день?'],
        ['Barna har sine egne rom.', 'У детей свои собственные комнаты.']],
    pr=[ch('«маленький дом» (et hus)', 'et lite hus', ['et lite hus', 'et liten hus', 'et små hus']),
        ch('«маленькие дети»', 'små barn', ['små barn', 'lite barn', 'litene barn'], 'много → små'),
        ch('«тот маленький мальчик»', 'den lille gutten', ['den lille gutten', 'den liten gutten', 'den små gutten']),
        ch('«другой день»', 'en annen dag', ['en annen dag', 'en annet dag', 'en andre dag']),
        ch('«другое место» (et sted)', 'et annet sted', ['et annet sted', 'et annen sted', 'et andre sted']),
        ch('«моя собственная комната» (et rom)', 'mitt eget rom', ['mitt eget rom', 'mitt egen rom', 'min egne rom'])]))

# 7. Модальный без второго глагола
NEW.append(dict(
    id='modalgo', sec='modal', after='skalvil', lv='A2',
    title='Jeg må hjem — когда «идти» можно не говорить',
    lead='После skal, må, vil глагол движения часто пропускают',
    html='<p>Если понятно, что речь о движении, норвежцы опускают <span class="no">gå, dra, reise</span>: остаётся модальный глагол и «куда».</p>'
    + table(['Коротко', 'Полностью', 'По-русски'], [
        (['Jeg må hjem.', 'Jeg må gå hjem.', 'Мне надо домой.'], {0, 1}),
        (['Vi skal til Bergen.', 'Vi skal reise til Bergen.', 'Мы едем в Берген.'], {0, 1}),
        (['Hun skal på jobb.', 'Hun skal gå på jobb.', 'Она идёт на работу.'], {0, 1}),
        (['Jeg vil ut!', 'Jeg vil gå ut!', 'Хочу на улицу!'], {0, 1}),
    ]) + '<p>Ещё два коротких выражения:</p><ul>'
    '<li><span class="no">Jeg kan norsk.</span> — «Я знаю норвежский» (kan + язык или предмет).</li>'
    '<li><span class="no">Jeg vil ha kaffe.</span> — хотим <b>вещь</b> — нужно <b>ha</b>. «Jeg vil kaffe» — ошибка.</li></ul>',
    tip='Порядок слов прежний: <i>I morgen <b>skal</b> jeg til Bergen.</i> — глагол на втором месте.',
    ex=[['Jeg må på butikken før den stenger.', 'Мне надо в магазин, пока он не закрылся.'],
        ['Når skal du hjem?', 'Когда ты домой?'],
        ['Kan du engelsk?', 'Ты знаешь английский?']],
    pr=[ch('«Мне надо домой.»', 'Jeg må hjem.', ['Jeg må hjem.', 'Jeg må hjemme.', 'Jeg må til hjem.']),
        ch('«Завтра я еду в Берген.»', 'I morgen skal jeg til Bergen.', ['I morgen skal jeg til Bergen.', 'I morgen jeg skal til Bergen.', 'I morgen skal jeg på Bergen.'], 'V2: skal на втором месте'),
        ch('«Она знает норвежский.»', 'Hun kan norsk.', ['Hun kan norsk.', 'Hun kan på norsk.', 'Hun kan norsken.']),
        ch('«Я хочу кофе.»', 'Jeg vil ha kaffe.', ['Jeg vil ha kaffe.', 'Jeg vil kaffe.', 'Jeg vil å ha kaffe.'], 'хочу вещь → vil ha')]))

# 8. Много и мало
NEW.append(dict(
    id='mengde', sec='adj', after='comp', lv='A2',
    title='Много и мало: mye / mange, lite / få',
    lead='Можно посчитать или нельзя — от этого зависит слово',
    html=table(['', 'Нельзя посчитать (вода, время)', 'Можно посчитать (машины, люди)'], [
        (['много', 'mye tid', 'mange biler'], {1, 2}),
        (['мало', 'lite tid', 'få venner'], {1, 2}),
        (['немного / несколько', 'litt melk', 'noen epler'], {1, 2}),
        (['больше', 'mer tid', 'flere biler'], {1, 2}),
        (['больше всего', 'mest', 'flest'], {1, 2}),
        (['нисколько', 'ikke noe vann', 'ingen biler'], {1, 2}),
    ]) + '<p>Как по-русски: «много <b>воды</b>» — mye, «много <b>машин</b>» — mange.</p>'
    '<p><span class="no">litt</span> — «немножко» (хорошо!), <span class="no">lite</span> — «мало» (не хватает): <span class="no">Jeg har litt tid</span> — У меня есть немного времени. <span class="no">Jeg har lite tid</span> — У меня мало времени.</p>',
    tip='<i>Tusen takk!</i> — «огромное спасибо», а <i>takk for maten</i> говорят после еды.',
    ex=[['Det er mange mennesker i byen i dag.', 'Сегодня в городе много людей.'],
        ['Vil du ha litt mer kaffe?', 'Хочешь ещё немного кофе?'],
        ['Jeg har få venner her ennå.', 'У меня пока мало друзей здесь.']],
    pr=[ch('«много людей»', 'mange mennesker', ['mange mennesker', 'mye mennesker', 'mange menneske']),
        ch('«много времени»', 'mye tid', ['mye tid', 'mange tid', 'mye tider']),
        ch('«мало друзей»', 'få venner', ['få venner', 'lite venner', 'litt venner'], 'друзей можно посчитать → få'),
        ch('«немного молока»', 'litt melk', ['litt melk', 'noen melk', 'få melk']),
        ch('«больше машин»', 'flere biler', ['flere biler', 'mer biler', 'mest biler']),
        ch('«У меня мало времени.»', 'Jeg har lite tid.', ['Jeg har lite tid.', 'Jeg har litt tid.', 'Jeg har få tid.'], 'lite = мало, litt = немножко')]))

# 9. i или på, hjem или hjemme
NEW.append(dict(
    id='ipaa', sec='prep', after='klokka', lv='A2',
    title='i или på? hjem или hjemme?',
    lead='Где находишься и куда идёшь',
    html=table(['i', 'på'], [
        (['страны и города: i Norge, i Oslo', 'острова и многие норвежские места: på Island, på Gjøvik'], {0, 1}),
        (['внутри: i stua, i bilen, i skapet', 'на поверхности: på bordet, på veggen'], {0, 1}),
        (['в городе, в центре: i byen, i sentrum', 'здания «по делу»: på skolen, på jobb, på sykehuset, på butikken, på kino'], {0, 1}),
        (['', 'в деревне, в отпуске: på landet, på ferie, på tur'], {1}),
    ]) + '<p>Некоторые слова отвечают сразу и на «куда», и на «где» — и у них две формы:</p>'
    + table(['Куда? (движение)', 'Где? (место)'], [
        (['Jeg går hjem. — домой', 'Jeg er hjemme. — дома'], {0, 1}),
        (['Vi går ut. — на улицу', 'Barna leker ute. — на улице'], {0, 1}),
        (['Kom inn! — внутрь', 'Vi sitter inne. — внутри'], {0, 1}),
        (['Han går opp / ned. — наверх / вниз', 'Hun er oppe / nede. — наверху / внизу'], {0, 1}),
    ]) + '<p>С названиями норвежских мест бывает и так и так (<span class="no">i Bergen, på Hamar</span>) — это просто запоминают.</p>',
    tip='Короткое слово (hjem, ut, inn) — движение, длинное (hjemme, ute, inne) — место.',
    ex=[['Jeg er hjemme hele dagen i dag.', 'Сегодня я весь день дома.'],
        ['Når kommer du hjem?', 'Когда ты придёшь домой?'],
        ['Hun jobber på et sykehus i Trondheim.', 'Она работает в больнице в Тронхейме.']],
    pr=[ch('«Я дома.»', 'Jeg er hjemme.', ['Jeg er hjemme.', 'Jeg er hjem.', 'Jeg er i hjem.'], 'где? → hjemme'),
        ch('«Я иду домой.»', 'Jeg går hjem.', ['Jeg går hjem.', 'Jeg går hjemme.', 'Jeg går til hjemme.'], 'куда? → hjem'),
        ch('«Мы живём в Норвегии.»', 'Vi bor i Norge.', ['Vi bor i Norge.', 'Vi bor på Norge.', 'Vi bor til Norge.']),
        ch('«Он на работе.»', 'Han er på jobb.', ['Han er på jobb.', 'Han er i jobb.', 'Han er til jobb.']),
        ch('«Дети играют на улице.»', 'Barna leker ute.', ['Barna leker ute.', 'Barna leker ut.', 'Barna leker på ute.']),
        ch('«Ключи в машине.»', 'Nøklene er i bilen.', ['Nøklene er i bilen.', 'Nøklene er til bilen.', 'Nøklene er hos bilen.'])]))

# 10. se ut, høres ut
NEW.append(dict(
    id='seut', sec='verb', after='think', lv='A2',
    title='se ut, høres ut — «выглядит» и «звучит»',
    lead='Маленькое ut меняет смысл, и прилагательное прячется посередине',
    html=table(['Норвежский', 'По-русски'], [
        (['Du ser trøtt ut.', 'Ты выглядишь усталым.'], {0}),
        (['Det ser godt ut!', 'Выглядит вкусно!'], {0}),
        (['Hvordan ser han ut?', 'Как он выглядит?'], {0}),
        (['Hun ser ut som moren sin.', 'Она похожа на маму.'], {0}),
        (['Det høres bra ut.', 'Звучит хорошо.'], {0}),
        (['Det ser ut til å regne.', 'Похоже, будет дождь.'], {0}),
    ]) + '<p>Прилагательное стоит <b>между</b> ser и ut и меняется, как после er: <span class="no">Huset ser nytt ut. Dere ser trøtte ut.</span></p>'
    '<p>Похоже на кого-то — <span class="no">ser ut som</span>; «похоже, что …» — <span class="no">ser ut til å / ser ut til at</span>.</p>',
    tip='Без ut: <i>Jeg ser deg</i> — я тебя вижу. С ut: <i>Du ser fin ut</i> — ты хорошо выглядишь.',
    ex=[['Maten ser veldig god ut.', 'Еда выглядит очень вкусно.'],
        ['Det høres ut som en god plan.', 'Звучит как хороший план.'],
        ['Du ser glad ut i dag!', 'Ты сегодня выглядишь радостным!']],
    pr=[ch('«Ты выглядишь усталым.»', 'Du ser trøtt ut.', ['Du ser trøtt ut.', 'Du ser ut trøtt.', 'Du ser trøtt.'], 'прилагательное — между ser и ut'),
        ch('«Звучит хорошо!»', 'Det høres bra ut!', ['Det høres bra ut!', 'Det høres ut bra!', 'Det hører bra ut!']),
        ch('«Как она выглядит?»', 'Hvordan ser hun ut?', ['Hvordan ser hun ut?', 'Hvordan ser ut hun?', 'Hva ser hun ut?']),
        ch('«Дом выглядит новым.» (et hus)', 'Huset ser nytt ut.', ['Huset ser nytt ut.', 'Huset ser ny ut.', 'Huset ser ut nytt.'], 'et-слово → nytt'),
        ch('«Он похож на папу.»', 'Han ser ut som faren sin.', ['Han ser ut som faren sin.', 'Han ser som faren sin ut.', 'Han ser faren sin ut.'])]))

# 11. Запятая
NEW.append(dict(
    id='komma', sec='adv', after='doble', lv='B1',
    title='Запятая: где ставить, а где нет',
    lead='Правила проще русских — и в одном месте наоборот',
    html=table(['Правило', 'Пример'], [
        (['Придаточное в начале → запятая после него', 'Når jeg kommer hjem, lager jeg middag.'], {1}),
        (['Перед men — всегда', 'Jeg er trøtt, men jeg må jobbe.'], {1}),
        (['Два целых предложения через og / eller — перед ними запятая', 'Jeg lager mat, og han vasker opp.'], {1}),
        (['Придаточное внутри предложения — запятая после него', 'Mannen som bor her, er lege.'], {1}),
        (['Перечисление — без запятой перед og', 'Jeg kjøpte epler, pærer og bananer.'], {1}),
        (['Обращение, ja / nei', 'Hei, Anna! Ja, det stemmer.'], {1}),
    ]) + '<p><b>Не как в русском:</b> перед <span class="no">at, om, som, når</span> внутри предложения запятой <b>нет</b>: <span class="no">Jeg vet at du har rett.</span> <span class="no">Jeg lurer på om hun kommer.</span></p>',
    tip='Сомневаешься — прочитай вслух: где делаешь паузу между двумя законченными мыслями, там запятая.',
    ex=[['Hvis det regner, blir vi hjemme.', 'Если пойдёт дождь, мы останемся дома.'],
        ['Jeg tror at hun kommer i morgen.', 'Я думаю, что она придёт завтра.'],
        ['Boka som jeg leste, var spennende.', 'Книга, которую я читал, была интересной.']],
    pr=[ch('«Когда я приду домой, я поем.»', 'Når jeg kommer hjem, spiser jeg.', ['Når jeg kommer hjem, spiser jeg.', 'Når jeg kommer hjem spiser jeg.', 'Når, jeg kommer hjem spiser jeg.'], 'придаточное в начале → запятая после него'),
        ch('«Я знаю, что ты прав.»', 'Jeg vet at du har rett.', ['Jeg vet at du har rett.', 'Jeg vet, at du har rett.', 'Jeg vet at, du har rett.'], 'перед at запятой нет'),
        ch('«Я устал, но я должен работать.»', 'Jeg er trøtt, men jeg må jobbe.', ['Jeg er trøtt, men jeg må jobbe.', 'Jeg er trøtt men jeg må jobbe.', 'Jeg er trøtt men, jeg må jobbe.']),
        ch('«Я купил яблоки, груши и бананы.»', 'Jeg kjøpte epler, pærer og bananer.', ['Jeg kjøpte epler, pærer og bananer.', 'Jeg kjøpte epler, pærer, og bananer.', 'Jeg kjøpte epler pærer og bananer.']),
        ch('«Мужчина, который здесь живёт, — врач.»', 'Mannen som bor her, er lege.', ['Mannen som bor her, er lege.', 'Mannen, som bor her er lege.', 'Mannen som bor her er, lege.'])]))

g = json.loads(p.read_text(encoding='utf8'))
ids = {t['id'] for t in NEW}
topics = [t for t in g['topics'] if t['id'] not in ids]
for t in NEW:
    # после последней темы цепочки after (чтобы порядок NEW сохранялся)
    i = next(k for k, x in enumerate(topics) if x['id'] == t['after'])
    topics.insert(i + 1, t)
g['topics'] = topics
p.write_text(json.dumps(g, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
print('тем всего', len(topics), '— новых', len(NEW))
