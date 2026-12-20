"""Relaciona cada ficha con las páginas de los PDF (manual y presentación) y escribe 'pdf' en data.json.
Requiere pdftotext (poppler). Uso: python3 gen_pdfmap.py <carpeta con los PDF originales>"""
import json, re, math, subprocess, sys, unicodedata, glob, os
from collections import Counter
SRC = sys.argv[1] if len(sys.argv) > 1 else '../../pdfs'
d = json.load(open('data.json', encoding='utf-8'))
STOP = set('para como esta este esto estas estos pero porque cuando entre sobre desde hasta donde tiene tienen puede pueden segun cada todo toda todos todas otro otra mas menos muy tambien solo sin con por los las del una uno unos unas que son ser'.split())
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
def toks(s): return [w for w in re.findall(r'[a-z0-9]{4,}', norm(s)) if w not in STOP]
def pages_of(path):
    txt = subprocess.run(['pdftotext', '-layout', path, '-'], capture_output=True, text=True).stdout
    return txt.split('\f')[:-1] if txt.endswith('\f') else txt.split('\f')
def vec(c, idf): return {w: (1 + math.log(n)) * idf.get(w, 1) for w, n in c.items()}
def cos(a, b):
    if not a or not b: return 0
    s = sum(v * b.get(w, 0) for w, v in a.items())
    return s / (math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values())) + 1e-9)
def solve(pages, fichas, win):
    P = len(pages); pc = [Counter(toks(p)) for p in pages]
    df = Counter(w for c in pc for w in c); idf = {w: math.log((P + 1) / (n + .5)) for w, n in df.items()}
    wv = []
    for p in range(P):
        c = Counter()
        for q in range(p, min(P, p + win)): c.update(pc[q])
        wv.append(vec(c, idf))
    S = [[cos(vec(Counter(toks(f)), idf), wv[p]) for p in range(P)] for f in fichas]
    N = len(fichas); best = [[-1e9] * P for _ in range(N)]; arg = [[0] * P for _ in range(N)]
    for p in range(P): best[0][p] = S[0][p]
    for i in range(1, N):
        run, ra = -1e9, 0
        for p in range(P):
            if best[i - 1][p] > run: run, ra = best[i - 1][p], p
            best[i][p] = run + S[i][p]; arg[i][p] = ra
    p = max(range(P), key=lambda x: best[N - 1][x]); st = [0] * N
    for i in range(N - 1, -1, -1): st[i] = p; p = arg[i][p]
    return st, S, P
out = {}
for u in d['ufs']:
    k = u['uf'][2]; ent = {'s': []}
    fichas = [s['title'] + ' ' + s['title'] + ' ' + re.sub('<[^>]+>', ' ', s['html']) for s in u['secciones']]
    for kind, win, fn, thr in (('man', 2, 'UF%s_manual.pdf' % k, 0), ('pres', 1, 'UF%s_presentacion.pdf' % k, .08)):
        src = glob.glob(os.path.join(SRC, 'UAX05_UF%s_01PDF_*.pdf' % k))[0] if kind == 'man' else os.path.join(SRC, 'Presentación UD-%s.pdf' % k)
        pages = pages_of(src); st, S, P = solve(pages, fichas, win)
        ent[kind] = 'manuales/' + fn; ent[kind + 'n'] = P
        rows = []
        for i, a in enumerate(st):
            nxt = st[i + 1] if i + 1 < len(st) else P
            b = max(a, min(nxt - 1 if nxt > a else a, a + 5, P - 1))
            ok = S[i][a] >= thr
            rows.append([a + 1, b + 1] if ok else None)
        ent.setdefault('s', [[None, None] for _ in rows]) if False else None
        for i, r in enumerate(rows):
            while len(ent['s']) <= i: ent['s'].append({})
            ent['s'][i][kind] = r
    out[u['uf']] = ent
d['pdf'] = out
json.dump(d, open('data.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
for uf, e in out.items():
    print(uf, e['mann'], 'págs;', [(i, s.get('man'), s.get('pres')) for i, s in enumerate(e['s'])][:6])
