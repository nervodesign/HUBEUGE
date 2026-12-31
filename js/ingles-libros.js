// ═══ ENGLISH ACADEMY · los tres libros: portada de Inglés, índice y consulta ═══
// Acá va solo el esquema (títulos y temas). El contenido llega en archivos .libro (ver js/ingles-libro.js).
// Unidad: [título, temas, id del libro cuando está lista, cantidad de clases, cuántas están listas si todavía no son todas]
var LB_LIBROS=[
 {id:'bases',t:'Strong Basics',niv:'De 0 a A2 · Repaso',d:'Todas las bases, rápido y a tu nivel.',img:'ciudad',n:30,u:[
  ['The wrong bag','Am, is, are u otro verbo. A, an, some, the. Preguntas. There is','unit-1',5],
  ['What time is it?','La hora, fechas, números y precios. Rutina con he y she. Always, never. My, mine','',5],
  ['Around the city','Lo que pasa ahora (-ing). Cómo llegar. Lugares. Much, many','',5],
  ['Last weekend','El pasado: was, were, verbos regulares e irregulares','',5],
  ['See you tomorrow','Planes: going to y will. Can, could, should, have to','',5],
  ['Which one is better?','Comparativos y superlativos. Me, him, them. And, but, because','',5]]},
 {id:'b1',t:'The Road to B1',niv:'De A2 a B1 · Intensivo',d:'Todo lo que hace falta para llegar al B1.',img:'viaje',n:50,u:[
  ['What happened?','Contar una anécdota: was -ing, when, while. Used to','road-1',5,1],
  ['Have you ever...?','Experiencias: present perfect. Already, yet, for, since','',5],
  ['Good friends','Have been -ing. Myself, each other. So do I. Preguntas amables','',5],
  ['If it rains...','Futuro completo. Might, may. Condicionales 0 y 1','',5],
  ['Rules and choices','Must, mustn\'t, needn\'t. As...as, too, enough. Bored o boring','',5],
  ['Something is broken','Voz pasiva. Reclamos. Have something done','',5],
  ['If I were you...','Condicional 2. Wish. So, such','',5],
  ['Did you hear the news?','Who, which, that. Contar lo que dijo otra persona','',5],
  ['It can\'t be true!','Past perfect. Must, can\'t, might. Question tags. Although','',5],
  ['The big trip','-ing o to. Condicional 3. Phrasal verbs. Cierre de todo','',5]]},
 {id:'trabajo',t:'English for Work',niv:'Solo trabajo',d:'Entrevistas, reuniones, mails y frases.',img:'equipo',n:18,u:[
  ['Introducing yourself','Presentarte, tu primer día y no quedarte callada','work-1',3],
  ['Job interview','CV y LinkedIn, tu experiencia, fortalezas, sueldo y simulacro','work-2',6],
  ['Meetings','Abrir y dirigir una reunión, contar avances, opinar, resolver problemas y cerrar','work-3',6],
  ['Presentations, emails and calls','Presentar, contestar preguntas, mails y teléfono','work-4',3]]}];
var LB_CON={g:['Gramática','Grammar'],v:['Vocabulario','Vocabulary'],f:['Frases',''],m:['Lo que me costó','']},lb_con='g';
// ¿Hay clases importadas del curso anterior? Si no hay, Inglés es la portada de los libros.
function enViva(){return !!enCo&&Object.keys(EN_CONT).some(function(k){return enVivos(k).length>0;});}
function lbTengo(id){return id&&(lbInfo||[]).find(function(x){return x.id===id;});}
function lbUnidad(B){var a=B.u.filter(function(u){return lbTengo(u[2]);}),t=lbTodo();return a.filter(function(u){return lbEmp(t[u[2]]);}).pop()||a[0];}
function lbArchivo(t,c){return '<label class="'+c+' lb-arc">'+t+'<input type="file" multiple onchange="lbVarios(this.files);this.value=\'\'"></label>';}

// ── portada ──
function lbInicio(){
  var h=enHoy(),lu=plMas(h,-((calParse(h).getDay()+6)%7)),l=enL(),d='',s=0;
  for(var i=0;i<7;i++){var f=plMas(lu,i),si=enDiaHecho(f);s+=l.seg[f]||0;d+='<li class="'+(si?'si':'')+(f===h?' hoy':'')+'"><i>'+(si?plIc('chk',14):'')+'</i><small>'+['L','M','M','J','V','S','D'][i]+'</small><span class="sr">'+(si?'estudiaste':'')+'</span></li>';}
  s=Math.round(s/60);
  return '<div class="pl en ep lb-ini"><div class="ep-cab"><div class="pl-cab"><h1>English Academy</h1></div></div><div class="lb-tres">'+LB_LIBROS.map(function(B){
    var u=lbUnidad(B),pub=B.u.some(function(x){return x[2];}),e=u?lbTodo()[u[2]]||{}:{},v=e.v,emp=lbEmp(e),lis=B.u.reduce(function(a,x){return a+(x[2]?x[4]||x[3]:0);},0);
    return '<section class="lb-li" aria-label="'+B.t+'"><img src="img/ingles/'+B.img+'.jpg" alt=""><div class="d"><small class="lb-niv">'+B.niv+'</small><h2 lang="en">'+B.t+'</h2><p>'+(emp?'Quedaste en <span lang="en">'+enE(u[0])+'</span>, '+(v.c?'clase '+(+v.c)+': ':'')+'<span lang="en">'+enE(v.c?v.s[0]:v.t[0])+'</span>':B.d)+'</p><small>'+(emp&&v.h?(+v.h)+' de '+(+v.n)+' actividades de la unidad':lis?lis+(lis===1?' clase lista, ':' clases listas, ')+B.n+' en total':B.n+' clases, en preparación')+'</small><span class="pl-barra"><i style="width:'+(emp&&v.n?Math.round(v.h/v.n*100):0)+'%"></i></span>'+
      (u?enBtnA(emp?'Seguir donde quedaste':'Abrir el libro',"lbAbrir('"+enE(u[2])+"')"):pub&&lbInfo?lbArchivo('Cargar mis libros','pl-btn'):'')+'<button class="'+(pub?'pl-link':'pl-btn g')+'" onclick="lbIndice(\''+B.id+'\')">Ver el índice</button></div></section>';}).join('')+'</div>'+
    '<div class="lb-aba"><section class="lb-car"><h3>Tu semana</h3><p>'+(s?s+(s===1?' minuto':' minutos')+' de inglés. ':'')+'El día se marca con 15 minutos.</p><ol class="en-semana" aria-label="Tu semana">'+d+'</ol></section>'+
    '<section class="lb-car"><h3>Consultar algo rápido</h3><p>Busca en todos tus libros a la vez.</p><div class="lb-con">'+Object.keys(LB_CON).map(function(k){return '<button onclick="lbConsulta(\''+k+'\')">'+LB_CON[k][0]+'</button>';}).join('')+'</div></section></div>'+
    ((lbInfo||[]).length?lbArchivo('Cargar libros','pl-link'):'')+'</div>';}

// ── índice de un libro ──
function lbVer(id,c,s,t){return 'lbVerEn(\''+enE(id)+'\','+(+c)+',\''+s+'\','+(t?'this.dataset.t':'\'\'')+')';}
function lbVerEn(id,c,s,t){plCerrar();lbAbrir(id,{c:c,s:s,t:t||''});}
function lbRenglon(id,c,s,en,es,otro){return '<button class="lb-r" data-t="'+enE(en)+'" onclick="'+lbVer(id,c,s,1)+'"><b lang="en">'+enE(en)+'</b><small>'+enE(es)+'</small>'+(otro?'<em>'+otro+'</em>':'')+'</button>';}
// Un cuadro por tema: título arriba, y adentro lo que se toca en rosa subrayado con su traducción al lado.
function lbCuadro(en,es,n,filas,ab){return '<details class="lb-cu"'+(ab?' open':'')+'><summary><span class="t"><b lang="en">'+enE(en)+'</b>'+(es?'<small>'+enE(es)+'</small>':'')+'</span><em>'+n+'</em></summary>'+filas+'</details>';}
function lbIndice(b){var B=LB_LIBROS.find(function(x){return x.id===b;}),uno=lbUnidad(B);
  plAbrir('<h2 class="g" lang="en">'+B.t+'</h2><p class="pl-p">'+B.niv+'. '+B.u.length+' unidades, '+B.n+' clases.</p><div class="lb-ix">'+B.u.map(function(u,i){var x=lbTengo(u[2]),cab='<span class="n">'+(i+1)+'</span><span class="t"><b lang="en">'+u[0]+'</b><small>'+u[1]+'</small></span>';
    if(!x)return '<div class="lb-un no">'+cab+(u[2]?lbArchivo('Cargar','pl-link'):'<em>'+u[3]+' clases</em>')+'</div>';
    return '<details class="lb-un"'+(u===uno?' open':'')+'><summary>'+cab+'<em class="ya">'+(u[4]?u[4]+' de '+u[3]:'Lista')+'</em></summary>'+(x.ix||[]).map(function(c,n){return '<details class="lb-cl"><summary><span class="t"><b lang="en">Class '+(n+1)+'. '+enE(c.t[0])+'</b><small>'+enE(c.t[1])+'</small></span></summary><button class="pl-btn" onclick="'+lbVer(x.id,n+1,'')+'">Empezar la clase</button>'+
      [['Gramática','Grammar',c.g],['Vocabulario','Vocabulary',c.v],['Frases','',c.f]].map(function(p){return p[2].length?lbCuadro(p[0],'',p[2].length+' temas',p[2].map(function(r){return lbRenglon(x.id,n+1,p[1],r[0],r[1]);}).join(''),p[1]==='Grammar'):'';}).join('')+'</details>';}).join('')+(u[4]?'<p class="lb-pr">'+(u[3]-u[4]===1?'La otra clase está':'Las otras '+(u[3]-u[4])+' clases están')+' en preparación.</p>':'')+'</details>';}).join('')+'</div>');}

// ── consulta en todos los libros ──
// Sonido en la consulta: sale del propio libro (nada se descarga). El libro queda a mano mientras se consulta y después se suelta.
var lbSon={},lbSonA=null,lbSonT=0;
function lbSonido(id){clearTimeout(lbSonT);lbSonT=setTimeout(function(){if(!document.getElementById('lb-res')&&(!lbSonA||lbSonA.paused))lbSon={};else if(Object.keys(lbSon).length)lbSonido(Object.keys(lbSon)[0]);},60000);
  return lbSon[id]=lbSon[id]||lbDBx('l','readonly',function(t){return t.objectStore('l').get(id);}).then(function(x){return lbSon[id]=x;});}
function lbSuena(b){var id=b.dataset.id,t=b.dataset.t,x=lbSonido(id);enCallar();var va=function(x){var p=x&&x.j&&[t,t.split(' (')[0]].map(function(n){return x.j.partes.find(function(q){return q[0]==='a:'+n;});}).find(Boolean);if(!p){showToast('Esta no tiene audio.');return;}
    var a=lbSonA=lbSonA||new Audio(),u=URL.createObjectURL(new Blob([new Uint8Array(x.b,x.j.base+p[1],p[2])],{type:'audio/mp4'})),fin=function(){b.classList.remove('on');URL.revokeObjectURL(u);};
    a.pause();if(a.lbFin)a.lbFin();a.lbFin=fin;a.onended=a.onerror=function(){a.lbFin=null;fin();};a.src=u;b.classList.add('on');a.play().catch(function(e){if(e&&e.name!=='AbortError'){a.lbFin=null;fin();showToast('No pude reproducir el audio. Probá de nuevo.');}});};
  if(x&&x.then)x.then(va).catch(function(){showToast('No pude abrir el audio.');});else va(x);}
function lbConsulta(k){lb_con=k;(lbInfo||[]).forEach(function(x){lbSonido(x.id);});plAbrir('<h2 class="g">Consultar</h2><div class="lb-bu"><input id="lb-q" type="search" autocomplete="off" placeholder="Buscá en inglés o en español" aria-label="Buscar en tus libros" oninput="lbHalla()"><div class="lb-con">'+Object.keys(LB_CON).map(function(x){return '<button data-k="'+x+'" onclick="lb_con=\''+x+'\';lbHalla()">'+LB_CON[x][0]+'</button>';}).join('')+'</div></div><div id="lb-res" class="lb-ix" aria-live="polite"></div>');lbHalla();}
function lbHalla(){var d=document.getElementById('lb-res');if(!d)return;var q=enPla(document.getElementById('lb-q').value).trim(),k=lb_con,o='',n=0,cl=0,va=function(a,b){return !q||enPla(a).indexOf(q)>=0||enPla(b).indexOf(q)>=0;};
  [].forEach.call(document.querySelectorAll('#pl-hoja .lb-con button'),function(b){var si=b.dataset.k===k;b.classList.toggle('on',si);b.setAttribute('aria-pressed',si);});
  LB_LIBROS.forEach(function(B){B.u.forEach(function(u,ui){var x=lbTengo(u[2]);if(!x)return;
    if(k==='m'){var m=(lbTodo()[x.id]||{}).mal||{},r=Object.keys(m).filter(function(t){return va(t,m[t].es||'');});if(r.length){n+=r.length;o+=lbCuadro(B.t,'Unidad '+(ui+1)+': '+u[0],r.length,r.map(function(t){var c=+String(m[t].k||'c1')[1]||1;return lbRenglon(x.id,c,'',t,m[t].es||'');}).join(''),1);}return;}var ho='';
    (x.ix||[]).forEach(function(c,i){var cn=0,cu=0,g=k==='g'?[['',c.g]]:(k==='v'?c.v:c.f).map(function(z){return [z[0]+' · '+z[1],z[2]];}),h=g.map(function(z){var enTit=q&&k!=='g'&&enPla(z[0]).indexOf(q)>=0,r=z[1].filter(function(w){return enTit||va(w[0],w[1]);});n+=r.length;cn+=r.length;if(!r.length)return '';var fi=r.map(function(w){var l=lbRenglon(x.id,i+1,LB_CON[k][1],w[0],w[1]);return k==='g'?l:'<div class="lb-rs"><button class="lb-vz" data-id="'+enE(x.id)+'" data-t="'+enE(w[0])+'" aria-label="Escuchar '+enE(w[0])+'" onclick="lbSuena(this)"><i>'+plIc('son',16)+'</i></button>'+l+'</div>';}).join(''),ti=z[0].split(' · '),ab=!!q||!cu;cu++;return z[0]?lbCuadro(ti[0],ti[1],r.length,fi,ab):'<div class="lb-cu">'+fi+'</div>';}).join('');
      if(h)ho+='<details class="lb-cl"'+(q||!cl?' open':'')+'><summary><span class="t"><b lang="en">Class '+(i+1)+'. '+enE(c.t[0])+'</b><small>'+enE(c.t[1])+'</small></span><em>'+cn+(k==='g'?' temas':k==='v'?' palabras':' frases')+'</em></summary><div class="lb-cus">'+h+'</div></details>';if(h)cl++;});
    if(ho)o+='<section class="lb-gr"><h3 lang="en">'+B.t+'</h3><p>Unidad '+(ui+1)+': <span lang="en">'+enE(u[0])+'</span></p>'+ho+'</section>';});});
  d.innerHTML=o?'<p class="lb-ay">Tocá lo que está en <u>rosa subrayado</u> y te lleva a esa hoja. Tu lugar en el libro no se mueve.</p>'+o:'<p class="pl-p">'+(q?'No encontré “'+enE(document.getElementById('lb-q').value)+'” en '+LB_CON[k][0].toLowerCase()+'.':k==='m'?'Nada pendiente. Lo que te cueste en los libros aparece acá.':'Cargá tu libro en este dispositivo para consultarlo.')+'</p>';}
// Índice liviano de cada libro: se arma una vez y queda junto a la tapa.
function lbIx(j){var tx=function(h){return new DOMParser().parseFromString('<div>'+h+'</div>','text/html');},par=function(a){return [String(a[0]),String(a[1])];};
  return j.clases.map(function(c){var g=[];(c.G||[]).forEach(function(h){tx(h).querySelectorAll('h3').forEach(function(e){var s=e.nextElementSibling;g.push([e.textContent.trim(),s&&s.className==='e'?s.textContent.trim():'']);});});
    return {t:par(c.C.title),g:g,v:(c.C.vocab||[]).map(function(b){return par(b).concat([b[2].map(par)]);}),f:[['Key phrases','Frases clave',(c.C.words||[]).map(par)]].concat((c.D||[]).map(function(b){return par(b).concat([b[2].map(function(x){return [String(x[1]),String(x[2])];})]);}))};});}

// ── tarjeta de Hoy ──
function lbTarjetaHoy(){var B=LB_LIBROS.find(function(b){return lbUnidad(b)&&lbEmp(lbTodo()[lbUnidad(b)[2]]);})||LB_LIBROS[0],u=lbUnidad(B),v=u&&(lbTodo()[u[2]]||{}).v,emp=u&&lbEmp(lbTodo()[u[2]]);
  return '<div class="v3-s-en"><div class="v3-lt" style="margin-bottom:8px">Inglés</div><div class="v3-grp en-tj" style="--foto:url(../img/ingles/'+B.img+'.jpg)" onclick="'+(u?"goSection('ingles');lbAbrir('"+enE(u[2])+"')":"goSection('ingles')")+'"><span class="v3-ico" style="background:#F8EAF3;color:#B53389">'+v3Ic('ingles',20)+'</span><span class="g"><small lang="en">'+B.t+'</small><b lang="en">'+(emp&&v.c?enE('Class '+(+v.c)+'. '+v.t[0]):enE(u?u[0]:'Tus libros'))+'</b>'+(emp&&v.c?'<small lang="en">'+enE(v.s[0])+'</small>':'')+'</span><button class="v3-btn">'+(emp?'Seguir':'Abrir')+'</button></div></div>';}
