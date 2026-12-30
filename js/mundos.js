// ═══ SEIS MUNDOS · el menú y las pantallas nuevas ═══
// Hoy, Agenda, Bienestar, Objetivos, Aprender, Mi plata y, aparte, Parque Futura.
// Las pantallas nuevas (bien, habits, rueda, tareas, notas, apr, biblio, plata) viven en un recuadro aislado
// (shadow DOM): los estilos viejos no les entran y los de ellas (css/24-mundos.css) no tocan al resto.
// Las hojas que se abren encima van en otro recuadro igual, #mu-capa, y sirven desde cualquier sección.
var MU={a:null,c:null,v:''},MU_PINTA={};
var MU_M=[['hoy','Hoy',[['midia','Hoy']]],['agenda','Agenda',[['calendario','Agenda']]],
  ['bien','Bienestar',[['bien','Todo junto'],['gym','Gimnasio'],['comer','Comidas'],['habits','Hábitos']]],
  ['rueda','Objetivos',[['rueda','Todo junto'],['tareas','Tareas'],['notas','Notas']]],
  ['apr','Aprender',[['apr','Todo junto'],['ingles','Inglés'],['biblio','Biblioteca']]],
  ['plata','Mi plata',[['plata','Todo junto'],['fin','Finanzas'],['casa','Gastos casa']]],
  ['parque','Parque Futura',[['parque','Parque Futura']]]];
var MU_IC={hoy:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400"/>',agenda:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',bien:'<path d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z"/>',rueda:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',apr:'<path d="M12 6Q8 4 3 5v13q5-1 9 1 4-2 9-1V5q-5-1-9 1zM12 6v13"/>',plata:'<circle cx="12" cy="12" r="9"/><path d="M15 9q-1-1.500-3-1.500-3 0-3 2.200t3 2.300 3 2.300-3 2.200q-2 0-3-1.500M12 5.500v13"/>',parque:'<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>'};
// que: mar (video), foto, salon (biblioteca), liso o nada. pap: el color que une la pantalla con el menú.
var MU_FD={bien:['foto','#fff'],habits:['hb','#fff'],rueda:['mar','#fff'],tareas:['mar','#fff'],notas:['nw','#fff'],apr:['bib','#F3E2BF'],biblio:['bib','#F3E2BF'],plata:['liso','#EFE7EC']};
var MU_CK='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
  MU_X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  MU_TR='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10.500 11v5M13.500 11v5"/></svg>';
function muIc(k){return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+MU_IC[k]+'</svg>';}
function muId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function muQuieto(){return matchMedia('(prefers-reduced-motion:reduce)').matches;}
function mq(s){return (MU.c&&MU.c.querySelector(s))||(MU.a&&MU.a.querySelector(s));}
function mqa(s){return [].slice.call(MU.a.querySelectorAll(s));}
function muSec(){return aSection==='objetivo'?(typeof pl_tab!=='undefined'&&pl_tab==='comer'?'comer':'gym'):aSection;}
function muMundo(s){if(s==='nutricion')s='bien';return MU_M.find(function(m){return m[2].some(function(x){return x[0]===s;});});}
function muIr(s){muFuera();if(s==='gym'||s==='comer'){pl_tab=s==='gym'?'hoy':'comer';pl_dia=plHoy();s='objetivo';}goSection(s);}
// ── guardar, siempre con la fecha para la nube ──
function muLeer(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v;}catch(e){return d;}}
function muGuardar(k,v){localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));markUpdated(k);sbSchedulePush();}
['hub_rueda','hub_libros','hub_objetivos'].forEach(function(k){if(SB_SYNC_KEYS.indexOf(k)<0)SB_SYNC_KEYS.push(k);});
// ── recuadros ──
(function(){
  var css=document.getElementById('mu-css').href,caja=function(h,x){var r=h.attachShadow({mode:'open'});r.innerHTML='<link rel="stylesheet" href="'+css+'"><div id="bo">'+x+'</div>';return r;};
  var v=document.createElement('div');v.className='view';v.id='view-mundos';document.querySelector('.main').appendChild(v);
  MU.a=caja(v,'<div id="ma"><div id="mar"><video muted loop playsinline poster="img/mar/olas.jpg"></video></div><div class="fot"></div><canvas id="ha_"></canvas><canvas id="mo_"></canvas><div id="lu_"></div><div id="pg"></div></div>');
  var c=document.createElement('div');c.id='mu-capa';document.body.appendChild(c);MU.c=caja(c,'');
  var osc=function(){var o=document.documentElement.classList.contains('osc');[MU.a,MU.c].forEach(function(r){r.getElementById('bo').classList.toggle('osc',o);});};
  new MutationObserver(osc).observe(document.documentElement,{attributes:true,attributeFilter:['class']});osc();
})();
function muMar(){var v=MU.a.querySelector('#mar video'),si=MU_FD[aSection]&&MU_FD[aSection][0]==='mar'&&!document.hidden;if(!si){v.pause();return;}
  if(muQuieto()||(navigator.connection&&navigator.connection.saveData))return;if(!v.src)v.src='img/mar/olas.mp4';var p=v.play();if(p&&p.catch)p.catch(function(){});}
document.addEventListener('visibilitychange',muMar);
// ── dibujar ──
function muPinta(entra){
  var f=MU_PINTA[aSection],p=MU.a.getElementById('pg'),b=MU.a.getElementById('bo');if(!f)return;
  var nueva=entra||MU.v!==aSection,y=p.scrollTop,d=MU_FD[aSection];MU.v=aSection;
  b.className=d[0]+(document.documentElement.classList.contains('osc')?' osc':'');p.className=nueva?'':'q';if(nueva){p.innerHTML='';void p.offsetWidth;}
  if(aSection==='bien')MU.a.querySelector('.fot').style.backgroundImage='url(img/meses/5.jpg)';
  f(nueva);p.scrollTop=nueva?0:y;muMar();if(d[0]==='bib')biSalon();muDatos();}
var _renderAllMU=renderAll;
renderAll=function(){
  if(aSection==='nutricion'||!MU_PINTA[aSection]){MU.v='';muMar();muTira();var r=_renderAllMU.apply(this,arguments);muTira();return r;}
  document.body.className='s-mu s-mu-'+aSection;document.body.style.setProperty('--mupap',MU_FD[aSection][1]);
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('on');});var b=document.getElementById('btn-pdf-top');if(b)b.style.display='none';var fs=document.getElementById('fin-subnav');if(fs)fs.remove();
  document.getElementById('view-mundos').classList.add('on');muTira();muPinta();try{buildMainNav();}catch(e){}};
// Las funciones de siempre que refrescan una pantalla ahora refrescan la nueva.
rTareas=rNotas=function(){muPinta();};if(typeof rHabits==='function')rHabits=function(){muPinta();};
var _rObjetivoMU=rObjetivo;rObjetivo=function(){return MU_PINTA[aSection]?muPinta():_rObjetivoMU.apply(this,arguments);};
var _pasosManualMU=pasosManual;pasosManual=function(){var r=_pasosManualMU.apply(this,arguments);if(MU_PINTA[aSection])muPinta();return r;};
var _tarRefrescarMU=tarRefrescar;tarRefrescar=function(){_tarRefrescarMU.apply(this,arguments);if(aSection!=='tareas'&&MU_PINTA[aSection])muPinta();else muDatos();};
var _trkRefrescarMU=trkRefrescar;trkRefrescar=function(){_trkRefrescarMU.apply(this,arguments);muDatos();};
// Mientras hay una hoja abierta o se escribe, la nube espera.
var _hubOcupadoMU=hubOcupado;hubOcupado=function(){var a=MU.a.activeElement;return !!MU.c.querySelector('.vl')||!!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&(a.value||Date.now()-hubUltimoToque<20000))||_hubOcupadoMU.apply(this,arguments);};
// ── título y solapas ──
function muSeg(m,act){return '<div class="seg">'+m[2].map(function(x){return '<button class="'+(x[0]===act?'on':'')+'"'+(x[0]===act?' aria-current="page"':'')+' onclick="muIr(\''+x[0]+'\')">'+x[1]+'</button>';}).join('')+'</div>';}
function muTop(der){var m=muMundo(aSection);return '<div class="top"><h1>'+m[1]+'</h1>'+muSeg(m,aSection)+(der||'')+'</div>';}
// Inglés, Finanzas y Gastos casa siguen iguales por dentro: arriba suman las solapas de su mundo.
function muTira(){var e=document.getElementById('mu-tira'),s=aSection;if(['ingles','fin','casa','nutricion'].indexOf(s)<0){if(e)e.remove();return;}
  if(!e){e=document.createElement('div');e.id='mu-tira';}
  var ca=document.getElementById('content-area');if(ca.firstElementChild!==e)ca.prepend(e);
  e.className=s;e.innerHTML=muSeg(muMundo(s),s);}
// ── hojas ──
function muFuera(){var v=MU.c.querySelector('.vl');if(v)v.remove();if(MU.foco&&MU.foco.isConnected)try{MU.foco.focus({preventScroll:true});}catch(e){}MU.foco=null;}
function muVelo(h,cl,cer){var o=MU.c.querySelector('.vl');if(o)o.remove();else MU.foco=MU.a.activeElement||document.activeElement;o=document.createElement('div');o.className='vl '+(cl||'');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.tabIndex=-1;o.innerHTML=h;o._cer=cer||muFuera;
  o.onpointerdown=function(e){o._ab=e.target===o;};o.onclick=function(e){if(e.target===o&&o._ab)o._cer();};MU.c.getElementById('bo').append(o);o.focus({preventScroll:true});return o;}
document.addEventListener('keydown',function(e){var v=MU.c&&MU.c.querySelector('.vl');if(!v||document.querySelector('.nv-modal.on'))return;
  if(e.key==='Escape'){e.stopImmediatePropagation();v._esc?v._esc():v._cer();}
  else if(e.key==='Tab'){var l=[].filter.call(v.querySelectorAll('button,input,textarea,select'),function(x){return x.offsetParent&&!x.disabled&&x.type!=='file';}),a=MU.c.activeElement;if(!l.length)return;if(e.shiftKey&&(a===l[0]||a===v)){e.preventDefault();l[l.length-1].focus();}else if(!e.shiftKey&&a===l[l.length-1]){e.preventDefault();l[0].focus();}}},true);
// ── avisos, deshacer y festejo ──
function muAviso(t,fn){var u=MU.c.querySelector('.un');if(u)u.remove();u=document.createElement('div');u.className='un'+(fn?'':' so');u.setAttribute('role','status');u.innerHTML='<span></span>'+(fn?'<button>Deshacer</button>':'');u.firstChild.textContent=t;
  if(fn)u.lastChild.onclick=function(){u.remove();fn();};MU.c.getElementById('bo').append(u);setTimeout(function(){u.remove();},fn?7000:3000);}
// Guarda cómo estaba y ofrece volver. ks: las claves que cambia fn.
function muConVuelta(ks,msg,fn,des){var a=ks.map(function(k){return localStorage.getItem(k)||'null';});fn();var b=ks.map(function(k){return localStorage.getItem(k)||'null';});
  muAviso(msg,function(){ks.forEach(function(k,i){if((localStorage.getItem(k)||'null')!==b[i]&&k==='hub_notas'){var ant=JSON.parse(a[i])||[],hoy=muLeer(k,[]),ids=hoy.map(function(n){return n.id;});muGuardar(k,hoy.concat(ant.filter(function(n){return ids.indexOf(n.id)<0;})));}else muGuardar(k,a[i]);});if(des)des();muPinta();});}
function muFiesta(z){if(!z||muQuieto())return;var r=z.getBoundingClientRect(),C=['#B53389','#F2B6D6','#E9C46A','#4F8A82','#8A5A9E'];for(var i=0;i<40;i++){var e=document.createElement('i');e.className='cf';e.style.background=C[i%5];e.style.left=r.left+r.width/2+'px';e.style.top=r.top+Math.min(50,r.height/2)+'px';MU.c.getElementById('bo').append(e);var x=(Math.random()-.5)*460,y=-60-Math.random()*160;
  e.animate([{transform:'none',opacity:1},{transform:'translate('+x*.7+'px,'+y+'px)',opacity:1,offset:.35},{transform:'translate('+x+'px,'+(y+420)+'px) rotate(300deg)',opacity:0}],{duration:1900+Math.random()*700,easing:'ease-out'}).onfinish=function(){this.effect.target.remove();};}}
// ── decir, anotar, hacer ──
function muCompo(){return '<div class="cj cp" id="cp"><input id="ci" enterkeyhint="done" aria-label="Qué tenés en la cabeza" placeholder="¿Qué tenés en la cabeza?" onkeydown="if(event.key===\'Enter\')muManda(1)"><span class="on_">'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<i style="animation-delay:-'+i*.23+'s"></i>';}).join('')+'</span><div class="tri">'+
  (FV_SR?'<button class="d" onclick="muDice(this)"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>Decir</button>':'')+
  '<button onclick="muManda(1)"><svg viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19z"/></svg>Anotar</button><button onclick="muManda(2)"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>Hacer</button></div></div>';}
function muDice(b){var c=mq('#cp'),i=mq('#ci');i.placeholder='Te escucho';fvMic(b,i,function(){i.focus();});c.classList.toggle('oy',b.classList.contains('rec'));new MutationObserver(function(){c.classList.toggle('oy',b.classList.contains('rec'));if(!b.classList.contains('rec'))i.placeholder='¿Qué tenés en la cabeza?';}).observe(b,{attributes:true});}
// q: 1 deja una nota en la pared, 2 suma una tarea para hoy (entiende "mañana", "viernes 15hs" y #área como siempre)
function muManda(q){var i=mq('#ci'),t=i.value.trim(),c=mq('#cp');if(!t){c.classList.remove('mal');void c.offsetWidth;c.classList.add('mal');i.focus();return;}
  var r=i.getBoundingClientRect(),id=muId(),par=aSection==='rueda'?ru.sel:'';i.value='';
  if(q===1){var a=notasLoad();a.unshift({id:id,tipo:'nota',titulo:t,texto:'',items:[],color:'#FFFFFF',pin:false,parte:par,p:nhPapel(id),upd:Date.now()});notasStore(a);}
  else{var p=tarParse(t),l=tarLoad(),n={id:id,t:p.t,fecha:p.fecha||tarHoy(),hora:p.hora,area:p.area||'',monto:p.monto,done:false,prio:false,nota:'',rep:''};if(par)n.parte=par;l.push(n);tarStore(l);}
  var fin=function(){muPinta();if(aSection==='tareas'&&q===1)muAviso('Ya está en tu pared de notas');if(aSection==='notas'&&q===2)muAviso('Ya está en tus tareas');};
  var d=MU.a.querySelector(q===1?'.nt':'.hoycol');if(muQuieto()||!d)return fin();d=d.getBoundingClientRect();
  var e=document.createElement('div');e.className='vu'+(q===2?' h':'');e.textContent=t;e.style.left=r.left+'px';e.style.top=r.top+'px';MU.c.getElementById('bo').append(e);
  e.animate([{transform:'none'},{transform:'translate('+(d.left-r.left)*.5+'px,-50px) rotate(9deg) scale(1.08)',offset:.45},{transform:'translate('+(d.left-r.left+10)+'px,'+(d.top-r.top+14)+'px) rotate(-3deg)'}],{duration:800,easing:'cubic-bezier(.4,0,.2,1)'});setTimeout(function(){e.remove();fin();},780);}
// ── menú ──
function muPlataTx(x){return typeof f7Oculto==='function'&&f7Oculto()?'•••':x;}
function muResumen(){
  var o={},h=new Date(),iso=calISO(h),t=function(k,f){try{o[k]=f()||'';}catch(e){o[k]='';}},pl={};try{v7Plata(h).forEach(function(x){pl[x[0]]=x;});}catch(e){}
  t('hoy',function(){var p=tarLoad().filter(function(x){return !x.done&&x.fecha&&x.fecha<=iso;}).length,e=calDelDia(iso).length;return [e?e+(e===1?' cita':' citas'):'',p?p+(p===1?' tarea':' tareas'):''].filter(Boolean).join(' y ')||'Todo al día';});
  t('agenda',function(){return h.getDate()+' de '+CAL_MESES[h.getMonth()].toLowerCase();});
  t('bien',function(){var i=trkItems();return i.filter(function(x){return trkHecho(x.id,iso);}).length+' de '+i.length+' hábitos';});
  t('rueda',function(){var ob=obLoad(),n=ob.reduce(function(s,x){return s+(x.done?0:ruCuenta(x)[1]-ruCuenta(x)[0]);},0);return !ob.length?'Poné tu primer objetivo':n?n+' por tachar':'Todo tachado';});
  t('apr',function(){var ix=enL().idx||[],cl=enL().cl||{};return ix.length?ix.filter(function(k){return (cl[k[0]]||{}).fin;}).length+' de '+ix.length+' clases':'Inglés y libros';});
  t('plata',function(){return pl.fin&&pl.fin[4]!=='—'?muPlataTx(pl.fin[4]):'Finanzas y casa';});
  t('parque',function(){return pl.pf&&pl.pf[4]!=='—'?pl.pf[4]+' cobrado':'';});
  return o;}
function muDatos(){var o=null;document.querySelectorAll('#main-nav [data-mu]').forEach(function(a){o=o||muResumen();var s=a.querySelector('small');if(s)s.textContent=o[a.getAttribute('data-mu')]||'';});}
v3Nav=function(){
  var nav=document.getElementById('main-nav');if(!nav)return;
  nav.innerHTML='<i class="v7-pz" aria-hidden="true"></i>'+MU_M.map(function(m){return (m[0]==='parque'?'<hr aria-hidden="true">':'')+'<a class="mu-m" role="button" tabindex="0" onclick="muIr(\''+m[2][0][0]+'\')" onkeydown="if(event.key===\'Enter\')this.click()" data-mu="'+m[0]+'" data-section="'+m[2][0][0]+'">'+muIc(m[0])+'<span><b>'+m[1]+'</b><small></small></span></a>';}).join('')+
    '<a data-section="casa" hidden></a><div class="sidebar-bottom v4-bottom"><button class="v7-ct" onclick="ctAbrir()">'+v3Ic('chat',20)+'Contame</button><button class="v4-me" onclick="v4Menu(event)" aria-label="Ajustes"><span class="t"><b>Euge</b><small><i class="v4-dot" id="v4-dot"></i><span id="v4-sync">Todo guardado</span></small></span>'+v3Ic('mas',18)+'</button></div>';
  var br=document.querySelector('#sidebar .brand');if(br)br.innerHTML='<span class="v7-oso">'+window.HUB_LOGO+'</span><span class="v4-nom">Mi agenda</span><button class="v3-bus" onclick="goSection(\'search\')" aria-label="Buscar">'+v3Ic('busca',18)+'</button>';
  try{buildMainNav();}catch(e){}muDatos();};
var _buildMainNavMU=buildMainNav;buildMainNav=function(){var r=_buildMainNavMU.apply(this,arguments),m=muMundo(muSec());document.querySelectorAll('#main-nav a').forEach(function(a){var on=!!m&&a.getAttribute('data-mu')===m[0];a.classList.toggle('active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
  document.querySelectorAll('#nv-tabbar button[data-s]').forEach(function(b){var s=b.getAttribute('data-s');b.classList.toggle('on',s==='objetivo'?!!m&&m[0]==='bien':s===aSection);if(s==='objetivo')b.setAttribute('onclick',"v7Cerrar();muIr('bien')");});v7Pastilla();return r;};
delete MENU_GRUPOS.bienestar;
// El menú del celular, con los mismos mundos y sus partes a mano.
v7Hoja=function(){
  var sh=document.querySelector('#mas-modal .nv-sheet');if(!sh)return;var d=muResumen(),ch=function(k,t,on){return '<button class="mas-item v3 ch" onclick="v7Cerrar();'+on+'">'+v3Ic(k,18)+t+'</button>';};
  sh.innerHTML='<div class="v7-mh"><span class="v7-oso">'+window.HUB_LOGO+'</span>Mi agenda<button onclick="v7Cerrar()" aria-label="Cerrar el menú">'+v3Ic('cerrar',22)+'</button></div>'+
    MU_M.slice(2).map(function(m){return '<div class="mu-g"><button class="mas-item v3" onclick="v7Cerrar();muIr(\''+m[2][0][0]+'\')">'+muIc(m[0])+'<b>'+m[1]+'</b><em>'+(d[m[0]]||'')+'</em></button>'+(m[2].length>1?'<div class="mu-p">'+m[2].slice(1).map(function(x){return '<button onclick="v7Cerrar();muIr(\''+x[0]+'\')">'+x[1]+'</button>';}).join('')+'</div>':'')+'</div>';}).join('')+
    '<div class="v7-ch">'+ch('busca','Buscar',"goSection('search')")+ch('rep','Repaso semanal','repasoAbrir()')+ch('ar','Áreas y colores','areasEditar()')+ch('tema',localStorage.getItem('hub_theme')==='dark'?'Modo claro':'Modo oscuro','themeToggle()')+ch('sync','Sincronizar','syncTodo()')+'</div>';};
// ── mi plata, todo junto ──
MU_PINTA.plata=function(){
  var h=new Date(),d={};try{v7Plata(h).forEach(function(x){d[x[0]]=x;});}catch(e){}
  var barras=function(){try{if(anioVer!==h.getFullYear())return '';var a=[];for(var i=Math.max(0,h.getMonth()-5);i<=h.getMonth();i++)a.push([i,calcM(i).neto||0]);var mx=Math.max.apply(0,a.map(function(x){return Math.abs(x[1]);}))||1;
    return '<span class="mb">'+a.map(function(x){return '<span class="'+(x[0]===h.getMonth()?'on':'')+(x[1]<0?' ng':'')+'"><i style="height:'+Math.max(4,Math.abs(x[1])/mx*100)+'%"></i><small>'+CAL_MESES[x[0]].slice(0,3).toLowerCase()+'</small></span>';}).join('')+'</span>';}catch(e){return '';}};
  var gastos=function(){try{var g=csLoad().g,l=Object.keys(g).map(function(k){return g[k];}).filter(function(x){return !x.del&&x.monto;}).sort(function(a,b){return (b.fecha||'').localeCompare(a.fecha||'');}).slice(0,4);
    return '<span class="ml">'+(l.length?l.map(function(x){return '<span><em>'+calEsc(x.desc||'Gasto')+'</em><b>'+v3Plata(x.monto)+'</b></span>';}).join(''):'<span><em>Todavía no hay gastos</em></span>')+'</span>';}catch(e){return '';}};
  var pz=function(s,t,x,v,cl){return '<button class="pz '+cl+'" onclick="muIr(\''+s+'\')"><span class="tx"><span>'+t+'</span><b>'+(x?x[4]==='—'?'Abrir':s==='fin'?muPlataTx(x[4]):x[4]:'Abrir')+'</b><small>'+(x?x[6]:'')+'</small></span>'+v+'</button>';};
  mq('#pg').innerHTML=muTop()+'<div class="pt_">'+pz('fin','Finanzas',d.fin,barras(),'fi_n')+pz('casa','Gastos casa',d.casa,gastos(),'ca_s')+'</div>';};
