"""Ищет свободные фото на Wikimedia Commons (CC0 / общественное достояние / CC BY) → tools/pics/cand.json + превью."""
import json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path
UA = 'norsk-learning-app/1.0 (educational project)'
API = 'https://commons.wikimedia.org/w/api.php'
out = Path(__file__).parent / 'pics'
TOPICS = {
 'family': ['family dinner table', 'family walking park', 'grandmother grandchild'],
 'park': ['children playing park', 'children playground', 'people picnic park'],
 'market': ['farmers market vegetables', 'fruit stall market', 'fish market'],
 'street': ['people walking city street', 'street cafe people', 'people waiting bus stop'],
 'kitchen': ['cooking in kitchen', 'baking bread', 'people eating restaurant'],
 'school': ['school classroom students', 'students library', 'teacher blackboard'],
 'transport': ['train station platform', 'bicycle commuters', 'ferry passengers'],
 'sea': ['beach people swimming', 'fishing boat harbour', 'sailing boat'],
 'nature': ['family hiking mountain', 'forest walk', 'camping tent'],
 'winter': ['cross country skiing', 'children snow', 'winter village snow'],
 'celebration': ['birthday party', 'christmas dinner family', 'children parade national day'],
 'sport': ['football match children', 'people running', 'swimming pool'],
 'work': ['office colleagues meeting', 'carpenter working', 'nurse hospital'],
 'home': ['living room sofa', 'bedroom interior', 'garden flowers house'],
 'animals': ['dog walking owner', 'cat sitting window', 'cows farm'],
 'shop': ['supermarket shopping', 'clothes shop', 'bakery counter'],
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
            if ii['mime'] != 'image/jpeg' or ii['width'] < 1200 or not OK.match(lic) or 'SA' in lic or 'NC' in lic: continue
            if m.get('NonFree', {}).get('value') == 'true': continue
            auth = re.sub('<[^>]+>', '', m.get('Artist', {}).get('value', '')).strip()[:80]
            cands[p['title']] = dict(topic=topic, q=q, title=p['title'], thumb=ii['thumburl'], page=ii['descriptionurl'], lic=lic, author=auth)
print(len(cands))
(out / 'cand.json').write_text(json.dumps(list(cands.values()), ensure_ascii=False, indent=0), encoding='utf8')
