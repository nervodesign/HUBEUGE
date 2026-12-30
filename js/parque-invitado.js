// ═══ PARQUE FUTURA · la página de Gon (parque.html) ═══
// La misma pantalla que Mi agenda, para mirar, editar y subir archivos. Usa una sola fila de la nube.
// Los datos quedan en la memoria de la página, no en el dispositivo: por eso guarda enseguida y avisa si falta.
var PF_AF={l:null,b:null,va:false,r:0,mal:false};
pfLoad=function(){return PF_AF.l?JSON.parse(PF_AF.l):null;};
pfStore=function(d){PF_AF.l=JSON.stringify(d);pfiEstado();pfiYa(700);};
pqMod=function(fn,msg,luego){
  var a=PF_AF.l,d=pfLoad();fn(d);pfStore(d);var z=PF_AF.l;if(luego)pqLuego();else rParque();
  if(msg&&a!==z)showUndoToast(msg,function(){if(PF_AF.l!==z){showToast('Hubo otro cambio después, no se pudo deshacer');return;}pfStore(JSON.parse(a));rParque();});};
var pfiIO={nueva:false,leer:function(){return PF_AF.l;},poner:function(x){PF_AF.l=x;if(!pfiOcupado())rParque();},base:function(){return PF_AF.b;},anotar:function(d,v){PF_AF.b={d:d,v:v};},ocupado:pfiOcupado,t:function(){return 0;}};
var pfi_toque=0;['pointerdown','keydown'].forEach(function(e){document.addEventListener(e,function(){pfi_toque=Date.now();},true);});
function pfiOcupado(){if(document.querySelector('.nv-modal.on'))return true;var a=document.activeElement;return !!a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&(!!a.value||Date.now()-pfi_toque<20000);}
function pfiFalta(){return !!PF_AF.l&&!!PF_AF.b&&!pfIgual(JSON.parse(PF_AF.l),PF_AF.b.d);}
function pfiEstado(){var e=document.getElementById('pfi-est');if(!e||!PF_AF.l)return;var f=pfiFalta();e.textContent=!f?'Todo guardado':PF_AF.mal?'Sin guardar. Se vuelve a intentar solo':'Guardando…';e.className=f&&PF_AF.mal?'mal':'';}
// Lo que es de la agenda de Euge o reemplaza todo de una vez no va en esta página.
var _rParqueINV=rParque;
rParque=function(){if(!PF_AF.l)return;_rParqueINV.apply(this,arguments);
  document.querySelectorAll('#pf-root [onclick*="pfAgendar"],#pf-root [onclick*="goSection"],#pf-root label:has([onchange*="pfReemplazar"]),#pf-root label:has([onchange*="pfImportar"])').forEach(function(e){e.remove();});pfiEstado();};
function pfiAviso(t,p,b){document.getElementById('pf-root').innerHTML='<div class="pq"><section class="cj" style="max-width:520px"><h1>'+t+'</h1><p>'+p+'</p>'+(b?'<div class="pq-ini"><button class="pqsi" onclick="pfiTraer()">Probar de nuevo</button></div>':'')+'</section></div>';}
function pfiYa(ms){clearTimeout(PF_AF.r);PF_AF.r=setTimeout(pfiTraer,ms);}
async function pfiTraer(){
  if(!(window.hubSesion&&hubSesion()))return;if(PF_AF.va){pfiYa(700);return;}PF_AF.va=true;var s='',antes=PF_AF.l;
  try{s=await pfSincro(pfiIO);PF_AF.mal=false;}catch(e){console.warn('parque',e&&e.message);PF_AF.mal=true;s='falla';}
  PF_AF.va=false;
  if(!PF_AF.l)pfiAviso(s==='falla'?'No se pudo abrir':'Todavía no hay nada para ver',s==='falla'?'Revisá la conexión y probá de nuevo.':'Cuando Parque Futura esté compartida con este mail, aparece acá sola.',1);
  pfiEstado();if(s==='falla'&&PF_AF.l)pfiYa(8000);else if(s==='espera')pfiYa(4000);else if(pfiFalta())pfiYa(700);}
pfiAviso('Parque Futura','Abriendo…');pfiTraer();
setInterval(function(){if(!document.hidden)pfiTraer();},30000);
document.addEventListener('visibilitychange',function(){pfiTraer();});
window.addEventListener('beforeunload',function(e){if(pfiFalta()){pfiTraer();e.preventDefault();e.returnValue='';}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.nv-modal.on').forEach(function(m){m.classList.remove('on');});});
// Los ingresos y fichas que ya habían anotado en Gastos casa siguen ahí.
(function(){var p={};try{p=(JSON.parse(localStorage.getItem('hub_casa')||'{}')||{}).pf||{};}catch(e){}if(Object.keys(p).some(function(k){return p[k]&&!p[k].del;}))document.getElementById('pfi-ant').hidden=false;})();
