// ═══ PARQUE FUTURA · la página de Gon (parque.html) ═══
// Muestra la misma pantalla que Mi agenda, para mirar. Lee una sola fila de la nube y no guarda nada en el dispositivo.
var PF_AF={d:null,ver:'',va:false};
pfLoad=function(){return PF_AF.d?JSON.parse(JSON.stringify(PF_AF.d)):null;};
pfStore=function(){showToast('Desde acá solo se mira');};
pqMod=pfMod=function(){showToast('Desde acá solo se mira');};
pfYaAgendada=function(){return true;};
// Quedan solo los botones para moverse, ver y descargar. Todo lo demás se saca.
var PFI_OK=/^(pqVer\('(mes|pct|anio|ant)'|pqMover\(|pqIr\(|pqFicha\('[^']*'\)|pqTab\(|pfPDF\(|pfPDFTodos\(|pfWhats\(|pfImagen\(|pfFichaPDF\(|pqDocVer\(|pqDocCasa\(|if\(event\.target===this\)pqFicha\(''\)|pf_mes='\d{4}-\d{2}';rParque\(\)|this\.closest\('details'\)\.open=false;pfPDFTodos\(|this\.closest\('details'\)\.open=false;pqVer\('ant'\))/;
function pfiMirar(el){
  el.querySelectorAll('.pq-pp,.pqs,.pq-ag,label:has(input[type=file]),.pq-emp').forEach(function(e){e.remove();});
  el.querySelectorAll('[onclick]').forEach(function(e){if(PFI_OK.test(e.getAttribute('onclick')))return;if(e.tagName==='BUTTON'&&!e.closest('.pqa'))e.remove();else{e.removeAttribute('onclick');if(e.tagName==='BUTTON'){e.disabled=true;e.removeAttribute('aria-label');}}});
  el.querySelectorAll('input,select,textarea').forEach(function(e){e.disabled=true;e.removeAttribute('onchange');e.removeAttribute('oninput');});
  el.querySelectorAll('.fal').forEach(function(e){if(!/^Falta/.test(e.textContent))e.textContent='Todavía no hay nada cargado.';});
  el.querySelectorAll('.pqa~.pq-not').forEach(function(e){e.remove();});
  el.querySelectorAll('.efd.va .ef-e').forEach(function(e){e.textContent='Vacío';});
  el.querySelectorAll('.pq-en,.pq-seg,.pq-mas>div').forEach(function(e){if(!e.children.length)(e.closest('.pq-mas')||e).remove();});
  if(pq.v==='pct'){var x=el.querySelector('.pq-ex');if(x)x.textContent='Cuánto le toca a cada departamento de las boletas de este mes.';}
}
var _rParqueINV=rParque;
rParque=function(){var el=document.getElementById('pf-root');if(!PF_AF.d)return;_rParqueINV.apply(this,arguments);pfiMirar(el);};
function pfiAviso(t,p,b){document.getElementById('pf-root').innerHTML='<div class="pq"><section class="cj" style="max-width:520px"><h1>'+t+'</h1><p>'+p+'</p>'+(b?'<div class="pq-ini"><button class="pqsi" onclick="pfiTraer()">Probar de nuevo</button></div>':'')+'</section></div>';}
async function pfiTraer(){
  if(PF_AF.va||!(window.hubSesion&&hubSesion()))return;PF_AF.va=true;
  try{
    var U=SB_URL+'/rest/v1/hub_data?id=eq.parque_futura&select=';
    if(PF_AF.d){var a=await fetch(U+'updated_at',{headers:SB_H,cache:'no-store'}),z=a.ok?await a.json():null;if(!z||!z[0]||z[0].updated_at===PF_AF.ver){PF_AF.va=false;return;}}
    var r=await fetch(U+'data,updated_at',{headers:SB_H,cache:'no-store'});if(!r.ok)throw new Error(r.status);var j=await r.json();
    if(!j[0]||!j[0].data||!j[0].data.pf){if(!PF_AF.d)pfiAviso('Todavía no hay nada para ver','Cuando Parque Futura esté compartida con este mail, aparece acá sola.',1);}
    else{PF_AF.d=j[0].data.pf;PF_AF.ver=j[0].updated_at||'';rParque();}
  }catch(e){console.warn('parque',e);if(!PF_AF.d)pfiAviso('No se pudo abrir','Revisá la conexión y probá de nuevo.',1);}
  PF_AF.va=false;}
pfiAviso('Parque Futura','Abriendo…');pfiTraer();
setInterval(function(){if(!document.hidden)pfiTraer();},60000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pfiTraer();});
// Los ingresos y fichas que ya habían anotado en Gastos casa siguen ahí.
(function(){var p={};try{p=(JSON.parse(localStorage.getItem('hub_casa')||'{}')||{}).pf||{};}catch(e){}if(Object.keys(p).some(function(k){return p[k]&&!p[k].del;}))document.getElementById('pfi-ant').hidden=false;})();
