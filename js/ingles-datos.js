// ═══ ENGLISH ACADEMY · datos ═══
// hub_en: avance, repasos, errores, notas e índice de clases (privado, se sincroniza con el resto de la app).
// Contenido del curso (clases, gramática, vocabulario…): se importa. Vive en IndexedDB y en una fila propia de la nube
// (EN_FILA), comprimido, que se baja solo si cambió: así un curso grande no pesa en cada sincronización.
// ingles/programa.json: estructura pública (semanas y categorías), sin contenido académico ni datos personales.
// Grabaciones: IndexedDB de este dispositivo; nunca se suben. hub_en_abierta: clase abierta (solo este dispositivo).
if(SB_SYNC_KEYS.indexOf('hub_en')<0)SB_SYNC_KEYS.push('hub_en');
var EN_PASOS=[1,3,7,14,30];
// Lo que se guarda como contenido. mistakes y results van al avance (hub_en).
var EN_CONT={program:'Programa por semanas',units:'Unidades',categories:'Categorías de vocabulario',lesson:'Clases',grammar:'Temas gramaticales',vocabulary:'Vocabulario',exercises:'Ejercicios',verbs:'Verbos irregulares',phrases:'Frases de trabajo',practice:'Listening y speaking',games:'Juegos',assessments:'Evaluaciones',notes:'Notas de clase'};
var EN_TIPOS=Object.assign({},EN_CONT,{mistakes:'Errores personales',results:'Resultados de tu profesor'});
var EN_HAB={grammar:'Gramática',vocabulary:'Vocabulario',listening:'Listening',reading:'Reading',writing:'Writing',speaking:'Speaking'};
var enC=null,enCargando=null,en_txt=null,en_obj=null;

function enL(){var t=localStorage.getItem('hub_en')||'';if(t!==en_txt||!en_obj){en_txt=t;try{en_obj=JSON.parse(t||'{}')||{};}catch(e){en_obj={};}
    ['cl','ej','voc','ver','gram','seg','notas','txt','frase','xp','jue','vid'].forEach(function(k){if(!en_obj[k]||typeof en_obj[k]!=='object'||Array.isArray(en_obj[k]))en_obj[k]={};});
    ['err','eval'].forEach(function(k){if(!Array.isArray(en_obj[k]))en_obj[k]=[];});
    en_obj.cfg=Object.assign({ini:'2026-12-28',dias:[1,2,3,4,5],voz:'en-US',vel:0.9},en_obj.cfg||{});}
  return en_obj;}
function enGuardar(auto){var l=enL();l.v=1;en_txt=JSON.stringify(l);
  try{localStorage.setItem('hub_en',en_txt);}catch(e){showToast('No hay lugar para guardar en este dispositivo. Hacé una copia desde Progreso');return false;}
  markUpdated('hub_en',auto===true);sbSchedulePush();return true;}

// ── contenido importado ──
// enCo={c:{tipo:{id:elemento}}, ver:versión de la nube, pend:falta subir}. Cada elemento lleva _t (fecha) y, si se quitó, _del.
var EN_FILA='euge_2026_ingles',enCo=null,enNube={t:0,mal:''};
function enDB(){return new Promise(function(ok,no){var r=indexedDB.open('english-academy',2);r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains('audio'))d.createObjectStore('audio',{keyPath:'id'});if(!d.objectStoreNames.contains('cont'))d.createObjectStore('cont');};r.onsuccess=function(){ok(r.result);};r.onerror=function(){no(r.error);};});}
function enDBx(modo,fn,st){st=st||'audio';return enDB().then(function(db){return new Promise(function(ok,no){var t=db.transaction(st,modo),q=fn(t.objectStore(st));t.oncomplete=function(){ok(q&&q.result);db.close();};t.onerror=t.onabort=function(){no(t.error);db.close();};});});}
function enCoVacio(c){c=c||{};Object.keys(EN_CONT).forEach(function(k){if(!c[k]||typeof c[k]!=='object')c[k]={};});return c;}
function enCoAbrir(){if(enCo)return Promise.resolve(enCo);return enDBx('readonly',function(o){return o.get('cont');},'cont').catch(function(){return null;}).then(function(x){if(!enCo)enCo={c:enCoVacio(x&&x.c),ver:x&&x.ver||'',pend:!!(x&&x.pend)};return enCo;});}
function enCoGuardar(){return enDBx('readwrite',function(o){return o.put(enCo,'cont');},'cont');}
function enVivos(k){var c=enCo.c[k];return Object.keys(c).filter(function(id){return !c[id]._del;}).map(function(id){return c[id];});}
// Une dos versiones elemento por elemento: gana el más nuevo, y lo quitado queda marcado.
function enUnir(a,b){var o=enCoVacio({});Object.keys(EN_CONT).forEach(function(k){[a[k],b[k]].forEach(function(x){Object.keys(x||{}).forEach(function(id){if(!o[k][id]||(x[id]._t||0)>(o[k][id]._t||0))o[k][id]=x[id];});});});return o;}
function enFlujo(datos,f){return new Response(new Blob([datos]).stream().pipeThrough(f));}
async function enComprimir(o){var t=JSON.stringify(o);if(!window.CompressionStream)return {t:t};var b=new Uint8Array(await enFlujo(t,new CompressionStream('gzip')).arrayBuffer()),s='';for(var i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return {z:btoa(s)};}
async function enAbrirZ(d){if(d&&d.t)return JSON.parse(d.t);if(!d||!d.z)return {};var s=atob(d.z),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return enFlujo(b,new DecompressionStream('gzip')).json();}
function enUrl(q){return SB_URL+'/rest/v1/hub_data?id=eq.'+EN_FILA+q;}
// Baja lo nuevo y sube lo que falte. Pregunta primero solo por la fecha. Devuelve true si cambió algo acá.
var enSinc=null;
function enHayCont(){return !!enCo&&Object.keys(EN_CONT).some(function(k){return Object.keys(enCo.c[k]).length;});}
function enSincronizar(ya){if(enSinc)return enSinc;if(!ya&&!(enCo&&enCo.pend)&&Date.now()-enNube.t<(enHayCont()?600000:5000))return Promise.resolve(false);
  enSinc=enSincro().then(function(r){enNube={t:Date.now(),mal:''};return r;},function(e){enNube={t:Date.now(),mal:String(e&&e.message||e)};console.warn('English Academy, nube:',enNube.mal);return false;}).then(function(r){enSinc=null;return r;});return enSinc;}
async function enSincro(){
  await enCoAbrir();var cambio=false;
  for(var i=0;i<4;i++){
    var r=await fetch(enUrl('&select=updated_at'),{headers:SB_H,cache:'no-store'});if(!r.ok)throw new Error('lectura '+r.status);
    var f=(await r.json())[0],ver=f?f.updated_at||'':'';
    if(f&&ver!==enCo.ver){r=await fetch(enUrl('&select=data,updated_at'),{headers:SB_H,cache:'no-store'});if(!r.ok)throw new Error('lectura '+r.status);f=(await r.json())[0]||{};
      enCo.c=enUnir(enCo.c,enCoVacio(await enAbrirZ(f.data)));enCo.ver=ver=f.updated_at||'';cambio=true;await enCoGuardar();}
    if(!enCo.pend)return cambio;
    var antes=enCo.c,cu={data:await enComprimir(enCo.c),updated_at:new Date().toISOString()},ho={headers:Object.assign({},SB_H,{'Prefer':'return=representation'})};
    if(f)r=await fetch(enUrl('&select=updated_at&updated_at=eq.'+encodeURIComponent(ver)),Object.assign(ho,{method:'PATCH',body:JSON.stringify(cu)}));
    else{cu.id=EN_FILA;r=await fetch(SB_URL+'/rest/v1/hub_data?select=updated_at',Object.assign(ho,{method:'POST',body:JSON.stringify(cu)}));if(r.status===409)continue;}
    if(!r.ok)throw new Error('guardado '+r.status);
    var g=await r.json().catch(function(){return [];});if(!g[0])continue; // otro dispositivo guardó en el medio: vuelve a leer y une
    enCo.ver=g[0].updated_at||'';if(enCo.c===antes&&!enCo.nuevo)enCo.pend=false;enCo.nuevo=false;await enCoGuardar();if(!enCo.pend)return cambio;}
  throw new Error('ocupada');}
// Aplica cambios: [[tipo, id, elemento o null para quitar]]. Guarda acá primero y después sube.
function enCoAplicar(l){return enCoAbrir().then(function(){var viejo=enCo.c,t=Date.now(),c=enUnir(enCo.c,{});l.forEach(function(p){t++;c[p[0]][p[1]]=p[2]?Object.assign({},p[2],{_t:t}):{id:p[1],_t:t,_del:1};});enCo.c=c;enCo.pend=true;enCo.nuevo=!!enSinc;
  return enCoGuardar().catch(function(e){enCo.c=viejo;throw e;}).then(function(){enC=null;return enCargar();}).then(function(){enSincronizar(1).then(function(r){enRefrescar(r);});});});}
function enRefrescar(r){var s=document.getElementById('en-capa');if(s&&s.classList.contains('on'))return;var f=function(){if(aSection==='ingles')rIngles();else if(aSection==='midia')rMiDia();};if(r){enC=null;enCargar().then(f);}else if(aSection==='ingles')f();}

// Arma el curso: estructura pública + contenido importado.
var enBase=null;
function enBajar(f){return fetch('ingles/'+f+'.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(f);return r.json();});}
function enCargar(){
  if(enC)return Promise.resolve(enC);if(enCargando)return enCargando;
  var pr=enBase?Promise.resolve(enBase):enBajar('programa').then(function(p){try{localStorage.setItem('hub_en_programa',JSON.stringify(p));}catch(e){}return enBase=p;}).catch(function(e){var p=JSON.parse(localStorage.getItem('hub_en_programa')||'null');if(!p)throw e;return p;});
  enCargando=Promise.all([pr,enCoAbrir()]).then(function(b){
    // primera vez en este dispositivo: espera a la nube para no mostrar el curso vacío
    var hay=enHayCont();
    if(!hay)return Promise.race([enSincronizar(),new Promise(function(k){setTimeout(k,8000);})]).then(function(){return b[0];});enSincronizar().then(function(r){if(r||enNube.mal)enRefrescar(r);});return b[0];
  }).then(function(p){enC=enArmar(p);enCargando=null;enIndice();return enC;}).catch(function(e){enCargando=null;throw e;});
  return enCargando;}
function enArmar(p){
  var c={sem:p.semanas.map(function(s){return {n:s.n,title:s.title,temas:s.temas,clases:s.clases.slice()};}),cats:p.categorias.map(function(g){return {t:g.t,c:g.c.slice()};}),ej:{},orden:[]};
  ['units','lesson','grammar','vocabulary','exercises','assessments','notes','games'].forEach(function(k){c[k]={};enVivos(k).forEach(function(x){c[k][x.id]=x;});});
  c.verbos=enVivos('verbs').sort(function(a,b){return (a.rank||999)-(b.rank||999);});c.practica=enVivos('practice');c.frases=enVivos('phrases').map(function(f){return {t:f.title,items:f.items};});
  // semanas importadas: reemplazan a las del programa o se suman
  var sem=function(n){var s=c.sem.find(function(x){return x.n===n;});if(!s){s={n:n,title:'Semana '+n,temas:[],clases:[]};c.sem.push(s);}return s;};
  enVivos('program').forEach(function(w){var s=sem(w.week);s.title=w.title;s.temas=w.topics||[];if((w.lessons||[]).length)s.clases=w.lessons.map(function(l){return {id:l.id,t:l.title,min:l.minutes};});});
  Object.keys(c.lesson).forEach(function(id){var m=id.match(/^w(\d+)d(\d+)$/);if(!m)return;var s=sem(+m[1]);if(!s.clases.some(function(k){return k.id===id;}))s.clases.push({id:id});s.clases.sort(function(a,b){return a.id.localeCompare(b.id,'en',{numeric:true});});});
  c.sem.sort(function(a,b){return a.n-b.n;}).forEach(function(s){s.clases.forEach(function(k){c.orden.push(k.id);});});
  // categorías importadas, y las que trae una palabra sin estar en la lista
  var hay={};c.cats.forEach(function(g){g.c.forEach(function(x){hay[x[0]]=1;});});
  var cat=function(k,n,g){if(hay[k]){c.cats.forEach(function(z){z.c.forEach(function(x){if(x[0]===k&&n)x[1]=n;});});return;}hay[k]=1;g=g||'Otras';var z=c.cats.find(function(y){return y.t===g;});if(!z){z={t:g,c:[]};c.cats.push(z);}z.c.push([k,n||k]);};
  c.cats.forEach(function(g){g.c=g.c.map(function(x){return x.slice();});});
  enVivos('categories').forEach(function(x){cat(x.id,x.name,x.group);});Object.keys(c.vocabulary).forEach(function(id){(c.vocabulary[id].categories||[]).forEach(function(k){cat(k);});});
  // ejercicios sueltos: se suman a su tema
  Object.keys(c.exercises).forEach(function(id){var e=c.exercises[id],g=e.topic&&c.grammar[e.topic];if(g){g=c.grammar[e.topic]=Object.assign({},g);g.exercises=(g.exercises||[]).filter(function(x){return x.id!==id;}).concat([e]);}});
  // índice de todos los ejercicios, para los repasos
  var su=function(l){(l||[]).forEach(function(e){if(e&&e.id)c.ej[e.id]=e;});};
  Object.keys(c.lesson).forEach(function(id){var L=c.lesson[id];su((L.review||{}).exercises);su(L.exercises);su(L.quiz);if(L.miniclass)su(L.miniclass.slides.map(function(s){return s.ask;}));
    if(L.reading)su(L.reading.questions.map(function(e){return Object.assign({passage:{title:L.reading.title,text:L.reading.text},skill:'reading'},e);}));if(L.listening)su(L.listening.questions.map(function(e){return Object.assign({audio:{lines:L.listening.lines},skill:'listening'},e);}));});
  Object.keys(c.grammar).forEach(function(id){su(c.grammar[id].exercises);});Object.keys(c.exercises).forEach(function(id){su([c.exercises[id]]);});
  Object.keys(c.games).forEach(function(id){var g=c.games[id];if(g.review===false)return;su((g.items||[]).map(function(e){return Object.assign((g.topics||[])[0]?{topic:g.topics[0]}:{},e);}));});
  return c;}
function enNomClase(k){var L=enC.lesson[k.id];return L?L.title:k.t||'Clase '+(enC.orden.indexOf(k.id)+1);}
// Índice liviano para la pantalla Hoy: [id, título, minutos (0 = todavía sin contenido)].
function enIndice(){var l=enL(),x=[];if(enViva())enC.sem.forEach(function(s){s.clases.forEach(function(k){var L=enC.lesson[k.id];x.push([k.id,L?L.title:'',L?L.minutes:0]);});});if(JSON.stringify(l.idx||0)!==JSON.stringify(x)){l.idx=x;enGuardar(true);}}

// ── fechas ──
function enHoy(){return calISO(new Date());}
function enFecha(iso,largo){var d=calParse(iso);return (largo?PL_DIAS[(d.getDay()+6)%7]+' ':'')+d.getDate()+' de '+CAL_MESES[d.getMonth()].toLowerCase();}
// Reparte las clases en los días de estudio. Las que se hicieron antes del inicio no ocupan lugar: así adelantarse adelanta todo.
function enPlan(ids){
  var l=enL(),g=l.cfg,o={},k,d,dias=g.dias.length?g.dias:[1,2,3,4,5];ids=ids||enC.orden;k=g.base?Math.max(0,ids.indexOf(g.base.id)):0;d=g.base?g.base.f:g.ini;
  for(var i=0;i<ids.length;i++){var c=l.cl[ids[i]],f=c&&c.fin;if(i<k||(f&&f<d)){o[ids[i]]=f||'';continue;}
    while(dias.indexOf(calParse(d).getDay())<0)d=plMas(d,1);
    o[ids[i]]=f||d;d=plMas(d,1);}
  return o;}
function enSigue(){var l=enL();return enC.orden.find(function(id){return enC.lesson[id]&&!(l.cl[id]||{}).fin;})||'';}
// Un día cuenta como estudiado con una clase terminada o con 15 minutos: abrir y cerrar no alcanza.
function enDiaHecho(d){var l=enL();return (l.seg[d]||0)>=900||Object.keys(l.cl).some(function(i){return l.cl[i].fin===d;});}
function enRacha(){var d=enHoy(),n=0,v=0;if(!enDiaHecho(d))d=plMas(d,-1);
  while(v++<800){var fin=[0,6].indexOf(calParse(d).getDay())>=0;if(enDiaHecho(d))n++;else if(!fin)break;d=plMas(d,-1);}return n;}
function enSumarTiempo(s){if(!(s>0))return;var l=enL(),h=enHoy();l.seg[h]=(l.seg[h]||0)+Math.round(s);}
function enMin(){var l=enL();return Math.round(Object.keys(l.seg).reduce(function(a,k){return a+l.seg[k];},0)/60);}
function enAsistencia(){var l=enL(),h=enHoy(),p=enPlan(),deb=0,hec=0;enC.orden.forEach(function(id){if(!enC.lesson[id])return;var f=(l.cl[id]||{}).fin;if(f){hec++;deb++;}else if(p[id]&&p[id]<h)deb++;});return deb?Math.round(hec/deb*100):null;}

// ── repasos espaciados: 1, 3, 7, 14 y 30 días ──
// Bien: pasa al intervalo que sigue. Difícil: repite el intervalo. Mal: vuelve a 1 día. Un acierto antes de tiempo no adelanta nada.
function enSrs(x,r){x=x||{n:0};var h=enHoy(),antes=x.p&&x.p>h&&x.u;
  if(r===0){x.n=0;x.f=(x.f||0)+1;x.p=plMas(h,1);x.m=1;}
  else if(r===1){x.p=plMas(h,EN_PASOS[Math.max(0,Math.min(4,(x.n||1)-1))]);if(!x.n)x.n=1;}
  else if(!antes){x.n=Math.min(6,(x.n||0)+1);x.p=plMas(h,EN_PASOS[Math.min(4,x.n-1)]*(x.f>4&&x.n>2?0.5:1)|0||1);delete x.m;}
  x.u=h;return x;}
function enEstado(x){if(!x||!x.u)return 'Nueva';if(x.n>=6)return 'Aprendida';if(x.m||(x.p&&x.p<=enHoy()))return 'Pendiente de repaso';return 'En aprendizaje';}
function enVocHoy(){var l=enL(),h=enHoy();return Object.keys(l.voc).filter(function(id){var x=l.voc[id];return enC.vocabulary[id]&&x.p&&x.p<=h&&x.n<6;});}
function enErrHoy(){var h=enHoy();return enL().err.filter(function(e){return e.e!=='ok'&&(!e.p||e.p<=h);});}
function enEjHoy(){var l=enL(),h=enHoy();return Object.keys(l.ej).filter(function(id){var x=l.ej[id];return x.p&&x.p<=h&&enC.ej[id];});}

// ── errores propios ──
// Se supera con 5 aciertos en días distintos (1, 3, 7, 14 y 30 días), nunca con uno solo.
function enError(d){var l=enL(),n=function(t){return enNorm(t||'');},e=l.err.find(function(x){return d.id?x.id===d.id:(n(x.b)===n(d.b)&&(x.g||'')===(d.g||''));});
  if(e){e.c=(e.c||1)+1;e.m=d.m||e.m;e.x=d.x||e.x;e.f=enHoy();e.n=0;e.p=plMas(enHoy(),1);e.e='';}
  else{e={id:d.id||'err-'+Date.now().toString(36)+l.err.length,m:d.m,b:d.b,x:d.x||'',g:d.g||'',cl:d.cl||'',f:enHoy(),c:d.c||1,ej:d.ej||[],n:0,p:plMas(enHoy(),1),e:'',o:d.o||'manual'};if(d.ei)e.ei=d.ei;l.err.unshift(e);}
  if(l.err.length>400)l.err=l.err.filter(function(x,i){return i<400||x.o!=='ejercicio';});return e;}
function enErrResultado(e,bien){if(bien){if(e.u!==enHoy()){e.n=(e.n||0)+1;if(e.n>=5){e.e='ok';e.p='';}else e.p=plMas(enHoy(),EN_PASOS[e.n]);}}else{e.n=0;e.c=(e.c||1)+1;e.p=plMas(enHoy(),1);}e.u=enHoy();}
function enErrEstado(e){return e.e==='ok'?'Superado':e.n?'Mejorando ('+e.n+' de 5)':'Para repasar';}
function enTema(id){var g=enC&&enC.grammar[id];return g?g.title:({other:'Otro'}[id]||id||'Sin categoría');}

// ── texto ──
function enE(t){return calEsc(String(t==null?'':t)).replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
// **negrita**, _inglés en itálica_ y saltos de línea; todo lo demás queda como texto.
function enMd(t){return enE(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(¿¡"])_([^_]+)_(?=$|[\s).,;:?!"])/g,'$1<em lang="en">$2</em>').replace(/\n/g,'<br>');}
function enNorm(t){return String(t).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”"]/g,'').replace(/[.,!?;:¿¡()]/g,' ')
  .replace(/\bcan't\b|\bcan not\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not')
  .replace(/\b(i)'m\b/g,'i am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\blet's\b/g,'let us')
  .replace(/\b(he|she|it|that|this|there|here|what|where|who|when|how|everything|something)'s\b/g,'$1 is').replace(/\s*[-–—]\s*/g,' ').replace(/\s+/g,' ').trim();}
