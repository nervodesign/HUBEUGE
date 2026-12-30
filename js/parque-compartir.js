// ═══ PARQUE FUTURA · la parte de Mi agenda ═══
// La versión que vale es la compartida (fila `parque_futura`). La fila de Mi agenda conserva una copia de respaldo
// que ya no pisa a la de acá (ver hub_pf_base en sincronizacion.js).
var pfc={va:false,r:0};
var pfcIO={nueva:true,
  leer:function(){return localStorage.getItem('hub_pf');},
  poner:function(x){localStorage.setItem('hub_pf',x);markUpdated('hub_pf');sbSchedulePush();if(aSection==='parque'&&!hubOcupado()){var m=document.querySelector('#content-area .main'),y=m?m.scrollTop:0;rParque();if(m)m.scrollTop=y;}},
  base:function(){try{return JSON.parse(localStorage.getItem('hub_pf_base'));}catch(e){return null;}},
  anotar:function(d,v){localStorage.setItem('hub_pf_base',JSON.stringify({d:d,v:v}));},
  ocupado:function(){return aSection==='parque'&&(hubOcupado()||!!document.querySelector('.nv-modal.on'));},
  t:function(){try{return Number(JSON.parse(localStorage.getItem('hub_meta')||'{}').hub_pf)||0;}catch(e){return 0;}}};
async function pfCompartir(){
  if(pfc.va||!sbPulledOnce||!(window.hubSesion&&hubSesion()))return;pfc.va=true;var s='';
  try{s=await pfSincro(pfcIO);}catch(e){console.warn('Parque Futura compartida',e&&e.message);s='falla';}
  pfc.va=false;if(s==='espera')pfCompartirYa(5000);else if(s==='falla')pfCompartirYa(60000);return s;}
function pfCompartirYa(ms){clearTimeout(pfc.r);pfc.r=setTimeout(pfCompartir,ms||1500);}
var _pfStoreCOP=pfStore;pfStore=function(){var r=_pfStoreCOP.apply(this,arguments);pfCompartirYa();return r;};
pfCompartirYa(4000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pfCompartirYa();});
setInterval(function(){if(!document.hidden&&aSection==='parque')pfCompartirYa();},30000);
var _goPFC=goSection;goSection=function(s){var r=_goPFC.apply(this,arguments);if(s==='parque')pfCompartirYa(300);return r;};
