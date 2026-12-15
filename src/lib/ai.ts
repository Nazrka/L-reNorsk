// ИИ-помощник: запросы идут напрямую с телефона в Google Gemini или Anthropic (по виду ключа). Ключ хранится только на устройстве
// (отдельно от прогресса, поэтому в резервную копию не попадает).
const KEY = 'norsk-ai-key';
const MODEL = 'norsk-ai-model';

export type Provider = 'gemini' | 'claude';
/** Ключи Claude начинаются с «sk-ant», всё остальное считаем ключом Gemini */
export const providerOf = (k: string): Provider => (k.trim().startsWith('sk-ant') ? 'claude' : 'gemini');

export const MODELS: Record<Provider, [id: string, label: string][]> = {
  gemini: [
    ['gemini-3.5-flash-lite', 'Быстрая и дешёвая (Flash-Lite)'],
    ['gemini-3.5-flash', 'Умнее (Flash)'],
  ],
  claude: [
    ['claude-haiku-5-5', 'Быстрая и дешёвая (Haiku)'],
    ['claude-sonnet-5-5', 'Умнее и дороже (Sonnet)'],
  ],
};

export const getKey = () => localStorage.getItem(KEY) ?? '';
export const setKey = (k: string) => (k.trim() ? localStorage.setItem(KEY, k.trim()) : localStorage.removeItem(KEY));
export const getModel = () => {
  const list = MODELS[providerOf(getKey())];
  const m = localStorage.getItem(MODEL);
  return list.some(x => x[0] === m) ? m! : list[0][0];
};
export const setModel = (m: string) => localStorage.setItem(MODEL, m);

export type Msg = { role: 'user' | 'assistant'; content: string };
export type Mode = 'talk' | 'check' | 'explain';

const BASE =
  'Ты помощник в приложении для изучения норвежского (bokmål). Ученик говорит по-русски, уровень указан ниже. ' +
  'Пиши коротко, простыми словами. Не используй сложную грамматику выше уровня ученика. Не используй markdown: без звёздочек, решёток и таблиц, только обычный текст и строки с дефисом.';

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

const fail = (status: number): never => {
  if (status === 401 || status === 403) throw new Error('Ключ не подошёл. Проверь его в Настройках.');
  if (status === 429) throw new Error('Слишком много запросов или кончился лимит ключа. Попробуй позже.');
  throw new Error(`Ошибка сервиса (${status}).`);
};

export async function ask(history: Msg[], sys: string): Promise<string> {
  const key = getKey();
  if (!key) throw new Error('Сначала вставь ключ в Настройках.');
  const msgs = history.slice(-12);
  const gemini = providerOf(key) === 'gemini';
  let r: Response;
  try {
    r = gemini
      ? await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${getModel()}:generateContent`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sys }] },
            contents: msgs.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] })),
            generationConfig: { maxOutputTokens: 800 },
          }),
        })
      : await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
          body: JSON.stringify({ model: getModel(), max_tokens: 600, system: sys, messages: msgs }),
        });
  } catch {
    throw new Error('Нет интернета или сервис недоступен.');
  }
  if (!r.ok) fail(r.status);
  const j = await r.json();
  const text: string = gemini
    ? (j.candidates?.[0]?.content?.parts ?? []).filter((p: { text?: string; thought?: boolean }) => p.text && !p.thought).map((p: { text: string }) => p.text).join('')
    : (j.content ?? []).filter((c: { type: string }) => c.type === 'text').map((c: { text: string }) => c.text).join('');
  return text || 'Пустой ответ, попробуй ещё раз.';
}

/** Проверка описания фотографии: ИИ знает, что на фото, из текста-описания */
export const picSystem = (level: string, about: string) =>
  BASE + ` Уровень ученика: ${level}. Режим «опиши фото»: ученик описывает по-норвежски фотографию. Что на фото (знаешь только ты, ученик этого текста не видит): ${about} ` +
  'Ответь строго в таком порядке. 1) «✅ Исправлено:» — текст ученика с исправленными ошибками, по-норвежски. ' +
  '2) «Что было не так:» — коротко по-русски, с правилом, если ошибок нет — напиши «ошибок нет». ' +
  '3) «Подходит к фото?» — по-русски одной-двумя фразами: что верно описано, что не совпадает с фото или что ещё можно добавить (одна идея на уровне ученика). ' +
  '4) Если описание совсем не про это фото — скажи об этом мягко. Не хвали зря, но будь доброжелательным.';
