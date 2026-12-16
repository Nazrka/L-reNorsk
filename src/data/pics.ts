// Фото со свободными лицензиями (Wikimedia Commons). Файлы: public/pics/<id>.webp. Описания — для проверки ИИ.
export type Pic = {
  id: string; topic: string; title: string; level: 'A1' | 'A2' | 'B1'; about: string;
  hints: [string, string][]; model: string; credit: { author: string; lic: string; url: string };
};

export const PICS: Pic[] = [
 {
  "id": "p01",
  "topic": "Семья",
  "title": "Семейный обед",
  "level": "A1",
  "about": "Пятеро людей (двое взрослых и дети) сидят за накрытым столом и обедают, на столе много еды.",
  "hints": [
   [
    "familie",
    "семья"
   ],
   [
    "bord",
    "стол"
   ],
   [
    "mat",
    "еда"
   ],
   [
    "middag",
    "обед"
   ],
   [
    "å spise",
    "есть"
   ],
   [
    "å sitte",
    "сидеть"
   ]
  ],
  "model": "Familien spiser middag. De sitter ved et bord. Det er mye mat på bordet.",
  "credit": {
   "author": "National Cancer Institute",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Family_eating_meal.jpg"
  }
 },
 {
  "id": "p02",
  "topic": "Семья",
  "title": "Семья в парке",
  "level": "A1",
  "about": "Папа, мама с маленьким ребёнком на руках и мальчик идут по траве в солнечном парке.",
  "hints": [
   [
    "far",
    "папа"
   ],
   [
    "mor",
    "мама"
   ],
   [
    "gutt",
    "мальчик"
   ],
   [
    "park",
    "парк"
   ],
   [
    "å gå",
    "идти"
   ],
   [
    "sol",
    "солнце"
   ]
  ],
  "model": "Familien går i parken. Faren og moren har et lite barn. Det er sol.",
  "credit": {
   "author": "Xavier Lejeune",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:A_mixed-race_family_walking_in_a_park_with_European_flags_(P044728-798775).jpg"
  }
 },
 {
  "id": "p03",
  "topic": "Семья",
  "title": "Брод через реку",
  "level": "A2",
  "about": "Папа ведёт за руки двух детей через мелкую речку, мама идёт рядом, вдали холмы.",
  "hints": [
   [
    "elv",
    "река"
   ],
   [
    "vann",
    "вода"
   ],
   [
    "barn",
    "ребёнок"
   ],
   [
    "å holde i hånden",
    "держать за руку"
   ],
   [
    "varm",
    "тёплый"
   ],
   [
    "å bade",
    "купаться"
   ]
  ],
  "model": "Familien går i en elv. Faren holder to barn i hånden. Det er varmt, og vannet er ikke dypt.",
  "credit": {
   "author": "Great Sand Dunes National Park and Preserve",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Family_Walking_in_Medano_Creek_(48044044306).jpg"
  }
 },
 {
  "id": "p04",
  "topic": "Семья",
  "title": "Осенняя прогулка",
  "level": "A2",
  "about": "Осенью на лесной дорожке идут папа, который несёт ребёнка на плечах, и девочка в розовой куртке; вокруг жёлтые листья.",
  "hints": [
   [
    "høst",
    "осень"
   ],
   [
    "skog",
    "лес"
   ],
   [
    "løv",
    "листья"
   ],
   [
    "sti",
    "тропинка"
   ],
   [
    "å bære",
    "нести"
   ],
   [
    "skulder",
    "плечо"
   ]
  ],
  "model": "Det er høst. En far og to barn går på en sti i skogen. Faren bærer et barn på skuldrene.",
  "credit": {
   "author": "vastateparksstaff",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Family_on_trail_at_Natural_Bridge_State_Park_(30658626852).jpg"
  }
 },
 {
  "id": "p05",
  "topic": "Парк",
  "title": "Воздушные змеи",
  "level": "A2",
  "about": "На зелёном холме люди гуляют с собаками, в небе летают воздушные змеи, вдали горы.",
  "hints": [
   [
    "drage",
    "воздушный змей"
   ],
   [
    "himmel",
    "небо"
   ],
   [
    "bakke",
    "холм"
   ],
   [
    "hund",
    "собака"
   ],
   [
    "å fly",
    "летать"
   ],
   [
    "vind",
    "ветер"
   ]
  ],
  "model": "Folk går tur på en stor grønn bakke. Det er drager på himmelen. Det er mye vind.",
  "credit": {
   "author": "D Coetzee from San Mateo, CA, USA",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:People_arriving_to_set_up_picnic_in_park_(7114452167).jpg"
  }
 },
 {
  "id": "p06",
  "topic": "Парк",
  "title": "Отдых на скамейке",
  "level": "A1",
  "about": "Женщина с маленьким ребёнком сидит на скамейке на зелёной лужайке среди деревьев.",
  "hints": [
   [
    "kvinne",
    "женщина"
   ],
   [
    "benk",
    "скамейка"
   ],
   [
    "gress",
    "трава"
   ],
   [
    "tre",
    "дерево"
   ],
   [
    "å sitte",
    "сидеть"
   ],
   [
    "barn",
    "ребёнок"
   ]
  ],
  "model": "En kvinne og et barn sitter på en benk i parken. Det er mye gress og mange trær.",
  "credit": {
   "author": "Thank you for visiting my page from Canada",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Picnic_in_the_park._(15132797376).jpg"
  }
 },
 {
  "id": "p07",
  "topic": "Рынок",
  "title": "Овощи на рынке",
  "level": "A2",
  "about": "Продавцы — мужчина и женщина — стоят за столами с зеленью и овощами, на столах ценники; позади машины.",
  "hints": [
   [
    "marked",
    "рынок"
   ],
   [
    "grønnsaker",
    "овощи"
   ],
   [
    "selger",
    "продавец"
   ],
   [
    "pris",
    "цена"
   ],
   [
    "å selge",
    "продавать"
   ],
   [
    "å kjøpe",
    "покупать"
   ]
  ],
  "model": "Det er marked. Selgerne står bak bordene. De selger mange grønnsaker, og det er priser på bordene.",
  "credit": {
   "author": "Myotus",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Richfield_Farmers_Market-03.jpg"
  }
 },
 {
  "id": "p08",
  "topic": "Рынок",
  "title": "Рыбный рынок",
  "level": "A2",
  "about": "На прилавке лежит много свежей рыбы, за прилавком стоит продавец.",
  "hints": [
   [
    "fisk",
    "рыба"
   ],
   [
    "disk",
    "прилавок"
   ],
   [
    "fersk",
    "свежий"
   ],
   [
    "selger",
    "продавец"
   ],
   [
    "å veie",
    "взвешивать"
   ],
   [
    "lukt",
    "запах"
   ]
  ],
  "model": "Det er mange fisker på disken. Fisken er fersk. Selgeren står bak.",
  "credit": {
   "author": "Salwa Farwaneh Dameh",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:The_Fish_Market,_Kuwait.jpg"
  }
 },
 {
  "id": "p09",
  "topic": "Кафе",
  "title": "Уютное кафе",
  "level": "A2",
  "about": "Внутри кафе: круглые столики, белые стулья, арочный потолок с лампами, вывеска; людей почти нет.",
  "hints": [
   [
    "kafé",
    "кафе"
   ],
   [
    "bord",
    "стол"
   ],
   [
    "stol",
    "стул"
   ],
   [
    "tak",
    "потолок"
   ],
   [
    "lys",
    "свет"
   ],
   [
    "koselig",
    "уютный"
   ]
  ],
  "model": "Det er en kafé. Det er mange bord og stoler. Det er koselig her.",
  "credit": {
   "author": "Jeremy Thompson",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Cafe_Beignet,_Royal_Street,_French_Quarter_New_Orleans_23_November_2025_-_2.jpg"
  }
 },
 {
  "id": "p10",
  "topic": "Кафе",
  "title": "Заказ кофе",
  "level": "A2",
  "about": "Мужчина стоит у стойки и делает заказ, за стойкой женщина-бариста, позади меню на доске.",
  "hints": [
   [
    "kaffe",
    "кофе"
   ],
   [
    "disk",
    "стойка"
   ],
   [
    "å bestille",
    "заказывать"
   ],
   [
    "kunde",
    "клиент"
   ],
   [
    "meny",
    "меню"
   ],
   [
    "å betale",
    "платить"
   ]
  ],
  "model": "En mann står ved disken og bestiller kaffe. En dame jobber bak disken.",
  "credit": {
   "author": "Artaxerxes",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Interior_Mocha_Joe%27s_Cafe_82_Main_Street_Brattleboro_VT_June_2024_01.jpg"
  }
 },
 {
  "id": "p11",
  "topic": "Кухня",
  "title": "Готовим обед",
  "level": "A2",
  "about": "Улыбающаяся женщина в красной рубашке на деревянной кухне пробует еду с ложки, перед ней кастрюля, на стене сковородки.",
  "hints": [
   [
    "kjøkken",
    "кухня"
   ],
   [
    "gryte",
    "кастрюля"
   ],
   [
    "skje",
    "ложка"
   ],
   [
    "å lage mat",
    "готовить"
   ],
   [
    "å smake",
    "пробовать"
   ],
   [
    "smile",
    "улыбка"
   ]
  ],
  "model": "Kvinnen lager mat på kjøkkenet. Hun smaker på maten med en skje. Hun smiler.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Woman_stirring_a_pot_in_a_cozy_kitchen,_enjoying_the_cooking_process.jpg"
  }
 },
 {
  "id": "p12",
  "topic": "Кухня",
  "title": "Домашний хлеб",
  "level": "A1",
  "about": "Свежий домашний хлеб стоит на решётке, рядом миска и форма для выпечки.",
  "hints": [
   [
    "brød",
    "хлеб"
   ],
   [
    "å bake",
    "печь"
   ],
   [
    "bolle",
    "миска"
   ],
   [
    "ovn",
    "духовка"
   ],
   [
    "hjemmelaget",
    "домашний"
   ],
   [
    "varm",
    "тёплый"
   ]
  ],
  "model": "Det er et hjemmelaget brød. Brødet er nytt og varmt.",
  "credit": {
   "author": "Kmtextor",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Home-baked_bread_and_utensils.jpg"
  }
 },
 {
  "id": "p13",
  "topic": "Школа",
  "title": "Урок в классе",
  "level": "A2",
  "about": "В классе ученики сидят за партами с книгами и ноутбуками и занимаются.",
  "hints": [
   [
    "klasserom",
    "класс"
   ],
   [
    "elev",
    "ученик"
   ],
   [
    "bok",
    "книга"
   ],
   [
    "pult",
    "парта"
   ],
   [
    "å lære",
    "учить"
   ],
   [
    "lærer",
    "учитель"
   ]
  ],
  "model": "Elevene sitter i klasserommet. De har bøker og pc-er. De jobber med oppgaver.",
  "credit": {
   "author": "Harrison Keely",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Students_in_a_high_school_classroom_in_North_Carolina_09.jpg"
  }
 },
 {
  "id": "p14",
  "topic": "Школа",
  "title": "В библиотеке",
  "level": "A2",
  "about": "Много студентов сидят за длинными столами в большой светлой библиотеке и учатся.",
  "hints": [
   [
    "bibliotek",
    "библиотека"
   ],
   [
    "student",
    "студент"
   ],
   [
    "å studere",
    "учиться"
   ],
   [
    "bok",
    "книга"
   ],
   [
    "stille",
    "тихо"
   ],
   [
    "eksamen",
    "экзамен"
   ]
  ],
  "model": "Mange studenter sitter på biblioteket. De studerer og leser bøker. Det er stille.",
  "credit": {
   "author": "Gary Todd",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Sias_Library_-_Students_Studying_2017.jpg"
  }
 },
 {
  "id": "p15",
  "topic": "Море",
  "title": "Пляж",
  "level": "A2",
  "about": "Песчаный пляж с бирюзовой водой, деревянное ограждение для купания, вдали холмистый остров, облака на небе.",
  "hints": [
   [
    "strand",
    "пляж"
   ],
   [
    "hav",
    "море"
   ],
   [
    "sand",
    "песок"
   ],
   [
    "sky",
    "облако"
   ],
   [
    "øy",
    "остров"
   ],
   [
    "å bade",
    "купаться"
   ]
  ],
  "model": "Det er en strand med blått hav. Det er sand og en øy langt borte. Det er mange skyer på himmelen.",
  "credit": {
   "author": "Allan Henderson",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Swimming_enclosure,_Dingo_Beach,_2009.jpg"
  }
 },
 {
  "id": "p16",
  "topic": "Природа",
  "title": "Палатка в лесу",
  "level": "A2",
  "about": "В лесу стоит большая палатка, рядом сумки и вещи, сквозь деревья пробивается солнце.",
  "hints": [
   [
    "telt",
    "палатка"
   ],
   [
    "skog",
    "лес"
   ],
   [
    "å campe",
    "жить в палатке"
   ],
   [
    "sekk",
    "рюкзак"
   ],
   [
    "natur",
    "природа"
   ],
   [
    "sol",
    "солнце"
   ]
  ],
  "model": "Det er et stort telt i skogen. Folk campet her. Solen skinner gjennom trærne.",
  "credit": {
   "author": "Eden Aviv",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Camping_tent_on_tarp.jpg"
  }
 },
 {
  "id": "p17",
  "topic": "Зима",
  "title": "Лыжник на озере",
  "level": "A2",
  "about": "Человек в красной куртке с рюкзаком идёт на лыжах по заснеженному озеру, вдали тёмные горы и облачное небо.",
  "hints": [
   [
    "ski",
    "лыжи"
   ],
   [
    "snø",
    "снег"
   ],
   [
    "innsjø",
    "озеро"
   ],
   [
    "fjell",
    "горы"
   ],
   [
    "jakke",
    "куртка"
   ],
   [
    "kald",
    "холодный"
   ]
  ],
  "model": "En mann går på ski på en innsjø. Det er mye snø. Han har en rød jakke og en sekk.",
  "credit": {
   "author": "Alec Moore alecmmoore",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Cross_Country_Skiing_(Unsplash).jpg"
  }
 },
 {
  "id": "p18",
  "topic": "Зима",
  "title": "Лыжная прогулка",
  "level": "A2",
  "about": "Двое лыжников в красном идут по лыжне в солнечный зимний день, ветки деревьев покрыты снегом.",
  "hints": [
   [
    "løype",
    "лыжня"
   ],
   [
    "vinter",
    "зима"
   ],
   [
    "å gå på ski",
    "ходить на лыжах"
   ],
   [
    "sol",
    "солнце"
   ],
   [
    "trær",
    "деревья"
   ],
   [
    "kald",
    "холодный"
   ]
  ],
  "model": "To personer går på ski i en løype. Det er vinter og sol. Trærne er hvite av snø.",
  "credit": {
   "author": "Ola Matsson",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Langrenn_i_Trysil.jpg"
  }
 },
 {
  "id": "p19",
  "topic": "Праздник",
  "title": "17 мая",
  "level": "A2",
  "about": "Большая толпа на улице, дети и взрослые в народных костюмах с норвежскими флагами идут в праздничном шествии.",
  "hints": [
   [
    "17. mai",
    "17 мая"
   ],
   [
    "flagg",
    "флаг"
   ],
   [
    "tog",
    "шествие"
   ],
   [
    "bunad",
    "народный костюм"
   ],
   [
    "feiring",
    "праздник"
   ],
   [
    "mange folk",
    "много людей"
   ]
  ],
  "model": "Det er 17. mai. Mange folk går i tog. De har bunad og norske flagg.",
  "credit": {
   "author": "Ivar Husevåg Døskeland from Oslo, Norway",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Childrens_parade_in_Trondheim_on_National_day_-5.jpg"
  }
 },
 {
  "id": "p20",
  "topic": "Праздник",
  "title": "Дети с флагами",
  "level": "A1",
  "about": "Дети в праздничной одежде с маленькими норвежскими флагами стоят в шествии.",
  "hints": [
   [
    "barn",
    "ребёнок"
   ],
   [
    "flagg",
    "флаг"
   ],
   [
    "jakke",
    "пиджак"
   ],
   [
    "glad",
    "радостный"
   ],
   [
    "norsk",
    "норвежский"
   ],
   [
    "å feire",
    "праздновать"
   ]
  ],
  "model": "Barna har norske flagg. De feirer nasjonaldagen. De er glade.",
  "credit": {
   "author": "Ivar Husevåg Døskeland from Oslo, Norway",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Childrens_parade_in_Trondheim_on_National_day_-7.jpg"
  }
 },
 {
  "id": "p21",
  "topic": "Спорт",
  "title": "Бег по лесу",
  "level": "A1",
  "about": "Трое мальчиков бегут по лесной тропинке между деревьями.",
  "hints": [
   [
    "å løpe",
    "бегать"
   ],
   [
    "gutt",
    "мальчик"
   ],
   [
    "skog",
    "лес"
   ],
   [
    "sti",
    "тропинка"
   ],
   [
    "tre",
    "дерево"
   ],
   [
    "trening",
    "тренировка"
   ]
  ],
  "model": "Tre gutter løper i skogen. De løper på en sti.",
  "credit": {
   "author": "Oax Sport",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Running_through_the_woods_01.jpg"
  }
 },
 {
  "id": "p22",
  "topic": "Дом",
  "title": "Дети на диване",
  "level": "A1",
  "about": "Девочка лежит на тёмном диване и смеётся, рядом сидит мальчик, у девочки укулеле и подушки.",
  "hints": [
   [
    "sofa",
    "диван"
   ],
   [
    "pute",
    "подушка"
   ],
   [
    "jente",
    "девочка"
   ],
   [
    "gutt",
    "мальчик"
   ],
   [
    "å le",
    "смеяться"
   ],
   [
    "å leke",
    "играть"
   ]
  ],
  "model": "To barn leker på sofaen. Jenta ler. Gutten sitter ved siden av henne.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Children_play_together_on_a_living_room_sofa_during_the_day.jpg"
  }
 },
 {
  "id": "p23",
  "topic": "Дом",
  "title": "Гостиная в домике",
  "level": "A2",
  "about": "Гостиная в деревянном домике: зелёный диван, два кресла, деревянный стол, камин, каменная стена, окно.",
  "hints": [
   [
    "stue",
    "гостиная"
   ],
   [
    "sofa",
    "диван"
   ],
   [
    "lenestol",
    "кресло"
   ],
   [
    "bord",
    "стол"
   ],
   [
    "peis",
    "камин"
   ],
   [
    "vindu",
    "окно"
   ]
  ],
  "model": "Det er en stue i en hytte. Det er en grønn sofa, to stoler og en peis. Alt er av tre.",
  "credit": {
   "author": "vastateparksstaff",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Cabin_14_living_room_sofa_fireplace_microwave_Douthat_State_Park_Virginia_(27698134543).jpg"
  }
 },
 {
  "id": "p24",
  "topic": "Животные",
  "title": "Выгул собак",
  "level": "A2",
  "about": "Мужчина идёт по улице с шестью-семью собаками разных пород на поводках, рядом машина и прохожие.",
  "hints": [
   [
    "hund",
    "собака"
   ],
   [
    "bånd",
    "поводок"
   ],
   [
    "gate",
    "улица"
   ],
   [
    "å gå tur",
    "гулять"
   ],
   [
    "mann",
    "мужчина"
   ],
   [
    "bil",
    "машина"
   ]
  ],
  "model": "En mann går tur med mange hunder. Hundene har bånd. De går på gaten.",
  "credit": {
   "author": "Rudolph.A.furtado",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:%27DOG-WALKING_.Dog-Walker_Mr_Suresh.Gore_in_Mumbai..JPG"
  }
 },
 {
  "id": "p25",
  "topic": "Животные",
  "title": "Собаки на пляже",
  "level": "A2",
  "about": "На пляже у моря стоит мужчина и четыре собаки разных пород (бигль, такса и другие), вода и волны позади.",
  "hints": [
   [
    "strand",
    "пляж"
   ],
   [
    "hund",
    "собака"
   ],
   [
    "bølge",
    "волна"
   ],
   [
    "å leke",
    "играть"
   ],
   [
    "sand",
    "песок"
   ],
   [
    "eier",
    "хозяин"
   ]
  ],
  "model": "En mann er på stranden med fire hunder. Hundene leker i sanden. Det er bølger i havet.",
  "credit": {
   "author": "Rudolph.A.furtado",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Dog_owner_walking_his_dogs_on_the_beach..JPG"
  }
 },
 {
  "id": "p26",
  "topic": "Животные",
  "title": "Кошка у окна",
  "level": "A1",
  "about": "Чёрно-белая кошка сидит у окна и смотрит наружу, за окном яркие цветы.",
  "hints": [
   [
    "katt",
    "кошка"
   ],
   [
    "vindu",
    "окно"
   ],
   [
    "å se",
    "смотреть"
   ],
   [
    "svart",
    "чёрный"
   ],
   [
    "hvit",
    "белый"
   ],
   [
    "blomst",
    "цветок"
   ]
  ],
  "model": "En katt sitter ved vinduet. Katten er svart og hvit. Den ser ut.",
  "credit": {
   "author": "Punkressph",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:A_tuxedo_cat_looking_at_the_window.jpg"
  }
 },
 {
  "id": "p27",
  "topic": "Магазин",
  "title": "Овощи в магазине",
  "level": "A2",
  "about": "В отделе овощей и фруктов супермаркета лежат горки фруктов в деревянных ящиках, сотрудник раскладывает товар.",
  "hints": [
   [
    "supermarked",
    "супермаркет"
   ],
   [
    "frukt",
    "фрукты"
   ],
   [
    "grønnsaker",
    "овощи"
   ],
   [
    "ansatt",
    "сотрудник"
   ],
   [
    "hylle",
    "полка"
   ],
   [
    "å handle",
    "делать покупки"
   ]
  ],
  "model": "Det er et supermarked. Der er mange frukter og grønnsaker. En ansatt jobber i butikken.",
  "credit": {
   "author": "Bdx",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Interior_of_Maxima_supermarket_in_Molas_Shopping_Centre,_Kaunas,_May_2026_1.jpg"
  }
 },
 {
  "id": "p28",
  "topic": "Транспорт",
  "title": "В поезде",
  "level": "A2",
  "about": "Молодая женщина в очках и шарфе сидит у окна в поезде, подперев щёку рукой, и смотрит в окно.",
  "hints": [
   [
    "tog",
    "поезд"
   ],
   [
    "vindu",
    "окно"
   ],
   [
    "å reise",
    "ехать, путешествовать"
   ],
   [
    "å se ut",
    "смотреть наружу"
   ],
   [
    "briller",
    "очки"
   ],
   [
    "tenke",
    "думать"
   ]
  ],
  "model": "En kvinne sitter på toget. Hun ser ut av vinduet og tenker.",
  "credit": {
   "author": "Trougnouf",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Bruges,_BE_(DSCF4814)_Passenger_looking_through_the_window_in_an_SNCB_train_from_Brussels.jpg"
  }
 },
 {
  "id": "p29",
  "topic": "Путешествия",
  "title": "Вид на город с реки",
  "level": "B1",
  "about": "Человек в синей куртке с капюшоном стоит спиной и смотрит сверху на реку и город с красными крышами; погода пасмурная.",
  "hints": [
   [
    "utsikt",
    "вид"
   ],
   [
    "elv",
    "река"
   ],
   [
    "by",
    "город"
   ],
   [
    "hette",
    "капюшон"
   ],
   [
    "overskyet",
    "пасмурно"
   ],
   [
    "å betrakte",
    "рассматривать"
   ]
  ],
  "model": "En person i en blå jakke står og ser ut over en by og en elv. Været er grått og skyet.",
  "credit": {
   "author": "Marek Ślusarczyk (Tupungato) Photo portfolio",
   "lic": "CC BY 3.0",
   "url": "https://commons.wikimedia.org/wiki/File:009_Sightseeing_in_the_rain_in_Porto,_Portugal_-_tourist_with_outdoor_jacket_hood_visiting_a_viewpoint.jpg"
  }
 },
 {
  "id": "p30",
  "topic": "Здоровье",
  "title": "У стоматолога",
  "level": "B1",
  "about": "Пациентка в оранжевой накидке лежит в кресле, стоматолог в перчатках и маске лечит ей зубы.",
  "hints": [
   [
    "tannlege",
    "стоматолог"
   ],
   [
    "pasient",
    "пациент"
   ],
   [
    "tann",
    "зуб"
   ],
   [
    "munn",
    "рот"
   ],
   [
    "å behandle",
    "лечить"
   ],
   [
    "hanske",
    "перчатка"
   ]
  ],
  "model": "Pasienten er hos tannlegen. Tannlegen har hansker og behandler tennene hennes.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Dentist_adjusting_braces_to_patient.jpg"
  }
 },
 {
  "id": "p31",
  "topic": "Работа",
  "title": "Бариста",
  "level": "A2",
  "about": "Мужчина с бородой в чёрной рубашке стоит у кофемашины и готовит кофе в кафе.",
  "hints": [
   [
    "kaffemaskin",
    "кофемашина"
   ],
   [
    "kafé",
    "кафе"
   ],
   [
    "skjegg",
    "борода"
   ],
   [
    "skjorte",
    "рубашка"
   ],
   [
    "å lage kaffe",
    "готовить кофе"
   ],
   [
    "å jobbe",
    "работать"
   ]
  ],
  "model": "En mann jobber på en kafé. Han lager kaffe på en kaffemaskin.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Barista_prepares_coffee_in_modern_caf%C3%A9_with_steam_rising_during_busy_morning_hours.jpg"
  }
 },
 {
  "id": "p32",
  "topic": "Работа",
  "title": "Две баристы",
  "level": "A2",
  "about": "Две женщины в фартуках — молодая и пожилая седая — вместе готовят кофе за стойкой кофейни.",
  "hints": [
   [
    "forkle",
    "фартук"
   ],
   [
    "sammen",
    "вместе"
   ],
   [
    "å lære opp",
    "обучать"
   ],
   [
    "disk",
    "стойка"
   ],
   [
    "kollega",
    "коллега"
   ],
   [
    "å helle",
    "наливать"
   ]
  ],
  "model": "To kvinner jobber sammen i en kaffebar. De har forkle og lager kaffe. Den eldre kvinnen lærer opp den yngre.",
  "credit": {
   "author": "Seattle City Council from Seattle",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Sally_Bagshaw_-_Barista_for_a_Day_(35708812171).jpg"
  }
 },
 {
  "id": "p33",
  "topic": "Город",
  "title": "Велосипедист",
  "level": "A2",
  "about": "Мужчина в синей футболке и шлеме едет на велосипеде по выделенной велодорожке на городской улице, за ним ещё велосипедист.",
  "hints": [
   [
    "sykkel",
    "велосипед"
   ],
   [
    "sykkelsti",
    "велодорожка"
   ],
   [
    "hjelm",
    "шлем"
   ],
   [
    "å sykle",
    "ехать на велосипеде"
   ],
   [
    "trafikk",
    "движение"
   ],
   [
    "gate",
    "улица"
   ]
  ],
  "model": "En mann sykler i byen. Han har hjelm. Han sykler på en sykkelsti.",
  "credit": {
   "author": "Jim.henderson",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Jay_Sands_rush_hour_jeh.jpg"
  }
 },
 {
  "id": "p34",
  "topic": "Город",
  "title": "Уличные музыканты",
  "level": "B1",
  "about": "Музыканты играют на площади перед старой городской стеной, вокруг них собралась большая толпа, среди зрителей много детей.",
  "hints": [
   [
    "musikant",
    "уличный музыкант"
   ],
   [
    "publikum",
    "публика"
   ],
   [
    "mur",
    "стена"
   ],
   [
    "å spille",
    "играть"
   ],
   [
    "folkemengde",
    "толпа"
   ],
   [
    "å høre på",
    "слушать"
   ]
  ],
  "model": "Noen musikanter spiller på en plass. Mange mennesker står rundt og hører på. Det er også barn der.",
  "credit": {
   "author": "AdilElouarti",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:A_young_girl%27s_fascination_with_a_street_musician_in_Bab_Boujloud_Square,_Fes..jpg"
  }
 },
 {
  "id": "p35",
  "topic": "Природа",
  "title": "Сбор ягод",
  "level": "A2",
  "about": "Мама в зелёной куртке и двое детей (мальчик и девочка) сидят на корточках в лесу среди низких кустиков и собирают ягоды.",
  "hints": [
   [
    "bær",
    "ягоды"
   ],
   [
    "skog",
    "лес"
   ],
   [
    "å plukke",
    "собирать"
   ],
   [
    "mor",
    "мама"
   ],
   [
    "sammen",
    "вместе"
   ],
   [
    "sommer",
    "лето"
   ]
  ],
  "model": "En mor og to barn plukker bær i skogen. De sitter på bakken. Det er sommer.",
  "credit": {
   "author": "Forest Service Alaska Region, USDA",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Chugach_NF_General_Pics_(30130751816).jpg"
  }
 },
 {
  "id": "p36",
  "topic": "Природа",
  "title": "Голубика",
  "level": "A2",
  "about": "Девочка с повязкой на голове собирает ягоды с кустов, она присела и наклонилась к кустам.",
  "hints": [
   [
    "blåbær",
    "черника"
   ],
   [
    "jente",
    "девочка"
   ],
   [
    "å plukke",
    "собирать"
   ],
   [
    "busk",
    "куст"
   ],
   [
    "høst",
    "осень"
   ],
   [
    "å sitte på huk",
    "сидеть на корточках"
   ]
  ],
  "model": "En jente plukker blåbær. Hun sitter på huk ved en busk.",
  "credit": {
   "author": "U.S. Forest Service- Pacific Northwest Region",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Tribal_berry_picking_area_Surprise_Lake_(36361177573).jpg"
  }
 },
 {
  "id": "p37",
  "topic": "Дом",
  "title": "Домашнее задание",
  "level": "A1",
  "about": "Девочка с тёмными волосами сидит за столом и пишет карандашом в тетради-пособии.",
  "hints": [
   [
    "lekser",
    "домашнее задание"
   ],
   [
    "blyant",
    "карандаш"
   ],
   [
    "bok",
    "книга"
   ],
   [
    "bord",
    "стол"
   ],
   [
    "å skrive",
    "писать"
   ],
   [
    "jente",
    "девочка"
   ]
  ],
  "model": "Jenta gjør lekser. Hun skriver med en blyant i en bok.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Child_studies_and_writes_in_notebook_at_a_table_with_focus_and_concentration_in_a_bright_indoor_setting.jpg"
  }
 },
 {
  "id": "p38",
  "topic": "Дом",
  "title": "Мальчик и кошка",
  "level": "A1",
  "about": "Улыбающийся мальчик в белой рубашке пишет за столом, рядом с ним стоит полосатая кошка.",
  "hints": [
   [
    "gutt",
    "мальчик"
   ],
   [
    "katt",
    "кошка"
   ],
   [
    "bord",
    "стол"
   ],
   [
    "å skrive",
    "писать"
   ],
   [
    "å smile",
    "улыбаться"
   ],
   [
    "lekser",
    "домашнее задание"
   ]
  ],
  "model": "En gutt gjør lekser ved bordet. En katt står ved siden av ham. Gutten smiler.",
  "credit": {
   "author": "Europäische Kommission - Audiovisueller Dienst, Jennifer Jacquemart, Yügen, CE -",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Containment_measures_in_Brussels_-_Home_isolation_(P-043027-00-06).jpg"
  }
 },
 {
  "id": "p39",
  "topic": "Дом",
  "title": "Учимся вместе",
  "level": "A2",
  "about": "Женщина в жёлтой майке и девочка с хвостиками сидят за столом и вместе читают и пишут на бумаге.",
  "hints": [
   [
    "mor",
    "мама"
   ],
   [
    "datter",
    "дочь"
   ],
   [
    "å lese",
    "читать"
   ],
   [
    "papir",
    "бумага"
   ],
   [
    "å hjelpe",
    "помогать"
   ],
   [
    "sammen",
    "вместе"
   ]
  ],
  "model": "En mor og datteren hennes sitter ved et bord. De leser og skriver sammen. Moren hjelper datteren.",
  "credit": {
   "author": "Kwameghana(Bright Kwame Ayisi)",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Homework_01.jpg"
  }
 },
 {
  "id": "p40",
  "topic": "Погода",
  "title": "Дождь на улице",
  "level": "B1",
  "about": "Оживлённая улица в большом городе в дождь: много людей с разноцветными зонтами, высокие дома и яркие вывески.",
  "hints": [
   [
    "regn",
    "дождь"
   ],
   [
    "paraply",
    "зонт"
   ],
   [
    "gate",
    "улица"
   ],
   [
    "folkemengde",
    "толпа"
   ],
   [
    "å regne",
    "идти (о дожде)"
   ],
   [
    "skilt",
    "вывеска"
   ]
  ],
  "model": "Det regner i byen. Det er mange mennesker på gaten, og de har paraplyer i mange farger.",
  "credit": {
   "author": "玄史生",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:People_with_Umbrellas_Walking_into_Hanzhong_Street,_Taipei_20160610.jpg"
  }
 },
 {
  "id": "p41",
  "topic": "Погода",
  "title": "Дождливый день",
  "level": "B1",
  "about": "Двое прохожих с зонтами идут по мокрой городской улице; позади видны дома и вывеска.",
  "hints": [
   [
    "våt",
    "мокрый"
   ],
   [
    "paraply",
    "зонт"
   ],
   [
    "jakke",
    "куртка"
   ],
   [
    "å gå",
    "идти"
   ],
   [
    "vær",
    "погода"
   ],
   [
    "grå",
    "серый"
   ]
  ],
  "model": "Det regner, og to personer går på en våt gate. De har paraplyer og jakker.",
  "credit": {
   "author": "Alsafrat",
   "lic": "CC BY 2.5",
   "url": "https://commons.wikimedia.org/wiki/File:Rain_Umbrella_01.JPG"
  }
 },
 {
  "id": "p42",
  "topic": "Технологии",
  "title": "Работа в кафе",
  "level": "A2",
  "about": "Светловолосая женщина в очках сидит в кафе перед ноутбуком и что-то говорит; на столе стоят стакан и фрукты.",
  "hints": [
   [
    "bærbar pc",
    "ноутбук"
   ],
   [
    "kafé",
    "кафе"
   ],
   [
    "å snakke",
    "говорить"
   ],
   [
    "frukt",
    "фрукты"
   ],
   [
    "glass",
    "стакан"
   ],
   [
    "å jobbe",
    "работать"
   ]
  ],
  "model": "En kvinne sitter på en kafé med en bærbar pc. Hun snakker. Det er frukt og et glass på bordet.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Woman_talks_on_laptop_in_a_cafe_while_sitting_at_a_wooden_table_surrounded_by_fruit.jpg"
  }
 },
 {
  "id": "p43",
  "topic": "Семья",
  "title": "Мама, дети и телефон",
  "level": "B1",
  "about": "Беременная мама держит телефон, а девочка и маленький мальчик смотрят на экран вместе с ней.",
  "hints": [
   [
    "gravid",
    "беременная"
   ],
   [
    "mobiltelefon",
    "мобильный телефон"
   ],
   [
    "skjerm",
    "экран"
   ],
   [
    "å se på",
    "смотреть"
   ],
   [
    "barn",
    "ребёнок"
   ],
   [
    "å sitte",
    "сидеть"
   ]
  ],
  "model": "En gravid mor sitter med to barn. De ser sammen på en mobiltelefon.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Parent_and_two_children_look_at_a_smartphone_together_at_home.jpg"
  }
 },
 {
  "id": "p44",
  "topic": "Технологии",
  "title": "Кофе и ноутбук",
  "level": "A2",
  "about": "Женщина сидит за столом в кафе, держит чашку и телефон, рядом открыт ноутбук и стоит тарелка.",
  "hints": [
   [
    "kopp",
    "чашка"
   ],
   [
    "mobil",
    "телефон"
   ],
   [
    "bærbar pc",
    "ноутбук"
   ],
   [
    "bord",
    "стол"
   ],
   [
    "å drikke",
    "пить"
   ],
   [
    "pause",
    "перерыв"
   ]
  ],
  "model": "En kvinne sitter ved et bord på en kafé. Hun drikker kaffe og ser på mobilen. Hun har en bærbar pc på bordet.",
  "credit": {
   "author": "Shixart1985",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Woman_sitting_in_cafe_enjoying_coffee_and_using_smartphone_while_laptop_rests_on_table.jpg"
  }
 },
 {
  "id": "p45",
  "topic": "Природа",
  "title": "Северное сияние",
  "level": "A2",
  "about": "Ночью двое людей стоят рядом с машиной и смотрят на зелёное и розовое северное сияние в тёмном небе со звёздами.",
  "hints": [
   [
    "nordlys",
    "северное сияние"
   ],
   [
    "natt",
    "ночь"
   ],
   [
    "himmel",
    "небо"
   ],
   [
    "stjerne",
    "звезда"
   ],
   [
    "bil",
    "машина"
   ],
   [
    "å se på",
    "смотреть"
   ]
  ],
  "model": "Det er natt. To personer står ved en bil og ser på nordlyset. Himmelen er grønn og rosa.",
  "credit": {
   "author": "Moyan Brenn from Italy",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Northern_lights_(13687619244).jpg"
  }
 },
 {
  "id": "p46",
  "topic": "Службы",
  "title": "В читальном зале",
  "level": "B1",
  "about": "Огромный старинный читальный зал библиотеки с высоким сводчатым потолком, длинными деревянными столами, лампами и книжными полками; за столами сидят несколько читателей.",
  "hints": [
   [
    "lesesal",
    "читальный зал"
   ],
   [
    "bibliotek",
    "библиотека"
   ],
   [
    "bord",
    "стол"
   ],
   [
    "hylle",
    "полка"
   ],
   [
    "tak",
    "потолок"
   ],
   [
    "å låne",
    "брать (книгу)"
   ]
  ],
  "model": "Dette er et stort bibliotek. Det er lange bord og mange bokhyller. Noen mennesker sitter og leser.",
  "credit": {
   "author": "Guywelch2000",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Suzzallo_Reading_Room_University_of_Washington_restoration_Seattle_Washington_2026.jpg"
  }
 },
 {
  "id": "p47",
  "topic": "Хобби",
  "title": "Фотограф",
  "level": "A2",
  "about": "Мужчина с бородой в тёмной куртке смотрит в объектив большой камеры Canon и фотографирует на улице.",
  "hints": [
   [
    "kamera",
    "фотоаппарат"
   ],
   [
    "å ta bilde",
    "фотографировать"
   ],
   [
    "fotograf",
    "фотограф"
   ],
   [
    "jakke",
    "куртка"
   ],
   [
    "linse",
    "объектив"
   ],
   [
    "hobby",
    "хобби"
   ]
  ],
  "model": "En mann tar bilde med et stort kamera. Han har en mørk jakke. Fotografering er hobbyen hans.",
  "credit": {
   "author": "Clem Onojeghuo clemono2",
   "lic": "CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Photographer_taking_a_picture_(Unsplash).jpg"
  }
 },
 {
  "id": "p48",
  "topic": "Хобби",
  "title": "Наблюдение за птицами",
  "level": "B1",
  "about": "Мужчина в камуфляжной футболке с красным рюкзаком смотрит вверх в густом зелёном лесу и держит в руках фотоаппарат с длинным объективом.",
  "hints": [
   [
    "fugl",
    "птица"
   ],
   [
    "skog",
    "лес"
   ],
   [
    "kikkert",
    "бинокль"
   ],
   [
    "å observere",
    "наблюдать"
   ],
   [
    "sekk",
    "рюкзак"
   ],
   [
    "å lete",
    "искать"
   ]
  ],
  "model": "En mann er i en tett skog. Han ser opp og har et stort kamera. Kanskje han leter etter en fugl.",
  "credit": {
   "author": "Anish Sheela",
   "lic": "CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Photographer_taking_picture_of_a_bird.jpg"
  }
 },
 {
  "id": "p49",
  "topic": "Природа",
  "title": "Привал у озера",
  "level": "A2",
  "about": "Человек сидит на скалистом уступке среди елей над большим голубым озером, вдали горы.",
  "hints": [
   [
    "innsjø",
    "озеро"
   ],
   [
    "fjell",
    "горы"
   ],
   [
    "stein",
    "камень"
   ],
   [
    "gran",
    "ель"
   ],
   [
    "å hvile",
    "отдыхать"
   ],
   [
    "utsikt",
    "вид"
   ]
  ],
  "model": "En person sitter på en stein over en innsjø. Det er fjell og skog. Utsikten er vakker.",
  "credit": {
   "author": "NPS Photo",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Photographer_taking_picture_of_views_(5a6f9d48-6a07-455c-9d74-83dc5e6bff88).JPG"
  }
 },
 {
  "id": "p50",
  "topic": "Праздник",
  "title": "Пикник",
  "level": "A2",
  "about": "Люди сидят на разноцветном покрывале на траве под навесом: пожилой мужчина разговаривает с девочкой, рядом двое других взрослых.",
  "hints": [
   [
    "piknik",
    "пикник"
   ],
   [
    "teppe",
    "покрывало"
   ],
   [
    "gress",
    "трава"
   ],
   [
    "å snakke",
    "разговаривать"
   ],
   [
    "sammen",
    "вместе"
   ],
   [
    "jente",
    "девочка"
   ]
  ],
  "model": "Noen personer har piknik. De sitter på et teppe i gresset. Mannen snakker med jenta.",
  "credit": {
   "author": "U.S. Department of Agriculture  Lance Cheung/Multimedia PhotoJournalist",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:20180817-OSEC-LSC-0553_(43406075254).jpg"
  }
 },
 {
  "id": "p51",
  "topic": "Зима",
  "title": "Каток под открытым небом",
  "level": "B1",
  "about": "Большой открытый каток в снегу, на нём много маленьких фигурок катающихся; на заднем плане здания и голые деревья, небо голубое.",
  "hints": [
   [
    "skøytebane",
    "каток"
   ],
   [
    "skøyter",
    "коньки"
   ],
   [
    "is",
    "лёд"
   ],
   [
    "snø",
    "снег"
   ],
   [
    "å gå på skøyter",
    "кататься на коньках"
   ],
   [
    "bygning",
    "здание"
   ]
  ],
  "model": "Det er en stor skøytebane ute. Det er snø, og mange går på skøyter. Himmelen er blå.",
  "credit": {
   "author": "François Rejeté from Paris, moving to Japan, France",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Ice_skating_rink.jpg"
  }
 },
 {
  "id": "p52",
  "topic": "Спорт",
  "title": "Батут-горка",
  "level": "A1",
  "about": "Мальчик в тёмной одежде прыгает на красно-синем надувном батуте на улице.",
  "hints": [
   [
    "å hoppe",
    "прыгать"
   ],
   [
    "gutt",
    "мальчик"
   ],
   [
    "lek",
    "игра"
   ],
   [
    "rød",
    "красный"
   ],
   [
    "blå",
    "синий"
   ],
   [
    "glad",
    "радостный"
   ]
  ],
  "model": "En gutt hopper på en stor hoppeslott. Den er rød og blå. Gutten leker.",
  "credit": {
   "author": "Cpl. Justin M. Martinez",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Fun,_Family_and_Friends;_22nd_Marine_Expeditionary_Unit_Hosts_Family_Day_DVIDS165786.jpg"
  }
 },
 {
  "id": "p53",
  "topic": "Кухня",
  "title": "Две женщины на кухне",
  "level": "A2",
  "about": "Две женщины стоят спиной к зрителю у плиты на жёлтой кухне и готовят еду; на столе букет красных цветов.",
  "hints": [
   [
    "kjøkken",
    "кухня"
   ],
   [
    "komfyr",
    "плита"
   ],
   [
    "å lage mat",
    "готовить"
   ],
   [
    "blomst",
    "цветок"
   ],
   [
    "gryte",
    "кастрюля"
   ],
   [
    "sammen",
    "вместе"
   ]
  ],
  "model": "To kvinner står på kjøkkenet og lager mat. De står ved komfyren. Det er blomster på kjøkkenet.",
  "credit": {
   "author": "Bart Everson",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Cooking_on_Xmas_Eve_2006_New_Orleans.jpg"
  }
 },
 {
  "id": "p54",
  "topic": "Семья",
  "title": "Дедушка и внук",
  "level": "A2",
  "about": "Пожилой мужчина в кепке и маленький мальчик в красной шапке и синей куртке сидят у воды, дедушка держит пойманную рыбу.",
  "hints": [
   [
    "bestefar",
    "дедушка"
   ],
   [
    "barnebarn",
    "внук"
   ],
   [
    "fisk",
    "рыба"
   ],
   [
    "å fiske",
    "ловить рыбу"
   ],
   [
    "lue",
    "шапка"
   ],
   [
    "vann",
    "вода"
   ]
  ],
  "model": "En bestefar og barnebarnet hans har fisket. Bestefaren holder en fisk. Gutten har rød lue.",
  "credit": {
   "author": "Department of the Interior. U.S. Fish and Wildlife Service. National Conservatio",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Grandson_and_grandfather_catch_a_rainbow_trout_-_DPLA_-_bfeb17c51d55f7b7cae6a9d1221eab95.jpg"
  }
 },
 {
  "id": "p55",
  "topic": "Спорт",
  "title": "Скейтеры",
  "level": "A2",
  "about": "Двое молодых людей в прыжке на скейтбордах на улице, чёрно-белое фото, рядом дома и машина.",
  "hints": [
   [
    "skateboard",
    "скейтборд"
   ],
   [
    "å hoppe",
    "прыгать"
   ],
   [
    "ung",
    "молодой"
   ],
   [
    "gate",
    "улица"
   ],
   [
    "triks",
    "трюк"
   ],
   [
    "å øve",
    "тренироваться"
   ]
  ],
  "model": "To unge gutter hopper med skateboard. De øver på triks på gaten.",
  "credit": {
   "author": "Mark Donoher",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Grand_Isle_Skateboarders.jpg"
  }
 },
 {
  "id": "p56",
  "topic": "Спорт",
  "title": "Трюк на скейте",
  "level": "A2",
  "about": "На площади с плиткой мальчик подбрасывает скейтборд, вдали другие скейтеры и прохожие.",
  "hints": [
   [
    "skateboard",
    "скейтборд"
   ],
   [
    "plass",
    "площадь"
   ],
   [
    "å hoppe",
    "прыгать"
   ],
   [
    "folk",
    "люди"
   ],
   [
    "å se på",
    "смотреть"
   ],
   [
    "triks",
    "трюк"
   ]
  ],
  "model": "En gutt gjør et triks med skateboard på en plass. Andre mennesker står og ser på.",
  "credit": {
   "author": "高晶 at Chinese Wikipedia",
   "lic": "Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Huaban.jpg"
  }
 },
 {
  "id": "p57",
  "topic": "Город",
  "title": "Пара на скамейке",
  "level": "A2",
  "about": "Парень и девушка сидят рядом на скамейке перед каменной стеной и разговаривают, под скамейкой лежит скейтборд.",
  "hints": [
   [
    "benk",
    "скамейка"
   ],
   [
    "par",
    "пара"
   ],
   [
    "vegg",
    "стена"
   ],
   [
    "å snakke",
    "разговаривать"
   ],
   [
    "å sitte",
    "сидеть"
   ],
   [
    "ved siden av",
    "рядом"
   ]
  ],
  "model": "En gutt og en jente sitter på en benk. De snakker sammen. Det er en stor steinmur bak dem.",
  "credit": {
   "author": "Joris Louwes from Victoria, Canada",
   "lic": "CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Teen_couple.jpg"
  }
 }
];
