// ИИ-помощник: запросы идут напрямую с телефона в Anthropic. Ключ хранится только на устройстве
// (отдельно от прогресса, поэтому в резервную копию не попадает).
const KEY = 'norsk-ai-key';
const MODEL = 'norsk-ai-model';

export const MODELS: [id: string, label: string][] = [
  ['claude-haiku-5-5', 'Быстрая и дешёвая (Haiku)'],
  ['claude-sonnet-5-5', 'Умнее и дороже (Sonnet)'],
];

export const getKey = () => localStorage.getItem(KEY) ?? '';
export const setKey = (k: string) => (k.trim() ? localStorage.setItem(KEY, k.trim()) : localStorage.removeItem(KEY));
export const getModel = () => localStorage.getItem(MODEL) ?? MODELS[0][0];
export const setModel = (m: string) => localStorage.setItem(MODEL, m);

export type Msg = { role: 'user' | 'assistant'; content: string };
export type Mode = 'talk' | 'check' | 'explain';

const BASE =
  'Ты помощник в приложении для изучения норвежского (bokmål). Ученик говорит по-русски, уровень указан ниже. ' +
  'Пиши коротко, простыми словами. Не используй сложную грамматику выше уровня ученика.';

export const system = (mode: Mode, level: string) =>
  BASE + ` Уровень ученика: ${level}. ` +
  {
    talk:
      'Режим «разговор»: ты собеседник. Отвечай по-норвежски 1–3 короткими предложениями на уровне ученика и в конце задавай простой вопрос. ' +
      'Если в сообщении ученика есть ошибка, после ответа добавь строку «✏️» с исправленной фразой и по-русски одним предложением объясни ошибку. Если ошибок нет — ничего не добавляй. ' +
      'Если ученик пишет по-русски, переведи его мысль на норвежский и предложи повторить.',
    check:
      'Режим «проверка»: ученик присылает свой текст на норвежском. Ответь: 1) «✅ Исправлено:» — исправленный текст; 2) «Что было не так:» — список ошибок по-русски, коротко, с правилом; 3) одна похвала за то, что получилось.',
    explain:
      'Режим «объясни»: ученик задаёт вопрос по-русски про слово или грамматику. Объясняй по-русски просто, с 2–3 короткими примерами на норвежском с переводом. Не больше 120 слов.',
  }[mode];

export async function ask(history: Msg[], sys: string): Promise<string> {
  const key = getKey();
  if (!key) throw new Error('Сначала вставь ключ в Настройках.');
  let r: Response;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({ model: getModel(), max_tokens: 600, system: sys, messages: history.slice(-12) }),
    });
  } catch {
    throw new Error('Нет интернета или сервис недоступен.');
  }
  if (r.status === 401) throw new Error('Ключ не подошёл. Проверь его в Настройках.');
  if (r.status === 429) throw new Error('Слишком много запросов или закончились деньги на ключе. Попробуй позже.');
  if (!r.ok) throw new Error(`Ошибка сервиса (${r.status}).`);
  const j = (await r.json()) as { content?: { type: string; text?: string }[] };
  return j.content?.filter(c => c.type === 'text').map(c => c.text).join('') || 'Пустой ответ, попробуй ещё раз.';
}
