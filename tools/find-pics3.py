"""Ищет свободные фото на Wikimedia Commons (CC0 / общественное достояние / CC BY) → tools/pics/cand.json + превью."""
import json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path
UA = 'norsk-learning-app/1.0 (educational project)'
API = 'https://commons.wikimedia.org/w/api.php'
out = Path(__file__).parent / 'pics'
TOPICS = {
 'norway': ['Norway fjord village boat', 'Oslo street people summer', 'Bergen Bryggen tourists', 'Lofoten fishing village rorbu', 'Norwegian people hiking mountain cabin', 'Norwegian waffles coffee', 'reindeer Sami', 'northern lights people watching'],
 'services': ['hotel reception guest', 'bank customer teller', 'post office customer parcel', 'bus driver passengers', 'airport check-in passengers', 'library reading room'],
 'hobby': ['painting artist outdoors', 'gardening woman vegetables', 'playing chess', 'photographer taking picture', 'knitting woman', 'playing piano child'],
 'food2': ['family breakfast table', 'pizza friends restaurant', 'picnic blanket food', 'children eating ice cream', 'woman buying bread bakery'],
 'sport2': ['children playing football', 'ice skating people', 'sledding children hill', 'cyclists road race', 'tennis players court'],
 'people': ['elderly couple walking', 'friends laughing together', 'mother daughter cooking', 'grandfather grandson fishing', 'teenagers skateboard'],
}
OK = re.compile(r'^(CC0|Public domain|PD|CC BY (\d|[\d.]+)\b)', re.I)
def get(params):
    url = API + '?' + urllib.parse.urlencode(params)
    for i in range(6):
        time.sleep(3)
        try: return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60))
        except Exception as e:
            if '429' not in str(e): raise
            time.sleep(15 * (i + 1))
    raise RuntimeError('429')
old = {c['title'] for f in ('cand.json', 'cand2.json') for c in json.loads((out / f).read_text(encoding='utf8'))}
cands = {}
for topic, qs in TOPICS.items():
    for q in qs:
        try:
            d = get({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 12,
                     'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': 800})
        except Exception as e:
            print('err', q, e); continue
        for p in (d.get('query', {}).get('pages', {})).values():
            ii = p['imageinfo'][0]; m = ii.get('extmetadata', {})
            lic = m.get('LicenseShortName', {}).get('value', '')
            if p['title'] in old: continue
            if ii['mime'] != 'image/jpeg' or ii['width'] < 1200 or not OK.match(lic) or 'SA' in lic or 'NC' in lic: continue
            if m.get('NonFree', {}).get('value') == 'true': continue
            auth = re.sub('<[^>]+>', '', m.get('Artist', {}).get('value', '')).strip()[:80]
            cands[p['title']] = dict(topic=topic, q=q, title=p['title'], thumb=ii['thumburl'], page=ii['descriptionurl'], lic=lic, author=auth)
print(len(cands))
(out / 'cand3.json').write_text(json.dumps(list(cands.values()), ensure_ascii=False, indent=0), encoding='utf8')
