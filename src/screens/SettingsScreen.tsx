import { useRef, useState } from 'react';
import { exportProgress, importProgress, resetProgress, update, useProgress } from '../lib/store';
import { Stats } from '../components/Stats';
import { hasPhoneVoice } from '../lib/audio';
import { MODELS, getKey, getModel, providerOf, setKey, setModel } from '../lib/ai';

export function SettingsScreen() {
  const p = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const [key, setKeyText] = useState(getKey());
  const [model, setModelId] = useState(getModel());
  const [kmsg, setKmsg] = useState('');

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `laere-norsk-${new Date().toISOString().slice(0, 10)}.json` });
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Файл сохранён в «Загрузки».');
  };
  const upload = async (f?: File) => {
    if (!f) return;
    try {
      importProgress(await f.text());
      setMsg('Прогресс загружен.');
    } catch (e) {
      setMsg('Не получилось: ' + (e as Error).message);
    }
  };

  return (
    <>
      <Stats />
      <h1>Настройки</h1>
      <div className="card">
        <h3>Тема</h3>
        <div className="chips">
          {(['dark', 'light'] as const).map(t => (
            <button key={t} className={`chip ${p.theme === t ? 'on' : ''}`} onClick={() => update(s => ({ ...s, theme: t }))}>
              {t === 'dark' ? '🌙 Тёмная' : '☀️ Светлая'}
            </button>
          ))}
        </div>
      </div>
      <div className="card">
        <h3>Звук</h3>
        <p className="dim">Слова A1 озвучены записями. Для остального нужен норвежский голос телефона: {hasPhoneVoice() ? 'найден ✓' : 'не найден. Установи «Норвежский» в настройках синтеза речи Android.'}</p>
      </div>
      <div className="card">
        <h3>ИИ-помощник: ключ</h3>
        <p className="dim">Подходит ключ Google Gemini (aistudio.google.com → Get API key) или Anthropic (console.anthropic.com). Ключ хранится только на этом телефоне, в резервную копию не попадает. Запросы платные: оплачивает владелец ключа. Никому не показывай ключ.</p>
        <input type="password" value={key} placeholder="AQ… или sk-ant-…" autoComplete="off" onChange={e => setKeyText(e.target.value)} style={{ width: '100%' }} />
        <div className="chips">
          {MODELS[providerOf(key)].map(([id, label]) => (
            <button key={id} className={`chip ${model === id ? 'on' : ''}`} onClick={() => { setModelId(id); setModel(id); }}>{label}</button>
          ))}
        </div>
        <div className="chips">
          <button className="btn" onClick={() => { setKey(key); setModelId(getModel()); setKmsg(key.trim() ? 'Ключ сохранён.' : 'Ключ удалён.'); }}>Сохранить</button>
          <button className="btn ghost" onClick={() => { setKey(''); setKeyText(''); setKmsg('Ключ удалён.'); }}>Удалить ключ</button>
        </div>
        {kmsg && <p>{kmsg}</p>}
      </div>
      <div className="card">
        <h3>Резервная копия</h3>
        <p className="dim">Прогресс хранится только на этом телефоне. Сохрани файл, чтобы не потерять.</p>
        <div className="chips">
          <button className="btn" onClick={download}>Сохранить в файл</button>
          <button className="btn ghost" onClick={() => file.current?.click()}>Загрузить из файла</button>
          <input ref={file} type="file" accept="application/json,.json" hidden onChange={e => upload(e.target.files?.[0])} />
        </div>
        {msg && <p>{msg}</p>}
      </div>
      <div className="card">
        <h3>Сбросить прогресс</h3>
        <button className="btn danger" onClick={() => { if (confirm('Стереть весь прогресс? Это нельзя отменить.')) { resetProgress(); setMsg('Прогресс сброшен.'); } }}>Стереть всё</button>
      </div>
      <p className="dim center">Lære norsk · этап 1</p>
    </>
  );
}
