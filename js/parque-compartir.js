// ═══ PARQUE FUTURA · copia para la página que ve Gon (parque.html) ═══
// La cuenta de Gon no puede leer la fila de Mi agenda. Por eso, cada vez que Parque Futura cambia, va una copia
// solo de esos datos a una fila propia. Ahí él puede leer; escribir, solo Euge (lo decide el permiso de la nube).
var PF_FILA='parque_futura',pfc={t:0,va:false};
function pfcFecha(){try{return Number(JSON.parse(localStorage.getItem('hub_meta')||'{}').hub_pf)||0;}catch(e){return 0;}}
async function pfCompartir(){
  var v=localStorage.getItem('hub_pf'),t=pfcFecha(),k=t+'|'+(v||'').length;
  if(pfc.va||!v||!sbPulledOnce||!(window.hubSesion&&hubSesion())||localStorage.getItem('hub_pf_copia')===k)return;pfc.va=true;
  try{
    var u=SB_URL+'/rest/v1/hub_data',c={data:{t:t,pf:JSON.parse(v)},updated_at:new Date().toISOString()},H=function(p){return Object.assign({},SB_H,{'Prefer':p});};
    // Solo reemplaza una copia más vieja: un dispositivo atrasado nunca pisa lo nuevo.
    var r=await fetch(u+'?id=eq.'+PF_FILA+'&data-%3E%3Et=lt.'+t+'&select=id',{method:'PATCH',headers:H('return=representation'),body:JSON.stringify(c)});if(!r.ok)throw new Error(r.status);
    var f=await r.json();
    if(!f.length){r=await fetch(u,{method:'POST',headers:H('resolution=ignore-duplicates,return=minimal'),body:JSON.stringify(Object.assign({id:PF_FILA},c))});if(!r.ok)throw new Error(r.status);}
    localStorage.setItem('hub_pf_copia',k);
  }catch(e){console.warn('copia de Parque Futura',e&&e.message);}
  pfc.va=false;}
function pfCompartirYa(){clearTimeout(pfc.r);pfc.r=setTimeout(pfCompartir,5000);}
var _pfStoreCOP=pfStore;pfStore=function(){var r=_pfStoreCOP.apply(this,arguments);pfCompartirYa();return r;};
pfCompartirYa();document.addEventListener('visibilitychange',function(){if(!document.hidden)pfCompartirYa();});
