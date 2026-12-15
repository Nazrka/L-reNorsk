import { useEffect, useState } from 'react';

/** Загрузить данные один раз при показе экрана. */
export function useAsync<T>(load: () => Promise<T>): T | null {
  const [v, setV] = useState<T | null>(null);
  useEffect(() => {
    let live = true;
    load().then(x => live && setV(x));
    return () => {
      live = false;
    };
  }, [load]);
  return v;
}
