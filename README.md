# Lære norsk

Приложение для изучения норвежского (bokmål) для русскоговорящих: путь по уровням A1–C1, слова со звуком, понятные правила A1–A2, диалоги, истории, сказки с переводом по слову, произношение, глаголы, ИИ-помощник.

React + TypeScript + Vite. Мобильное приложение — через Capacitor (Android).

## Запуск

```
npm install
npm run dev      # разработка, http://localhost:5173
npm run build    # сборка в dist/
```

## APK для Android

Локально Android SDK не нужен: в GitHub зайди в **Actions → Сборка APK → Run workflow**. Через несколько минут внизу страницы запуска появится файл `lare-norsk-apk` с `app-debug.apk`.

Если собираешь у себя: `npm run build && npx cap sync android`, затем открой папку `android` в Android Studio.

## ИИ-помощник

Вставь ключ Google Gemini (`aistudio.google.com`) или Anthropic (`sk-ant…`) в приложении: вкладка «Ещё» → «ИИ-помощник: ключ». Ключ хранится только на устройстве.

## Озвучка

Записи A1 лежат в `public/audio` (пачки mp3 + `index.json`). Для остальных уровней запускается `python tools/make-audio.py A2` (нужны `edge-tts` и `mutagen`), уже сделанное докачивается из `tools/.audio-cache`.

## Структура

- `src/screens` — экраны, `src/components` — общие части (занятие `Session`, правила, статистика)
- `src/data` — слова, правила (`rules*.ts`), сказки, диалоги, фонетика
- `src/lib` — проверка ответов, упражнения, прогресс (`store.ts`), ИИ (`ai.ts`)
- `old-site` — старая версия сайта (для справки)
