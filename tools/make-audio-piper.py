"""Озвучка слов и примеров уровня офлайн-голосом Piper (без интернета и лимитов).
Формат пачек и index.json такой же, как у make-audio.py.
Запуск: python tools/make-audio-piper.py A2
Нужно: pip install piper-tts lameenc ; модель tools/piper-model/nb.onnx (+ .json) с huggingface.co/rhasspy/piper-voices"""
import io, json, re, sys, warnings
from pathlib import Path
warnings.filterwarnings('ignore')
import lameenc
from mutagen.mp3 import MP3
from piper_tts import PiperVoice, SynthesisConfig

root = Path(__file__).resolve().parent.parent
level = sys.argv[1]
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
    pcm += b'\0\0' * int(SR * 0.12)   # короткая пауза в конце
    e = lameenc.Encoder(); e.set_bit_rate(48); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(5)
    return bytes(e.encode(pcm) + e.flush())

words = json.loads((root / 'src/data/words.json').read_text(encoding='utf8'))
todo, seen = [], set()
for w in words:
    if w['level'] != level: continue
    for t in (w['no'], w.get('ex') or ''):
        if not t: continue
        h = b36(fnv(key(t)))
        if h in idx['c'] or h in seen: continue
        seen.add(h); todo.append((h, key(t)))
print(len(todo), 'клипов', flush=True)

pack, buf, pos = 0, bytearray(), 0.0
def flush():
    global pack, buf, pos
    if not buf: return
    pack += 1
    name = f'pack-{level}-{pack:02d}.mp3'
    (out / name).write_bytes(buf); idx['packs'].append(name)
    buf = bytearray(); pos = 0.0
for i, (h, text) in enumerate(todo):
    a, b = mp3(text, 1.0), mp3(text, 1.4)
    da, db = MP3(io.BytesIO(a)).info.length * 1000, MP3(io.BytesIO(b)).info.length * 1000
    if len(buf) > 1_400_000: flush()
    pi = len(idx['packs'])
    idx['c'][h] = [pi, round(pos), round(da), round(pos + da), round(db)]
    buf += a; buf += b; pos += da + db
    if i % 100 == 0: print(i, '/', len(todo), flush=True)
flush()
(out / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
print('готово', pack, 'пачек')
