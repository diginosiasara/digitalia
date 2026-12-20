/* ===== MÓDULOS v6: enlaces a PDF · simulacro oficial · panel de progreso ===== */
(function(){try{
const rg=a=>a[0]===a[1]?"pág. "+a[0]:"págs. "+a[0]+"–"+a[1],dg=a=>a[0]===a[1]?"diap. "+a[0]:"diaps. "+a[0]+"–"+a[1];
const lk=(h,t,c)=>`<a class="${c}" href="${h}" target="_blank" rel="noopener">${t}</a>`;
const w=R.wiki;R.wiki=function(){w();try{const el=$("#v-wiki"),pf=D.pdf&&D.pdf[wk.u];if(!pf)return;const r=(pf.s||[])[wk.i]||{};
let h='<div class="pdfl"><span class="pdft">📄 En el material de la asignatura</span>';
if(r.man)h+=lk(pf.man+"#page="+r.man[0],"📘 Manual "+wk.u+" · "+rg(r.man),"pdfa m");
if(r.pres)h+=lk(pf.pres+"#page="+r.pres[0],"🖥️ Presentación · "+dg(r.pres),"pdfa p");
if(!r.man&&!r.pres)h+='<span class="mut">Sin referencia exacta para esta ficha</span>';
h+='</div>';const at=el.querySelector(".atools");if(at)at.insertAdjacentHTML("afterend",h);
const ac=el.querySelector(".ufac");if(ac&&!ac.querySelector(".pdfb"))ac.insertAdjacentHTML("beforeend",lk(pf.man,"📘 Manual completo","btn sm gh pdfb")+lk(pf.pres,"🖥️ Presentación","btn sm gh pdfb"))}catch(e){console.error("pdf",e)}};
}catch(e){console.error("pdf-wrap",e)}})();

/* ---------- SIMULACRO OFICIAL ---------- */
(function(){try{
const KEY="dgt-exam-run",DUR=5400,NT=30,ND=3,PT=.6,PD=.4;
let run=null,tm=null,ov=null;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(run))}catch(e){}},clr=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const byN=n=>D.ex.find(e=>e.n===n),mmss=s=>{s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const wc=t=>(t||"").trim()?(t.trim().split(/\s+/).length):0;
function pick(){const tests=D.ex.filter(e=>e.tipo==="test"),ufs=D.ufs.map(u=>u.uf),by={};ufs.forEach(uf=>by[uf]=shuf(tests.filter(e=>e.uf===uf)));
const base=Math.floor(NT/ufs.length),extra=new Set(shuf(ufs).slice(0,NT-base*ufs.length));let q=[];ufs.forEach(uf=>q.push(...by[uf].slice(0,base+(extra.has(uf)?1:0))));
const dd=[],seen=new Set();shuf(D.ex.filter(e=>e.tipo!=="test")).forEach(e=>{if(dd.length<ND&&!seen.has(e.uf)){seen.add(e.uf);dd.push(e.n)}});
return{q:shuf(q).map(e=>e.n),d:dd}}
const left=()=>DUR-Math.floor((Date.now()-run.t0)/1000);
function open(){if(ov)return;ov=document.createElement("div");ov.id="exm";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Simulacro oficial");document.body.appendChild(ov);document.body.classList.add("exm-open");run=ld();
if(run&&!run.done&&left()<=0){submit(true)}else if(run&&run.done)results();else intro()}
function close(){clearInterval(tm);tm=null;if(ov){ov.remove();ov=null}document.body.classList.remove("exm-open");run=null;if(location.hash==="#simulacro"||location.hash==="#progreso"){const r=R[location.hash.slice(1)];r&&r()}}
function intro(){const r=ld(),inprog=r&&!r.done,L=(S.exm||[]).slice(-1)[0];
ov.innerHTML=`<div class="xw"><div class="xhero"><span class="xhi">🎓</span><div><small>UAX05 · DIGITALIZACIÓN APLICADA</small><h2>Simulacro oficial</h2><p>Una réplica del examen con sus condiciones reales. Sin pistas ni soluciones hasta que entregues.</p></div></div>
<div class="xcond"><div><b>⏱ 1 h 30 min</b><span>Cuenta atrás; se entrega solo al llegar a 00:00.</span></div><div><b>📝 30 preguntas test</b><span>60 % de la nota. Repartidas entre las 8 unidades.</span></div><div><b>✍️ ${ND} de desarrollo</b><span>40 % de la nota. Respuesta escrita y autoevaluación con guion.</span></div><div><b>✅ Aprobado ≥ 5</b><span>Nota = 60 % test + 40 % desarrollo, sobre 10.</span></div></div>
<p class="xnote">El test se puntúa sin penalización por error y el desarrollo lo autoevalúas con el guion de respuesta (en el examen real lo corrige la profesora). Confirma criterios y fechas en el campus.</p>
${L?`<p class="xlast">Último intento: <b>${L.nota.toFixed(2)}</b> / 10 · test ${L.test}/${L.tot}</p>`:""}
<div class="xact">${inprog?`<button class="btn ac" data-x="cont">▶ Continuar el examen (${mmss(Math.max(0,DUR-Math.floor((Date.now()-r.t0)/1000)))} restantes)</button><button class="btn ol" data-x="new">Empezar uno nuevo</button>`:`<button class="btn ac" data-x="new">▶ Empezar ahora</button>`}<button class="btn ol" data-x="close">Cerrar</button></div></div>`}
function start(){const p=pick();run={t0:Date.now(),q:p.q,d:p.d,a:{},w:{},part:1,done:false};sv();exam()}
function counts(){const a=run.q.filter(n=>run.a[n]).length,d=run.d.filter(n=>wc(run.w[n])>0).length;return{a,d}}
function exam(){const c=counts();
ov.innerHTML=`<header class="xb"><div class="xt">🎓 <b>Simulacro oficial</b><small>UAX05</small></div><div class="xtm" id="xtm" role="timer" aria-label="Tiempo restante">${mmss(left())}</div>
<nav class="xtabs" aria-label="Partes del examen"><button data-x="p1" class="${run.part===1?"on":""}">1ª parte · Test <small id="xc1">${c.a}/${NT}</small></button><button data-x="p2" class="${run.part===2?"on":""}">2ª parte · Desarrollo <small id="xc2">${c.d}/${ND}</small></button></nav>
<div class="xbb"><button class="btn sm ac" data-x="fin">Entregar</button><button class="btn sm ol" data-x="out">Salir</button></div><div class="xpr"><i id="xpb" style="width:${Math.min(100,(DUR-left())/DUR*100)}%"></i></div></header><main class="xm">${run.part===1?part1():part2()}</main>`;
clearInterval(tm);tm=setInterval(tick,1000);tick()}
function part1(){const qs=run.q.map(byN);
return`<div class="xg"><div class="xq">${qs.map((e,i)=>`<article class="xc" id="xq${i}"><div class="xcn">${i+1}</div><div class="xct"><p class="xe">${esc(e.enun)}</p><div class="xo" role="radiogroup" aria-label="Pregunta ${i+1}">${e.op.map(o=>`<button class="xopt${run.a[e.n]===o[0]?" sel":""}" role="radio" aria-checked="${run.a[e.n]===o[0]}" data-q="${e.n}" data-l="${o[0]}"><i>${o[0]}</i><span>${esc(o[1])}</span></button>`).join("")}</div></div></article>`).join("")}</div>
<aside class="xn"><b>Navegador</b><div class="xnd">${qs.map((e,i)=>`<a href="#xq${i}" data-nq="${e.n}" class="${run.a[e.n]?"ok":""}">${i+1}</a>`).join("")}</div><p class="mut" id="xnt">Respondidas ${counts().a}/${NT}</p><button class="btn sm ol" data-x="p2">Ir a desarrollo →</button></aside></div>`}
function part2(){return`<div class="xdv">${run.d.map(byN).map((e,i)=>`<article class="xc"><div class="xcn">${i+1}</div><div class="xct"><small class="mut">${e.uf} · pregunta de desarrollo</small><p class="xe">${esc(e.enun)}</p><textarea data-w="${e.n}" rows="9" placeholder="Escribe aquí tu respuesta: define, enumera los puntos clave y pon un ejemplo del temario…" aria-label="Respuesta ${i+1}">${esc(run.w[e.n]||"")}</textarea><div class="xwc" id="wc${e.n}">${wc(run.w[e.n])} palabras</div></div></article>`).join("")}<div class="xact"><button class="btn ol" data-x="p1">← Volver al test</button><button class="btn ac" data-x="fin">Entregar examen</button></div></div>`}
function tick(){if(!run||run.done)return;const l=left(),t=$("#xtm");if(t){t.textContent=mmss(l);t.classList.toggle("warn",l<900);t.classList.toggle("crit",l<300)}const b=$("#xpb");if(b)b.style.width=Math.min(100,(DUR-l)/DUR*100)+"%";if(l<=0)submit(true)}
function submit(auto){clearInterval(tm);run.done=true;run.tend=Date.now();const pu={};D.ufs.forEach(u=>pu[u.uf]=[0,0]);let ok=0;
run.q.map(byN).forEach(e=>{const g=run.a[e.n]&&e.corr.includes(run.a[e.n]);pu[e.uf][1]++;if(g){ok++;pu[e.uf][0]++}rec(e.n,g?1:0)});
run.res={ok,tot:run.q.length,pu,auto:!!auto};run.ev={};S.exm=S.exm||[];S.exm.push({ts:Date.now(),test:ok,tot:run.q.length,dev:0,nota:0,pu,secs:Math.min(DUR,Math.floor((run.tend-run.t0)/1000))});run.idx=S.exm.length-1;calc();sv();results()}
function cov(n){const pts=(byN(n).resp||"").split("\n").filter(Boolean),ev=(run.ev||{})[n]||[];return pts.length?ev.length/pts.length:0}
function calc(){const r=run.res,tn=r.ok/r.tot*10,dn=run.d.length?run.d.reduce((a,n)=>a+cov(n),0)/run.d.length*10:0,nota=PT*tn+PD*dn;r.tn=tn;r.dn=dn;r.nota=nota;const h=S.exm[run.idx];if(h){h.dev=+dn.toFixed(2);h.nota=+nota.toFixed(2);save()}}
function results(){const r=run.res;calc();const apr=r.nota>=5,col=apr?"var(--ok,#16a34a)":"var(--bad,#dc2626)";
const bad=run.q.map(byN).filter(e=>!(run.a[e.n]&&e.corr.includes(run.a[e.n])));
ov.innerHTML=`<header class="xb"><div class="xt">🎓 <b>Resultado del simulacro</b><small>UAX05</small></div><div class="xbb"><button class="btn sm ac" data-x="new">Nuevo simulacro</button><button class="btn sm ol" data-x="close">Cerrar</button></div></header><main class="xm"><div class="xres">
<section class="xrh" style="--c:${col}"><div class="xring" style="--p:${Math.round(r.nota*10)}"><div><b id="xnota">${r.nota.toFixed(2)}</b><small>/ 10</small></div></div><div><span class="xchip">${apr?"✅ Aprobado":"❌ Suspenso"}</span><h2>Nota final: <span id="xnota2">${r.nota.toFixed(2)}</span></h2><p>Test <b>${r.tn.toFixed(2)}</b> × 60 % + Desarrollo <b id="xdn">${r.dn.toFixed(2)}</b> × 40 %.${r.auto?" <em>(Entregado automáticamente al agotarse el tiempo.)</em>":""}</p><p class="mut">Tiempo usado: ${mmss(S.exm[run.idx]?S.exm[run.idx].secs:0)} de 90:00 · La nota del desarrollo es tu autoevaluación.</p></div></section>
<section class="c xsec"><h3>📝 Test · ${r.ok}/${r.tot} aciertos</h3><div class="xpu">${D.ufs.map(u=>{const [a,b]=r.pu[u.uf],f=b?a/b:0;return`<div class="xpr2" style="--k:${COL[u.uf]}"><span>${ICO[u.uf]} ${u.uf}</span><i><u style="width:${f*100}%"></u></i><b>${a}/${b}</b></div>`}).join("")}</div></section>
<section class="c xsec"><h3>✍️ Desarrollo · autoevaluación con el guion</h3><p class="mut">Marca los puntos clave que incluiste en tu respuesta. Sé honesto: es la forma de saber qué te falta.</p>${run.d.map(byN).map((e,i)=>{const pts=(e.resp||"").split("\n").filter(Boolean),ev=run.ev[e.n]||[];return`<article class="xdr"><b>${i+1}. ${esc(e.enun)}</b><details><summary>Tu respuesta (${wc(run.w[e.n])} palabras)</summary><p class="xmy">${esc(run.w[e.n]||"(en blanco)")}</p></details><div class="xpts">${pts.map((p,k)=>`<label><input type="checkbox" data-ev="${e.n}:${k}" ${ev.includes(k)?"checked":""}><span>${esc(p)}</span></label>`).join("")}</div><p class="xcov" id="cv${e.n}">Cobertura: ${Math.round(cov(e.n)*100)} %</p></article>`}).join("")}<div class="xact"><button class="btn ac" data-x="savedev">✓ Guardar autoevaluación</button></div></section>
<section class="c xsec"><h3>🔎 Repaso de fallos y en blanco (${bad.length})</h3>${bad.length?bad.map(e=>{const my=run.a[e.n],m=(e.donde||"").match(/^(UF\d)\s*·\s*(\d+)\./),tx=l=>{const o=e.op.find(x=>x[0]===l);return o?l+") "+o[1]:"—"};return`<article class="xbad" style="--k:${COL[e.uf]}"><small>${e.uf}</small><p class="xe">${esc(e.enun)}</p><p class="xr1">Tu respuesta: <b>${my?esc(tx(my)):"en blanco"}</b></p><p class="xr2">Correcta: <b>${esc(tx(e.corr[0]))}</b></p><p class="mut">${esc(e.expl||"")}</p>${m?`<button class="btn sm ol" data-gof="${m[1]}:${m[2]}">📖 Repasar ficha</button>`:""}</article>`}).join(""):'<p>🎉 ¡Sin fallos! Pleno en el test.</p>'}</section></div></main>`}
document.addEventListener("click",e=>{
const o=e.target.closest("[data-xo]");if(o){open();return}
if(!ov)return;
const q=e.target.closest(".xopt");if(q&&run&&!run.done){const n=+q.dataset.q,l=q.dataset.l;if(run.a[n]===l)delete run.a[n];else run.a[n]=l;sv();q.parentElement.querySelectorAll(".xopt").forEach(b=>{const s=run.a[n]===b.dataset.l;b.classList.toggle("sel",s);b.setAttribute("aria-checked",s)});const d=ov.querySelector('[data-nq="'+n+'"]');if(d)d.classList.toggle("ok",!!run.a[n]);const c=counts(),a=$("#xc1");if(a)a.textContent=c.a+"/"+NT;const t=$("#xnt");if(t)t.textContent="Respondidas "+c.a+"/"+NT;return}
const g=e.target.closest("[data-gof]");if(g){const [uf,i]=g.dataset.gof.split(":");wk.u=uf;wk.i=+i;close();if(location.hash==="#wiki")R.wiki();else location.hash="#wiki";return}
const b=e.target.closest("[data-x]");if(!b)return;const x=b.dataset.x;
if(x==="close")close();
else if(x==="new"){if(run&&!run.done&&!confirm("Se perderá el examen en curso. ¿Empezar uno nuevo?"))return;clr();start()}
else if(x==="cont"){run=ld();exam()}
else if(x==="p1"||x==="p2"){run.part=x==="p1"?1:2;sv();exam();window.scrollTo(0,0);ov.scrollTop=0}
else if(x==="out"){if(confirm("El examen queda guardado y el tiempo sigue corriendo. ¿Salir ahora?"))close()}
else if(x==="fin"){const c=counts(),falta=NT-c.a;if(confirm((falta?"Te faltan "+falta+" preguntas del test por responder"+(c.d<ND?" y "+(ND-c.d)+" de desarrollo":"")+". ":"")+"¿Entregar el examen?"))submit(false)}
else if(x==="savedev"){run.d.forEach(n=>rec(n,cov(n)));calc();sv();toast("Autoevaluación guardada");}});
document.addEventListener("input",e=>{if(!ov||!run)return;const t=e.target;if(t.dataset&&t.dataset.w){run.w[t.dataset.w]=t.value;sv();const c=$("#wc"+t.dataset.w);if(c)c.textContent=wc(t.value)+" palabras";const k=$("#xc2");if(k)k.textContent=counts().d+"/"+ND}
else if(t.dataset&&t.dataset.ev){const [n,k]=t.dataset.ev.split(":").map(Number);const a=run.ev[n]=run.ev[n]||[];const i=a.indexOf(k);if(t.checked&&i<0)a.push(k);if(!t.checked&&i>=0)a.splice(i,1);calc();sv();const r=run.res;$("#xnota").textContent=$("#xnota2").textContent=r.nota.toFixed(2);$("#xdn").textContent=r.dn.toFixed(2);const cv=$("#cv"+n);if(cv)cv.textContent="Cobertura: "+Math.round(cov(n)*100)+" %";const ring=ov.querySelector(".xring");if(ring)ring.style.setProperty("--p",Math.round(r.nota*10))}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ov&&run&&run.done)close()});
window.dgtExam=open;
/* tarjeta en la página de Simulacros */
const sm=R.simulacro;
function card(){const v=$("#v-simulacro");if(!v||v.querySelector(".xcard"))return;const r=ld(),L=(S.exm||[]).slice(-1)[0],inprog=r&&!r.done;
v.insertAdjacentHTML("afterbegin",`<div class="xcard"><span class="xci" aria-hidden="true">🎓</span><div class="xcx"><span class="xtag">NUEVO · CONDICIONES REALES</span><h3>Simulacro oficial</h3><p>1 h 30 min · 30 preguntas test (60 %) + ${ND} de desarrollo (40 %) · sin pistas ni soluciones hasta entregar.${L?` Último intento: <b>${L.nota.toFixed(2)}</b>/10.`:""}</p></div><button class="btn ac" data-xo="1">${inprog?"▶ Continuar examen":"▶ Empezar simulacro"}</button></div>`)}
R.simulacro=function(){sm();card()};
try{new MutationObserver(()=>{const v=$("#v-simulacro");if(v&&v.classList.contains("on")&&!v.querySelector(".xcard"))card()}).observe($("#v-simulacro"),{childList:true})}catch(e){}
}catch(e){console.error("examen",e)}})();

/* ---------- PANEL DE PROGRESO ---------- */
(function(){try{
const pc=x=>Math.round(x*100),MP=()=>typeof MAPS!=="undefined"?MAPS:[];
function unit(u){const l=leido(u),d=dom(u.uf),mp=MP().filter(m=>m.uf===u.uf),ms=mp.filter(m=>S.mapseen&&S.mapseen[m.id]).length,mf=mp.length?ms/mp.length:0,ac=d.m==null?0:d.m,score=.35*l.f+.3*d.cov+.25*ac+.1*mf;
let st="En marcha",sc="mid";if(l.r===0&&d.k===0&&ms===0){st="Por empezar";sc="new"}else if(d.m!=null&&d.k>=3&&d.m<.55){st="Reforzar";sc="bad"}else if(score>=.8){st="Dominada";sc="top"}
return{u,l,d,mp:mp.length,ms,mf,ac,score,st,sc}}
function radar(U){const n=U.length,R0=118,cx=150,cy=140,pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]};
const ring=f=>U.map((_,i)=>pt(i,R0*f).join(",")).join(" "),poly=U.map((o,i)=>pt(i,R0*Math.max(.04,o.score)).join(",")).join(" ");
return`<svg class="pgrad" viewBox="0 0 300 290" role="img" aria-label="Radar de progreso por unidad">${[.25,.5,.75,1].map(f=>`<polygon points="${ring(f)}" fill="none" stroke="currentColor" stroke-opacity="${f===1?.35:.15}"/>`).join("")}${U.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${pt(i,R0)[0]}" y2="${pt(i,R0)[1]}" stroke="currentColor" stroke-opacity=".15"/>`).join("")}<polygon class="pgpoly" points="${poly}" fill="var(--accent)" fill-opacity=".22" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/>${U.map((o,i)=>{const p=pt(i,R0*Math.max(.04,o.score)),q=pt(i,R0+16);return`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${COL[o.u.uf]}" stroke="#fff" stroke-width="2"/><text x="${q[0]}" y="${q[1]+4}" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor" font-family="JetBrains Mono,monospace">${o.u.uf}</text>`}).join("")}</svg>`}
R.progreso=function(){const el=$("#v-progreso"),U=D.ufs.map(unit),g=U.reduce((a,o)=>a+o.score,0)/U.length,fr=U.reduce((a,o)=>a+o.l.r,0),ft=U.reduce((a,o)=>a+o.l.t,0),pk=U.reduce((a,o)=>a+o.d.k,0),pt=U.reduce((a,o)=>a+o.d.tot,0),wk2=U.filter(o=>o.d.m!=null),am=wk2.length?wk2.reduce((a,o)=>a+o.d.m*o.d.k,0)/Math.max(1,wk2.reduce((a,o)=>a+o.d.k,0)):null,X=S.exm||[],best=X.length?Math.max(...X.map(x=>x.nota)):null;
const low=U.slice().sort((a,b)=>a.score-b.score)[0],nu=low.u.secciones.findIndex((s,i)=>!S.read[secId(low.u,i)]);
const recs=[];if(nu>=0)recs.push(["📖",`Lee la ficha «${low.u.secciones[nu].title.replace(/^\d+\.\s*/,"")}» de ${low.u.uf}`,`wiki:${low.u.uf}:${nu}`,"Ir a la ficha"]);
if(low.d.cov<.7)recs.push(["✏️",`Practica ejercicios de ${low.u.uf} (${low.d.k}/${low.d.tot} hechos)`,`prac:${low.u.uf}`,"Practicar"]);
const wu=U.filter(o=>o.sc==="bad")[0];if(wu&&wu!==low)recs.push(["🎯",`Refuerza ${wu.u.uf}: tu acierto es del ${pc(wu.ac)} %`,`prac:${wu.u.uf}`,"Reforzar"]);
recs.push(["🎓",X.length?(best<5?"Aún no has aprobado el simulacro oficial: repite con calma":"Repite el simulacro oficial para consolidar"):"Haz tu primer simulacro oficial en condiciones reales","exam","Simulacro"]);
el.innerHTML=`<div class="pgw"><div class="pgh1"><h2>📈 Panel de progreso</h2><p>Visión global por unidad: lectura, práctica, acierto y mapas.</p></div>
<section class="pghero c"><div class="pgring" style="--p:${pc(g)}"><div><b>${pc(g)}%</b><small>PROGRESO GLOBAL</small></div></div>
<div class="pgk"><div><b>${fr}/${ft}</b><span>fichas leídas</span></div><div><b>${pk}/${pt}</b><span>ejercicios practicados</span></div><div><b>${am==null?"—":pc(am)+"%"}</b><span>acierto medio</span></div><div><b>${X.length}</b><span>simulacros oficiales${best!=null?" · mejor "+best.toFixed(1):""}</span></div></div>${radar(U)}</section>
<section class="pgun">${U.map(o=>{const u=o.u,b=(lb,f,tx)=>`<div class="pgm"><label>${lb}<b>${tx}</b></label><i><u style="width:${pc(f)}%"></u></i></div>`;return`<article class="pgu" style="--k:${COL[u.uf]}"><div class="pgh"><span class="pgi">${ICO[u.uf]}</span><div><b>${u.uf}</b><small>${esc(u.short)}</small></div><span class="pgb s-${o.sc}">${o.st}</span><span class="pgs">${pc(o.score)}%</span></div>
${b("Lectura",o.l.f,o.l.r+"/"+o.l.t)}${b("Práctica",o.d.cov,o.d.k+"/"+o.d.tot)}${b("Acierto",o.ac,o.d.m==null?"—":pc(o.d.m)+"%")}${o.mp?b("Mapas",o.mf,o.ms+"/"+o.mp):""}
<div class="pgf">${u.secciones.map((s,i)=>`<button class="${S.read[secId(u,i)]?"r":""}" data-pgo="wiki:${u.uf}:${i}" title="${esc(s.title)}">${i||"★"}</button>`).join("")}</div>
<div class="pgfo"><button class="btn sm ol" data-pgo="wiki:${u.uf}:${Math.max(0,u.secciones.findIndex((s,i)=>!S.read[secId(u,i)]))}">📖 Estudiar</button><button class="btn sm ol" data-pgo="prac:${u.uf}">✏️ Practicar</button></div></article>`}).join("")}</section>
<section class="pgrow"><div class="c pgnext"><h3>🧭 Siguientes pasos recomendados</h3>${recs.map(r=>`<div class="pgrec"><span>${r[0]}</span><p>${esc(r[1])}</p><button class="btn sm ac" data-pgo="${r[2]}">${r[3]}</button></div>`).join("")}</div>
<div class="c pgexm"><h3>🎓 Simulacros oficiales</h3>${X.length?`<div class="pgsp">${X.slice(-8).map(x=>`<div class="${x.nota>=5?"ok":"ko"}" title="${new Date(x.ts).toLocaleDateString()}: ${x.nota.toFixed(2)}"><u style="height:${Math.max(6,x.nota*10)}%"></u><b>${x.nota.toFixed(1)}</b></div>`).join("")}</div><p class="mut">Últimos ${Math.min(8,X.length)} intentos · aprobado desde 5.</p>`:'<p class="mut">Aún no has hecho ninguno. Es la mejor forma de saber cómo estás de cara al examen.</p>'}<button class="btn ac" data-pgo="exam">▶ ${X.length?"Hacer otro simulacro":"Empezar simulacro"}</button></div></section>
<p class="pgnote mut">Progreso de unidad = 35 % lectura + 30 % práctica (ejercicios probados) + 25 % acierto reciente + 10 % mapas estudiados.</p></div>`};
document.addEventListener("click",e=>{const b=e.target.closest("[data-pgo]");if(!b)return;const [a,uf,i]=b.dataset.pgo.split(":");
if(a==="wiki"){wk.u=uf;wk.i=+i;if(location.hash==="#wiki")R.wiki();else location.hash="#wiki"}
else if(a==="prac"){px.only=null;px.uf=uf;location.hash="#practica"}
else if(a==="exam"){window.dgtExam&&window.dgtExam()}});
}catch(e){console.error("progreso",e)}})();

/* ---------- USABILIDAD Y ACCESIBILIDAD v8 ---------- */
(function(){try{
const T={inicio:"Inicio",wiki:"Wiki",sesiones:"Sesiones",mapas:"Mapas de concepto",progreso:"Progreso",glosario:"Glosario",practica:"Práctica",simulacro:"Simulacros",herramientas:"Herramientas",plan:"Planificador"};
const live=document.createElement("div");live.className="dgsr";live.setAttribute("role","status");live.setAttribute("aria-live","polite");document.body.appendChild(live);
const fix=()=>{const v=document.querySelector(".v.on");if(!v||v.querySelector("h1"))return;const h=v.querySelector("h2,h3");if(h&&!h.hasAttribute("aria-level"))h.setAttribute("aria-level","1")};
const ann=()=>{const id=(location.hash||"#inicio").slice(1),n=T[id]||id;live.textContent="Página: "+n;document.title=n+" · DIGITALIA";setTimeout(fix,300);setTimeout(fix,1300)};
addEventListener("hashchange",ann);setTimeout(fix,900);
/* atajos de teclado en la wiki */
addEventListener("keydown",e=>{if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||document.getElementById("exm"))return;const t=e.target,g=t&&t.tagName;if(g==="INPUT"||g==="TEXTAREA"||g==="SELECT"||(t&&t.isContentEditable))return;const v=document.querySelector(".v.on");if(!v||v.id!=="v-wiki")return;
if(e.key==="ArrowRight"){const b=document.getElementById("nx");if(b&&!b.disabled){b.click();e.preventDefault()}}
else if(e.key==="ArrowLeft"){const b=document.getElementById("pv");if(b&&!b.disabled){b.click();e.preventDefault()}}
else if(e.key==="/"){const s=document.getElementById("sq");if(s){s.focus();e.preventDefault()}}});
/* volver arriba */
const up=document.createElement("button");up.id="dgup";up.type="button";up.setAttribute("aria-label","Volver arriba");up.textContent="↑";up.onclick=()=>window.scrollTo({top:0,behavior:(document.documentElement.hasAttribute("data-rm")||matchMedia("(prefers-reduced-motion: reduce)").matches)?"auto":"smooth"});document.body.appendChild(up);
let tk=0;addEventListener("scroll",()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;up.classList.toggle("on",scrollY>700)})}},{passive:true});
/* recordar la última ficha y ofrecer retomarla */
const LK="dgt-last",w2=R.wiki;R.wiki=function(){w2();try{localStorage.setItem(LK,JSON.stringify({u:wk.u,i:wk.i}));const a=document.querySelector("#v-wiki .art");if(a&&!a.querySelector(".kbdh"))a.insertAdjacentHTML("beforeend",'<p class="kbdh">Atajos: <kbd>←</kbd> <kbd>→</kbd> cambiar de ficha · <kbd>/</kbd> buscar en la wiki</p>')}catch(e){}};
const hi=R.inicio;R.inicio=function(){hi.apply(this,arguments);try{const h=document.querySelector("#v-inicio .hero");if(!h||document.querySelector("#v-inicio .resume"))return;const s=JSON.parse(localStorage.getItem(LK)||"null");if(!s)return;const u=D.ufs.find(x=>x.uf===s.u);if(!u||!u.secciones[s.i])return;
h.insertAdjacentHTML("afterend",`<div class="resume"><span aria-hidden="true">${ICO[u.uf]}</span><div><small>RETOMA DONDE LO DEJASTE</small><b>${u.uf} · ${esc(u.secciones[s.i].title)}</b></div><button class="btn ac" data-resume="1">Continuar →</button></div>`)}catch(e){}};
document.addEventListener("click",e=>{if(!e.target.closest("[data-resume]"))return;try{const s=JSON.parse(localStorage.getItem(LK));wk.u=s.u;wk.i=s.i;if(location.hash==="#wiki")R.wiki();else location.hash="#wiki"}catch(x){}});
const cur=document.querySelector(".v.on");if(cur&&cur.id==="v-inicio")R.inicio();
}catch(e){console.error("a11y",e)}})();
