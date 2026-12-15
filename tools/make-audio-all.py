"""Озвучка всех фраз из tools/texts.json (их делает node tools/collect-texts.mjs) голосом Piper.
Пачки pack-X-NN.mp3, index.json обновляется после каждой пачки. Фразы без кнопки «медленно» — только обычная скорость.
Запуск: python tools/make-audio-all.py"""
import io, json, re, warnings
from pathlib import Path
warnings.filterwarnings('ignore')
import lameenc
from mutagen.mp3 import MP3
from piper_tts import PiperVoice, SynthesisConfig

root = Path(__file__).resolve().parent.parent
out = root / 'public' / 'audio'
idx = json.loads((out / 'index.json').read_text(encoding='utf8'))
voice = PiperVoice.load(str(root / 'tools' / 'piper-model' / 'nb.onnx'))
SR = voice.config.sample_rate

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

def mp3(text, ls):
    pcm = b''.join(c.audio_int16_bytes for c in voice.synthesize(text, SynthesisConfig(length_scale=ls)))
    pcm += b'\0\0' * int(SR * 0.12)
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(5)
    return bytes(e.encode(pcm) + e.flush())

todo, seen = [], set()
for t, slow in json.loads((root / 'tools' / 'texts.json').read_text(encoding='utf8')):
    h = b36(fnv(key(t)))
    if h in idx['c'] or h in seen: continue
    seen.add(h); todo.append((h, key(t), slow))
print(len(todo), 'фраз', flush=True)

pack = sum(1 for p in idx['packs'] if p.startswith('pack-X-'))
buf, pos = bytearray(), 0.0
def flush():
    global pack, buf, pos
    if not buf: return
    pack += 1
    name = f'pack-X-{pack:02d}.mp3'
    (out / name).write_bytes(buf)
    if name not in idx['packs']: idx['packs'].append(name)
    (out / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
    buf = bytearray(); pos = 0.0
for i, (h, text, slow) in enumerate(todo):
    a = mp3(text, 1.0); da = MP3(io.BytesIO(a)).info.length * 1000
    if len(buf) > 1_400_000: flush()
    pi = len(idx['packs'])
    if slow:
        b = mp3(text, 1.4); db = MP3(io.BytesIO(b)).info.length * 1000
        idx['c'][h] = [pi, round(pos), round(da), round(pos + da), round(db)]
        buf += a; buf += b; pos += da + db
    else:
        idx['c'][h] = [pi, round(pos), round(da)]
        buf += a; pos += da
    if i % 200 == 0: print(i, '/', len(todo), flush=True)
flush()
print('готово', pack, 'пачек')
