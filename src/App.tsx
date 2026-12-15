import { useEffect, useState } from 'react';
import { useProgress } from './lib/store';
import { GrammarScreen } from './screens/GrammarScreen';
import { PathScreen } from './screens/PathScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { PracticeScreen } from './screens/PracticeScreen';
import { WordsScreen } from './screens/WordsScreen';

const TABS = [
  ['path', '🗺️', 'Путь'],
  ['words', '📚', 'Слова'],
  ['grammar', '📘', 'Правила'],
  ['practice', '🎯', 'Практика'],
  ['settings', '⚙️', 'Ещё'],
] as const;
type Tab = (typeof TABS)[number][0];

export default function App() {
  const theme = useProgress().theme;
  const [tab, setTab] = useState<Tab>('path');
  // повторное нажатие на вкладку возвращает к началу раздела
  const [gen, setGen] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#0e1418' : '#f2f7f9');
  }, [theme]);

  useEffect(() => {
    const h = (e: Event) => setTab((e as CustomEvent<Tab>).detail);
    window.addEventListener('goto-tab', h);
    return () => window.removeEventListener('goto-tab', h);
  }, []);

  const go = (t: string) => {
    if (t === tab) setGen(gen + 1);
    setTab(t as Tab);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <main key={tab + gen}>
        {tab === 'path' && <PathScreen />}
        {tab === 'words' && <WordsScreen />}
        {tab === 'grammar' && <GrammarScreen />}
        {tab === 'practice' && <PracticeScreen />}
        {tab === 'settings' && <SettingsScreen />}
      </main>
      <nav className="tabs" aria-label="Разделы">
        {TABS.map(([id, icon, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => go(id)}>
            <span>{icon}</span>
            {label}
          </button>
        ))}
      </nav>
    </>
  );
}
