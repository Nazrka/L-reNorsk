import json, time, urllib.request
from pathlib import Path
from PIL import Image, ImageDraw
d = Path(__file__).parent; (d/'raw2').mkdir(exist_ok=True); (d/'sheets2').mkdir(exist_ok=True)
C = json.loads((d/'cand2.json').read_text(encoding='utf8'))
for i, c in enumerate(C):
    f = d/'raw2'/f'{i:03d}.jpg'
    if f.exists(): continue
    for a in range(6):
        try:
            time.sleep(1.5)
            f.write_bytes(urllib.request.urlopen(urllib.request.Request(c['thumb'], headers={'User-Agent': 'norsk-learning-app/1.0 (educational project)'}), timeout=60).read()); break
        except Exception as e:
            time.sleep(10*(a+1))
for s in range(0, len(C), 12):
    sheet = Image.new('RGB', (4*320, 3*250), 'white'); dr = ImageDraw.Draw(sheet)
    for j in range(12):
        i = s + j
        if i >= len(C): break
        f = d/'raw2'/f'{i:03d}.jpg'
        if not f.exists(): continue
        im = Image.open(f); im.thumbnail((316, 230)); x, y = (j%4)*320, (j//4)*250
        sheet.paste(im, (x, y+18)); dr.text((x+4, y+2), f"{i} {C[i]['topic']}", fill='black')
    sheet.save(d/'sheets2'/f'{s//12:02d}.jpg', quality=80)
print(len(C))
