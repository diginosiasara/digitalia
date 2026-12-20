"""Genera maps_build.json (mapas de concepto interactivos) y mapmeta en data.json
a partir de las fichas de la wiki. Uso: python3 gen_mapas.py   (luego build.py)"""
import json, re
from bs4 import BeautifulSoup

COL = {'UF1': '#1E54B7', 'UF2': '#0E8FA6', 'UF3': '#7B4FD8', 'UF4': '#E0762F',
       'UF5': '#C0392B', 'UF6': '#1E8E5A', 'UF7': '#B5307A', 'UF8': '#8A6D00'}
ICO = {'UF1': '🏭', 'UF2': '🔌', 'UF3': '🏙️', 'UF4': '☁️', 'UF5': '🛡️', 'UF6': '📊', 'UF7': '🤖', 'UF8': '🚀'}
BOXN = {'examen': 'Clave de examen', 'truco': 'Truco', 'ojo': 'Ojo, confusión', 'def': 'Definición', 'idea': 'Idea / caso', 'frase': 'En una frase'}
d = json.load(open('data.json', encoding='utf-8'))

def tx(el): return re.sub(r'\s+', ' ', el.get_text(' ', strip=True)).replace(' ,', ',').replace(' .', '.')
def clean_title(s): return re.sub(r'^\d+\.\s*', '', s)

def parse(html):
    """Devuelve ramas [{n, x:[{t,d,c}]}] a partir del HTML de una ficha."""
    soup = BeautifulSoup(html, 'html.parser')
    br, last, facts, boxes = [], None, [], []
    for el in soup.find_all(recursive=False):
        cls = el.get('class') or []
        if el.name == 'h4': last = tx(el)
        elif el.name == 'p':
            s = tx(el); m = re.match(r'^([^:]{3,60}):\s*(.{6,})$', s)
            if m: facts.append({'t': m.group(1), 'd': m.group(2)})
        elif 'cards' in cls:
            xs = []
            for c in el.select('.card'):
                h = c.find('h4'); p = c.find('p')
                if h: xs.append({'t': tx(h).title() if tx(h).isupper() else tx(h), 'd': tx(p) if p else ''})
            if xs: br.append({'n': last or 'Ideas clave', 'x': xs}); last = None
        elif 'tw' in cls:
            rows = el.find_all('tr')
            if len(rows) < 2: continue
            hd = [tx(c) for c in rows[0].find_all(['th', 'td'])]
            xs = []
            for r in rows[1:]:
                cs = [tx(c) for c in r.find_all(['td', 'th'])]
                if not cs or not cs[0]: continue
                parts = ['%s: %s' % (hd[i].split(' · ')[0], v) if i < len(hd) and hd[i] else v for i, v in enumerate(cs[1:], 1) if v]
                xs.append({'t': cs[0], 'd': ' · '.join(parts)})
            name = last or (hd[0] if len(hd[0]) > 1 else ' vs '.join(h.split(' · ')[0] for h in hd[1:] if h)) or 'Tabla'
            if xs: br.append({'n': name, 'x': xs}); last = None
        elif el.name == 'aside':
            kind = next((c for c in cls if c in BOXN), 'idea')
            ps = el.find_all('p'); lab = tx(el.find('b')) if el.find('b') else BOXN[kind]
            body = ' '.join(tx(p) for p in ps)
            if body: boxes.append({'t': lab.title() if lab.isupper() else lab, 'd': body, 'c': kind})
        # figuras: se ignoran en el mapa
    if facts: br.append({'n': 'Datos clave', 'x': facts[:10]})
    if boxes: br.append({'n': 'Para el examen y para recordar', 'x': boxes})
    return br

maps, meta = {}, {}
for u in d['ufs']:
    k = u['uf']
    # mapas por ficha
    for si, s in enumerate(u['secciones']):
        if si == 0: continue
        br = parse(s['html'])
        n = sum(len(b['x']) for b in br)
        if n < 3: continue
        mid = 'Mapa_%s_%d' % (k, si)
        maps[mid] = {'t': clean_title(s['title']), 'cfg': {'t': clean_title(s['title']), 'u': k + ' · ' + u['short'], 'c': COL[k], 'i': ICO[k], 'b': br[:7]}}
        meta[mid] = {'uf': k, 'si': si}
    # visión general de la unidad (tema 0)
    gb = []
    for si, s in enumerate(u['secciones']):
        if si == 0: continue
        pb = parse(s['html']); xs = []
        for b in pb:
            if b['n'].startswith('Para el examen') or b['n'] == 'Datos clave': continue
            xs += [{'t': x['t'], 'd': x['d']} for x in b['x']]
        if not xs:
            xs = [x for b in pb if b['n'].startswith('Para el examen') for x in b['x']][:4]
        gb.append({'n': clean_title(s['title']), 'x': xs[:8] or [{'t': 'Ver la ficha', 'd': ''}]})
    mid = 'Mapa_%s_0' % k
    maps[mid] = {'t': 'Visión general: ' + u['short'], 'cfg': {'t': u['short'], 'u': k + ' · ' + u['sub'], 'c': COL[k], 'i': ICO[k], 'b': gb[:7]}}
    meta[mid] = {'uf': k, 'si': 0}

SHARED = open('mapa_engine.js', encoding='utf-8').read()
CSS = open('mapa.css', encoding='utf-8').read()
def strs(cfg):
    o = [cfg['t']]
    for b in cfg['b']:
        o.append(b['n'])
        for x in b['x']: o += [x['t'], x['d']]
    return [s for s in o if s]

out = {'shared': SHARED, 'maps': {}}
for mid, m in maps.items():
    cfg = m['cfg']
    js = 'DIGMAP(%s);' % json.dumps(cfg, ensure_ascii=False).replace('</', '<\\/')
    out['maps'][mid] = {'title': m['t'], 'css': CSS, 'js': js, 'strs': strs(cfg)}
json.dump(out, open('maps_build.json', 'w', encoding='utf-8'), ensure_ascii=False)
d['mapmeta'] = meta
json.dump(d, open('data.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(maps), 'mapas;', sum(1 for k in meta if k.endswith('_0')), 'generales')
