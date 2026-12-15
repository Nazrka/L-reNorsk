"""Ищет свободные фото на Wikimedia Commons (CC0 / общественное достояние / CC BY) → tools/pics/cand.json + превью."""
import json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path
UA = 'norsk-learning-app/1.0 (educational project)'
API = 'https://commons.wikimedia.org/w/api.php'
out = Path(__file__).parent / 'pics'
TOPICS = {
 'travel': ['tourists airport luggage', 'passengers train window', 'man reading map street', 'tourists sightseeing city'],
 'health': ['doctor patient examination', 'pharmacy counter', 'people jogging morning', 'dentist patient'],
 'work2': ['construction workers building site', 'farmer tractor field', 'barista making coffee', 'mechanic repairing car', 'chef restaurant kitchen', 'hairdresser salon'],
 'city': ['bicycle lane city commuters', 'tram city street people', 'street musician crowd', 'city square people sitting'],
 'nature2': ['fishing on lake', 'picking berries forest', 'kayak paddling fjord', 'waterfall hikers'],
 'home2': ['family washing dishes kitchen', 'child doing homework', 'man reading book armchair', 'woman watering plants balcony'],
 'leisure': ['people playing board game', 'friends barbecue grill', 'guitar player outdoors', 'children building snowman'],
 'shop2': ['woman buying clothes', 'customer paying cashier', 'bookshop browsing'],
 'weather': ['rain umbrella people street', 'autumn leaves park bench', 'sunset beach people'],
 'tech': ['woman using laptop cafe', 'people looking at smartphone', 'student studying desk'],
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
old = {c['title'] for c in json.loads((out / 'cand.json').read_text(encoding='utf8'))}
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
(out / 'cand2.json').write_text(json.dumps(list(cands.values()), ensure_ascii=False, indent=0), encoding='utf8')
