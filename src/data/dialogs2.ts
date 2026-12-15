// Ещё диалоги. Формат как в dialogs.json: реплика собеседника, правильный ответ и два неподходящих.
export type Step = [string, string, [string, string], [string, string], [string, string]];
export type Dialog = { icon: string; title: string; lv: 'A1' | 'A2' | 'B1' | 'B2' | 'C1'; steps: Step[] };

export const MORE_DIALOGS: Dialog[] = [
  {
    icon: '📮', title: 'На почте', lv: 'A1',
    steps: [
      ['Hei! Hva kan jeg hjelpe deg med?', 'Здравствуйте! Чем могу помочь?', ['Jeg vil sende et brev til Ukraina.', 'Я хочу отправить письмо в Украину.'], ['Jeg liker å lese.', 'Я люблю читать.'], ['Det er mandag i dag.', 'Сегодня понедельник.']],
      ['Vil du ha vanlig post eller hurtig post?', 'Вам обычной почтой или срочной?', ['Vanlig post, takk.', 'Обычной, пожалуйста.'], ['Jeg bor i Oslo.', 'Я живу в Осло.'], ['Nei, jeg har ikke bil.', 'Нет, у меня нет машины.']],
      ['Det blir tjuefem kroner.', 'С вас двадцать пять крон.', ['Her er pengene.', 'Вот деньги.'], ['Jeg er veldig trøtt.', 'Я очень устал.'], ['Hun heter Anna.', 'Её зовут Анна.']],
      ['Takk for hjelpen! Ha en fin dag!', 'Спасибо! Хорошего дня!', ['Takk, i like måte!', 'Спасибо, и вам тоже!'], ['Jeg skal på kino.', 'Я иду в кино.'], ['Det er for dyrt.', 'Это слишком дорого.']],
    ],
  },
  {
    icon: '💊', title: 'В аптеке', lv: 'A1',
    steps: [
      ['God dag! Hva trenger du?', 'Добрый день! Что вам нужно?', ['Jeg har vondt i hodet.', 'У меня болит голова.'], ['Jeg kommer fra Ukraina.', 'Я из Украины.'], ['Jeg liker kaffe.', 'Я люблю кофе.']],
      ['Hvor lenge har du hatt det?', 'Как давно это у вас?', ['Siden i går.', 'Со вчерашнего дня.'], ['Jeg har en bror.', 'У меня есть брат.'], ['Det er veldig pent.', 'Это очень красиво.']],
      ['Du kan ta en tablett to ganger om dagen.', 'Можно принимать по таблетке два раза в день.', ['Før eller etter maten?', 'До или после еды?'], ['Jeg spiser frokost kl. åtte.', 'Я завтракаю в восемь.'], ['Jeg bor i en stor by.', 'Я живу в большом городе.']],
      ['Etter maten. Det blir hundre kroner.', 'После еды. С вас сто крон.', ['Kan jeg betale med kort?', 'Можно оплатить картой?'], ['Hva heter du?', 'Как тебя зовут?'], ['Jeg skal reise i morgen.', 'Я уезжаю завтра.']],
    ],
  },
  {
    icon: '✂️', title: 'У парикмахера', lv: 'A1',
    steps: [
      ['Hei! Har du bestilt time?', 'Здравствуйте! Вы записывались?', ['Ja, jeg heter Mali.', 'Да, меня зовут Мали.'], ['Jeg liker ikke fisk.', 'Я не люблю рыбу.'], ['Nei, jeg har tre barn.', 'Нет, у меня трое детей.']],
      ['Hva slags klipp vil du ha?', 'Какую стрижку вы хотите?', ['Litt kortere, takk.', 'Чуть короче, пожалуйста.'], ['Jeg kommer fra Polen.', 'Я из Польши.'], ['Det er onsdag.', 'Сегодня среда.']],
      ['Er det bra sånn?', 'Так хорошо?', ['Ja, det er veldig fint!', 'Да, очень красиво!'], ['Jeg spiser middag nå.', 'Я сейчас обедаю.'], ['Det er en stor bil.', 'Это большая машина.']],
      ['Det koster fem hundre kroner.', 'Это стоит пятьсот крон.', ['Her er kortet mitt.', 'Вот моя карта.'], ['Jeg har vondt i magen.', 'У меня болит живот.'], ['Han bor i Bergen.', 'Он живёт в Бергене.']],
    ],
  },
  {
    icon: '🏠', title: 'Новый сосед', lv: 'A1',
    steps: [
      ['Hei! Jeg er ny her. Jeg heter Per.', 'Привет! Я здесь новый. Меня зовут Пер.', ['Hei, Per! Jeg heter Anna.', 'Привет, Пер! Меня зовут Анна.'], ['Det regner i dag.', 'Сегодня идёт дождь.'], ['Jeg vil ha en kaffe.', 'Я хочу кофе.']],
      ['Bor du i dette huset?', 'Ты живёшь в этом доме?', ['Ja, jeg bor i andre etasje.', 'Да, я живу на втором этаже.'], ['Nei, jeg liker ikke melk.', 'Нет, я не люблю молоко.'], ['Jeg er tretti år.', 'Мне тридцать лет.']],
      ['Er det en butikk i nærheten?', 'Есть ли магазин поблизости?', ['Ja, det er en butikk ved siden av.', 'Да, магазин рядом.'], ['Jeg har en katt.', 'У меня есть кошка.'], ['Det er veldig varmt.', 'Очень тепло.']],
      ['Takk for hjelpen, Anna!', 'Спасибо за помощь, Анна!', ['Bare hyggelig! Vi ses!', 'Пожалуйста! Увидимся!'], ['Jeg kjøper brød.', 'Я покупаю хлеб.'], ['Hvor er toalettet?', 'Где туалет?']],
    ],
  },
  {
    icon: '🍽️', title: 'В столовой', lv: 'A1',
    steps: [
      ['Hva vil du ha til lunsj?', 'Что ты хочешь на обед?', ['Jeg vil ha suppe og brød.', 'Я хочу суп и хлеб.'], ['Jeg går på skolen.', 'Я хожу в школу.'], ['Hun er lærer.', 'Она учительница.']],
      ['Vil du ha noe å drikke?', 'Хочешь что-нибудь выпить?', ['Ja, et glass vann, takk.', 'Да, стакан воды, пожалуйста.'], ['Jeg har en bok.', 'У меня есть книга.'], ['Det er mandag.', 'Сегодня понедельник.']],
      ['Det blir sytti kroner til sammen.', 'Всего семьдесят крон.', ['Her er hundre kroner.', 'Вот сто крон.'], ['Jeg bor i nærheten.', 'Я живу рядом.'], ['Jeg liker å svømme.', 'Я люблю плавать.']],
      ['Her er vekslepengene dine.', 'Вот ваша сдача.', ['Takk skal du ha!', 'Большое спасибо!'], ['Jeg er sulten.', 'Я голоден.'], ['God morgen!', 'Доброе утро!']],
    ],
  },
  {
    icon: '🏢', title: 'Первый день на работе', lv: 'A2',
    steps: [
      ['Velkommen til oss! Jeg heter Kari, og jeg er sjefen din.', 'Добро пожаловать! Меня зовут Кари, я ваш начальник.', ['Takk for at jeg fikk jobben!', 'Спасибо, что взяли меня на работу!'], ['Jeg har vondt i foten.', 'У меня болит нога.'], ['Det regnet i går.', 'Вчера шёл дождь.']],
      ['Du begynner klokka åtte hver morgen.', 'Вы начинаете в восемь утра каждый день.', ['Og når slutter jeg?', 'А когда я заканчиваю?'], ['Jeg skal kjøpe en ny sofa.', 'Я собираюсь купить новый диван.'], ['Jeg likte filmen.', 'Мне понравился фильм.']],
      ['Du slutter klokka fire. Du har en halv time lunsj.', 'Вы заканчиваете в четыре. У вас полчаса на обед.', ['Det er greit. Hvor er kantinen?', 'Хорошо. Где столовая?'], ['Jeg bodde i Polen før.', 'Раньше я жил в Польше.'], ['Min søster heter Eva.', 'Мою сестру зовут Эва.']],
      ['Kantina ligger i første etasje.', 'Столовая на первом этаже.', ['Takk, da finner jeg den.', 'Спасибо, тогда я её найду.'], ['Jeg har aldri vært i Norge.', 'Я никогда не был в Норвегии.'], ['Hva koster det?', 'Сколько это стоит?']],
    ],
  },
  {
    icon: '🔑', title: 'Снять квартиру', lv: 'A2',
    steps: [
      ['Hei! Du ringte angående leiligheten. Vil du se på den?', 'Здравствуйте! Вы звонили насчёт квартиры. Хотите посмотреть её?', ['Ja gjerne. Når passer det?', 'Да, с удовольствием. Когда удобно?'], ['Jeg spiser pizza ofte.', 'Я часто ем пиццу.'], ['Jeg har ikke tid til å sove.', 'У меня нет времени спать.']],
      ['Jeg kan vise den i morgen klokka fem.', 'Могу показать её завтра в пять.', ['Det passer fint. Hvor mange rom er det?', 'Мне подходит. Сколько там комнат?'], ['Jeg liker ikke kaldt vær.', 'Я не люблю холодную погоду.'], ['Han heter Ole.', 'Его зовут Оле.']],
      ['To rom, kjøkken og bad. Leien er tolv tusen i måneden.', 'Две комнаты, кухня и ванная. Аренда двенадцать тысяч в месяц.', ['Er strøm og internett med i leien?', 'Электричество и интернет входят в аренду?'], ['Jeg skal på kino i kveld.', 'Сегодня вечером я иду в кино.'], ['Jeg kjøpte en bil i fjor.', 'В прошлом году я купил машину.']],
      ['Nei, det må du betale selv.', 'Нет, это вы платите сами.', ['Greit. Jeg tenker på det og ringer deg.', 'Хорошо. Я подумаю и позвоню вам.'], ['Jeg er fra Ukraina.', 'Я из Украины.'], ['Vil du ha kaffe?', 'Хотите кофе?']],
    ],
  },
  {
    icon: '🏦', title: 'В банке', lv: 'A2',
    steps: [
      ['God dag! Hva kan jeg gjøre for deg?', 'Добрый день! Что я могу для вас сделать?', ['Jeg vil åpne en bankkonto.', 'Я хочу открыть счёт.'], ['Jeg har fri i dag.', 'У меня сегодня выходной.'], ['Jeg liker å gå tur.', 'Я люблю гулять.']],
      ['Har du med deg pass og oppholdstillatelse?', 'У вас с собой паспорт и вид на жительство?', ['Ja, her er dokumentene mine.', 'Да, вот мои документы.'], ['Nei, jeg spiste frokost.', 'Нет, я завтракал.'], ['Det er en fin dag.', 'Хороший день.']],
      ['Vil du ha bankkort og nettbank?', 'Вы хотите банковскую карту и интернет-банк?', ['Ja, begge deler, takk.', 'Да, и то и другое, пожалуйста.'], ['Jeg bor i Bergen.', 'Я живу в Бергене.'], ['Jeg har lyst på is.', 'Мне хочется мороженого.']],
      ['Kortet kommer i posten om en uke.', 'Карта придёт по почте через неделю.', ['Takk. Hva er kontonummeret mitt?', 'Спасибо. Какой у меня номер счёта?'], ['Jeg skal svømme i morgen.', 'Завтра я буду плавать.'], ['Hun er min venn.', 'Она мой друг.']],
    ],
  },
  {
    icon: '🎈', title: 'На вечеринке', lv: 'A2',
    steps: [
      ['Hei! Jeg har ikke sett deg før. Hvordan kjenner du Mia?', 'Привет! Я тебя раньше не видел. Откуда ты знаешь Мию?', ['Vi går på norskkurs sammen.', 'Мы вместе ходим на курсы норвежского.'], ['Jeg har en rød bil.', 'У меня красная машина.'], ['Klokka er halv fem.', 'Сейчас половина пятого.']],
      ['Så fint! Hvor lenge har du bodd i Norge?', 'Как здорово! Как давно ты живёшь в Норвегии?', ['I omtrent to år.', 'Около двух лет.'], ['Jeg liker pizza.', 'Я люблю пиццу.'], ['Det er onsdag i dag.', 'Сегодня среда.']],
      ['Liker du deg her?', 'Тебе здесь нравится?', ['Ja, men det er litt vanskelig å lære norsk.', 'Да, но немного трудно учить норвежский.'], ['Jeg har ikke noe barn.', 'У меня нет детей.'], ['Jeg skal handle mat.', 'Я собираюсь за продуктами.']],
      ['Det blir bedre! Skal vi spise noe sammen?', 'Станет лучше! Давай поедим что-нибудь вместе?', ['Gjerne! Jeg er veldig sulten.', 'С удовольствием! Я очень голоден.'], ['Nei, jeg har vondt i hodet i dag.', 'Нет, у меня сегодня болит голова.'], ['Jeg kommer fra Spania.', 'Я из Испании.']],
    ],
  },
  {
    icon: '🏖️', title: 'Планы на отпуск', lv: 'A2',
    steps: [
      ['Hva skal du gjøre i sommerferien?', 'Что ты будешь делать в летние каникулы?', ['Jeg skal reise til Italia med familien.', 'Я поеду в Италию с семьёй.'], ['Jeg spiste fisk i går.', 'Вчера я ел рыбу.'], ['Jeg har vondt i ryggen.', 'У меня болит спина.']],
      ['Hvor lenge blir dere der?', 'Как долго вы там пробудете?', ['Vi blir der i to uker.', 'Мы пробудем там две недели.'], ['Det er en liten by.', 'Это маленький город.'], ['Jeg bor i Oslo.', 'Я живу в Осло.']],
      ['Har dere bestilt hotell?', 'Вы забронировали отель?', ['Ja, vi har bestilt et rom ved sjøen.', 'Да, мы забронировали номер у моря.'], ['Nei, jeg har ikke tid til å lese.', 'Нет, у меня нет времени читать.'], ['Han kjører bil hver dag.', 'Он ездит на машине каждый день.']],
      ['Så flott! Ha det fint!', 'Как здорово! Хорошо вам отдохнуть!', ['Takk! Du også!', 'Спасибо! И тебе тоже!'], ['Jeg vet ikke hva det heter.', 'Я не знаю, как это называется.'], ['Hva er klokka?', 'Который час?']],
    ],
  },
];
