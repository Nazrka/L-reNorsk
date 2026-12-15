// Проверка свободного текста без интернета: типичные ошибки (порядок слов, ikke, род, å…) и незнакомые слова.
import { CHK, initChecker, type CheckResult } from './oldChecker';
import { loadWords } from './content';
import { isFem } from './check';

let ready: Promise<void> | null = null;
export function prepareChecker() {
  return (ready ??= Promise.all([
    loadWords(),
    import('../data/stories.json'),
    import('../data/dialogs.json'),
    import('../data/sentences.json'),
    import('../data/build.json'),
    import('../data/myday.json'),
  ]).then(([words, st, dl, se, bu, md]) =>
    initChecker({ words, stories: st.default, dialogs: dl.default, sentences: se.default, build: bu.default, myday: md.default, isFem }),
  ));
}

export async function checkText(text: string): Promise<CheckResult> {
  await prepareChecker();
  return CHK.check(text);
}
export type { CheckResult, Hint } from './oldChecker';
