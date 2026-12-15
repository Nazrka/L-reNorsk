import { useState } from 'react';
import { say } from '../lib/audio';

/** Кнопки «послушать» и «медленно». Если звука нет, честно об этом говорит. */
export function Speak({ text, slow = true }: { text: string; slow?: boolean }) {
  const [miss, setMiss] = useState(false);
  const play = async (s: boolean) => setMiss(!(await say(text, s)));
  return (
    <span className="speak">
      <button className="ib" aria-label="Послушать" onClick={() => play(false)}>🔊</button>
      {slow && <button className="ib" aria-label="Медленно" onClick={() => play(true)}>🐢</button>}
      {miss && <small className="dim">нет записи и голоса</small>}
    </span>
  );
}
