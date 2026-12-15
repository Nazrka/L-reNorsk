// Сказки с картинками. Тексты пересказаны своими словами по известным сюжетам (Эзоп, Асбьёрнсен и Му).
// Картинка сцены — композиция из эмодзи на цветном фоне.
export type Scene = { pic: string; bg: string; no: string; ru: string };
export type Tale = { id: string; title: string; ru: string; level: 'A1' | 'A2'; cover: string; scenes: Scene[] };

export const TALES: Tale[] = [
  {
    id: 'reven',
    title: 'Reven og druene',
    ru: 'Лиса и виноград',
    level: 'A1',
    cover: '🦊🍇',
    scenes: [
      { pic: '🦊', bg: '#f6c177', no: 'Det var en gang en rev. Reven var veldig sulten.', ru: 'Жила-была лиса. Лиса была очень голодная.' },
      { pic: '🌳🍇🍇🍇', bg: '#9ccfd8', no: 'Så så han noen druer. De hang høyt oppe i et tre.', ru: 'Тут он увидел виноград. Он висел высоко на дереве.' },
      { pic: '🦊⬆️🍇', bg: '#c4a7e7', no: 'Reven hoppet, men han nådde ikke druene.', ru: 'Лиса подпрыгнула, но не достала до винограда.' },
      { pic: '🦊💦⬆️', bg: '#eb6f92', no: 'Han hoppet igjen og igjen. Det gikk ikke.', ru: 'Он прыгал снова и снова. Не получалось.' },
      { pic: '🦊😮‍💨', bg: '#ebbcba', no: 'Til slutt ble reven trøtt.', ru: 'В конце концов лиса устала.' },
      { pic: '🦊🍇💭', bg: '#31748f', no: '«Jeg vil ikke ha dem,» sa han. «Druene er sikkert sure.»', ru: '«Я не хочу их, — сказал он. — Виноград, наверное, кислый.»' },
      { pic: '🦊🚶🏠', bg: '#908caa', no: 'Så gikk reven hjem. Han var fortsatt sulten.', ru: 'Потом лиса пошла домой. Она всё ещё была голодной.' },
    ],
  },
  {
    id: 'musa',
    title: 'Musa og løven',
    ru: 'Мышь и лев',
    level: 'A1',
    cover: '🐭🦁',
    scenes: [
      { pic: '🌳🦁💤', bg: '#f6c177', no: 'Det var en gang en stor løve. Løven sov under et tre.', ru: 'Жил-был большой лев. Лев спал под деревом.' },
      { pic: '🐭➡️🦁', bg: '#9ccfd8', no: 'En liten mus løp over løven. Løven våknet og ble sint.', ru: 'Маленькая мышь пробежала по льву. Лев проснулся и рассердился.' },
      { pic: '🦁😡🐭', bg: '#eb6f92', no: '«Jeg skal spise deg!» sa løven.', ru: '«Я съем тебя!» — сказал лев.' },
      { pic: '🐭🙏', bg: '#c4a7e7', no: '«Vær så snill!» sa musa. «Slipp meg, så skal jeg hjelpe deg en dag.»', ru: '«Пожалуйста! — сказала мышь. — Отпусти меня, и однажды я тебе помогу.»' },
      { pic: '🦁😄', bg: '#ebbcba', no: 'Løven lo. «Du er så liten! Hvordan kan du hjelpe meg?» Men han slapp musa.', ru: 'Лев засмеялся. «Ты такая маленькая! Как ты можешь мне помочь?» Но он отпустил мышь.' },
      { pic: '🌲🕸️🦁', bg: '#31748f', no: 'Noen dager senere gikk løven i skogen. Plutselig satt han fast i et stort nett.', ru: 'Несколько дней спустя лев шёл по лесу. Вдруг он застрял в большой сети.' },
      { pic: '🦁🆘', bg: '#908caa', no: '«Hjelp! Hjelp!» ropte løven.', ru: '«Помогите! Помогите!» — закричал лев.' },
      { pic: '🐭✂️🕸️', bg: '#9ccfd8', no: 'Musa hørte det og kom løpende. Hun bet i nettet med de små tennene sine, og løven ble fri.', ru: 'Мышь услышала это и прибежала. Она перегрызла сеть своими маленькими зубками, и лев освободился.' },
      { pic: '🦁🐭❤️', bg: '#f6c177', no: '«Takk, lille venn,» sa løven. «Også små kan hjelpe store.»', ru: '«Спасибо, маленький друг, — сказал лев. — Даже маленькие могут помочь большим.»' },
    ],
  },
  {
    id: 'haren',
    title: 'Haren og skilpadda',
    ru: 'Заяц и черепаха',
    level: 'A2',
    cover: '🐇🐢',
    scenes: [
      { pic: '🐇🐢🌲', bg: '#9ccfd8', no: 'En hare og en skilpadde bodde i samme skog. Haren lo ofte av skilpadda fordi hun gikk så sakte.', ru: 'Заяц и черепаха жили в одном лесу. Заяц часто смеялся над черепахой, потому что она ходила так медленно.' },
      { pic: '🐢💬', bg: '#f6c177', no: 'En dag sa skilpadda: «La oss ha et løp!»', ru: 'Однажды черепаха сказала: «Давай устроим гонку!»' },
      { pic: '🐇😂', bg: '#eb6f92', no: 'Haren lo høyt. «Du? Du kan ikke slå meg!»', ru: 'Заяц громко рассмеялся. «Ты? Ты не сможешь меня победить!»' },
      { pic: '🦌🐿️🏁', bg: '#c4a7e7', no: 'Alle dyrene kom og så på. Så startet løpet.', ru: 'Все звери пришли посмотреть. Потом гонка началась.' },
      { pic: '🐇💨', bg: '#31748f', no: 'Haren løp fort og var snart langt foran.', ru: 'Заяц бежал быстро и скоро был далеко впереди.' },
      { pic: '🐇🌳😴', bg: '#ebbcba', no: '«Jeg har masse tid,» tenkte han. Han la seg under et tre og sovnet.', ru: '«У меня полно времени», — подумал он. Он лёг под деревом и заснул.' },
      { pic: '🐢🚶‍♀️', bg: '#9ccfd8', no: 'Skilpadda gikk og gikk. Hun stoppet aldri.', ru: 'Черепаха шла и шла. Она никогда не останавливалась.' },
      { pic: '🐇😱🏁', bg: '#eb6f92', no: 'Da haren våknet, var skilpadda nesten i mål. Han løp så fort han kunne, men det var for sent.', ru: 'Когда заяц проснулся, черепаха была почти у финиша. Он бежал так быстро, как мог, но было слишком поздно.' },
      { pic: '🐢🏆🎉', bg: '#f6c177', no: 'Skilpadda vant! «Sakte, men sikkert,» sa hun.', ru: 'Черепаха победила! «Медленно, но верно», — сказала она.' },
    ],
  },
  {
    id: 'bruse',
    title: 'De tre bukkene Bruse',
    ru: 'Три козлика Брусе',
    level: 'A2',
    cover: '🐐🧌',
    scenes: [
      { pic: '🐐🐐🐐', bg: '#9ccfd8', no: 'Det var en gang tre bukker. De het alle Bruse. De ville gå opp til setra og spise gress.', ru: 'Жили-были три козлика. Всех звали Брусе. Они хотели подняться на горное пастбище и поесть травы.' },
      { pic: '🌉🧌', bg: '#31748f', no: 'På veien var det en bro. Under broen bodde et stort troll.', ru: 'По дороге был мост. Под мостом жил большой тролль.' },
      { pic: '🐐👣', bg: '#f6c177', no: 'Den minste bukken gikk først. Trip, trap, trip, trap! sa det på broen.', ru: 'Самый маленький козлик пошёл первым. Топ-топ-топ-топ! — застучало по мосту.' },
      { pic: '🧌😠🐐', bg: '#eb6f92', no: '«Hvem går på broen min?» ropte trollet. «Jeg skal spise deg!»', ru: '«Кто идёт по моему мосту? — закричал тролль. — Я съем тебя!»' },
      { pic: '🐐💭', bg: '#c4a7e7', no: '«Ikke spis meg,» sa den minste bukken. «Vent på bukken som kommer etter meg. Han er mye større.» Trollet ventet.', ru: '«Не ешь меня, — сказал самый маленький козлик. — Подожди козлика, который идёт за мной. Он намного больше.» Тролль подождал.' },
      { pic: '🐐🐐🌉', bg: '#ebbcba', no: 'Så kom den mellomste bukken. Han sa det samme, og trollet lot ham gå.', ru: 'Потом пришёл средний козлик. Он сказал то же самое, и тролль пропустил его.' },
      { pic: '🐐💪🧌', bg: '#908caa', no: 'Til slutt kom den store bukken. Broen ristet! «Jeg skal spise deg!» sa trollet. Men bukken hadde store horn. Han stangte trollet, og trollet falt i elva.', ru: 'Наконец пришёл большой козлик. Мост затрясся! «Я съем тебя!» — сказал тролль. Но у козлика были большие рога. Он боднул тролля, и тролль упал в реку.' },
      { pic: '🏔️🐐🐐🐐🌿', bg: '#f6c177', no: 'Nå fikk de tre bukkene gå opp til setra. Der spiste de seg feite og fine, og alle var glade.', ru: 'Теперь три козлика смогли подняться на пастбище. Там они наелись и растолстели, и все были счастливы.' },
    ],
  },
];
