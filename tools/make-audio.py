"""Озвучка слов и примеров выбранного уровня бесплатным голосом Microsoft Edge (edge-tts).
Делает пачки pack-<уровень>-NN.mp3 (обычная и медленная запись подряд) и дописывает public/audio/index.json.
Ключи и формат такие же, как у записей A1: тот же хеш, смещения в миллисекундах.
Запуск: python tools/make-audio.py A2 [голос]
Нужно: pip install edge-tts mutagen"""
import asyncio, io, json, re, sys
from pathlib import Path
import edge_tts
from mutagen.mp3 import MP3

root = Path(__file__).resolve().parent.parent
level = sys.argv[1]
voice = sys.argv[2] if len(sys.argv) > 2 else 'nb-NO-FinnNeural'
out = root / 'public' / 'audio'
idx = json.loads((out / 'index.json').read_text(encoding='utf8'))

def key(t): return re.sub(r'\s+', ' ', re.sub(r'^(en|ei|et|å) ', '', t)).strip().lower()
def fnv(k):
    h = 2166136261
    for c in k:
        h ^= ord(c); h = (h * 16777619) & 0xFFFFFFFF
    return h
def b36(n):
    d = '0123456789abcdefghijklmnopqrstuvwxyz'; s = ''
    while True:
        s = d[n % 36] + s; n //= 36
        if not n: return s

words = json.loads((root / 'src/data/words.json').read_text(encoding='utf8'))
todo, seen = [], set()
for w in words:
    if w['level'] != level: continue
    for t in (w['no'], w.get('ex') or ''):
        if not t: continue
        h = b36(fnv(key(t)))
        if h in idx['c'] or h in seen: continue
        seen.add(h); todo.append((h, key(t)))
print(len(todo), 'клипов, голос', voice, flush=True)

def strip_id3(d):
    if d[:3] == b'ID3':
        n = ((d[6] & 127) << 21) | ((d[7] & 127) << 14) | ((d[8] & 127) << 7) | (d[9] & 127)
        return d[10 + n:]
    return d

cache = root / 'tools' / '.audio-cache'
cache.mkdir(exist_ok=True)
sem = asyncio.Semaphore(2)
async def tts(h, text, rate):
    f = cache / f"{h}{'s' if rate != '+0%' else ''}.mp3"   # уже сделанное не повторяем
    if f.exists(): return f.read_bytes()
    for attempt in range(40):
        try:
            async with sem:
                buf = bytearray()
                async for ch in edge_tts.Communicate(text, voice, rate=rate).stream():
                    if ch['type'] == 'audio': buf += ch['data']
                await asyncio.sleep(0.4)
            if buf:
                f.write_bytes(buf)
                return bytes(buf)
        except Exception:
            await asyncio.sleep(min(30, 2 + attempt * 3))
    return None

async def one(h, text):
    a = await tts(h, text, '+0%')
    b = await tts(h, text, '-30%')
    return h, text, a, b

async def main():
    res = []
    for i in range(0, len(todo), 20):
        res += await asyncio.gather(*[one(h, t) for h, t in todo[i:i + 20]])
        print(len(res), '/', len(todo), flush=True)
    ok = [r for r in res if r[2] and r[3]]
    print('пропущено', len(res) - len(ok))
    pack, buf, pos, n = 0, bytearray(), 0.0, 0
    def flush():
        nonlocal pack, buf, pos
        if not buf: return
        pack += 1
        name = f'pack-{level}-{pack:02d}.mp3'
        (out / name).write_bytes(buf); idx['packs'].append(name)
        buf = bytearray(); pos = 0.0
    for h, text, a, b in ok:
        a, b = strip_id3(a), strip_id3(b)
        da, db = MP3(io.BytesIO(a)).info.length * 1000, MP3(io.BytesIO(b)).info.length * 1000
        if len(buf) > 1_400_000: flush()
        pi = len(idx['packs'])  # номер пачки, которая будет записана следующей
        idx['c'][h] = [pi, round(pos), round(da), round(pos + da), round(db)]
        buf += a; buf += b; pos += da + db
    flush()
    (out / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
asyncio.run(main())
