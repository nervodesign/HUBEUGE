// ═══ SALUD: plan de entrenamiento y alimentación ═══
// El contenido del plan es privado: se carga una vez desde un archivo y queda en hub_plan (nunca en el repositorio).
// hub_plan_log: fecha de inicio, entrenamientos hechos, comidas elegidas y controles.
// hub_plan_curso: entrenamiento a medio hacer; queda solo en este dispositivo.
['hub_plan','hub_plan_log','hub_guias'].forEach(function(k){if(SB_SYNC_KEYS.indexOf(k)<0)SB_SYNC_KEYS.push(k);});
var pl_tab='hoy',pl_dia='',pl_hoja=null,pl_vista='',pl_ult=null,pl_txt=null,pl_obj=null;
var PL_COM=[['des','Desayuno'],['com','Almuerzo'],['mer','Merienda'],['cen','Cena']];
var PL_DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
var PL_MED=[['peso','Peso (kg)'],['cinA','Cintura alta (cm)'],['cinB','Cintura baja (cm)'],['cad','Cadera (cm)'],['pie','Pierna (cm)'],['bra','Brazo (cm)']];
var PL_CTRL=['Inicio','Día 13','Día 28'];

// ── datos ──
function plP(){var t=localStorage.getItem('hub_plan')||'';if(t!==pl_txt){pl_txt=t;try{pl_obj=t?JSON.parse(t):null;}catch(e){pl_obj=null;}if(!pl_obj||pl_obj.tipo!=='plan-salud')pl_obj=null;}return pl_obj;}
function plL(){var l={};try{l=JSON.parse(localStorage.getItem('hub_plan_log')||'{}')||{};}catch(e){}['ses','com','mov','ctrl','cam'].forEach(function(k){if(!l[k]||typeof l[k]!=='object')l[k]={};});return l;}
function plGuardar(l){localStorage.setItem('hub_plan_log',JSON.stringify(l));markUpdated('hub_plan_log');sbSchedulePush();}
function plCargar(f){if(!f)return;f.text().then(function(t){
    var p=null;try{p=JSON.parse(t);}catch(e){}
    if(p&&p.tipo==='guias-salud'&&Array.isArray(p.guias)){plSumarGuias(p.guias);return;}
    if(!p||p.tipo!=='plan-salud'||!Array.isArray(p.dias)||!p.comidas){showToast('Ese archivo no es el del plan');return;}
    localStorage.setItem('hub_plan',JSON.stringify(p));markUpdated('hub_plan');sbSchedulePush();pl_tab='hoy';rObjetivo();showToast('Tu plan ya está en la app');
  }).catch(function(){showToast('No se pudo leer el archivo. Probá de nuevo');});}
function plMas(iso,n){var d=calParse(iso);return calISO(new Date(d.getFullYear(),d.getMonth(),d.getDate()+n));}
function plLunes(iso){return plMas(iso,-((calParse(iso).getDay()+6)%7));}
function plHoy(){return calISO(new Date());}
function plDif(a,b){return Math.round((calParse(b)-calParse(a))/864e5);}
function plSesiones(){var p=plP(),l=plL(),o=[];if(!p||!l.ini)return o;
  p.semanas.forEach(function(s,i){p.dias.forEach(function(d,j){var id=i+'-'+j;o.push({id:id,s:i,d:j,f:l.mov[id]||plMas(l.ini,i*7+j),h:l.ses[id]});});});return o;}
function plSesion(id){return plSesiones().find(function(x){return x.id===id;});}
function plDelDia(iso){return plSesiones().filter(function(x){return x.h?x.h.f===iso:x.f===iso;});}
function plHecho(iso){var s=plL().ses;return Object.keys(s).some(function(k){return s[k]&&s[k].f===iso;});}
function plVal(v,s){return Array.isArray(v)?v[Math.min(s,v.length-1)]:v;}
// Siempre la versión de casa: entrena ahí, con pocas máquinas.
function plEjN(e,l){return e.casa||(l.si&&e.si)||e.n;}
function plRep(e,s,b){if(b&&b.m==='min')return plSeg(b.seg);if(e.seg)return e.seg+' s'+(e.lado?' por lado':'');return plVal(e.r,s)+' '+(e.u||(e.lado?'por lado':'rep.'));}
function plSeg(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function plComida(iso,k){var p=plP(),l=plL(),g=(l.com[iso]||{})[k],n=p.comidas[k].length;
  if(typeof g==='number'&&p.comidas[k][g])return g;
  var d=((plDif(PL_MENU1,iso)%6)+6)%6;return k==='mer'?(plDelDia(iso).length?0:3)+d%3:d%n;}
function plComOk(iso,k){return !!((plL().com[iso]||{}).ok||{})[k];}

// Los menús van en el orden de la guía, uno por día, desde este lunes. Se puede elegir cualquier otro.
var PL_MENU1='2027-01-04';
function plOtro(iso,k){return ((plL().com[iso]||{}).otro||{})[k]||'';}
function plMenu(iso){var i=plComida(iso,'des');return plComida(iso,'com')===i&&plComida(iso,'cen')===i?i+1:0;}

// ── piezas ──
var PL_SVG={x:'<path d="M6 6l12 12M18 6L6 18"/>',chk:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',son:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',mudo:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',play:'<path d="M8 5.5l10.5 6.5L8 18.5z"/>',atr:'<path d="M9 7L4.5 11.5 9 16"/><path d="M5 11.5h9a5 5 0 0 1 0 10h-2" transform="translate(0 -1.5)"/>',chev:'<path d="M9 5l7 7-7 7"/>'};
function plIc(k,z){return '<svg width="'+(z||20)+'" height="'+(z||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PL_SVG[k]+'</svg>';}
function plSegm(ops,act,fn){return '<div class="pl-seg">'+ops.map(function(o){return '<button class="'+(o[0]===act?'on':'')+'" aria-pressed="'+(o[0]===act)+'" onclick="'+fn+'(\''+o[0]+'\')">'+o[1]+'</button>';}).join('')+'</div>';}
function plFoto(c){return '<img src="'+calEsc(c.f)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility=\'hidden\'">';}
function plFila(t,s,on,ext){return '<button class="pl-fila" onclick="'+on+'"><span class="t">'+(s&&ext!=='abajo'?'<small>'+s+'</small>':'')+'<b>'+t+'</b>'+(s&&ext==='abajo'?'<small>'+s+'</small>':'')+'</span>'+plIc('chev',16)+'</button>';}
function plTab(t){pl_tab=t;rObjetivo();var m=document.querySelector('.main');if(m)m.scrollTop=0;window.scrollTo(0,0);}
function plIrDia(iso){pl_dia=iso;rObjetivo();}

// ── pantalla Salud ──
function plSalud(){
  var el=document.getElementById('obj-root');if(!el)return;
  var p=plP(),l=plL(),c='';
  if(!pl_dia||(!el.querySelector('.sa-nav,.sa-sc')&&pl_dia<plHoy()))pl_dia=plHoy();
  if(pl_tab==='prog'){c='<div class="sa-prog"><div><div id="pl-ctrl">'+(p?plControles(p,l):'')+'</div>'+
      '<div class="pl-lt">También en Bienestar</div><div class="pl-card">'+plFila('Mi ciclo','Menstruación, síntomas y próxima fecha','ciAbrir()','abajo')+plFila('Mis metas','Pasos, días de gym y comidas','objAjustes()','abajo')+plFila('Hábitos','Lo que querés sostener cada día',"goSection('habits')",'abajo')+plFila('Turnos y registro','Turnos médicos y comidas que anotaste',"goSection('nutricion')",'abajo')+'</div></div><div id="obj-prog"></div></div>';}
  else if(!p)c='<div class="pl-vacio"><h2>Sumá tu plan</h2><p>Elegí el archivo de tu plan una sola vez. Queda guardado en tus datos privados y lo ves en todos tus dispositivos.</p><label class="pl-btn">Elegir archivo<input type="file" accept=".json,application/json" onchange="plCargar(this.files[0]);this.value=\'\'"></label></div>'+(pl_tab==='hoy'?ciFila():'')+(plLibros().length?plLibrosHTML():'');
  else if(pl_tab==='comer')c=plComer(p,l);
  else if(!l.ini)c=plInicio(p);
  else c=pl_tab==='entrenar'?plEntrenar(p,l):plHoyHTML(p,l);
  var cl=pl_tab+pl_dia,xs=[].map.call(el.querySelectorAll('.pl-car'),function(e){return e.scrollLeft;}),ig=cl===pl_vista;pl_vista=cl;
  el.innerHTML='<div class="pl sa'+(pl_tab==='prog'?'':' ep')+'"><div class="ep-cab"><div class="pl-cab"><h1>Bienestar</h1></div>'+plSegm([['bien','Todo junto'],['gym','Gimnasio'],['comer','Comidas'],['habits','Hábitos']],pl_tab==='comer'?'comer':'gym','muIr')+(pl_tab==='comer'?'':'<div class="mu-su">'+[['hoy','Hoy'],['entrenar','Clases'],['prog','Progreso']].map(function(x){return '<button'+(x[0]===pl_tab?' class="on" aria-current="true"':'')+' onclick="plTab(\''+x[0]+'\')">'+x[1]+'</button>';}).join('')+'</div>')+'</div>'+c+'</div>';
  el.querySelectorAll('.pl-car').forEach(function(e,i){var s=e.querySelector('.on')||e.querySelector('em');e.scrollLeft=ig?xs[i]:s?s.closest('.pl-opc').offsetLeft-e.offsetLeft:0;});
  if(pl_tab==='prog')rObjProgreso();
}
function plInicio(p){
  var a=plLunes(plHoy()),ops=[0,7,14].map(function(n){return plMas(a,n);});
  if(plDif(a,plHoy())>1)ops.shift();
  return '<div class="pl-vacio"><h2>¿Qué lunes empezás?</h2><p>Son '+p.semanas.length+' semanas, de lunes a viernes. Después podés pasar cualquier entrenamiento a otro día.</p><div class="pl-ops">'+
    ops.map(function(d,i){return '<button class="pl-btn'+(i?' g':'')+'" onclick="plEmpezarPlan(\''+d+'\')">'+plFecha(d)+'</button>';}).join('')+'</div></div>';}
function plFecha(iso){var d=calParse(iso);return PL_DIAS[(d.getDay()+6)%7]+' '+d.getDate()+' de '+CAL_MESES[d.getMonth()].toLowerCase();}
function plEmpezarPlan(iso){var l=plL();l.ini=plLunes(iso);plGuardar(l);pl_dia=plHoy();rObjetivo();}
function plCurso(){try{return JSON.parse(localStorage.getItem('hub_plan_curso')||'null');}catch(e){return null;}}
function plSigue(){return plSesiones().find(function(x){return !x.h;});}
function plAvance(){var s=plSesiones(),h=s.filter(function(x){return x.h;}).length;return {h:h,n:s.length,pc:s.length?Math.round(h/s.length*100):0};}
function plAnillo(pc){return '<span class="pl-ani"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/>'+(pc?'<circle class="v" cx="32" cy="32" r="28" stroke-dasharray="'+(175.9*pc/100).toFixed(1)+' 176"/>':'')+'</svg><b>'+pc+'%</b></span>';}
function plTarjeta(p,l){var v=plAvance(),y=plSigue();
  return '<button class="pl-plan" onclick="plTab(\'entrenar\')">'+plAnillo(v.pc)+'<span class="t"><b>'+v.h+' de '+v.n+' clases</b><small>'+(y?'Vas por la semana '+(y.s+1)+', día '+(y.d+1):'Plan completo')+'</small></span>'+plIc('chev',16)+'</button>';}
function plClaseFoto(d){var f=d.foto||{v:d.bl[0].v,x:0,y:0,w:1};return /^[\w-]{11}$/.test(f.v)?'<img src="https://i.ytimg.com/vi/'+f.v+'/oardefault.jpg" alt="" referrerpolicy="no-referrer" onerror="this.style.visibility=\'hidden\'" style="width:'+100/f.w+'%;left:'+(-f.x/f.w*100)+'%;transform:translateY('+(-f.y*100)+'%)">':'';}
// Un paso de "Tu día": t=título, c=aclaración, ver=qué abre, ok=hecho, til=qué hace al tildar (sin til, se marca solo)
function plPaso(o){var ic='<i>'+plIc('chk',14)+'</i>';
  return '<div class="pl-com'+(o.ok?' ok':'')+'"><button class="v" onclick="'+o.ver+'">'+(o.img||'')+'<span class="t"><small>'+o.c+'</small><b>'+o.t+'</b></span></button>'+
    (o.til?'<button class="pl-ck'+(o.ok?' on':'')+'" aria-pressed="'+!!o.ok+'" aria-label="'+o.a+' hecho" onclick="'+o.til+'"><i>'+plIc('chk',14)+'</i></button>':'<span class="pl-ck'+(o.ok?' on':'')+'">'+ic+'</span>')+'</div>';}
// Todo lo que hay para completar un día: sirve para la lista y para contar cuántas van.
function plCosas(p,l,d){
  var ses=plDelDia(d),o=[],ct=!l.ini?-1:d===l.ini?0:d===plMas(l.ini,12)?1:d===plMas(l.ini,26)?2:-1;
  if(ct>=0)o.push({c:'Para comparar tu progreso',t:ct?'Hacer el control':'Anotar tus medidas de inicio',ver:'plControl('+ct+')',ok:!!l.ctrl[ct]});
  var com=PL_COM.map(function(k){var i=plComida(d,k[0]),c=p.comidas[k[0]][i];var ot=plOtro(d,k[0]);return {a:k[1],c:ot?k[1]+', comiste otra cosa':k[1],t:calEsc(ot||c.n),img:plFoto(c),ver:ot?"plComi('"+k[0]+"')":"plReceta('"+k[0]+"',"+i+")",ok:!!ot||plComOk(d,k[0]),til:ot?"plComi('"+k[0]+"')":"plComHecha('"+k[0]+"')"};});
  o.push(com[0]);
  ses.forEach(function(x){var y=p.dias[x.d];o.push({a:'Clase',c:'Clase: '+p.mov.min+' min de movilidad y '+y.bl.length+' circuitos',t:calEsc(y.n),img:'<span class="pl-mini">'+plClaseFoto(y)+'</span>',ver:"plVerSesion('"+x.id+"')",ok:!!x.h,til:"plClaseHecha('"+x.id+"')"});});
  o.push(com[1],com[2],com[3]);
  ses.forEach(function(x){var m=p.semanas[x.s].cam[x.d];if(m)o.push({a:'Caminata',c:'Cuando te quede cómodo',t:'Caminata de '+m+' minutos',ver:'plCaminata()',ok:!!l.cam[d],til:'plCaminata()'});});
  var ps=pasosDe(d),me=objCfg().pasos;
  o.push({c:'Meta: '+fmtN(me),t:ps?fmtN(ps)+' pasos':'Anotar tus pasos',ver:"pasosManual('"+d+"')",ok:ps>=me});
  return o;}
function plDiaCab(tx,n){var f=function(k,t){return n?'<button class="sa-fl'+(k<0?' a':'')+'" aria-label="'+t+'" onclick="plIrDia(\''+plMas(pl_dia,k)+'\')">'+plIc('chev',18)+'</button>':'';};return '<div class="sa-dia'+(n?' sa-nav':'')+'">'+f(-1,'Día anterior')+'<h2>'+(pl_dia===plHoy()?'Hoy, ':'')+(pl_dia===plHoy()?plFecha(pl_dia).toLowerCase():plFecha(pl_dia))+'</h2>'+f(1,'Día siguiente')+'<span>'+tx+'</span>'+(pl_dia===plHoy()?'':'<button class="pl-link" onclick="plIrDia(plHoy())">Volver a hoy</button>')+'</div>';}
function plCaminata(){var l=plL();if(l.cam[pl_dia])delete l.cam[pl_dia];else l.cam[pl_dia]=1;plGuardar(l);rObjetivo();}
function plClaseHecha(id){var l=plL();if(l.ses[id])delete l.ses[id];else l.ses[id]={f:pl_dia<plHoy()?pl_dia:plHoy()};plGuardar(l);rObjetivo();if(l.ses[id])showToast('Clase hecha: vas '+plAvance().h+' de '+plAvance().n);}
function plComo(){var p=plP();plAbrir('<h2 class="g">Cómo funciona</h2><ol class="pl-ol"><li><b>Mirá Hoy.</b> Tenés la clase, las comidas y los pasos del día. Tildá cada cosa cuando la hacés.</li><li><b>Tocá Empezar para entrenar.</b> Ves el video y la app te marca cada ejercicio y cada descanso, con sonido: te avisa en los últimos 5 segundos y cuando termina.</li><li><b>Elegí tus comidas en Comer.</b> Cada día trae un menú de tu guía, con las cantidades. Podés elegir otra comida, cambiar un alimento o anotar qué comiste.</li><li><b>Terminá la clase y avanzás.</b> Sube tu porcentaje y aparece la clase que sigue. Son '+plAvance().n+' en '+p.semanas.length+' semanas.</li><li><b>¿Te adelantaste o estabas probando?</b> Tocá Atrás para volver un paso, o No la hice al final para que la clase quede pendiente.</li><li><b>¿No pudiste un día?</b> Abrí la clase y pasala a otra fecha.</li></ol>');}
// La clase grande: la de ese día o, si es descanso o ya está hecha, la próxima.
function plClaseGrande(p,x,tag,delDia){
  var d=p.dias[x.d],cu=plCurso(),sig=cu&&cu.id===x.id,cam=p.semanas[x.s].cam[x.d],b=function(c,t,f){return '<button class="'+c+'" onclick="'+f+'(\''+x.id+'\')">'+t+'</button>';};
  return '<section class="gy-h"><div class="tx"><small>'+tag+'</small><h2>'+calEsc(d.n)+'</h2><p>'+calEsc(d.d)+(cam?'. Además, '+cam+' minutos de caminata':'')+'</p><p>'+p.mov.min+' min de movilidad · '+d.bl.length+' circuitos</p>'+
    (sig?'<span class="gy-av" role="img" aria-label="Clase empezada"><i style="width:'+Math.round((cu.b+1)/(d.bl.length+1)*100)+'%"></i></span>':'')+
    '<div class="bo">'+b('pl-btn',sig?'Seguir entrenando':x.h?'Repetir':'Empezar','plEmpezar')+'<div>'+b('gh','Ver ejercicios','plVerSesion')+(delDia?b('gh',x.h?'Marcar pendiente':'Ya la hice','plClaseHecha'):'')+(sig?b('gh','Empezar de cero','plDeCero'):'')+'</div></div></div><div class="fo">'+plClaseFoto(d)+'</div></section>';}
function plHoyHTML(p,l){
  var d=pl_dia,ses=plDelDia(d),o=plCosas(p,l,d),sg=plSigue(),x=ses.find(function(y){return !y.h;})||(d>=plHoy()&&sg&&!ses.length?sg:ses[0])||sg,del=ses.indexOf(x)>=0,esHoy=d===plHoy();
  var g=!x?'<section class="gy-h"><div class="tx"><small>Plan completo</small><h2>Terminaste todas las clases</h2></div></section>':
    plClaseGrande(p,x,del?(x.h?'Clase hecha'+(x.h.min?' en '+x.h.min+' minutos':''):esHoy?'Clase de hoy':'Clase de ese día'):(ses.length?'Próxima clase, ':'Descanso. Próxima clase, ')+plFecha(x.f).toLowerCase(),del);
  var esCom=function(y){return PL_COM.some(function(k){return k[1]===y.a;});},com=o.filter(esCom);
  var otros=o.filter(function(y){return !esCom(y)&&!/^Meta: /.test(y.c)&&!(y.a==='Clase'&&del&&y.ver.indexOf("'"+x.id+"'")>=0);}),ps=pasosDe(d),me=objCfg().pasos||10000;
  var S=x?plSesiones().filter(function(y){return y.s===x.s;}):[],prox=plSesiones().filter(function(y){return !y.h&&(!x||y.id!==x.id);}).slice(0,3);
  return plDiaCab(l.ini>plHoy()?'Empezás el '+plFecha(l.ini).toLowerCase():o.filter(function(y){return y.ok;}).length+' de '+o.length+' hechas',1)+'<div class="gy-g">'+g+
    '<section class="cj gy-pl">'+cjCab('obj','Tu plan')+plTarjeta(p,l)+'<div class="gy-s">'+S.map(function(y){var f=calParse(y.h?y.h.f:y.f);return '<button class="'+(y.h?'ok':y.id===x.id?'va':'')+'" aria-label="'+calEsc(p.dias[y.d].n)+(y.h?', hecha':'')+'" onclick="plVerSesion(\''+y.id+'\')"><i>'+(y.h?plIc('chk',14):f.getDate())+'</i><small>'+PL_DIAS[(f.getDay()+6)%7].slice(0,3)+'</small></button>';}).join('')+'</div></section>'+
    '<section class="cj gy-co">'+cjCab('com',esHoy?'Comidas de hoy':'Comidas del día','<button class="cj-l" onclick="plTab(\'comer\')">Ver la semana</button>')+'<div class="gy-cg">'+com.map(function(y){return '<div class="gy-c'+(y.ok?' ok':'')+'"><button class="v" onclick="'+y.ver+'">'+y.img+'<small>'+y.c+'</small><b>'+y.t+'</b></button><button class="pl-ck'+(y.ok?' on':'')+'" aria-pressed="'+!!y.ok+'" aria-label="'+y.a+' hecho" onclick="'+y.til+'"><i>'+plIc('chk',14)+'</i></button></div>';}).join('')+'</div></section>'+
    (prox.length?'<section class="cj gy-pr">'+cjCab('cal','Próximas clases','<button class="cj-l" onclick="plTab(\'entrenar\')">Ver todas</button>')+prox.map(function(y){return '<button class="gy-p" onclick="plVerSesion(\''+y.id+'\')"><span class="pl-mini">'+plClaseFoto(p.dias[y.d])+'</span><span class="t"><b>'+calEsc(p.dias[y.d].n)+'</b><small>'+plFecha(y.f).split(' de ')[0]+' · '+p.dias[y.d].bl.length+' circuitos</small></span>'+plIc('chev',16)+'</button>';}).join('')+'</section>':'')+
    '<div class="gy-la"><section class="cj"><button class="cj-pas" aria-label="Anotar pasos" onclick="pasosManual(\''+d+'\')">'+cjPasos(ps,me)+'</button>'+otros.map(plPaso).join('')+'</section><section class="cj gy-ci">'+ciFila()+plFila('Cómo funciona el plan','','plComo()')+'</section></div></div>';}
// El gym en Hoy, abajo de las tareas: una tarjeta como la de inglés, con la foto del video de la clase.
// Muestra la de hoy; si hoy no toca, la que quedó pendiente; si está todo al día, la próxima.
function plTarjetaHoy(){
  var p=plP(),l=plL();if(!p||!l.ini)return '';
  var h=plHoy(),falta=plSesiones().filter(function(y){return !y.h&&y.f<h;}),hoy=plDelDia(h),ya=0,x=hoy.find(function(y){return !y.h;});
  if(!x){x=hoy.find(function(y){return y.h;});ya=!!x;}if(!x)x=falta[0]||plSigue();if(!x)return '';
  var d=p.dias[x.d],cu=plCurso(),n=falta.length,di=plFecha(x.f).split(' de ')[0].toLowerCase(),deb=n?(n>1?'Te quedan '+n+' pendientes':'Te queda 1 pendiente'):'',sig=cu&&cu.id===x.id;
  var a=ya?'Gym de hoy, hecho':sig?'Gym, lo dejaste empezado':x.f<h?'Gym pendiente del '+di:x.f===h?'Gym de hoy':'Próximo gym, '+di,z=x.f<h?(n>1?deb:d.bl.length+' circuitos'):deb||(ya?(x.h.min?x.h.min+' minutos':''):d.bl.length+' circuitos');
  var ver="pl_tab='hoy';pl_dia=plHoy();goSection('objetivo')";
  return '<div class="en-tj gy-tj'+(ya?' ok':'')+'" onclick="'+ver+'"><div class="fo" aria-hidden="true">'+plClaseFoto(d)+'</div>'+
    '<span class="g"><small>'+(ya?v3Ic('chk',14,2.5):'')+a+'</small><b>'+calEsc(d.n)+'</b>'+(z?'<small>'+z+'</small>':'')+'</span><button class="v3-btn" onclick="event.stopPropagation();'+(ya?ver:"plEmpezar('"+x.id+"')")+'">'+(ya?'Ver':sig?'Seguir':'Empezar')+'</button></div>';}
function plComHecha(k){var l=plL(),d=pl_dia,x=l.com[d]||(l.com[d]={});x.ok=x.ok||{};
  if(x.ok[k])delete x.ok[k];else{x[k]=plComida(d,k);x.ok[k]=1;}
  plGuardar(l);
  plHabCom(d,k,!!x.ok[k]);rObjetivo();}
// Desayuno, almuerzo y cena también cuentan en Hábitos ("3 comidas bien").
function plHabCom(d,k,v){var i=['des','com','cen'].indexOf(k);if(i<0)return;if(!HAB_LOG[d])HAB_LOG[d]={};var a=trkComidas(d).slice();a[i]=v;HAB_LOG[d].trk_com=a;hSave('log',HAB_LOG);}

function plEntrenar(p,l){
  var ss=plSesiones(),v=plAvance(),sg=plSigue();
  return '<div class="sa-dia"><h2>'+v.h+' de '+v.n+' clases hechas</h2><span class="pl-barra"><i style="width:'+v.pc+'%"></i></span></div><div class="ep-gr">'+
    p.semanas.map(function(s,i){var q=ss.filter(function(x){return x.s===i;}),va=sg&&sg.s===i;return '<section class="'+(va?'va':'')+'"><header><span class="ep-n">'+(i+1)+'</span><span class="t"><b>'+calEsc(s.n)+'</b><small>Semana '+(i+1)+' · '+q.filter(function(x){return x.h;}).length+' de '+q.length+' clases</small></span></header><p>'+calEsc(s.d)+'</p>'+q.map(function(x){var f=x.h?x.h.f:x.f,cam=s.cam[x.d];
      return '<button class="pl-fila" onclick="plVerSesion(\''+x.id+'\')"><span class="pl-pto'+(x.h?' on':'')+'">'+(x.h?plIc('chk',14):'')+'</span><span class="t"><b>'+calEsc(p.dias[x.d].n)+'</b><small>'+plFecha(f)+(cam?' · caminata':'')+'</small></span>'+plIc('chev',16)+'</button>';}).join('')+'</section>';}).join('')+
    '</div><div class="pl-card" style="margin-top:24px">'+plGuias(p,true)+'</div><button class="pl-link iz" onclick="plReiniciar()">Cambiar la fecha de inicio</button>';}
function plReiniciar(){var l=plL();plAbrir('<h2>Cambiar la fecha de inicio</h2><p class="pl-p">Lo que ya marcaste como hecho se conserva.</p><label class="pl-cam">Lunes de inicio<input type="date" id="pl-ini" value="'+l.ini+'"></label>',
  '<button class="pl-btn" onclick="var v=document.getElementById(\'pl-ini\').value;if(v){var l=plL();l.mov={};plGuardar(l);plCerrar();plEmpezarPlan(v);}">Guardar</button>');}

// ── Comer: lo que dice la guía para cada día, con qué reemplazarlo y qué comiste si fue otra cosa ──
var pl_cam='';
// "25 g de algo" → ['25 g','algo']. Lo que la guía da sin cantidad queda tal cual.
function plPorc(t){
  var p=(t.match(/^(Para acompañar|Arriba|Dip): (?=[½\d])/)||[])[0]||'',m=t.slice(p.length).match(/^((?:½|\d+)(?: a \d+)?(?: (?:g|ml|cdas?|cdta|cucharadas|porción))?) (?:de )?(.+)$/);
  return m?[m[1],m[2]+(p?{A:', por arriba',D:', para el dip',P:', para acompañar'}[p.charAt(0)]:'')]:['',t];}
// Lo que se sirve: los ingredientes de una receta para varias porciones quedan en Receta.
function plSirve(c){var m=c.i.findIndex(function(t){return /^Masa:/.test(t);});return c.i.map(function(t,j){return [t,j];}).slice(0,m<0?c.i.length:m);}
// Los reemplazos de la guía para un ingrediente, con la cantidad de esa porción: [{d:qué cambia, o:[opciones], v:es una lista}]
function plEq(t){
  var R=plP().reemplazos,chi=R.find(function(r){return /pequeñas/.test(r[0]);}),o=[];
  R.forEach(function(r){
    var m;try{m=new RegExp('(?<![a-záéíóúñ])(?:'+r[1]+')','i').exec(t);}catch(e){}if(!m)return;
    var q=(t.slice(0,m.index).match(/(?:½|\d+)(?: (?:g|ml))?/g)||[]).pop()||'',n=q==='½'?.5:parseFloat(q)||0;
    // La guía separa el yogur en pequeñas cantidades (los aderezos) del yogur como plato.
    if(/^yogur/i.test(r[0])&&n&&n<=50&&chi)r=chi;
    var b=parseFloat(r[0])||0,ops=r[2].map(function(x){
      if(b)return n?x.replace(/\d+/g,function(z){return String(Math.round(z*n/b*10)/10).replace('.',',');}):x;
      if(/sin TACC/.test(x)&&/sin TACC/.test(t))return '';
      return q&&n?x.replace(/^Misma cantidad/,q):x;}).filter(Boolean).map(function(x){return x.replace(/ \+ /g,' y ');});
    if(ops.length&&!o.some(function(z){return z.r===r;}))o.push({r:r,d:(q?q+(/[gl]$/.test(q)?' de ':' '):'')+m[0].toLowerCase(),o:ops,v:/^vegetales/i.test(r[0])});});
  if(o.length===1&&!o[0].v)o[0].d=t.charAt(0).toLowerCase()+t.slice(1);
  return o;}
function plIngs(k,c,d){
  var cam=((plL().com[d]||{}).cam||{})[k]||{};
  return '<ul class="sa-ing">'+plSirve(c).map(function(x){
    var t=x[0],j=x[1],e=plEq(t),h='',uno=e.length===1&&cam[j+'.0'],p=plPorc(uno||t),id=d+k+j,ab=pl_cam===id;
    if(uno)h='<small>En lugar de '+calEsc(e[0].d)+'</small>';else e.forEach(function(z,m){if(cam[j+'.'+m])h+='<small>'+calEsc(cam[j+'.'+m])+', en lugar de '+calEsc(z.d)+'</small>';});
    return '<li><div class="f'+(p[0]?'':' s')+'">'+(p[0]?'<b>'+calEsc(p[0])+'</b>':'')+'<span>'+calEsc(p[1])+h+'</span>'+(e.length?'<button class="pl-link" aria-expanded="'+ab+'" aria-label="Cambiar '+calEsc(t)+'" onclick="pl_cam=\''+(ab?'':id)+'\';rObjetivo()">'+(ab?'Cerrar':'Cambiar')+'</button>':'')+'</div>'+
      (ab?'<div class="eq">'+e.map(function(z,m){var ya=cam[j+'.'+m];return '<small>'+(z.v?'Tu guía dice que pueden ser':'En lugar de '+calEsc(z.d))+'</small>'+z.o.map(function(o,n){return z.v?'<p>'+calEsc(o)+'</p>':'<button class="'+(ya===o?'on':'')+'" aria-pressed="'+(ya===o)+'" onclick="plUsar(\''+k+'\','+j+','+m+','+n+')"><span>'+calEsc(o)+'</span><em>'+(ya===o?'Elegido':'Usar')+'</em></button>';}).join('')+(ya?'<button onclick="plUsar(\''+k+'\','+j+','+m+',-1)"><span>Volver a '+calEsc(z.d)+'</span><em>Volver</em></button>':'');}).join('')+'</div>':'')+'</li>';}).join('')+'</ul>';}
function plUsar(k,j,m,n){
  var l=plL(),d=pl_dia,i=plComida(d,k),x=l.com[d]||(l.com[d]={}),c=x.cam||(x.cam={}),z=c[k]||(c[k]={}),id=j+'.'+m;
  x[k]=i;if(n<0)delete z[id];else z[id]=plEq(plP().comidas[k][i].i[j])[m].o[n];pl_cam='';plGuardar(l);rObjetivo();}
function plSemCom(d){
  var lu=plLunes(d),f=plMas(lu,6),co=function(x){var z=calParse(x);return z.getDate()+' de '+CAL_MESES[z.getMonth()].toLowerCase();};
  return '<div class="sa-sc"><div class="pl-sem"><button aria-label="Semana anterior" onclick="plIrDia(\''+plMas(d,-7)+'\')">'+plIc('chev',18)+'</button><span>'+co(lu)+' al '+co(f)+'</span><button aria-label="Semana siguiente" onclick="plIrDia(\''+plMas(d,7)+'\')">'+plIc('chev',18)+'</button></div><div class="g">'+
    PL_DIAS.map(function(n,i){var x=plMas(lu,i),m=plMenu(x),t=PL_COM.every(function(k){return plComOk(x,k[0])||plOtro(x,k[0]);});
      return '<button class="'+(x===d?'on':'')+(x===plHoy()?' hoy':'')+'"'+(x===d?' aria-current="date"':'')+' aria-label="'+plFecha(x)+', '+(m?'Menú '+m:'elegido por vos')+(t?', completo':'')+'" onclick="plIrDia(\''+x+'\')"><small>'+n.charAt(0)+'</small><b>'+calParse(x).getDate()+'</b><small>'+(t?plIc('chk',14):m?'Menú '+m:'Tuyo')+'</small></button>';}).join('')+'</div></div>';}
function plComer(p,l){
  var d=pl_dia,ent=plDelDia(d).length,m=plMenu(d),n=PL_COM.filter(function(k){return plComOk(d,k[0])||plOtro(d,k[0]);}).length;
  return '<div class="sa-comer">'+plSemCom(d)+plDiaCab(n+' de 4 listas')+'<p class="sa-ayu">'+(m?'Menú '+m+' de tu guía.':'Comidas de tu guía, elegidas por vos.')+' Los pesos son en crudo.</p><div class="sa-cs">'+
    PL_COM.map(function(k){var i=plComida(d,k[0]),c=p.comidas[k[0]][i],ok=plComOk(d,k[0]),ot=plOtro(d,k[0]);
      return '<section class="sa-cm'+(ok||ot?' ok':'')+'"><header><button class="fo" aria-label="Ver receta de '+calEsc(c.n)+'" onclick="plReceta(\''+k[0]+'\','+i+')">'+plFoto(c)+'</button><div class="t"><small>'+k[1]+(k[0]==='mer'?ent?', día de entrenamiento':', día de descanso':'')+'</small><h3>'+calEsc(ot?'Comiste otra cosa':c.n)+'</h3></div>'+
        (ot?'':'<button class="pl-ck'+(ok?' on':'')+'" aria-pressed="'+ok+'" aria-label="'+k[1]+' hecho" onclick="plComHecha(\''+k[0]+'\')"><i>'+plIc('chk',14)+'</i></button>')+'</header>'+
        (ot?'<p class="ot">'+calEsc(ot)+'</p><div class="bo"><button class="pl-link" onclick="plComi(\''+k[0]+'\')">Editar</button></div>':
          plIngs(k[0],c,d)+'<div class="bo"><button class="pl-link" onclick="plOpciones(\''+k[0]+'\')">Elegir otro</button><button class="pl-link" onclick="plReceta(\''+k[0]+'\','+i+',\'pre\')">Receta</button><button class="pl-link" onclick="plComi(\''+k[0]+'\')">Comí otra cosa</button></div>')+'</section>';}).join('')+
    '</div><div class="sa-guias"><h3>Para consultar</h3><div class="pl-card">'+plFila('Equivalencias','',"plReemplazos()")+plFila('Comidas de la semana','',"plSemanaCom()")+plGuias(p,false)+'</div>'+plLibrosHTML()+'</div></div>';}
function plComi(k){
  var ot=plOtro(pl_dia,k),no=PL_COM.find(function(x){return x[0]===k;})[1];
  plAbrir('<h2 class="g">'+no+'</h2><p class="pl-p">Tu guía decía: '+calEsc(plP().comidas[k][plComida(pl_dia,k)].n)+'.</p><label class="pl-cam sa-an">¿Qué comiste?<textarea id="pl-otro" rows="3" maxlength="300">'+calEsc(ot)+'</textarea></label>'+(ot?'<button class="pl-link" onclick="plComiOk(\''+k+'\',1)">Volver a la comida de la guía</button>':''),
    '<button class="pl-btn" onclick="plComiOk(\''+k+'\')">Guardar</button>');}
function plComiOk(k,no){
  var t=no?'':document.getElementById('pl-otro').value.trim(),l=plL(),d=pl_dia,i=plComida(d,k),x=l.com[d]||(l.com[d]={});if(!no&&!t){showToast('Escribí qué comiste');return;}
  x.otro=x.otro||{};if(t){x[k]=i;x.otro[k]=t;if(x.ok&&x.ok[k]){delete x.ok[k];plHabCom(d,k,false);}}else delete x.otro[k];
  plGuardar(l);plCerrar();rObjetivo();showToast(t?'Anotado':'Volviste a la guía');}
// Las 6 opciones de la guía para cada comida. La merienda, según la guía, depende de si ese día se entrena.
function plOpciones(k){
  var p=plP(),ent=plDelDia(pl_dia).length,act=plComida(pl_dia,k);
  plAbrir('<h2 class="g">'+(k==='com'?'Almuerzos':k==='des'?'Desayunos':k==='mer'?'Meriendas':'Cenas')+' de tu guía</h2><p class="pl-p">'+(k==='mer'?(ent?'Las 3 para un día de entrenamiento.':'Las 3 para un día de descanso.'):'Elegí cualquiera de las 6.')+' Tocá la foto para ver la receta.</p><div class="sa-ops">'+
    p.comidas[k].map(function(c,i){if(k==='mer'&&(i<3)!==!!ent&&i!==act)return '';
      return '<div class="sa-op'+(i===act?' on':'')+'"><button class="v" aria-label="Ver receta de '+calEsc(c.n)+'" onclick="plReceta(\''+k+'\','+i+')">'+plFoto(c)+'</button><div class="t"><b>'+calEsc(c.n)+'</b><small>'+calEsc(plSirve(c).map(function(x){return x[0].charAt(0).toLowerCase()+x[0].slice(1);}).join(', '))+'</small></div><button class="pl-link e" aria-pressed="'+(i===act)+'" aria-label="Elegir '+calEsc(c.n)+'" onclick="plElegir(\''+k+'\','+i+')">'+(i===act?'Elegido':'Elegir')+'</button></div>';}).join('')+'</div>');pl_ult=['plOpciones',k];}
function plGuias(p,ent){return p.guia.map(function(g,i){return /entrenar/i.test(g.t)===ent?plFila(calEsc(g.t),'','plGuia('+i+')'):'';}).join('');}
function plSemanaCom(){var p=plP(),lu=plLunes(pl_dia),l=plL();plAbrir('<h2 class="g">Comidas de la semana</h2><p class="pl-p">Tocá un día para cambiar sus comidas.</p>'+PL_DIAS.map(function(x,i){var f=plMas(lu,i),e=l.com[f]||{};
  return '<button class="pl-dcom" onclick="plCerrar();plIrDia(\''+f+'\')"><b>'+plFecha(f)+(f===plHoy()?' · hoy':'')+'</b>'+PL_COM.map(function(k){return '<span><small>'+k[1]+'</small><span>'+calEsc(plOtro(f,k[0])||p.comidas[k[0]][plComida(f,k[0])].n)+'</span></span>';}).join('')+'</button>';}).join(''));}

// ── guías extra: se suman desde un archivo privado; si se vuelve a cargar una, se actualiza ──
function plLibros(){try{var a=JSON.parse(localStorage.getItem('hub_guias')||'[]');return Array.isArray(a)?a:[];}catch(e){return [];}}
function plSumarGuias(ns){
  ns=ns.filter(function(g){return g&&g.id&&g.t&&Array.isArray(g.guia);});if(!ns.length){showToast('Ese archivo no tiene guías');return;}
  var a=plLibros();ns.forEach(function(g){var i=a.findIndex(function(x){return x.id===g.id;});if(i<0)a.push(g);else a[i]=g;});
  localStorage.setItem('hub_guias',JSON.stringify(a));markUpdated('hub_guias');sbSchedulePush();pl_tab='comer';rObjetivo();showToast(ns.length>1?'Tus guías ya están en la app':'Tu guía ya está en la app');}
function plLibrosHTML(){var a=plLibros();return '<div class="pl-lt" style="margin-top:32px"><span>Tus guías</span></div>'+(a.length?'<div class="pl-card">'+a.map(function(g,i){return plFila(calEsc(g.t),'','plLibro('+i+')');}).join('')+'</div>':'')+
  '<label class="pl-link pl-sumar">Sumar guías desde un archivo<input type="file" accept=".json,application/json" onchange="plCargar(this.files[0]);this.value=\'\'"></label>';}
function plLibro(i){var b=plLibros()[i];plAbrir('<h2 class="g">'+calEsc(b.t)+'</h2><div class="pl-card" style="margin-top:16px">'+b.guia.map(function(g,j){return plFila(calEsc(g.t),'','plTema('+i+','+j+')');}).join('')+'</div>');plArriba();pl_ult=['plLibro',i];}
function plTema(i,j){var g=plLibros()[i].guia[j];
  plAbrir('<h2 class="g">'+calEsc(g.t)+'</h2>'+(g.p?'<ol class="pl-ol">'+g.l.map(function(x){return '<li>'+calEsc(x)+'</li>';}).join('')+'</ol>':'<ul class="pl-ul">'+(g.l||[]).map(function(x){return '<li><span class="pl-ing">'+calEsc(x)+'</span></li>';}).join('')+
    (g.r||[]).map(function(x){return '<li><button class="pl-ing" aria-expanded="false" onclick="this.setAttribute(\'aria-expanded\',this.parentNode.classList.toggle(\'ab\'))"><span>'+calEsc(x[0])+'</span>'+plIc('chev',16)+'</button><div class="pl-re">'+x[1].map(function(o){return '<span>'+calEsc(o)+'</span>';}).join('')+'</div></li>';}).join('')+'</ul>'),
    '<button class="pl-btn g" onclick="plLibro('+i+')">Volver a la guía</button>');plArriba();pl_ult=['plTema',i,j];}
function plArriba(){var e=document.querySelector('#pl-hoja .pl-in');if(e)e.scrollTop=0;}

// ── hojas (ventanas) ──
function plCapa(id){var e=document.getElementById(id);if(!e){e=document.createElement('div');e.id=id;e.className='pl-capa';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');document.body.appendChild(e);}return e;}
function plAbrir(h,pie,img){pl_ult=null;var e=plCapa('pl-hoja'),ya=e.classList.contains('on'),y=0;if(ya)y=e.querySelector('.pl-in').scrollTop;else pl_foco=document.activeElement;
  e.innerHTML='<div class="pl-caja"><div class="pl-in">'+(img||'')+'<button class="pl-x'+(img?' f':'')+'" aria-label="Cerrar" onclick="plCerrar()">'+plIc('x',22)+'</button><div class="pl-cu">'+h+'</div></div>'+(pie?'<div class="pl-pie">'+pie+'</div>':'')+'</div>';
  e.onclick=function(v){if(v.target===e)plCerrar();};e.classList.add('on');if(ya)e.querySelector('.pl-in').scrollTop=y;else e.querySelector('.pl-x').focus({preventScroll:true});}
var pl_foco=null;
function plCerrar(){pl_ult=null;var e=document.getElementById('pl-hoja');if(e){e.classList.remove('on');e.innerHTML='';}try{pl_foco.focus({preventScroll:true});}catch(x){}}
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var h=document.getElementById('pl-hoja');if(h&&h.classList.contains('on'))plCerrar();else if(pl_e)plSalir();});
var pl_rv='ing';
function plReceta(k,i,v){
  var c=plP().comidas[k][i];pl_rv=v||'ing';var act=plComida(pl_dia,k)===i;
  var ing=c.i.map(function(t,j){var r=plEq(t);return '<li>'+(r.length?'<button class="pl-ing" aria-expanded="false" onclick="this.setAttribute(\'aria-expanded\',this.parentNode.classList.toggle(\'ab\'))"><span>'+calEsc(t)+'</span><em>Cambiar</em></button><div class="pl-re">'+r.map(function(x){return '<b>'+(x.v?'Pueden ser:':'En lugar de '+calEsc(x.d)+':')+'</b>'+x.o.map(function(o){return '<span>'+calEsc(o)+'</span>';}).join('');}).join('')+'</div>':'<span class="pl-ing">'+calEsc(t)+'</span>')+'</li>';}).join('');
  plAbrir('<h2 class="g">'+calEsc(c.n)+'</h2>'+(c.nota?'<p class="pl-p">'+calEsc(c.nota)+'</p>':'')+
    (c.p?plSegm([['ing','Ingredientes'],['pre','Preparación']],pl_rv,'void'):'')+
    (pl_rv==='pre'?'<ol class="pl-ol">'+c.p.map(function(x){return '<li>'+calEsc(x)+'</li>';}).join('')+'</ol>':'<ul class="pl-ul">'+ing+'</ul>'),
    act?'<button class="pl-btn g" onclick="plCerrar()">Ya está elegida</button>':'<button class="pl-btn" onclick="plElegir(\''+k+'\','+i+')">Elegir para '+(pl_dia===plHoy()?'hoy':'ese día')+'</button>','<div class="pl-img">'+plFoto(c)+'</div>');
  document.querySelectorAll('#pl-hoja .pl-seg button').forEach(function(b,n){b.onclick=function(){plReceta(k,i,n?'pre':'ing');};});pl_ult=['plReceta',k,i,pl_rv];}
function plElegir(k,i){var l=plL(),x=l.com[pl_dia]||(l.com[pl_dia]={});x[k]=i;if(x.cam)delete x.cam[k];if(x.otro)delete x.otro[k];plGuardar(l);plCerrar();rObjetivo();showToast('Elegida para '+(pl_dia===plHoy()?'hoy':'el '+plFecha(pl_dia).toLowerCase()));}
function plReemplazos(){plAbrir('<h2 class="g">Equivalencias</h2><p class="pl-p">Los '+plP().reemplazos.length+' reemplazos de tu guía. Si algo no está, la guía no le da reemplazo.</p><label class="pl-cam sa-an"><span class="sr">Buscar un alimento</span><input type="search" id="pl-eqb" placeholder="Buscar un alimento" oninput="plEqPinta(this.value)"></label><div id="pl-eqs"></div>');plEqPinta('');}
function plEqPinta(q){var z=function(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');},b=z(q.trim()),a=plP().reemplazos.filter(function(r){return !b||z(r[0]+' '+r[2].join(' ')).indexOf(b)>=0||new RegExp(r[1],'i').test(q);}).sort(function(x,y){return b?(z(y[0]).indexOf(b)>=0)-(z(x[0]).indexOf(b)>=0):0;});
  document.getElementById('pl-eqs').innerHTML=a.length?'<ul class="pl-ul">'+a.map(function(r){return '<li class="ab"><b class="pl-ing">'+calEsc(r[0])+'</b><div class="pl-re">'+r[2].map(function(o){return '<span>'+calEsc(o)+'</span>';}).join('')+'</div></li>';}).join('')+'</ul>':'<p class="pl-p">Tu guía no da un reemplazo para eso. Podés elegir otra de sus comidas.</p>';}
function plGuia(i){var g=plP().guia[i];plAbrir('<h2 class="g">'+calEsc(g.t)+'</h2>'+(g.v?'<div class="pl-vid suelto">'+plVideo(g.v)+'</div>':'')+'<ul class="pl-ul">'+(g.l||[]).map(function(x){return '<li><span class="pl-ing">'+calEsc(x)+'</span></li>';}).join('')+(g.r||[]).map(function(x){return '<li class="ab"><b class="pl-ing">'+calEsc(x[0])+'</b><div class="pl-re"><span>'+calEsc(x[1])+'</span></div></li>';}).join('')+'</ul>');pl_ult=['plGuia',i];}
function plVerSesion(id){
  var p=plP(),l=plL(),x=plSesion(id),d=p.dias[x.d],cu=plCurso();
  plAbrir('<h2 class="g">'+calEsc(d.n)+'</h2><p class="pl-p">Semana '+(x.s+1)+' · '+calEsc(d.d)+'</p>'+
    '<div class="pl-lt" style="margin-top:24px"><span>Movilidad</span><span>'+p.mov.min+' minutos</span></div>'+plMira(p.mov.v[0],'Ver video')+
    d.bl.map(function(b,i){var s=b.m==='amrap'?plVal(b.min,x.s)+' minutos':plVal(b.s,x.s)+' series';return '<div class="pl-lt" style="margin-top:24px"><span>Circuito '+(i+1)+'</span><span>'+s+'</span></div><div class="pl-card">'+plMira(b.v,'Ver video')+plEjs(b,x.s,l,i)+'</div>';}).join('')+
    '<details class="pl-mas"'+(pl_mas?' open':'')+' ontoggle="pl_mas=this.open"><summary>Impacto y sonido'+plIc('chev',18)+'</summary>'+plSegm([['con','Con impacto'],['sin','Sin impacto']],l.si?'sin':'con','plImpacto')+plSegm([['mus','Con mi música'],['si','Suena siempre']],plConMus()?'mus':'si','plMusica')+'<p class="pl-nota">'+(plConMus()?'Se mezcla con Spotify, pero con el iPhone en silencio no se escucha.':'Suena aunque el iPhone esté en silencio. Puede pausar la música de otra app.')+'</p><button class="pl-link" onclick="plProbar()">Probar sonido</button></details>'+
    (x.h?'':'<label class="pl-cam" style="margin-top:24px">Hacerlo otro día<input type="date" value="'+x.f+'" onchange="plMover(\''+id+'\',this.value)"></label>'),
    x.h?'<button class="pl-btn g" onclick="plDeshacer(\''+id+'\')">Marcar como pendiente</button><button class="pl-btn" onclick="plEmpezar(\''+id+'\')">Repetir</button>':(cu&&cu.id===id?'<button class="pl-btn g" onclick="plDeCero(\''+id+'\')">Empezar de cero</button>':'')+'<button class="pl-btn" onclick="plEmpezar(\''+id+'\')">'+(cu&&cu.id===id?'Seguir entrenando':'Empezar')+'</button>');
  pl_hoja=id;pl_ult=['plVerSesion',id];}
var pl_mas=false;
// el video original, en el lugar: se toca la foto y arranca
function plMira(v,tx){return /^[\w-]{11}$/.test(v)?'<div class="pl-mira"><button onclick="plMirar(this,\''+v+'\')"><span class="im"><img src="https://i.ytimg.com/vi/'+v+'/oardefault.jpg" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'"></span><b>'+tx+'</b>'+plIc('play',20)+'</button></div>':'';}
function plMirar(e,v){document.querySelectorAll('#pl-hoja .pl-mira .pl-vid').forEach(function(x){x.remove();});var c=e.parentNode,ab=c.classList.contains('ab');document.querySelectorAll('#pl-hoja .pl-mira.ab').forEach(function(x){x.classList.remove('ab');x.querySelector('b').textContent='Ver video';});if(ab)return;c.classList.add('ab');e.querySelector('b').textContent='Cerrar video';c.insertAdjacentHTML('beforeend','<div class="pl-vid suelto"></div>');plPoner(c.querySelector('.pl-vid'),v);}
function plEjs(b,s,l,i){return b.e.map(function(e,j){return '<div class="pl-ej"><small>'+(i+1)+String.fromCharCode(65+j)+'</small><b>'+calEsc(plEjN(e,l))+'</b><em>'+plRep(e,s,b)+'</em></div>';}).join('');}
function plImpacto(v){var l=plL();l.si=v==='sin'?1:0;plGuardar(l);plVerSesion(pl_hoja);}
function plMover(id,v){if(!v)return;var l=plL();l.mov[id]=v;plGuardar(l);rObjetivo();showToast('Pasado al '+plFecha(v).toLowerCase());}
function plDeshacer(id){var l=plL();delete l.ses[id];plGuardar(l);plCerrar();rObjetivo();}

// ── controles ──
function plControles(p,l){
  return '<div class="pl-lt"><span>Controles del plan</span></div><div class="pl-card pl-tabla"><table><thead><tr><th></th>'+PL_CTRL.map(function(c,i){return '<th><button onclick="plControl('+i+')">'+c+'<em>'+(l.ctrl[i]?'Editar':'Anotar')+'</em></button></th>';}).join('')+'</tr></thead><tbody>'+
    PL_MED.map(function(m){return '<tr><th>'+m[1]+'</th>'+PL_CTRL.map(function(c,i){var v=(l.ctrl[i]||{})[m[0]];return '<td>'+(v?Number(v).toLocaleString('es-AR'):'–')+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>'+
    '<button class="pl-link" onclick="plGuia('+Math.max(0,p.guia.findIndex(function(g){return g.v;}))+')">Ver cómo medirte</button>';}
function plControl(i){var v=plL().ctrl[i]||{};plAbrir('<h2 class="g">'+PL_CTRL[i]+'</h2><p class="pl-p">Completá lo que quieras. El peso es opcional.</p>'+PL_MED.map(function(m){return '<label class="pl-cam">'+m[1]+'<input inputmode="decimal" id="pl-m-'+m[0]+'" value="'+(v[m[0]]?String(v[m[0]]).replace('.',','):'')+'"></label>';}).join(''),'<button class="pl-btn" onclick="plControlOk('+i+')">Guardar</button>');}
function plControlOk(i){var l=plL(),o={f:(l.ctrl[i]||{}).f||plHoy()},mal=false;
  PL_MED.forEach(function(m){var t=document.getElementById('pl-m-'+m[0]).value.trim().replace(',','.');if(!t)return;var n=Number(t);if(!(n>0&&n<400))mal=true;else o[m[0]]=n;});
  if(mal){showToast('Revisá los números: hay uno que no parece correcto');return;}
  if(Object.keys(o).length>1)l.ctrl[i]=o;else delete l.ctrl[i];plGuardar(l);
  if(o.peso){var p=pesoLoad();p[o.f]=Object.assign({},p[o.f]||{},{peso:o.peso});pesoStore(p);}
  plCerrar();rObjetivo();showToast('Guardado');}

// ═══ ENTRENAMIENTO GUIADO ═══
// pl_e: {id, b: circuito (-1 = movilidad), serie, hechos, fase: 'hacer'|'descanso'|'fin', t: reloj, vueltas, ini}
// t: {k, dur, fin (hora en que termina), queda (segundos, solo en pausa)}
var pl_e=null,pl_int=null,pl_ac=null,pl_osc=[],pl_lock=null,pl_vact='',pl_paso='',pl_ls=false;
function plVideo(id){return /^[\w-]{11}$/.test(id)?'<iframe title="Video del ejercicio" src="https://www.youtube.com/embed/'+id+'?autoplay=1&mute=1&loop=1&playlist='+id+'&playsinline=1&rel=0&controls=0&enablejsapi=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>':'';}
// Mientras el video carga se ve su foto. Se va cuando el video arranca (o a los 6 segundos, por si hay que tocarlo para que empiece).
function plPoner(c,v){c.innerHTML=v?plVideo(v)+'<img class="pl-tapa" src="https://i.ytimg.com/vi/'+calEsc(v)+'/oardefault.jpg" alt="" onerror="this.remove()">':'';var f=c.querySelector('iframe'),n=0;if(!f)return;
  var h=setInterval(function(){var t=c.querySelector('.pl-tapa');if(!f.isConnected||!t){clearInterval(h);return;}if(n++>24){clearInterval(h);plDestapar(c);return;}try{f.contentWindow.postMessage('{"event":"listening","id":1}','https://www.youtube.com');}catch(e){}},250);}
function plDestapar(c){var t=c.querySelector('.pl-tapa');if(t){t.classList.add('va');setTimeout(function(){t.remove();if(c._z)plZoom(c._z);},400);}}
function plTapar(c,v){if(!c.querySelector('.pl-tapa')&&v)c.insertAdjacentHTML('beforeend','<img class="pl-tapa" src="https://i.ytimg.com/vi/'+calEsc(v)+'/oardefault.jpg" alt="" onerror="this.remove()">');}
// El reproductor avisa cómo va: al llegar al final se lo vuelve al principio sin recargar, y si se queda cargando se muestra la foto.
window.addEventListener('message',function(e){if(e.origin!=='https://www.youtube.com'||typeof e.data!=='string')return;try{var i=JSON.parse(e.data).info;if(!i||typeof i!=='object')return;
  document.querySelectorAll('.pl-vid iframe').forEach(function(f){if(f.contentWindow!==e.source)return;var c=f.parentNode,y=f._yt||(f._yt={});if(i.playerState!=null)y.e=i.playerState;if(i.duration)y.d=i.duration;
    if(i.currentTime>0.1&&(y.e===1||y.e==null)){var pri=!y.ya;y.ya=1;plDestapar(c);if(pri&&c._z)plZoom(c._z);}else if(y.ya&&(y.e===3||y.e===-1||y.e===0))plTapar(c,(f.src.match(/embed\/([\w-]{11})/)||[])[1]);
    if(y.d>3&&y.d-i.currentTime<0.7)f.contentWindow.postMessage('{"event":"command","func":"seekTo","args":[0,true]}','https://www.youtube.com');});}catch(x){}});
function plB(){return pl_e.b<0?null:plP().dias[pl_e.d].bl[pl_e.b];}
function plSeries(b){return b.m==='amrap'?1:plVal(b.s,pl_e.s);}
function plEmpezar(id){
  var x=plSesion(id),c=plCurso();if(!x)return;plAudio();plCerrar();
  if(c&&c.id===id&&plP().dias[x.d].bl[Math.max(0,c.b)]){pl_e=c;
    // si la app se cerró a mitad de un circuito por tiempo, se arranca esa vuelta de nuevo
    if(c.t&&c.t.queda==null&&c.t.fin<Date.now()&&/min|amrap/.test(c.t.k)){c.t=null;c.ej=0;}}
  else pl_e={id:id,s:x.s,d:x.d,b:-1,serie:1,hechos:[],ej:0,fase:'hacer',t:null,vueltas:0,ini:Date.now(),act:0};
  pl_vact='';pl_e.gr=false;var o=plCapa('pl-ent');
  // las fotos de los videos de hoy se traen de una, para que no haya pantallas negras
  plP().mov.v.concat(plP().dias[pl_e.d].bl.map(function(b){return b.v;})).forEach(function(v){if(v)new Image().src='https://i.ytimg.com/vi/'+v+'/oardefault.jpg';});
  o.innerHTML='<div class="pl-e"><header id="pl-e-top"></header><div class="pl-e-c" id="pl-e-c"><div class="pl-esc"><img class="pl-fondo" id="pl-fondo" alt=""><div id="pl-e-lat"></div><div class="pl-vid" id="pl-vid"></div></div><div class="pl-baj"><div id="pl-e-des"></div><div id="pl-e-lis"></div></div></div><footer class="pl-pie" id="pl-e-pie"></footer></div>';
  o.classList.add('on');clearInterval(pl_int);pl_int=setInterval(plTic,200);plDespierta();plPinta();}
function plSalir(){if(!pl_e)return;if(pl_e.fase!=='fin'){if(pl_e.t&&pl_e.t.queda==null)plPausa(true);plAnotar();}
  clearInterval(pl_int);plCallar();plPisoFin();try{pl_lock&&pl_lock.release();}catch(e){}pl_lock=null;pl_e=null;var o=plCapa('pl-ent');o.classList.remove('on');o.innerHTML='';rObjetivo();}
// ── volver atrás ──
// Se recuerda cada paso (circuito, serie y ejercicios hechos) para poder retroceder de a uno. Los descansos no cuentan como paso.
function plFoto0(){return {b:pl_e.b,serie:pl_e.serie,hechos:pl_e.hechos.slice(),ej:pl_e.ej};}
function plRastro(){var k=[pl_e.b,pl_e.serie,pl_e.hechos.join('-'),pl_e.ej,pl_e.fase].join();if(k===pl_e.k)return;
  if(!pl_e.pasos)pl_e.pasos=[];if(pl_e.ant)pl_e.pasos.push(pl_e.ant);if(pl_e.pasos.length>200)pl_e.pasos.shift();
  pl_e.k=k;pl_e.ant=pl_e.fase==='hacer'?plFoto0():null;}
function plDesmarcar(){var l=plL();if(pl_e.antes)l.ses[pl_e.id]=pl_e.antes;else delete l.ses[pl_e.id];plGuardar(l);}
function plAtras(){var x=pl_e&&pl_e.pasos&&pl_e.pasos.pop();if(!x)return;plCallar();if(pl_e.fase==='fin')plDesmarcar();
  Object.assign(pl_e,x,{t:null,fase:'hacer',ant:null});plRastro();plAnotar();plPinta();}
function plNoLaHice(){plDesmarcar();plSalir();showToast('Listo, la clase quedó como estaba');}
function plDeCero(id){localStorage.removeItem('hub_plan_curso');plEmpezar(id);}
function plAnotar(){if(pl_e)plRastro();if(pl_e&&pl_e.fase!=='fin')localStorage.setItem('hub_plan_curso',JSON.stringify(pl_e));}
function plDespierta(){try{if(navigator.wakeLock&&!pl_lock)navigator.wakeLock.request('screen').then(function(w){if(!pl_e){w.release();return;}pl_lock=w;w.addEventListener('release',function(){pl_lock=null;});}).catch(function(){});}catch(e){}}

// ── sonido ──
// Sin elegir nada, los avisos conviven con Spotify. 'fuerte' es "Suena siempre".
function plConMus(){return plL().aviso!=='fuerte';}
function plAudio(){try{navigator.audioSession.type=plConMus()?'transient':'playback';}catch(e){}try{if(!pl_ac){var A=window.AudioContext||window.webkitAudioContext;pl_ac=new A();pl_ac.onstatechange=function(){if(pl_ac.state==='running')plSonar();};}
  // 'playback' suena aunque el iPhone esté en silencio; 'transient' convive con la música de otra app, pero respeta el silencio
  plPiso();
  if(pl_ac.state!=='running')pl_ac.resume().then(plSonar).catch(function(){});}catch(e){}}
// En "Suena siempre" se sostiene un audio mudo durante el entrenamiento: así el iPhone en silencio no calla los avisos.
var pl_piso=null;
function plPiso(){if(!pl_e||plConMus()||plL().mudo){plPisoFin();return;}try{if(!pl_piso){var n=8000,c=function(x){return String.fromCharCode(x&255,x>>8&255,x>>16&255,x>>24&255);};
    pl_piso=new Audio('data:audio/wav;base64,'+btoa('RIFF'+c(36+n)+'WAVEfmt '+c(16)+'\x01\x00\x01\x00'+c(8000)+c(8000)+'\x01\x00\x08\x00data'+c(n)+Array(n+1).join('\x80')));pl_piso.loop=true;pl_piso.setAttribute('playsinline','');}
  if(pl_piso.paused){var p=pl_piso.play();if(p&&p.catch)p.catch(function(){});}}catch(e){}}
function plPisoFin(){try{if(pl_piso)pl_piso.pause();}catch(e){}}
function plBip(cu,hz,du){var o=pl_ac.createOscillator(),g=pl_ac.createGain();o.type='triangle';o.frequency.value=hz;g.gain.setValueAtTime(0.0001,cu);g.gain.exponentialRampToValueAtTime(0.9,cu+0.015);g.gain.setValueAtTime(0.9,cu+du*0.6);g.gain.exponentialRampToValueAtTime(0.0001,cu+du);o.connect(g);g.connect(pl_ac.destination);o.start(cu);o.stop(cu+du+0.03);pl_osc.push(o);}
// Reloj de crossfit (lo eligió la dueña): dos ondas casi iguales, de ataque seco y corte limpio.
// El compresor y la curva le dan fuerza sin que sature, para que se oiga con música en el gimnasio.
var pl_sal=null;
function plSalida(){if(pl_sal&&pl_sal.context===pl_ac)return pl_sal;var e=pl_ac.createGain(),c=pl_ac.createDynamicsCompressor(),g=pl_ac.createGain(),w=pl_ac.createWaveShaper(),k=new Float32Array(1025);
  for(var i=0;i<1025;i++)k[i]=Math.tanh((i-512)/512*3)*0.95;c.threshold.value=-26;c.ratio.value=8;c.attack.value=0.002;c.release.value=0.12;g.gain.value=0.65;w.curve=k;e.connect(c);c.connect(g);g.connect(w);w.connect(pl_ac.destination);return pl_sal=e;}
function plTono(cu,hz,du,v){var f=pl_ac.createBiquadFilter(),g=pl_ac.createGain();f.type='lowpass';f.frequency.value=3800;g.gain.setValueAtTime(0.0001,cu);g.gain.exponentialRampToValueAtTime(v,cu+0.008);g.gain.setValueAtTime(v,cu+du-0.03);g.gain.exponentialRampToValueAtTime(0.0001,cu+du);f.connect(g);g.connect(plSalida());
  [hz,hz+2.5].forEach(function(h){var o=pl_ac.createOscillator();o.type='square';o.frequency.value=h;o.connect(f);o.start(cu);o.stop(cu+du+0.02);pl_osc.push(o);});}
// i = segundos que faltan: los dos primeros son más graves y cortos
function plAviso(cu,i){if(i>3)plTono(cu,660,0.1,0.4);else plTono(cu,880,0.22,0.5);}
function plCallar(){pl_osc.forEach(function(o){try{o.stop();}catch(e){}});pl_osc=[];}
// Programa los pitidos en el reloj del audio: así salen a tiempo aunque la pantalla esté ocupada.
// Cinco avisos (los últimos tres, más agudos) y un final largo.
var pl_pro=null;
function plSonar(){plCallar();pl_pro=null;if(!pl_ac||pl_ac.state!=='running'||!pl_e||!pl_e.t||pl_e.t.queda!=null||plL().mudo)return;
  var q=plQueda(),n=pl_ac.currentTime;if(q<=0)return;[5,4,3,2,1].forEach(function(i){if(q>i-0.05)plAviso(n+Math.max(0,q-i),i);});plFinal(n+q);pl_pro={n:n,q:q};}
function plLogro(){try{if(typeof enFiesta==='function')setTimeout(function(){enFiesta(70);},250);if(pl_ac&&pl_ac.state==='running'&&!plL().mudo){var n=pl_ac.currentTime+0.05;[784,988,1175,1568].forEach(function(z,i){plBip(n+i*0.14,z,i===3?0.7:0.16);});}}catch(e){}}
function plFinal(cu){plTono(cu,1175,1.1,0.55);}
// Un video, una llamada o la pantalla apagada pueden dormir el audio: se despierta y se vuelve a poner en hora.
// Si el audio dice que anda pero su reloj quedó clavado, se lo reinicia.
var pl_late={c:-1,t:0};
function plCuidar(){if(!pl_ac||plL().mudo)return;
  if(pl_ac.state==='running'){if(pl_ac.currentTime!==pl_late.c)pl_late={c:pl_ac.currentTime,t:Date.now()};else if(Date.now()-pl_late.t>1200){pl_late.t=Date.now();pl_ac.suspend().then(function(){return pl_ac.resume();}).then(plSonar).catch(function(){});return;}}
if(pl_ac.state!=='running'){if(Date.now()-(plCuidar.u||0)>900){plCuidar.u=Date.now();plAudio();}return;}
  if(!pl_pro||Math.abs(pl_pro.q-(pl_ac.currentTime-pl_pro.n)-plQueda())>0.25)plSonar();}
function plProbar(){plAudio();var f=function(){if(pl_ac&&pl_ac.state==='running'){var n=pl_ac.currentTime+0.05;[5,4,3,2,1].forEach(function(i){plAviso(n+(5-i)*0.5,i);});plFinal(n+2.5);}};if(pl_ac&&pl_ac.state==='running')f();else if(pl_ac)pl_ac.resume().then(f).catch(function(){});}
function plMusica(k){var l=plL();l.aviso=k==='mus'?'':'fuerte';plGuardar(l);plProbar();plVerSesion(pl_hoja);}
function plMudo(){var l=plL();l.mudo=l.mudo?0:1;plGuardar(l);if(l.mudo){plCallar();plPisoFin();}else{plAudio();if(pl_ac&&pl_ac.state==='running'){plSonar();plAviso(pl_ac.currentTime,1);}}plPinta();}

// ── reloj ──
function plQueda(){var t=pl_e.t;return t.queda!=null?t.queda:(t.fin-Date.now())/1000;}
function plReloj(k,s,desde){pl_e.t={k:k,dur:s,fin:(desde||Date.now())+s*1000,queda:null};if(Math.abs((desde||Date.now())-Date.now())<900){plAudio();}plSonar();}
function plPausa(si){var t=pl_e.t;if(!t)return;if(t.queda==null){t.queda=Math.max(0,plQueda());plCallar();}else if(!si){t.fin=Date.now()+t.queda*1000;t.queda=null;plAudio();plSonar();}plAnotar();plPinta();}
function plSumar(){var t=pl_e.t;if(!t)return;t.dur+=15;if(t.queda!=null)t.queda+=15;else t.fin+=15000;plSonar();plAnotar();plPinta();}
// Si el celular no deja sonar, se avisa en pantalla: con un toque vuelve.
var pl_sin=0;
function plAvisaSon(){var o=document.getElementById('pl-ent'),mal=pl_e&&pl_e.t&&pl_e.t.queda==null&&!plL().mudo&&(!pl_ac||pl_ac.state!=='running');if(!mal)pl_sin=0;else if(!pl_sin)pl_sin=Date.now();if(o)o.classList.toggle('sinson',!!mal&&Date.now()-pl_sin>1500);}
function plTic(){plAvisaSon();if(!pl_e||!pl_e.t||pl_e.t.queda!=null)return;var n=0,v=false;
  while(pl_e&&pl_e.t&&pl_e.t.queda==null&&plQueda()<=0&&n++<60){v=true;var t=pl_e.t;if(Date.now()-t.fin<1500&&!pl_pro&&pl_ac&&pl_ac.state==='running'&&!plL().mudo)plFinal(pl_ac.currentTime);if(Date.now()-t.fin<1500)try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch(e){}plVence(t);}
  if(v){plAnotar();plPinta();}else{plCuidar();plNumero();}}
function plNumero(){var t=pl_e&&pl_e.t;if(!t)return;var q=plQueda();document.querySelectorAll('#pl-ent .pl-num').forEach(function(e){var x=plSeg(q);if(e.textContent!==x){e.textContent=x;e.classList.remove('ya');if(q<=5){void e.offsetWidth;e.classList.add('ya');}}});var r=document.getElementById('pl-aro');if(r)r.style.transform='scaleX('+Math.max(0,Math.min(1,q/t.dur))+')';}
function plVence(t){var b=plB();pl_osc=[];pl_pro=null;pl_e.t=null; // el pitido final ya está sonando: que termine
  if(t.k==='mov')plBloque(0);
  else if(t.k==='serie'||t.k==='bloque'){pl_e.fase='hacer';if(t.k==='serie'&&b.m==='min')plReloj('min',b.seg,t.fin);}
  else if(t.k==='min'){pl_e.ej++;if(pl_e.ej<b.e.length)plReloj('min',b.seg,t.fin);else plFinSerie(t.fin);}
  else if(t.k==='amrap')plFinBloque(t.fin);}
function plBloque(i){pl_e.b=i;pl_e.ve=null;pl_e.serie=1;pl_e.hechos=[];pl_e.ej=0;pl_e.fase='hacer';pl_e.t=null;}
function plFinSerie(desde){var b=plB(),q=plP().desc;if(pl_e.serie<plSeries(b)){pl_e.serie++;pl_e.hechos=[];pl_e.ej=0;pl_e.fase='descanso';plReloj('serie',q.serie,desde);}else plFinBloque(desde);}
function plFinBloque(desde){var ds=plP().dias[pl_e.d].bl;if(pl_e.b<ds.length-1){plBloque(pl_e.b+1);pl_e.fase='descanso';plReloj('bloque',plP().desc.bloque,desde);}else plTerminar();}
function plTerminar(){pl_e.t=null;pl_e.fase='fin';plCallar();plLogro();var l=plL(),m=Math.round((Date.now()-pl_e.ini)/60000);
  pl_e.antes=l.ses[pl_e.id]||null;l.ses[pl_e.id]={f:plHoy()};if(m>=5&&m<240)l.ses[pl_e.id].min=m;if(pl_e.vueltas)l.ses[pl_e.id].v=pl_e.vueltas;plGuardar(l);localStorage.removeItem('hub_plan_curso');}
// acciones
function plA(a,i){if(!pl_e)return;plAudio();var b=plB();
  if(a==='mov')plReloj('mov',plP().mov.min*60);
  else if(a==='movfin'){plCallar();plBloque(0);}
  else if(a==='vid')pl_e.mv=i;
  else if(a==='ej'){var k=pl_e.hechos.indexOf(i);if(pl_e.t)plCallar();pl_e.t=null;if(k>=0)pl_e.hechos.splice(k,1);else{pl_e.hechos.push(i);if(pl_e.hechos.length>=b.e.length)plFinSerie();else plReloj('ej',plP().desc.ej);}}
  else if(a==='seg')plReloj('seg',b.e[i].seg);
  else if(a==='serie')plFinSerie();
  else if(a==='min')plReloj('min',b.seg);
  else if(a==='amrap')plReloj('amrap',plVal(b.min,pl_e.s)*60);
  else if(a==='vuelta')pl_e.vueltas=Math.max(0,pl_e.vueltas+i);
  else if(a==='seguir'){var t=pl_e.t;plCallar();if(t){t.fin=Date.now();plVence(t);}}
  else if(a==='ir'){plCallar();var n=plP().dias[pl_e.d].bl.length;if(pl_e.b+i>=n)plTerminar();else{plBloque(Math.max(-1,pl_e.b+i));}}
  else if(a==='gr')pl_e.gr=!pl_e.gr;
  else if(a==='todo')pl_e.todo=!pl_e.todo;
  else if(a==='ver')pl_e.ve=pl_e.ve===i?null:i;
  plAnotar();plPinta();}
// El video trae varios ejercicios juntos: z dice qué parte ocupa cada uno (x, y, ancho y alto, en %). Si trae un cuadrito con otra versión, se ven los dos.
function plZoom(z){
  var c=document.getElementById('pl-vid');if(!c)return;var f=c.querySelector('iframe'),k=z?z.join():'';
  // hasta que el video arranca se tiene que poder tocar entero: el botón de YouTube está en el medio
  if(z&&f&&!c.querySelector('.pl-tapa')&&!(f._yt&&f._yt.ya))k='';
  c._z=z;if((c.dataset.z||'')===k)return;c.dataset.z=k;c.classList.toggle('zo',!!k);
  if(k){var s={ar:(z[2]*9/(z[3]*16)).toFixed(4),w:1e4/z[2]+'%',h:1e4/z[3]+'%',l:-100*z[0]/z[2]+'%',t:-100*z[1]/z[3]+'%'};for(var q in s)c.style.setProperty('--z'+q,s[q]);}
  c.classList.remove('cam');void c.offsetWidth;c.classList.add('cam');}
function plPinta(){
  if(!pl_e)return;plRastro();var p=plP(),l=plL(),d=p.dias[pl_e.d],b=plB(),t=pl_e.t,G=function(i){return document.getElementById(i);},f=pl_e.fase,pau=t&&t.queda!=null;
  var btn=function(tx,a,g,i){return '<button class="pl-btn'+(g?' g':'')+'" onclick="'+(a==='pausa'?'plPausa()':a==='sumar'?'plSumar()':a==='salir'?'plSalir()':"plA('"+a+"'"+(i!=null?','+i:'')+')')+'">'+tx+'</button>';};
  var tit=f==='fin'?'':b?'Circuito '+(pl_e.b+1)+' de '+d.bl.length:'Movilidad';
  G('pl-e-top').innerHTML='<div class="pl-e-t"><button class="pl-x" aria-label="Salir" onclick="plSalir()">'+plIc('x',22)+'</button><span>'+tit+'</span><button class="pl-x" aria-label="'+(l.mudo?'Activar sonido':'Silenciar')+'" aria-pressed="'+!l.mudo+'" onclick="plMudo()">'+plIc(l.mudo?'mudo':'son',22)+'</button></div><button class="pl-sinson" onclick="plProbar()">'+plIc('son',18)+'Tocá para activar el sonido</button><div class="pl-prog">'+[-1].concat(d.bl.map(function(x,i){return i;})).map(function(i){return '<i class="'+(f==='fin'||i<pl_e.b?'h':i===pl_e.b?'a':'')+'"></i>';}).join('')+'</div>';
  G('pl-e-c').className='pl-e-c '+f+(pl_e.gr&&f==='hacer'?' gr':pl_ls||(b&&b.m==='amrap')?' ls':'')+(b?'':' mov');
  var vid=f==='fin'?'':b?b.v:p.mov.v[pl_e.mv||0];
  if(vid!==pl_vact){pl_vact=vid;plPoner(G('pl-vid'),vid);G('pl-fondo').src=vid?'https://i.ytimg.com/vi/'+vid+'/oardefault.jpg':'data:,';}
  var zona=null,lat='',des='',lis='',pie='',gran='<button class="pl-link iz" onclick="plA(\'gr\')">'+(pl_e.gr?'Achicar video':'Agrandar video')+'</button>';
  // panel de ahora: qué estás haciendo y el dato grande (reloj o repeticiones)
  var pan=function(ro,tx,da,ext){return '<div class="pl-pan"><span class="pl-lin">'+(t?'<i id="pl-aro" style="transform:scaleX('+Math.max(0,Math.min(1,plQueda()/t.dur))+')"></i>':'')+'</span><div class="pl-pan-t"><small>'+ro+(pau?' · en pausa':'')+'</small><h2>'+tx+'</h2>'+(ext||'')+'</div>'+(t?'<div class="pl-n pl-num" role="timer">'+plSeg(plQueda())+'</div>':'<div class="pl-n pl-dato'+(String(da).length>8?' largo':'')+'">'+da+'</div>')+'</div>';};
  var ptos=function(n,de){for(var i=1,h='';i<=de;i++)h+='<i class="'+(i<n?'h':i===n?'a':'')+'"></i>';return '<span class="pl-ptos" aria-hidden="true">'+h+'</span>';};
  if(f==='fin'){var h=l.ses[pl_e.id]||{},ca=p.semanas[pl_e.s].cam[pl_e.d];
    var av=plAvance(),da=function(n,tx){return '<div><b class="pl-gde">'+n+'</b><small>'+tx+'</small></div>';};
    des='<div class="pl-fin">'+(typeof v7Oso==='function'?v7Oso(''):'')+'<h2 class="g">¡Lo hiciste!</h2><p>'+calEsc(d.n)+', listo</p><div class="pl-logro">'+(h.min?da(h.min,'minutos'):'')+(h.v?da(h.v,h.v===1?'vuelta':'vueltas'):da(d.bl.length,'circuitos'))+da(av.h+' de '+av.n,'clases')+'</div><span class="pl-barra"><i style="width:'+av.pc+'%"></i></span><p>'+(ca?'Te queda la caminata de '+ca+' minutos, cuando quieras.<br>':'')+(plSigue()?'La próxima es '+calEsc(p.dias[plSigue().d].n)+'.':'¡Completaste el plan!')+'</p></div>';pie='<button class="pl-btn g" onclick="plNoLaHice()">No la hice</button>'+btn('Volver a Salud','salir');}
  else if(!b){lat='<button class="pl-link iz" onclick="plProbar()">Probar sonido</button>'+gran;
    des=pan(t?'Quedan':'Primero','Movilidad',p.mov.min+':00','<p>Rotá entre los ejercicios hasta que termine el tiempo.</p>');
    if(p.mov.v.length>1)lis='<div class="pl-seg">'+p.mov.v.map(function(v,i){return '<button class="'+(i===(pl_e.mv||0)?'on':'')+'" onclick="plA(\'vid\','+i+')">Video '+(i+1)+'</button>';}).join('')+'</div>';
    pie=t?btn(pau?'Seguir':'Pausar','pausa',1)+btn('Ya terminé','movfin'):btn('Saltear','movfin',1)+btn('Empezar','mov');}
  else{
    var ns=plSeries(b),am=b.m==='amrap',mi=b.m==='min',sig=mi?pl_e.ej:b.e.findIndex(function(x,i){return pl_e.hechos.indexOf(i)<0;}),ej=b.e[Math.max(0,sig)],nom=calEsc(plEjN(ej,l)),ult=pl_e.hechos.length>=b.e.length-1;
    lat=am?'<div><b class="pl-gde">'+pl_e.vueltas+(pl_e.vueltas===1?' vuelta':' vueltas')+'</b>'+(pl_e.vueltas?'<button class="pl-link iz" onclick="plA(\'vuelta\',-1)">Restar una</button>':'')+'</div>':'<div><b class="pl-gde">'+(mi?'Vuelta ':'Serie ')+pl_e.serie+' de '+ns+'</b>'+ptos(pl_e.serie,ns)+'</div>';
    // el ejercicio de ahora (o el que viene, si está descansando) ocupa toda la pantalla del video; en las vueltas libres se elige tocándolo
    var zi=am?(pl_e.ve!=null?pl_e.ve:-1):Math.max(0,sig);zona=b.e[zi]&&!pl_e.todo?b.e[zi].z||null:null;
    lat+=b.e.length>1&&b.e[0].z&&!am?'<div><button class="pl-link iz" onclick="plA(\'todo\')">'+(pl_e.todo?'Ver solo este':'Ver todos')+'</button>'+gran.replace(' video<','<')+'</div>':gran;
    if(f==='descanso'){
      des=pan(t.k==='serie'?'Descansá':'Descansá antes del próximo circuito','Después: '+(t.k==='serie'?(mi?'vuelta ':'serie ')+pl_e.serie+' de '+ns:'circuito '+(pl_e.b+1)),'','<p>Empezás con '+nom+'</p><button class="pl-link iz" onclick="plPausa()">'+(pau?'Seguir contando':'Pausar')+'</button>');
      pie=btn('+15 s','sumar',1)+btn('Seguir','seguir');}
    else if(am){des=pan('Quedan','Todas las vueltas que puedas',plVal(b.min,pl_e.s)+':00');
      pie=t?btn(pau?'Seguir':'Pausar','pausa',1)+btn('Sumar vuelta','vuelta',0,1):btn('Empezar','amrap');}
    else if(mi){des=pan('Ahora',nom,plSeg(b.seg),b.nota?'':'<p>El reloj pasa solo al que sigue.</p>');pie=t?btn(pau?'Seguir':'Pausar','pausa'):btn('Empezar','min');}
    else if(t&&t.k==='ej'){des=pan('Preparate, sigue',nom,'','<p>'+plRep(ej,pl_e.s,b)+'</p>');pie=btn(pau?'Seguir':'Pausar','pausa',1)+btn('Ya empiezo','seguir');}
    else{des=pan(t?'Sostené':'Ahora',nom,plRep(ej,pl_e.s,b));
      var li=btn(ult&&!t&&!ej.seg?'Listo, a descansar':'Listo','ej',!!ej.seg&&!t,sig);
      pie=t?btn(pau?'Seguir':'Pausar','pausa',1)+li:ej.seg?li+btn('Empezar '+ej.seg+' s','seg',0,sig):li;}
    // en el celu se ve solo el que sigue; la lista entera se abre con un toque
    var nx=f==='descanso'||am?-1:b.e.findIndex(function(x,i){return i!==sig&&(mi?i>sig:pl_e.hechos.indexOf(i)<0);});
    if(b.nota)lis+='<p class="pl-nota">'+calEsc(b.nota)+'</p>';
    if(!am)lis+='<button class="pl-sig" aria-expanded="'+pl_ls+'" onclick="pl_ls=!pl_ls;plPinta()"><span>'+(pl_ls?'<b>Ocultar la lista</b>':nx>=0?'<small>Después</small><b>'+calEsc(plEjN(b.e[nx],l))+'</b>':'<b>'+(f==='descanso'||b.e.length<2?'Ver el circuito':'Es el último de la '+(mi?'vuelta':'serie'))+'</b>')+'</span><em>'+(pl_ls?'':'Ver todo')+'</em>'+plIc('chev',18)+'</button>';
    lis+='<div class="pl-lista"><div class="pl-card">'+b.e.map(function(e,i){var he=mi?(t&&i<pl_e.ej):pl_e.hechos.indexOf(i)>=0,ac=f==='hacer'&&(am?i===pl_e.ve:i===sig&&(!mi||t)),toca=f==='hacer'&&!am&&!mi;
      var cu='<small>'+(he?plIc('chk',14):(pl_e.b+1)+String.fromCharCode(65+i))+'</small><b>'+calEsc(plEjN(e,l))+'</b><em>'+plRep(e,pl_e.s,b)+'</em>',k='pl-ej'+(he?' he':'')+(ac?' ac':'');
      return toca?'<div class="pl-ej-f"><button class="'+k+'" aria-pressed="'+he+'" onclick="plA(\'ej\','+i+')">'+cu+'</button>'+(e.seg&&!he?'<button class="pl-btn g ini" onclick="plA(\'seg\','+i+')">Iniciar '+e.seg+' s</button>':'')+'</div>':am&&e.z?'<button class="'+k+'" aria-pressed="'+(i===pl_e.ve)+'" aria-label="Ver '+calEsc(plEjN(e,l))+' en el video" onclick="plA(\'ver\','+i+')">'+cu+'</button>':'<div class="'+k+'">'+cu+'</div>';}).join('')+'</div>';
    if(f==='hacer'&&!am&&!mi)lis+='<button class="pl-link" onclick="plA(\'serie\')">Terminé la serie completa</button>';
    if(f==='hacer')lis+='<div class="pl-nav"><button class="pl-link" onclick="plA(\'ir\',-1)">'+(pl_e.b?'Circuito anterior':'Movilidad')+'</button><button class="pl-link" onclick="plA(\'ir\',1)">'+(pl_e.b<d.bl.length-1?'Circuito siguiente':'Terminar')+'</button></div>';
    lis+='</div>';
  }
  plZoom(zona);G('pl-e-lat').innerHTML=lat;G('pl-e-des').innerHTML=des;G('pl-e-lis').innerHTML=lis;var pas=[f,pl_e.b,pl_e.serie].join();if(pas!==pl_paso){pl_paso=pas;G('pl-e-lis').scrollTop=0;}G('pl-e-pie').innerHTML=(pl_e.pasos&&pl_e.pasos.length?'<button class="pl-btn g pl-atr" aria-label="Volver al paso anterior" onclick="plAtras()">'+plIc('atr',20)+'<span>Atrás</span></button>':'')+pie;}
document.addEventListener('visibilitychange',function(){if(document.visibilityState!=='visible'||!pl_e)return;plDespierta();plTic();if(pl_ac&&pl_ac.state!=='running')plAudio();else plSonar();});
document.addEventListener('pointerdown',function(){if(pl_e&&!plL().mudo&&(!pl_ac||pl_ac.state!=='running'))plAudio();},true);

// ── volver al mismo lugar ──
// Si salís (por ejemplo a poner música) y el celular cierra la app, al volver abre donde estabas. Pasadas 4 horas arranca en Hoy.
function plDonde(){try{var m=document.querySelector('.main'),h=document.querySelector('#pl-hoja.on .pl-in');
  localStorage.setItem('hub_donde',JSON.stringify({t:Date.now(),s:aSection,tab:pl_tab,d:pl_dia,ent:pl_e&&pl_e.fase!=='fin'?pl_e.id:'',h:pl_ult,y:window.scrollY,m:m?m.scrollTop:0,hy:h?h.scrollTop:0}));}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){if(pl_e)plAnotar();plDonde();}});
window.addEventListener('pagehide',plDonde);
window.addEventListener('load',function(){try{
  var x=JSON.parse(localStorage.getItem('hub_donde')||'null');if(!x||Date.now()-x.t>4*36e5||!x.s||x.s==='dashboard'||(!document.getElementById('view-'+x.s)&&x.s!=='fin'))return;
  if(['hoy','entrenar','comer','prog'].indexOf(x.tab)>=0)pl_tab=x.tab;if(x.d)pl_dia=x.d;
  if(x.s!==aSection||x.s==='objetivo'){aSection=x.s;renderAll();}
  if(x.s==='objetivo'){
    if(x.ent&&plP()&&plCurso()&&plCurso().id===x.ent){plEmpezar(x.ent);plTic();}
    else if(x.h&&['plReceta','plLibro','plTema','plGuia','plVerSesion','ciAbrir'].indexOf(x.h[0])>=0){window[x.h[0]].apply(null,x.h.slice(1));var h=document.querySelector('#pl-hoja .pl-in');if(h)h.scrollTop=x.hy||0;}}
  setTimeout(function(){window.scrollTo(0,x.y||0);var m=document.querySelector('.main');if(m)m.scrollTop=x.m||0;},60);
}catch(e){}});
