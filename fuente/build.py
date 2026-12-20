# Genera web/index.html a partir de tpl.html + data.json + intro.json
import json,re,sys
d=json.load(open('data.json',encoding='utf-8'));d['intro']=json.load(open('intro.json',encoding='utf-8'))
import os
if os.path.exists('maps_build.json'):
    mb=json.load(open('maps_build.json',encoding='utf-8'));mm=d.get('mapmeta',{});d['shared']=mb['shared'];d['maps']=[dict(id=k,title=v['title'],uf=mm[k]['uf'],si=mm[k]['si'],css=v['css'],js=v['js'],strs=v['strs']) for k,v in mb['maps'].items()]
dj=json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
av=json.load(open('avatar.json')) if os.path.exists('avatar.json') else {'robot':'','full':''}
t=open('tpl.html',encoding='utf-8').read()
th=open('theme.css',encoding='utf-8').read();a=t.find('/* ===== DIGITALIA · tema');e=t.find('</style>',a)
if a>=0: t=t[:a]+th+t[e:]
t=t.replace('/*__MODULOS__*/',open('modulos.js',encoding='utf-8').read())
t=t.replace('__DATA__',dj).replace('__AVROBOT__',av['robot']).replace('__AVFULL__',av['full'])
open(sys.argv[1] if len(sys.argv)>1 else 'index.html','w',encoding='utf-8').write(t)
open('digitalia.css','w',encoding='utf-8').write(re.search(r'<style>(.*?)</style>',t,re.S).group(1))
open('chk.js','w',encoding='utf-8').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
print('ok',len(t)//1024,'KB')
