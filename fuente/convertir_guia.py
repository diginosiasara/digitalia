import docx, re, json, base64, io, html, unicodedata, sys
from docx.table import Table
from docx.text.paragraph import Paragraph
from PIL import Image

SRC = '/mnt/user-data/uploads/Guia_visual_Digitalizacion_sectores_productivos__1_.docx'
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
D = docx.Document(SRC)
E = html.escape
NS = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}

def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')

def img_uri(rid):
    blob = D.part.related_parts[rid].blob
    im = Image.open(io.BytesIO(blob)).convert('RGB')
    if im.width > 880:
        im = im.resize((880, round(im.height * 880 / im.width)))
    b = io.BytesIO(); im.save(b, 'WEBP', quality=82)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

def inline(p):
    out = []
    for r in p.runs:
        t = E(r.text)
        if not t: continue
        out.append('<b>%s</b>' % t if r.bold else t)
    s = ''.join(out).replace('</b><b>', '').replace('</b> <b>', ' ')
    return s.strip()

def imgs(p):
    return ['<figure class="fig"><img alt="Esquema de la guía" loading="lazy" src="%s"></figure>' % img_uri(rid)
            for rid in p._p.xpath('.//a:blip/@r:embed')]

def cell_paras(cell):
    res = []
    for p in cell.paragraphs:
        im = imgs(p)
        t = p.text.strip()
        if t or im:
            res.append((inline(p), t, im))
    return res

def uniq_cells(row):
    seen, out = set(), []
    for c in row.cells:
        if id(c._tc) in seen: continue
        seen.add(id(c._tc)); out.append(c)
    return out

CLS = [('IDEA CLAVE', 'idea'), ('DEFINICI', 'def'), ('CLAVE DE EXAMEN', 'examen'), ('TRUCO', 'truco'),
       ('OJO', 'ojo'), ('EJEMPLO', 'idea'), ('RESUMEN', 'frase')]

def box(cell):
    ps = cell_paras(cell)
    if not ps: return ''
    label = ps[0][1]
    cls = next((c for k, c in CLS if label.upper().startswith(k)), 'idea')
    body = ''.join('<p>%s</p>' % h for h, t, im in ps[1:] if h) or ''
    ims = ''.join(i for _, _, im in ps for i in im)
    return '<aside class="box %s"><b>%s</b>%s%s</aside>' % (cls, E(label), body, ims)

def cards(t):
    cs = []
    for row in t.rows:
        for c in uniq_cells(row):
            ps = [x for x in cell_paras(c) if x[1]]
            if not ps: continue
            if len(ps) == 1: h, b = ps[0][0], ''
            elif len(ps) == 2: h, b = ps[0][1], ps[1][0]
            else:
                h = ps[0][1] + ' · ' + ps[1][1]; b = '<br>'.join(x[0] for x in ps[2:])
            cs.append('<div class="card"><h4>%s</h4><p>%s</p></div>' % (E(h), b))
    return '<div class="cards">%s</div>' % ''.join(cs)

def plain_table(t):
    rows = [uniq_cells(r) for r in t.rows]
    def cell(c): return '<br>'.join(x[0] for x in cell_paras(c) if x[0])
    head = '<thead><tr>%s</tr></thead>' % ''.join('<th>%s</th>' % cell(c) for c in rows[0])
    body = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % cell(c) for c in r) for r in rows[1:])
    return '<div class="tw"><table>%s<tbody>%s</tbody></table></div>' % (head, body)

def is_cards(t):
    r0 = uniq_cells(t.rows[0])
    return all(len([x for x in cell_paras(c) if x[1]]) >= 2 for c in r0)

def table_rows_text(t):
    return [[c.text.strip() for c in uniq_cells(r)] for r in t.rows]

# ---------- recorrido del cuerpo ----------
body = D.element.body
els = []
for el in body.iterchildren():
    tag = el.tag.split('}')[1]
    if tag == 'p': els.append(Paragraph(el, D))
    elif tag == 'tbl': els.append(Table(el, D))

state = 'pre'
ufs, cur, sec = [], None, None
minis, sols, desa, glos_cells, extra = {}, {}, [], [], []
lastuf = None

def new_sec(title):
    global sec
    sec = {'title': title, 'html': '', 'tabs': []}
    cur['secciones'].append(sec)

for el in els:
    if isinstance(el, Paragraph):
        st, tx = el.style.name, el.text.strip()
        if st == 'Heading 1':
            low = tx.lower()
            if low.startswith('preguntas de desarrollo'): state = 'des'
            elif low.startswith('chuleta'): state = 'chu'; extra.append('<h3 class="fd">%s</h3>' % E(tx))
            elif low.startswith('soluciones'): state = 'sol'
            elif low.startswith('glosario'): state = 'glo'
            elif state == 'uf': pass
            continue
        if state == 'uf':
            if st == 'Heading 2': new_sec(tx.replace('**', ''))
            elif tx or imgs(el):
                h = inline(el)
                if tx and el.runs and all(r.bold for r in el.runs if r.text.strip()) and len(tx) < 90 and tx.endswith(':'):
                    sec['html'] += '<h4 class="h4">%s</h4>' % h.replace('<b>', '').replace('</b>', '').rstrip(':').strip()
                elif tx: sec['html'] += '<p>%s</p>' % h
                sec['html'] += ''.join(imgs(el))
        elif state == 'chu':
            if st == 'Heading 2': extra.append('<h4 class="h4">%s</h4>' % E(tx))
            elif tx: extra.append('<p>%s</p>' % inline(el))
        elif state == 'sol':
            m = re.match(r'UF(\d)', tx)
            if m: lastuf = int(m.group(1))
        continue
    # tabla
    t = el
    rows = table_rows_text(t)
    first = rows[0][0] if rows and rows[0] else ''
    if re.fullmatch(r'UF\d', first) and len(rows[0]) == 2:
        ps = [x for x in cell_paras(uniq_cells(t.rows[0])[1])]
        cur = {'id': 'uf' + first[2], 'uf': first, 'short': ps[0][1], 'sub': ps[1][1] if len(ps) > 1 else '', 'secciones': []}
        ufs.append(cur); new_sec('Idea clave'); state = 'uf'; continue
    if state == 'uf':
        if first.startswith('MINI-TEST'):
            lines = [p.text.strip() for r in t.rows[1:] for c in uniq_cells(r) for p in c.paragraphs if p.text.strip()]
            qs, q = [], None
            for ln in lines:
                m = re.match(r'(\d+)\.\s*(.*)', ln); o = re.match(r'([a-c])\)\s*(.*)', ln)
                if m: q = {'n': int(m.group(1)), 'enun': m.group(2), 'op': []}; qs.append(q)
                elif o and q: q['op'].append([o.group(1), o.group(2)])
            minis[int(cur['uf'][2])] = qs; continue
        if len(t.rows) == 1 and len(t.columns) == 1: sec['html'] += box(t.rows[0].cells[0])
        elif is_cards(t): sec['html'] += cards(t)
        else:
            sec['html'] += plain_table(t); sec['tabs'].append(rows)
    elif state == 'des':
        for r in rows[1:]: desa.append(r)
    elif state == 'chu':
        extra.append(plain_table(t))
    elif state == 'sol' and rows and rows[0][0].startswith('N'):
        sols[lastuf] = {int(r[0]): (r[1].strip().lower(), r[2]) for r in rows[1:]}
    elif state == 'glo':
        for r in t.rows:
            for c in uniq_cells(r):
                ps = c.paragraphs[0]
                term = ''.join(x.text for x in ps.runs if x.bold).strip()
                d = ''.join(x.text for x in ps.runs if not x.bold).strip()
                if term and d: glos_cells.append((term, d))

assert len(ufs) == 8, len(ufs)
for u in ufs:
    if not u['secciones'][0]['html']:
        u['secciones'][0]['html'] = '<aside class="box frase"><b>EN UNA FRASE</b><p>%s</p></aside>' % E(u['sub'])

# ---------- utilidades de localización (unigramas raros + bigramas + trigramas + título) ----------
STOP = set('de la el los las un una y o en que es son se por con para del al a su sus como mas no si lo'.split())
def words(s): return re.findall(r'[a-z0-9]+', norm(re.sub('<[^>]+>', ' ', s)))
def grams(w, n): return {' '.join(w[i:i + n]) for i in range(len(w) - n + 1)}
def sig(w): return {x for x in w if len(x) > 3 and x not in STOP}
SEC, df = {}, {}
for u in ufs:
    for i, s_ in enumerate(u['secciones']):
        w = words(s_['title'] + ' ' + s_['html'])
        SEC[(u['uf'], i)] = (set(w), grams(w, 2), grams(w, 3), sig(words(s_['title'])), norm(re.sub('<[^>]+>', ' ', s_['html'])))
        for x in set(w): df[x] = df.get(x, 0) + 1
def score_sec(key, text, phrase=None):
    s1, sb, st, ti, plain = SEC[key]
    w = words(text); u1 = sig(w)
    sc = sum(1 / df[x] ** 2 for x in u1 & s1 if x in df) + 3 * len({g for g in grams(w, 2) & sb if not all(p in STOP for p in g.split())}) + 6 * len(grams(w, 3) & st) + 4 * len(u1 & ti)
    if phrase:
        sc += min(5, len(re.findall(re.escape(norm(phrase)), plain))) * 6
    return sc
def best(uf, text, minsec=1, expl='', phrase=None):
    u = next(x for x in ufs if x['uf'] == uf)
    sc = [(score_sec((uf, i), text + ' ' + expl, phrase), i) for i in range(minsec, len(u['secciones']))]
    m = max(sc)
    return m[1] if m[0] > 0 else 1
def best_any(text, phrase):
    sc = [(score_sec(k, text, phrase), k) for k in SEC if k[1] >= 1]
    m = max(sc)
    return m[1] if m[0] > 0 else ('UF1', 1)
def donde(uf, i):
    u = next(x for x in ufs if x['uf'] == uf)
    return '%s · %s\nGuía visual de estudio · %s' % (uf, u['secciones'][i]['title'], u['short'])

# ---------- ejercicios ----------
FIX = {14: 4, 2: 4, 12: 3, 37: 3, 41: 3, 42: 2, 43: 2, 44: 4, 45: 1, 46: 1, 47: 3, 48: 3, 49: 1, 50: 2, 51: 3, 52: 2}  # revisión manual de la ficha de referencia (nº de ejercicio -> ficha)

ex, n = [], 0
def pistas_test(uf, i, why, u):
    t = u['secciones'][i]['title']
    return ['Repasa la ficha «%s» (%s): empieza por sus cajas de CLAVE DE EXAMEN y por las tablas.' % (t, uf),
            'Descarta primero las opciones que mezclan conceptos de otra unidad o que usan palabras absolutas; suelen quedar dos.',
            'Piensa en esto: ' + why]
for k in range(1, 9):
    uf = 'UF%d' % k; u = ufs[k - 1]
    for q in minis[k]:
        letter, why = sols[k][q['n']]
        n += 1
        txt = dict(q['op'])[letter]
        i = FIX.get(n, best(uf, q['enun'] + ' ' + txt, expl=why))
        ex.append({'n': n, 'tipo': 'test', 'uf': uf, 'nivel': 'sencilla', 'est': 1, 'enun': q['enun'], 'op': q['op'],
                   'pistas': pistas_test(uf, i, why, u), 'resp': '%s) %s' % (letter, txt), 'corr': [letter], 'expl': why,
                   'notas': '', 'donde': donde(uf, i)})
for r in desa:
    uf = r[0]; k = int(uf[2]); u = ufs[k - 1]
    pts = [p.strip() for p in re.split(r';|\.\s(?=[A-ZÁÉÍÓÚ¿])', r[2]) if p.strip()]
    n += 1
    i = FIX.get(n, best(uf, r[1] + ' ' + r[2]))
    ex.append({'n': n, 'tipo': 'desarrollo', 'uf': uf, 'nivel': 'media', 'est': 2, 'enun': r[1], 'op': [],
               'pistas': ['Estructura recomendada: definición → características o clasificación → ejemplo → conclusión.',
                          'Tu respuesta debe cubrir %d bloques; empieza por: %s.' % (len(pts), '; '.join(' '.join(p.split()[:3]) + '…' for p in pts[:4])),
                          'Puntos que no pueden faltar: ' + r[2]],
               'resp': '\n'.join(pts), 'corr': [],
               'expl': 'Puntúa tener la definición, los puntos clave de la lista y al menos un ejemplo del temario. Con tres o cuatro frases por bloque es suficiente.',
               'notas': '', 'donde': donde(uf, i)})

# ---------- relacionar conceptos ----------
rel, rid = [], 100
for u in ufs:
    for ti, rows in enumerate(sum(([s['tabs']] for s in u['secciones']), []) and [(si, rw) for si, s in enumerate(u['secciones']) for rw in s['tabs']] or []):
        si, rw = rows
        if not 3 <= len(rw) <= 14 or len(rw[0]) < 2: continue
        pr = [[a.replace('\n', ' '), b.replace('\n', ' ')] for a, b, *_ in rw[1:] if a and b and len(a) <= 60 and len(b) <= 150]
        if len(pr) < 3 or rw[0][1].startswith(('IT ·', 'Alojamiento', 'Machine learning', 'Efectos negativos')): continue
        pr = pr[:6]; rid += 1
        h0 = rw[0][0] or 'Concepto'
        rel.append({'id': rid, 'uf': u['uf'], 'tk': '%s · Tema %d' % (u['uf'], si), 'titulo': '%s → %s' % (h0, rw[0][1]),
                    'pares': pr, 'donde': '%s · %s' % (u['uf'], u['secciones'][si]['title'])})

# ---------- glosario ----------
GL = {'Chatbot': ('UF8', 1), 'Cobot': ('UF3', 2), 'Dashboard': ('UF6', 1), 'Edge computing': ('UF4', 3), 'Fog computing': ('UF4', 3), 'Mist computing': ('UF4', 3), 'Realidad aumentada': ('UF8', 2), 'Realidad virtual': ('UF8', 2), 'Wearable': ('UF8', 2), 'Gemelo digital': ('UF3', 2), 'Domótica': ('UF3', 4), 'Ciberseguridad': ('UF5', 4), 'Phishing': ('UF5', 3), 'Machine learning': ('UF7', 3), 'Deep learning': ('UF7', 3), 'Biometría': ('UF8', 2), 'THD': ('UF2', 1), 'IoP': ('UF2', 1), 'KPI': ('UF3', 2), 'Dificultad adaptativa': ('UF8', 2)}  # revisión manual del glosario
glos = []
for term, d_ in glos_cells:
    alts = [x.strip() for x in re.split(r'\s[·/]\s', term)]
    uf, si = GL.get(term) or best_any(term + ' ' + term + ' ' + d_, alts[0])
    glos.append({'t': term, 'd': d_, 'uf': uf, 'si': si, 'src': 'tabla'})
glos.sort(key=lambda g: norm(g['t']))

# ---------- intro ----------
nx = lambda uf, tp: [e['n'] for e in ex if e['uf'] == uf and e['tipo'] == tp]
def rng(a): return ('%d' % min(a) if min(a) == max(a) else '%d-%d' % (min(a), max(a))) if a else '—'
radar = [['Unidad', 'Pregunta de desarrollo probable', 'Ejercicios']]
for u in ufs:
    qs = ' · '.join(r[1] for r in desa if r[0] == u['uf'])
    radar.append(['%s · %s' % (u['uf'], u['short']), qs, 'test %s · desarrollo %s' % (rng(nx(u['uf'], 'test')), rng(nx(u['uf'], 'desarrollo')))])
intro = {'uf': ['%s\n%s' % (u['uf'], u['short']) for u in ufs], 'radar': radar,
         'como': [['1 · ESTUDIA', '2 · PRACTICA', '3 · COMPRUEBA'],
                  ['Fichas visuales por UF con esquemas, tablas y trucos.\nCajas rojas: lo que cae en examen.',
                   '%d ejercicios: mini-tests por unidad y preguntas de desarrollo. Usa las 3 pistas, de menos a más reveladoras.' % len(ex),
                   'Respuesta, explicación y la ficha exacta donde repasarla.']],
         'idx': [[u['uf'], '%s: %s' % (u['short'], u['sub'])] for u in ufs] + [['EJ', 'Banco de ejercicios: %d con pistas, respuesta y explicación' % len(ex)]],
         'html': '<div class="c" style="margin-top:22px"><span class="meta"><span>REPASO FINAL</span></span>%s</div>' % ''.join(extra)}

for u in ufs:
    for s in u['secciones']: s.pop('tabs', None)
data = {'ufs': ufs, 'ex': ex, 'rel': rel, 'forz': {}, 'glos': glos, 'mapmeta': {}}
json.dump(data, open(OUT + '/data.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump(intro, open(OUT + '/intro.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('UFs', len(ufs), 'secciones', [len(u['secciones']) for u in ufs], 'ex', len(ex), 'rel', len(rel), 'glos', len(glos))
print('test por UF', [len(minis[k]) for k in range(1, 9)], 'desarrollo', len(desa))
