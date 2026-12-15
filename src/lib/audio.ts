// Звук: готовые записи из public/audio (пачки mp3 + index.json), иначе норвежский голос телефона.
// Ключ и хеш считаются так же, как в старом сайте, поэтому старые записи подходят без пересборки.

type Entry = [pack: number, start: number, len: number, slowStart?: number, slowLen?: number];
type Index = { v: number; packs: string[]; c: Record<string, Entry> };

export const audioKey = (t: string) =>
  t.replace(/^(en|ei|et|å) /, '').replace(/\s+/g, ' ').trim().toLowerCase();

export const audioHash = (k: string) => {
  let h = 2166136261;
  for (let i = 0; i < k.length; i++) {
    h ^= k.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
};

const base = import.meta.env.BASE_URL;
let index: Promise<Index | null> | null = null;
const loadIndex = () =>
  (index ??= fetch(`${base}audio/index.json`)
    .then(r => (r.ok ? r.json() : null))
    .catch(() => null));

const packs = new Map<number, Promise<string>>();
const packUrl = (idx: Index, i: number) => {
  if (!packs.has(i)) {
    const p = fetch(`${base}audio/${idx.packs[i]}`)
      .then(r => {
        if (!r.ok) throw new Error('pack');
        return r.blob();
      })
      .then(b => URL.createObjectURL(b))
      .catch(e => {
        packs.delete(i);
        throw e;
      });
    packs.set(i, p);
  }
  return packs.get(i)!;
};

let el: HTMLAudioElement | null = null;
let cur = '';
let timer = 0;
const wait = (a: HTMLAudioElement, ev: string, ms: number) =>
  new Promise<void>(res => {
    let done = false;
    const f = () => {
      if (done) return;
      done = true;
      a.removeEventListener(ev, f);
      res();
    };
    a.addEventListener(ev, f);
    setTimeout(f, ms);
  });

export async function hasRecording(text: string) {
  const idx = await loadIndex();
  return !!idx?.c[audioHash(audioKey(text))];
}

async function playRecording(text: string, slow: boolean) {
  const idx = await loadIndex();
  const e = idx?.c[audioHash(audioKey(text))];
  if (!idx || !e) return false;
  try {
    const useSlow = slow && e[3] !== undefined;
    const start = (useSlow ? e[3]! : e[1]) / 1000;
    const dur = (useSlow ? e[4]! : e[2]) / 1000;
    const url = await packUrl(idx, e[0]);
    el ??= Object.assign(new Audio(), { preload: 'auto' });
    const a = el;
    if (cur !== url) {
      a.src = url;
      cur = url;
      await wait(a, 'loadedmetadata', 1500);
    }
    clearInterval(timer);
    a.pause();
    const sk = wait(a, 'seeked', 400);
    a.currentTime = Math.max(0, start - 0.08);
    await sk;
    await a.play();
    const end = start + dur + 0.15;
    timer = window.setInterval(() => {
      if (a.currentTime >= end || a.ended || a.paused) {
        a.pause();
        clearInterval(timer);
      }
    }, 15);
    return true;
  } catch {
    return false;
  }
}

let voice: SpeechSynthesisVoice | null = null;
const pickVoice = () => {
  try {
    const rank = (v: SpeechSynthesisVoice) =>
      (/natural|neural|premium|enhanced|google/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
    voice =
      speechSynthesis
        .getVoices()
        .filter(v => /^(nb|no|nn)/i.test(v.lang))
        .sort((a, b) => rank(b) - rank(a))[0] ?? null;
  } catch {
    voice = null;
  }
};
if (typeof speechSynthesis !== 'undefined') {
  speechSynthesis.onvoiceschanged = pickVoice;
  pickVoice();
}
export const hasPhoneVoice = () => !!voice;

function speakTts(text: string, slow: boolean) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'nb-NO';
    if (voice) u.voice = voice;
    u.rate = slow ? 0.6 : 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    return !!voice;
  } catch {
    return false;
  }
}

/** Произнести текст. Возвращает false, если нет ни записи, ни норвежского голоса. */
export async function say(text: string, slow = false) {
  if (await playRecording(text, slow)) return true;
  return speakTts(text, slow);
}
