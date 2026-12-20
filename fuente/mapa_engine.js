function DIGMAP(cfg){
var root=document.getElementById('root'),E=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PAL=['#2563EB','#0EA5A4','#7C3AED','#F97316','#16A34A','#DB2777','#CA8A04'];
var KN={examen:['★','#E0452F'],truco:['💡','#F59E0B'],ojo:['⚠','#C026D3'],def:['📘','#0E7490'],idea:['🔹','#1E54B7'],frase:['✦','#475569']};
var IC=[[/nube|cloud|iaas|paas|saas|servidor/i,'☁️'],[/segur|ciber|hacker|phishing|malware|cifr|vulnerab|dark web|ciso/i,'🔒'],[/inteligencia|machine|deep|neuron|chatbot|aprend|generativ|\bia\b/i,'🤖'],[/dato|big data|anal[ií]t|informaci[oó]n|conocimiento/i,'📊'],[/iot|sensor|conect|wearable/i,'📡'],[/robot|rpa|cobot|autom/i,'🦾'],[/blockchain|cadena de bloques/i,'⛓️'],[/5g|redes?\b|wifi|latencia/i,'📶'],[/impresi|3d/i,'🧊'],[/biometr|huella|rostro|voz/i,'🧬'],[/realidad|virtual|aumentada|metaverso/i,'🥽'],[/industria|f[aá]brica|planta|scada|plc|\bot\b/i,'🏭'],[/ciudad|urban|hogar|edificio|dom[oó]tica/i,'🏙️'],[/medio ambiente|energ[ií]a|sosten|co2|residuos|ecol/i,'🌱'],[/coste|precio|ahorro|pago|gratis|econ[oó]m/i,'💶'],[/ventaja|beneficio|oportunidad/i,'✅'],[/riesgo|desventaja|problema|amenaza/i,'⚠️'],[/etapa|evoluci|historia|ciclo|fase/i,'🕑'],[/empresa|negocio|departamento|empleo|trabajo|mercado|rr\. ?hh|cliente|marketing/i,'💼'],[/ejemplo|caso/i,'🔎'],[/examen|clave|recordar/i,'⭐'],[/tecnolog|\bthd\b|\bit\b/i,'⚙️']];
function ic(s,f){for(var i=0;i<IC.length;i++)if(IC[i][0].test(s))return IC[i][1];return f||'•'}
function shade(h,p){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=function(v){return Math.max(0,Math.min(255,Math.round(v*(1-p))))};return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)}
var sel=null,mem=false,lastW=0;
function detail(x){if(!x||!x.d)return'<p class="mut">Este concepto no tiene detalle: es un apartado de la ficha.</p>';
var ps=x.d.split(' · ');if(ps.length>1&&ps.filter(function(p){return/^[^:]{2,40}:/.test(p)}).length*2>=ps.length)return'<ul>'+ps.map(function(p){var m=p.match(/^([^:]{2,40}):\s*(.*)$/);return m?'<li><b>'+E(m[1])+'</b> '+E(m[2])+'</li>':'<li>'+E(p)+'</li>'}).join('')+'</ul>';
if(ps.length>2)return'<ul>'+ps.map(function(p){return'<li>'+E(p)+'</li>'}).join('')+'</ul>';return'<p>'+E(x.d)+'</p>'}
function draw(){
var CW=Math.max(root.clientWidth||960,300),W=CW-24,wide=CW>=760;lastW=CW;
var bs=cfg.b.map(function(b,i){return{b:b,i:i,c:PAL[i%PAL.length],ic:ic(b.n,String(i+1))}});
var tot=0;bs.forEach(function(o){tot+=o.b.x.length});
var h='<div class="dm" style="--k:'+cfg.c+'"><div class="bar"><span class="sub">'+E(cfg.u)+'</span><span class="sp"></span><button data-a="mem" class="'+(mem?'on':'')+'" aria-pressed="'+mem+'">🧠 Modo memoria</button></div>';
if(wide){
var L=[],R=[],nl=0,nr=0;bs.forEach(function(o){if(nr<=nl){R.push(o);nr+=o.b.x.length}else{L.push(o);nl+=o.b.x.length}});
var RW=200,BW=Math.min(190,W*.17),GX=Math.max(34,W*.035),LHT=54,LG=8,BG=26,LW=Math.max(150,(W-RW-2*BW-4*GX)/2);
var cx={ll:0,lb:LW+GX,rt:LW+GX+BW+GX,rb:LW+GX+BW+GX+RW+GX,rl:LW+GX+BW+GX+RW+GX+BW+GX};
function sideH(S){var t=0;S.forEach(function(o,k){var n=o.b.x.length;t+=n*LHT+(n-1)*LG+(k?BG:0)});return t}
var H=Math.max(sideH(L),sideH(R),RW)+40,svg='',nodes='',d=0;
function place(S,left){var y=(H-sideH(S))/2;S.forEach(function(o){var n=o.b.x.length,bh=n*LHT+(n-1)*LG,by=y+bh/2,bx=left?cx.lb:cx.rb;
var rx=left?cx.rt:cx.rt+RW,ry=H/2,ex=left?bx+BW:bx,m=(rx+ex)/2;
svg+='<path class="p b'+o.i+'" style="--c:'+o.c+';--d:'+(d*.04)+'s" stroke-width="5" d="M'+rx+' '+ry+'C'+m+' '+ry+' '+m+' '+by+' '+ex+' '+by+'"/>';
nodes+='<button class="bn b'+o.i+'" data-b="'+o.i+'" style="left:'+bx+'px;top:'+(by-32)+'px;width:'+BW+'px;--c:'+o.c+';--c2:'+shade(o.c,.28)+';--d:'+(d*.04)+'s"><span class="bi">'+o.ic+'</span><span class="bt">'+E(o.b.n)+'</span><small>'+n+'</small></button>';
o.b.x.forEach(function(x,j){var ly=y+j*(LHT+LG)+LHT/2,lx=left?cx.ll:cx.rl,sx=left?bx:bx+BW,tx=left?lx+LW:lx,mm=(sx+tx)/2,k=x.c&&KN[x.c]?KN[x.c]:null,col=k?k[1]:o.c,id=o.i+'-'+j;
svg+='<path class="p b'+o.i+'" style="--c:'+col+';--d:'+(d*.04+.15)+'s" stroke-width="2.4" d="M'+sx+' '+by+'C'+mm+' '+by+' '+mm+' '+ly+' '+tx+' '+ly+'"/>';
nodes+='<button class="lf b'+o.i+(sel===id?' sel':'')+'" data-l="'+id+'" title="'+E(x.t)+'" style="left:'+lx+'px;top:'+(ly-LHT/2)+'px;width:'+LW+'px;height:'+LHT+'px;--c:'+col+';--d:'+(d*.04+.2)+'s"><i>'+(k?k[0]:ic(x.t,o.ic))+'</i><span class="tt">'+E(x.t)+'</span></button>'});d++;
y+=bh+BG})}
place(L,true);place(R,false);
h+='<div class="stage" style="height:'+H+'px;width:'+W+'px"><svg class="lines" width="'+W+'" height="'+H+'" aria-hidden="true">'+svg+'</svg>'+nodes+
'<div class="rtn" style="left:'+cx.rt+'px;top:'+(H/2-RW/2)+'px;width:'+RW+'px;height:'+RW+'px"><span class="ri">'+(cfg.i||'🗺️')+'</span><b>'+E(cfg.t)+'</b><small>'+tot+' conceptos</small></div></div>';
}else{
h+='<div class="mrt"><span class="ri">'+(cfg.i||'🗺️')+'</span><b>'+E(cfg.t)+'</b></div>';
bs.forEach(function(o){h+='<section class="mb" style="--c:'+o.c+';--c2:'+shade(o.c,.28)+'"><div class="mbh"><span class="bi">'+o.ic+'</span>'+E(o.b.n)+'</div>';
o.b.x.forEach(function(x,j){var id=o.i+'-'+j,k=x.c&&KN[x.c]?KN[x.c]:null;h+='<button class="lf m'+(sel===id?' sel':'')+'" data-l="'+id+'" style="--c:'+(k?k[1]:o.c)+'"><i>'+(k?k[0]:ic(x.t,o.ic))+'</i><span class="tt">'+E(x.t)+'</span></button>'+(sel===id?'<div class="pn in">'+detail(x)+'</div>':'')});h+='</section>'})}
if(wide){var s=null;if(sel){var a=sel.split('-');s={o:bs[+a[0]],x:cfg.b[+a[0]].x[+a[1]]}}
h+='<div class="pn'+(s?' open':'')+'" style="'+(s?'--c:'+(s.x.c&&KN[s.x.c]?KN[s.x.c][1]:s.o.c):'')+'">'+(s?'<div class="ph"><i>'+(s.x.c&&KN[s.x.c]?KN[s.x.c][0]:ic(s.x.t,s.o.ic))+'</i><div><small>'+E(s.o.b.n)+'</small><h3>'+E(s.x.t)+'</h3></div></div>'+detail(s.x):'<p class="mut">👆 Toca un concepto del mapa para ver su detalle. Activa el <b>modo memoria</b> para tapar los textos y repasar de memoria.</p>')+'</div>'}
h+='</div>';root.innerHTML=h;root.firstChild.classList.toggle('mem',mem);hl()}
function hl(){var st=root.querySelector('.stage');if(!st)return;st.classList.toggle('hs',!!sel);st.querySelectorAll('.hi').forEach(function(e){e.classList.remove('hi')});if(sel){var b=sel.split('-')[0];st.querySelectorAll('.b'+b).forEach(function(e){e.classList.add('hi')})}}
root.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
if(t.dataset.a==='mem'){mem=!mem;draw();return}
if(t.dataset.l){var same=sel===t.dataset.l;sel=same?null:t.dataset.l;if(mem&&t.classList.contains('lf'))t.classList.add('rev');draw();if(mem&&sel){var n=root.querySelector('.lf[data-l="'+sel+'"]');if(n)n.classList.add('rev')}return}
if(t.dataset.b!==undefined){var f=cfg.b[+t.dataset.b];if(f&&f.x.length){sel=t.dataset.b+'-0';draw()}}});
draw();var rt;try{new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(function(){var w=root.clientWidth;if(Math.abs(w-lastW)>24)draw()},120)}).observe(root)}catch(e){}}
