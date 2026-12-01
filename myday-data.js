// ===== myday-data.js: «Мой день на норвежском» =====
// Часть дня = { id, icon, title, prompt, start, chunks: [[норв., рус.], ...] }.
// chunks — опорные фразы: нажатие вставляет фразу в текст и озвучивает её. Фразы должны быть верными и короткими.
// Новую часть дня можно добавить просто новым объектом в массив.
const MYDAY_PARTS = [
  { id: "morning", icon: "🌅", title: "Утро", prompt: "Расскажи, как начинается твой день: во сколько встаёшь, что делаешь до выхода из дома.",
    start: "Om morgenen …",
    chunks: [["Jeg står opp klokka sju.", "Я встаю в семь."], ["Jeg tar en dusj.", "Я принимаю душ."], ["Jeg pusser tennene.", "Я чищу зубы."], ["Jeg spiser frokost.", "Я завтракаю."], ["Jeg drikker kaffe.", "Я пью кофе."], ["Jeg tar på meg jakka.", "Я надеваю куртку."], ["Det er kaldt ute i dag.", "Сегодня на улице холодно."]] },
  { id: "way", icon: "🚌", title: "Дорога", prompt: "Как ты добираешься до школы, курсов или работы? Сколько это занимает?",
    start: "Jeg tar …",
    chunks: [["Jeg tar bussen til skolen.", "Я еду на автобусе в школу."], ["Jeg går til jobb.", "Я иду на работу."], ["Bussen går klokka åtte.", "Автобус идёт в восемь."], ["Det tar ti minutter.", "Это занимает десять минут."], ["Jeg kommer litt for sent.", "Я немного опаздываю."], ["Jeg møter en venn.", "Я встречаю друга."]] },
  { id: "work", icon: "📚", title: "Учёба и работа", prompt: "Чем ты занимаешься днём? Что учишь, что делаешь, с кем говоришь?",
    start: "På dagtid …",
    chunks: [["Jeg har norskkurs i dag.", "У меня сегодня норвежский."], ["Jeg lærer nye ord.", "Я учу новые слова."], ["Jeg snakker norsk med læreren.", "Я говорю по-норвежски с учителем."], ["Jeg forstår ikke alt, men jeg prøver.", "Я не всё понимаю, но стараюсь."], ["Jeg skriver en tekst.", "Я пишу текст."], ["Jeg tar en pause.", "Я делаю перерыв."], ["Jeg spiser lunsj klokka tolv.", "Я обедаю в двенадцать."]] },
  { id: "food", icon: "🍽️", title: "Еда", prompt: "Что ты ешь и пьёшь? Что готовишь, что покупаешь в магазине?",
    start: "Til middag …",
    chunks: [["Til middag lager jeg suppe.", "На ужин я готовлю суп."], ["Jeg handler i butikken.", "Я делаю покупки в магазине."], ["Jeg er sulten.", "Я голоден."], ["Jeg er tørst.", "Я хочу пить."], ["Maten smaker godt.", "Еда вкусная."], ["Jeg liker ikke fisk.", "Я не люблю рыбу."], ["Jeg vasker opp.", "Я мою посуду."]] },
  { id: "evening", icon: "🌙", title: "Вечер", prompt: "Как ты проводишь вечер? Во сколько ложишься спать?",
    start: "Om kvelden …",
    chunks: [["Jeg ser på TV.", "Я смотрю телевизор."], ["Jeg leser en bok.", "Я читаю книгу."], ["Jeg ringer til familien.", "Я звоню семье."], ["Jeg går en tur.", "Я иду гулять."], ["Jeg er trøtt.", "Я устал(а)."], ["Jeg legger meg klokka elleve.", "Я ложусь спать в одиннадцать."]] },
  { id: "plans", icon: "🔮", title: "Вчера и завтра", prompt: "Что было вчера? Что ты собираешься делать завтра?",
    start: "I går …",
    chunks: [["I går var jeg på butikken.", "Вчера я был(а) в магазине."], ["I morgen skal jeg jobbe.", "Завтра я буду работать."], ["Jeg skal treffe en venn i morgen.", "Завтра я встречусь с другом."], ["Jeg gleder meg til helgen.", "Я жду выходных."], ["Det var en god dag.", "Это был хороший день."]] }
];
const MYDAY_TIMES = [[60, "1 мин"], [90, "1,5 мин"], [120, "2 мин"], [0, "без таймера"]];
