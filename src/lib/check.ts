// Проверка ответов: строгая там, где важна грамматика, мягкая к опечаткам там, где проверяем слово.
import { bare, genderOf } from './content';

export const norm = (s: string) =>
  s.toLowerCase().replace(/[.,!?;:«»"()]/g, '').replace(/\s+/g, ' ').trim();

/** Для «нет норвежской клавиатуры»: aa/ae/oe и a/o вместо å/æ/ø */
const plain = (s: string) =>
  norm(s).replace(/aa/g, 'a').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/[åæ]/g, 'a').replace(/ø/g, 'o');

export function lev(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = t;
    }
  }
  return d[b.length];
}

/**
 * Слова женского рода (в bokmål можно и «ei», и «en»). В словаре они почти все записаны с «en»,
 * поэтому род определяем по этому списку и по последней части составного слова (lomme+bok → ei).
 */
export const FEM = new Set(
  ('bok jente dør klokke uke mor datter søster tante kone kvinne pike bestemor svigermor hytte seng stue trapp hylle pute dyne lampe ' +
    'avis tavle lekse side bukse jakke lue skjorte veske lomme kåpe trøye hånd tå tann tunge nese hake lunge lever ' +
    'kake skive pølse bønne pære plomme flaske kanne skål gryte panne skje ' +
    'gate bygd øy elv strand myr vik li jord sol natt helg stund ku geit høne and mus rotte ugle kråke måke flue ' +
    'eik bjørk gran furu øks sag nål saks krone vogn dukke bjelle fløyte matte rute plate stripe pipe kiste kasse ' +
    'bru husleie bluse kirke vise hule grind kjerre lukt sild dronning').split(' '),
);
const SHORT_OK = new Set(['bok', 'dør', 'uke', 'mor', 'øks', 'sag', 'nål', 'elv', 'sol', 'tå']);
// похожие окончания, но не женский род
const NOT_FEM = new Set(['leverandør', 'premissleverandør', 'ambassadør', 'direktør']);
export function isFem(no: string) {
  if (genderOf(no) === 'et') return false;
  const w = bare(no).toLowerCase();
  if (FEM.has(w)) return true;
  if (NOT_FEM.has(w) || /andør$/.test(w)) return false;
  // составное слово: род по последней части (lommebok, vannkanne, dobbeltseng)
  // (суффикс от 4 букв или из надёжного списка, иначе «tilstand» оказался бы «and» — уткой)
  for (let i = 3; i <= w.length - 3; i++) {
    const tail = w.slice(i);
    if (FEM.has(tail) && (tail.length >= 4 || SHORT_OK.has(tail))) return true;
  }
  return false;
}

export type Verdict = { ok: boolean; note?: string };

export type TypedSpec = { a: string; alts?: string[]; typo?: boolean; needArticle?: boolean };

export function checkTyped(input: string, ex: TypedSpec): Verdict {
  const n = norm(input);
  const answers = [ex.a, ...(ex.alts ?? [])].map(norm);
  if (!n) return { ok: false };
  if (answers.includes(n)) return { ok: true };

  if (ex.needArticle) {
    const art = genderOf(ex.a);
    const b = norm(bare(ex.a));
    if (art && n === b) return { ok: false, note: `Нужен артикль: «${ex.a}». Учи слово вместе с en / ei / et.` };
    if (art && /^(en|ei|et) /.test(n) && norm(bare(n)) === b) {
      const mine = n.split(' ')[0];
      if (isFem(ex.a) && art !== 'et' && mine !== 'et')
        return { ok: true, note: `Верно! Это слово женского рода: можно «ei ${b}» и «en ${b}».` };
      return { ok: false, note: `Слово правильное, но род другой: «${ex.a}».` };
    }
  }
  if (answers.some(a => plain(a) === plain(n)))
    return { ok: true, note: `Засчитано. Обрати внимание на буквы æ ø å: «${ex.a}».` };
  if (ex.typo && answers.some(a => a.length >= 5 && lev(n, a) === 1))
    return { ok: true, note: `Почти! Опечатка: правильно «${ex.a}».` };
  return { ok: false };
}

export function checkGender(pick: string, word: string): Verdict {
  const art = genderOf(word);
  if (pick === art) return { ok: true, note: isFem(word) && art === 'en' ? `Можно и «ei ${bare(word)}»: слово женского рода.` : undefined };
  if (isFem(word) && art !== 'et' && pick !== 'et')
    return { ok: true, note: `Верно! «${bare(word)}» женского рода: можно и ei, и en.` };
  return { ok: false };
}
