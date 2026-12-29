// ═══ ENGLISH ACADEMY · las partes de la clase y qué cuenta como visto ═══
// La clase del día es un solo lugar: el video, los juegos y todo lo demás. Cada parte se tilda recién cuando se hizo.
// l.cl[clase].ok = {paso: fecha}. l.vid[video] = {s: segundos mirados, p: dónde quedó, ok: fecha}.
var EN_LEER=/^(exp\d+|eje|voc|pro|res)$/;
function enParteOk(k){if(!enK)return;var c=enL().cl[enK.id];if(!c)return;(c.ok||(c.ok={}))[k]=enHoy();enGuardar();}
function enParteHecha(L,k){
  var l=enL(),c=l.cl[L.id]||{},hay=function(a){return !!(a&&a.length)&&a.every(function(e){return l.ej[e.id];});};
  if(c.fin||(c.ok||{})[k])return true;if(k==='vgr')return enVidListo(enVidDe(L.topics[0])[0]);if(k==='esc')return enVidListo(enEscDe(L.id)[0]);
  if(k.slice(0,4)==='jue:')return !!(l.jue[k.slice(4)]||{}).n;if(k==='rep')return hay(L.review.exercises);if(k==='pra')return hay(L.exercises);if(k==='lec')return hay(L.reading.questions);if(k==='lis')return hay(L.listening.questions);return false;}
// Las partes juntas por paso: [{t:nombre, a:[posición], h:cuántas hechas, va:la primera que falta, s:[{t,a,h,va}]}]
function enPartesDe(L,p){
  p=p||enPasos(L);var o=[],su=function(l,t,i,ya){var g=l.find(function(y){return y.t===t;});if(!g)l.push(g={t:t,a:[],h:0,va:i,s:[]});g.a.push(i);if(ya)g.h++;else if(g.va===i||enParteHecha(L,p[g.va][0]))g.va=i;return g;};
  p.forEach(function(x,i){if(!x[1])return;var ya=enParteHecha(L,x[0]);su(su(o,x[1],i,ya).s,x[2],i,ya);});return o;}
function enFalta(q){return q.filter(function(g){return g.h<g.a.length;});}
function enParteToda(g){return g.h===g.a.length;}
function enMapa(){
  var L=enK.L,q=enPartesDe(L,enK.p),f=enFalta(q)[0],v=enVidDe((L.topics||[])[0]);
  return '<ol class="en-6p">'+q.map(function(g,n){var ya=enParteToda(g);return '<li class="'+(ya?'ya':g===f?'va':'')+'"><details'+(g===f?' open':'')+'><summary><i>'+(ya?plIc('chk',14):n+1)+'</i><span><b>'+g.t+(ya?'<span class="sr">, hecho</span>':'')+'</b><small>'+g.s.map(function(x){return x.t;}).join(', ')+'</small></span>'+plIc('chev',16)+'</summary>'+
    g.s.map(function(x){var y=enParteToda(x);return '<button class="'+(y?'ya':'')+'" onclick="enIrA('+x.va+')"><i>'+(y?plIc('chk',12):'')+'</i><span>'+x.t+(y?'<span class="sr">, hecha</span>':'')+'</span><small>'+(x.t==='Video de gramática'&&v?v[1]+' min':x.a.length>1?(x.h&&!y?x.h+' de ':'')+x.a.length+(x.t==='Juegos'?' juegos':' partes'):'')+'</small></button>';}).join('')+'</details></li>';}).join('')+'</ol>';}
function enDondeVa(){var q=enPartesDe(enK.L,enK.p),n=q.findIndex(function(g){return g.a.indexOf(enK.i)>=0;});return enK.i===0?enK.L.minutes+' minutos en total':n<0?'':'Paso '+(n+1)+' de '+q.length+': '+q[n].t;}
function enIrA(i){enIr(i-enK.i);}
// La portada de la clase: primero todo lo que hay para hacer y después de qué se trata.
function enPortada(L){var q=enPartesDe(L,enK.p),h=q.length-enFalta(q).length,c=enL().cl[L.id]||{};
  return '<h2 class="g" lang="en">'+enE(L.title)+'</h2><p class="en-pista">'+(c.fin?'Clase hecha. Podés repetir la parte que quieras.':h?h+' de '+q.length+' pasos listos. Seguís cuando quieras.':'Son '+q.length+' pasos, en orden, todos de este mismo tema.')+'</p><span class="pl-barra en-pav"><i style="width:'+Math.round(h/q.length*100)+'%"></i></span>'+enMapa()+enIntro(L);}
function enPortadaPie(L){var f=enFalta(enPartesDe(L,enK.p)),c=enL().cl[L.id]||{};return f.length?enBtnA((c.paso||f[0].va>1?'Seguir: ':'Empezar: ')+enK.p[f[0].va][2],'enIrA('+f[0].va+')'):enBtnA(c.fin?'Repasar desde el principio':'Terminar la clase','enIrA('+(c.fin?1:enK.p.length-1)+')');}
function enFinFalta(f){return '<h2 class="g">'+(f.length===1?'Te falta 1 paso':'Te faltan '+f.length+' pasos')+'</h2><p class="pl-p">Tocá el que quieras hacer. También podés dar la clase por terminada así.</p>'+enMapa();}

// ── videos: cuentan como vistos cuando se miraron de verdad, o cuando lo marcás ──
function enVidR(id){return enL().vid[id]||{};}
function enVidListo(id){return !!enVidR(id).ok;}
function enVidEst(id,min){var r=enVidR(id),m=Math.floor((r.s||0)/60);return '<div class="en-vst" data-v="'+id+'" data-m="'+min+'">'+(r.ok?'<span class="si">'+plIc('chk',16)+'Visto</span><button type="button" class="pl-link" onclick="enVidMarcar(\''+id+'\',0)">Marcar sin ver</button>':'<span>'+(m?'Miraste '+Math.min(m,min)+' de '+min+' min':'Se marca solo cuando lo terminás de ver')+'</span><button type="button" class="pl-link" onclick="enVidMarcar(\''+id+'\',1)">Ya lo vi</button>')+'</div>';}
function enVidPinta(id){document.querySelectorAll('.en-vst').forEach(function(d){if(d.dataset.v===id)d.outerHTML=enVidEst(id,+d.dataset.m);});}
function enVidMarcar(id,si){var v=enL().vid,r=v[id]||(v[id]={});if(si)r.ok=enHoy();else{delete r.ok;r.s=0;r.p=0;}enGuardar();enVidPinta(id);}
var EN_YT='https://www.youtube-nocookie.com';
function enVidOir(f){var n=0,h=setInterval(function(){if(!f.isConnected||f._oye||n++>80){clearInterval(h);return;}try{f.contentWindow.postMessage('{"event":"listening","id":1}',EN_YT);f.contentWindow.postMessage('{"event":"command","func":"addEventListener","args":["onError"]}',EN_YT);}catch(e){}},300);}
addEventListener('message',function(e){
  if(e.origin!==EN_YT||typeof e.data!=='string')return;var j,i;try{j=JSON.parse(e.data);i=j.info;}catch(x){return;}
  var mal=j.event==='onError'||(i&&i.videoData&&i.videoData.errorCode);if(!mal&&(!i||typeof i!=='object'))return;
  document.querySelectorAll('.en-vid iframe').forEach(function(f){if(f.contentWindow!==e.source)return;f._oye=1;if(mal){var d=f.closest('.en-vid').querySelector('.en-vst span');if(d)d.textContent='Este video no se deja ver acá. Abrilo en YouTube';}else enVidPaso(f,i);});});
// Suma solo lo que se reprodujo: adelantar no cuenta.
function enVidPaso(f,i){
  var id=f.dataset.v,v=enL().vid,r=v[id]||(v[id]={}),t=i.currentTime,a=f._t,m=Math.floor((r.s||0)/60),fin=!r.ok;if(i.duration)f._d=i.duration;if(i.playerState!=null)f._e=i.playerState;
  if(typeof t==='number'){if(a!=null&&t>a&&t-a<3){r.s=Math.round(((r.s||0)+t-a)*10)/10;enToque=Date.now();}f._t=t;r.p=Math.floor(t);}
  if(fin&&f._d>5&&r.s>=f._d*.85){r.ok=enHoy();r.p=0;enGuardar();enVidPinta(id);showToast('Video visto');return;}
  if(Math.floor((r.s||0)/60)!==m)enVidPinta(id);
  if(Date.now()-(f._g||0)>15000||(i.playerState===2&&f._e2!==2)){f._g=Date.now();enGuardar(true);}f._e2=f._e;}

// Un tema está visto si se miró su video, se terminó la clase donde se enseña o se marcó a mano.
function enTemaVisto(t){var l=enL(),v=enVidDe(t);return !!((l.gram[t]||{}).ok||(v&&enVidListo(v[0]))||Object.keys(l.cl).some(function(k){return l.cl[k].fin&&((enClase(k)||{}).topics||[])[0]===t;}));}
function enTemaMarcar(t){var g=enL().gram,x=g[t]||(g[t]={}),v=enVidDe(t);if(enTemaVisto(t)){delete x.ok;if(v&&enVidListo(v[0]))delete enL().vid[v[0]];}else x.ok=enHoy();enGuardar();enTemaVer(t);}
