// ══ AVISO DE ACTUALIZACIÓN ══
(function(){var base=null;
var st=document.createElement('style');st.textContent='#upd-pill{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:100000;border:0;border-radius:99px;background:#4A362B;color:#fff;font:inherit;font-size:14px;padding:11px 20px;box-shadow:0 10px 28px rgba(46,33,26,.28);cursor:pointer;display:flex;gap:8px;align-items:center;animation:updIn .4s cubic-bezier(.2,.7,.2,1)}#upd-pill b{font-weight:500;color:#F6D5DF}@keyframes updIn{from{opacity:0;transform:translate(-50%,-20px)}to{opacity:1;transform:translate(-50%,0)}}';document.head.appendChild(st);
async function firma(){try{var t=await (await fetch(location.pathname+'?upd='+Date.now(),{cache:'no-store'})).text();var d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return Array.from(new Uint8Array(d)).slice(0,8).join('.');}catch(e){return null;}}
async function chk(){var x=await firma();if(!x)return;if(base===null){base=x;return;}if(x!==base)mostrar();}
function mostrar(){if(document.getElementById('upd-pill'))return;var b=document.createElement('button');b.id='upd-pill';b.innerHTML='✨ Hay una actualización · <b>Actualizar</b>';b.onclick=function(){location.reload();};document.body.appendChild(b);}
setTimeout(chk,3000);setInterval(chk,120000);document.addEventListener('visibilitychange',function(){if(!document.hidden)chk();});window.addEventListener('focus',chk);
})();

try{var _goFinRO=goFin;goFin=function(){var r=_goFinRO.apply(this,arguments);try{finRO();}catch(e){}return r;};}catch(e){}

// ═══════════ HUB v3 · diseño A (Calma): menú nuevo + Hoy ═══════════
var V3I={chat:'<path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4 19.5l1.4-4.6A7.5 7.5 0 1 1 20 11.5z"/><path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01"/>',envia:'<path d="M12 19V5M6 11l6-6 6 6"/>',ingles:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20"/>',hoy:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>',cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',obj:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',nota:'<path d="M6 3.5h9l3.5 3.5V20.5H6z"/><path d="M9 11h6M9 15h4"/>',fin:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',casa:'<path d="M4 11l8-6.5 8 6.5V20H4z"/>',pf:'<path d="M4 20V8l5-3v15M9 20V10l6-3v13M15 20v-9l5 2v7M3 20h18"/>',salud:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',rep:'<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',ar:'<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="14.5" r="1"/>',tema:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sync:'<path d="M17.5 19H8a6 6 0 1 1 1.3-11.9A5 5 0 0 1 19 9.5a4.5 4.5 0 0 1-1.5 9.5z"/>',busca:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',mas:'<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',plus:'<path d="M12 5v14M5 12h14"/>',chk:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chev:'<path d="M9 6l6 6-6 6"/>'};
function v3Ic(k,sz,w){sz=sz||17;return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.5)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(V3I[k]||'')+'</svg>';}
function v3Nav(){
  var nav=document.getElementById('main-nav');if(!nav)return;
  var a=function(sec,k,t,x){return '<a onclick="goSection(\''+sec+'\')" data-section="'+sec+'">'+v3Ic(k)+'<span>'+t+'</span>'+(x||'')+'</a>';};
  nav.innerHTML=a('midia','hoy','Hoy','<span class="nb" id="nb-hoy"></span>')+a('calendario','cal','Agenda')+'<a onclick="ctAbrir()" data-section="">'+v3Ic('chat')+'<span>Contame</span></a>'+
    '<div class="v3-g">Trabajo y proyectos</div>'+a('tareas','obj','Objetivos y tareas','<span class="nb" id="nb-tar"></span>')+a('notas','nota','Notas y documentos')+'<a onclick="repasoAbrir()" data-section="">'+v3Ic('rep')+'<span>Repaso semanal</span></a>'+
    '<div class="v3-g">Mi vida</div>'+a('fin','fin','Finanzas')+a('casa','casa','Gastos casa')+a('parque','pf','Parque Futura')+
    '<a onclick="goSection(\'objetivo\')" data-grp="bienestar">'+v3Ic('salud')+'<span>Salud</span></a>'+a('ingles','ingles','English Academy')+
    '<div class="sidebar-bottom v4-bottom"><button class="v4-me" onclick="v4Menu(event)" aria-label="Ajustes"><span class="v4-av">E</span><span class="t"><b>Euge</b><small><i class="v4-dot" id="v4-dot"></i><span id="v4-sync">Todo guardado</span></small></span>'+v3Ic('mas',18)+'</button></div>';
  var br=document.querySelector('#sidebar .brand');if(br)br.innerHTML='<span class="v3-logo v4-logo">'+window.HUB_LOGO+'</span><span class="v4-nom">Mi agenda</span><button class="v3-bus" onclick="goSection(\'search\')" aria-label="Buscar">'+v3Ic('busca',16)+'</button>';
  try{buildMainNav();}catch(e){}
}
function v3Tabbar(){
  var tb=document.getElementById('nv-tabbar');if(tb){
    var b=function(sx,k,t,on){return '<button data-s="'+sx+'" onclick="'+on+'">'+v3Ic(k,22)+t+'</button>';};
    tb.innerHTML=b('midia','hoy','Hoy',"goSection('midia')")+b('calendario','cal','Agenda',"goSection('calendario')")+b('tareas','obj','Objetivos',"goSection('tareas')")+b('notas','nota','Notas',"goSection('notas')")+b('mas','mas','Más','masAbrir()');}
  var sh=document.querySelector('#mas-modal .nv-sheet');if(sh){
    var it=function(k,t,on){return '<button class="mas-item v3" onclick="'+on+'"><span>'+v3Ic(k,18)+'</span>'+t+'</button>';};
    var cl="document.getElementById('mas-modal').classList.remove('on');";
    sh.innerHTML=it('chat','Contame',cl+"ctAbrir()")+it('fin','Finanzas',"masIr('fin')")+it('casa','Gastos casa',"masIr('casa')")+it('pf','Parque Futura',"masIr('parque')")+it('salud','Salud',"masIr('objetivo')")+it('ingles','English Academy',"masIr('ingles')")+it('rep','Repaso semanal',cl+"repasoAbrir()")+it('ar','Áreas y colores',cl+"areasEditar()")+it('tema','Modo claro / oscuro',cl+"themeToggle()")+it('sync','Sincronizar ahora',cl+"syncTodo()");}
  try{tabbarActualizar();}catch(e){}
}
function v3Ring(pc,col,track,s){var r=26,c=2*Math.PI*r;pc=Math.max(0,Math.min(100,pc||0));
  return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="'+r+'" fill="none" stroke="'+track+'" stroke-width="5"/><circle'+(pc<=0?' style="display:none"':'')+' cx="32" cy="32" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+(c*pc/100).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 32 32)"/><text x="32" y="36.5" text-anchor="middle" font-size="12.5" fill="#2B2220" font-family="Outfit,-apple-system,sans-serif">'+Math.round(pc)+'%</text></svg>';}
function v3Plata(n){try{return fmt(n);}catch(e){return '$ '+Math.round(n).toLocaleString('es-AR');}}
function v3HoyHTML(){
  var n=new Date(),hoy=calISO(n),hr=n.getHours();var sal=hr<12?'Buen día':hr<19?'Buenas tardes':'Buenas noches';
  var DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  var evs=[];try{evs=calDelDia(hoy);}catch(e){}
  var tars=[];try{tars=tarLoad().filter(function(t){return !t.done&&t.fecha&&t.fecha<=hoy;}).sort(tarOrden);}catch(e){}
  var hechas=[];try{hechas=tarLoad().filter(function(t){return t.done&&t.doneAt&&calISO(new Date(t.doneAt))===hoy;});}catch(e){}
  var nowMin=hr*60+n.getMinutes();
  // tu día
  var dia='';
  evs.forEach(function(e){var c={bg:'#F6F3F2',tx:'#4E423D',dot:'#C9BDB6'};try{c=calCol(e);}catch(x){}
    var f=e.horaFin?(+e.horaFin.slice(0,2)*60+ +e.horaFin.slice(3,5)):(e.horaIni?(+e.horaIni.slice(0,2)*60+ +e.horaIni.slice(3,5)+60):0);
    dia+='<div class="v3-ev'+(e.horaIni&&f<nowMin?' pas':'')+'" onclick="calEditarEvento(\''+e.id+'\',\''+hoy+'\')"><div class="h">'+(e.horaIni||'Todo el día')+'</div><div class="b" style="background:'+c.bg+';border-left-color:'+c.dot+';color:'+c.tx+'"><b>'+(e.tipo==='cumple'?'Cumple · ':'')+calEsc(e.titulo)+'</b>'+(e.horaIni?'<small>'+e.horaIni+(e.horaFin?' – '+e.horaFin:'')+'</small>':'')+'</div></div>';});
  if(!evs.length)dia='<div class="v3-libre">Nada en la agenda hoy. <a onclick="calAgregarEvento(\''+hoy+'\')">Agregar algo</a></div>';
  // tareas
  var tk=tars.map(function(t){var a=null;try{a=t.area?areaGet(t.area):null;}catch(e){}var p=a?areaPal(a):null;
    var atr=t.fecha<hoy;
    return '<div class="v3-row"><button class="v3-ck" aria-label="Marcar hecha" onclick="mdHecho(\''+t.id+'\')"></button><span style="flex:1;min-width:0;cursor:pointer" onclick="tarAbrir(\''+t.id+'\')">'+calEsc(t.t)+(t.hora?' <span class="v3-mut" style="font-size:12px">· '+t.hora+'</span>':'')+'</span>'+(atr?'<span class="v3-pill" style="background:#F8EAF3;color:#B53389">Atrasada</span>':'')+(a?'<span class="v3-pill" style="background:'+p.bg+';color:'+p.tx+'">'+calEsc(a.n)+'</span>':'')+'</div>';}).join('');
  tk+=hechas.map(function(t){return '<div class="v3-row"><button class="v3-ck on" aria-label="Desmarcar" onclick="mdHecho(\''+t.id+'\')">'+v3Ic('chk',11,3)+'</button><span style="flex:1;color:#B53389">'+calEsc(t.t)+'</span></div>';}).join('');
  tk+='<div class="v3-add">'+v3Ic('plus',14)+'<input id="v3-tar-in" placeholder="Nueva tarea para hoy…" onkeydown="if(event.key===\'Enter\'){tarAgregarRapido(\'v3-tar-in\',calISO(new Date()));setTimeout(rMiDia,300);}"></div>';
  // salud
  var pas=0,meta=10000;try{pas=pasosDe(hoy);meta=objCfg().pasos||10000;}catch(e){}
  var sal3=pas?'<div class="v3-grp v3-sal" style="cursor:pointer" onclick="goSection(\'objetivo\')">'+v3Ring(pas/meta*100,'#CC8799','#F6ECEF',68)+'<div class="g"><div><small>Pasos</small><b>'+pas.toLocaleString('es-AR')+'</b></div><div><small>Meta</small><b>'+meta.toLocaleString('es-AR')+'</b></div></div></div>'
    :'<div class="v3-grp v4-sal0" onclick="goSection(\'objetivo\')"><span class="v3-ico" style="background:#F8EAF3;color:#B53389;width:40px;height:40px;border-radius:12px">'+v3Ic('salud',20)+'</span><div style="flex:1;min-width:0"><b>Salud de hoy</b><small>Cuando conectemos tu reloj vas a ver acá pasos, sueño y calorías.</small></div><span class="v3-mut">'+v3Ic('chev',14)+'</span></div>';
  // plata
  var pl=[];
  try{if(typeof calcM==='function'&&anioVer===n.getFullYear()){var cm=calcM(n.getMonth());pl.push(['fin','#F7ECEF','#B0677A','Finanzas',(cm.neto>=0?'':'− ')+v3Plata(Math.abs(cm.neto)),"goSection('fin')",'Balance de '+CAL_MESES[n.getMonth()].toLowerCase()]);}else pl.push(['fin','#F7ECEF','#B0677A','Finanzas','—',"goSection('fin')",'Balance del mes']);}catch(e){}
  try{var b=window.csBalanceHoy?window.csBalanceHoy():null;if(b!==null){var tx=Math.abs(b)<1?'Al día':v3Plata(Math.abs(b));pl.push(['casa','#F8EAF3','#CC8799','Gastos casa',tx,"goSection('casa')",Math.abs(b)<1?'Saldo con Gon':(b>0?'Gon te debe':'Le debés a Gon')]);}}catch(e){}
  try{var pd=pfLoad();var pk=pfMesKey();if(pd&&pd.meses&&pd.meses[pk]){var r=pfMesTot(pd,pk);pl.push(['pf','#EEF3EE','#6B8A70','Parque Futura',(r.tot?Math.round(r.pag/r.tot*100):0)+'%',"goSection('parque')",'Cobrado en '+CAL_MESES[n.getMonth()].toLowerCase()]);}else pl.push(['pf','#EEF3EE','#6B8A70','Parque Futura','—',"goSection('parque')",'Cobrado del mes']);}catch(e){}
  var plh=pl.map(function(x){return '<div class="v3-row btn" onclick="'+x[5]+'"><span class="v3-ico" style="background:'+x[1]+';color:'+x[2]+'">'+v3Ic(x[0],15)+'</span><span class="v4-pl"><b>'+x[3]+'</b><small>'+(x[6]||'')+'</small></span><span class="v4-val">'+x[4]+'</span><span class="v3-mut">'+v3Ic('chev',14)+'</span></div>';}).join('');
  // lo que viene
  var prox=[];try{prox=calProximos(calISO(new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)),7,4);}catch(e){}
  var prh=prox.length?prox.map(function(e){var d=calParse(e._dia||e.fecha);return '<div class="v3-row btn" onclick="goSection(\'calendario\')"><div style="width:38px;text-align:center"><div style="font-size:14px;font-weight:500">'+d.getDate()+'</div><div class="v3-mut" style="font-size:10px;text-transform:uppercase">'+CAL_MESES[d.getMonth()].slice(0,3)+'</div></div><span style="flex:1">'+calEsc(e.titulo||'')+'</span><span class="v3-mut" style="font-size:12px">'+(e.horaIni||'')+'</span></div>';}).join(''):'<div class="v3-row v3-mut">Nada agendado para esta semana</div>';
  var _p=[];if(evs.length)_p.push(evs.length===1?'1 cosa en agenda':evs.length+' cosas en agenda');if(tars.length)_p.push(tars.length===1?'1 tarea':tars.length+' tareas');var subt=_p.length?'Hoy tenés '+_p.join(' y ')+'.':'Tu día está libre.';
  return '<div class="v3h"><div class="v3-top"><div><div class="v3-lt">'+DIAS[n.getDay()]+' '+n.getDate()+' de '+CAL_MESES[n.getMonth()]+'</div><h1 class="v3-h1">'+sal+', Euge</h1><div class="v3-sub">'+subt+'</div></div><button class="v3-btn" onclick="tarAbrir()">'+v3Ic('plus',14)+'Agregar</button></div>'+'<button class="ct-abre" onclick="ctAbrir()"><span>Contame qué anoto…</span><i>'+v3Ic('chat',20)+'</i></button>'+
    '<div class="v3-cols"><div class="v3-main">'+(function(){try{return enTarjetaHoy();}catch(e){console.log(e);return '';}})()+'<div class="v3-lt" style="margin-bottom:8px">Tu día</div>'+dia+'<div class="v3-lt" style="margin:32px 0 8px">Tareas de hoy</div><div class="v3-grp">'+tk+'</div><div class="v3-lt" style="margin:32px 0 8px">Lo que viene</div><div class="v3-grp">'+prh+'</div></div>'+
    '<div class="v3-side"><div class="v3-s-sal"><div class="v3-lt" style="margin-bottom:8px">Salud</div>'+sal3+'</div><div class="v3-s-pl"><div class="v3-lt" style="margin-bottom:8px">Plata</div><div class="v3-grp">'+plh+'</div></div></div></div></div>';
}
function v3Init(){try{v3Nav();}catch(e){console.log(e);}try{v3Tabbar();}catch(e){console.log(e);}try{if(aSection==='midia')rMiDia();}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(v3Init,0);});else setTimeout(v3Init,0);
setTimeout(v3Init,1200);

// ═══ OBJETIVOS Y TAREAS (v3) ═══
try{if(SB_SYNC_KEYS.indexOf('hub_objetivos')<0)SB_SYNC_KEYS.push('hub_objetivos');}catch(e){}
function obLoad(){try{var a=JSON.parse(localStorage.getItem('hub_objetivos')||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}}
function obStore(a){localStorage.setItem('hub_objetivos',JSON.stringify(a));try{markUpdated('hub_objetivos');sbSchedulePush();}catch(e){}}
var v3_tarTab='obj';try{v3_tarTab=localStorage.getItem('hub_v3_tartab')||'obj';}catch(e){}
function v3TarTab(t){v3_tarTab=t;try{localStorage.setItem('hub_v3_tartab',t);}catch(e){}rTareas();}
function obFechaTxt(iso){if(!iso)return '';var h=calISO(new Date());if(iso===h)return 'Hoy';if(iso===tarSumarDias(h,1))return 'Mañana';var d=calParse(iso);return d.getDate()+' '+CAL_MESES[d.getMonth()].slice(0,3);}
function obTareaRow(t,objs){
  var h=calISO(new Date());var atr=!t.done&&t.fecha&&t.fecha<h;
  var right=atr?'<span class="v3-pill" style="background:#F8EAF3;color:#B53389">Atrasada</span>':(t.fecha&&!t.done?'<span class="ob-f">'+obFechaTxt(t.fecha)+'</span>':'');
  if(objs&&objs.length&&!t.done)right+='<select class="ob-sel" onchange="obMover(\''+t.id+'\',this.value)"><option value="">Mover a…</option>'+objs.map(function(o){return '<option value="'+o.id+'">'+calEsc(o.n)+'</option>';}).join('')+'</select>';
  return '<div class="v3-row ob-row'+(t.done?' hecha':'')+'"><button class="v3-ck'+(t.done?' on':'')+'" aria-label="'+(t.done?'Desmarcar':'Marcar hecha')+'" onclick="tarToggle(\''+t.id+'\')">'+(t.done?v3Ic('chk',11,3):'')+'</button><span class="tt" onclick="tarAbrir(\''+t.id+'\')">'+calEsc(t.t)+'</span>'+right+'</div>';}
function obCard(o,tl){
  var ts=tl.filter(function(t){return t.obj===o.id;});var pend=ts.filter(function(t){return !t.done;}).sort(tarOrden);
  var hechas=ts.filter(function(t){return t.done;}).sort(function(a,b){return (b.doneAt||0)-(a.doneAt||0);});
  var tot=ts.length,d=hechas.length,pc=tot?d/tot*100:0;
  var a=null;try{a=o.area?areaGet(o.area):null;}catch(e){}var p=a?areaPal(a):{dot:'#B53389'};
  var meta=[a?calEsc(a.n):'',o.meta?'meta '+obFechaTxt(o.meta):'',tot?d+' de '+tot:'sin tareas'].filter(Boolean).join(' · ');
  var mostrar=hechas.slice(0,4);
  return '<div class="v3-grp"><div class="ob-hd">'+v3Ring(pc,p.dot||'#B53389','#F4F0EF',42).replace(/<text[\s\S]*?<\/text>/,'')+'<div style="flex:1;min-width:0"><div class="n">'+calEsc(o.n)+'</div><div class="m">'+meta+'</div></div><button class="ob-more" aria-label="Editar objetivo" onclick="obEditar(\''+o.id+'\')">'+v3Ic('mas',18)+'</button></div>'+
    pend.map(function(t){return obTareaRow(t);}).join('')+mostrar.map(function(t){return obTareaRow(t);}).join('')+(hechas.length>4?'<div class="v3-row v3-mut" style="font-size:12px">+ '+(hechas.length-4)+' hechas más</div>':'')+
    '<div class="v3-add">'+v3Ic('plus',14)+'<input id="ob-in-'+o.id+'" placeholder="Agregar tarea (ej: llamar viernes)" onkeydown="if(event.key===\'Enter\')obTareaAdd(\''+o.id+'\')"></div></div>';}
function obHTML(){
  var tl=tarLoad();var todos=obLoad();var obs=todos.filter(function(o){return !area_filtro||o.area===area_filtro;});
  var act=obs.filter(function(o){return !o.done;}),cum=obs.filter(function(o){return o.done;});
  var ids={};todos.forEach(function(o){ids[o.id]=1;});
  var sin=tl.filter(function(t){return !t.done&&(!t.obj||!ids[t.obj])&&areaPasa(t);}).sort(tarOrden);
  var h='';try{h+=areaFiltroHTML();}catch(e){}
  if(!act.length)h+='<div class="ob-vacio" style="margin-top:14px">Todavía no tenés objetivos'+(area_filtro?' en esta área':'')+'.<br>Creá uno (por ejemplo "Catálogo mayorista") y sumale sus tareas.<div style="margin-top:12px"><button class="ob-b dark" onclick="obEditar()">+ Nuevo objetivo</button></div></div>';
  else h+='<div class="ob-grid">'+act.map(function(o){return obCard(o,tl);}).join('')+'</div>';
  if(sin.length)h+='<div class="v3-lt" style="margin:26px 0 8px">Tareas sin objetivo · '+sin.length+'</div><div class="v3-grp">'+sin.map(function(t){return obTareaRow(t,act);}).join('')+'</div>';
  if(cum.length)h+='<details class="ob-cum"><summary>Objetivos cumplidos · '+cum.length+'</summary><div class="v3-grp">'+cum.map(function(o){return '<div class="v3-row btn" onclick="obEditar(\''+o.id+'\')"><span class="v3-ck on">'+v3Ic('chk',11,3)+'</span><span style="flex:1;color:#B53389">'+calEsc(o.n)+'</span><span class="v3-mut" style="font-size:12px">Ver</span></div>';}).join('')+'</div></details>';
  return h;}
function obTareaAdd(oid){var inp=document.getElementById('ob-in-'+oid);var txt=(inp&&inp.value||'').trim();if(!txt){if(inp)inp.focus();return;}
  var o=obLoad().find(function(x){return x.id===oid;})||{};var p=tarParse(txt);var a=tarLoad();
  a.push({id:String(Date.now()),t:p.t,fecha:p.fecha||'',hora:p.hora,area:p.area||o.area||'',monto:p.monto,done:false,prio:false,nota:'',rep:'',obj:oid});
  tarStore(a);rTareas();setTimeout(function(){var i=document.getElementById('ob-in-'+oid);if(i)i.focus();},60);}
function obMover(tid,oid){if(!oid)return;var a=tarLoad();var t=a.find(function(x){return x.id===tid;});if(!t)return;t.obj=oid;var o=obLoad().find(function(x){return x.id===oid;});if(o&&o.area&&!t.area)t.area=o.area;tarStore(a);rTareas();try{showToast('✓ Movida a '+(o?o.n:'objetivo'));}catch(e){}}
function obEditar(id){
  var o=id?obLoad().find(function(x){return x.id===id;}):null;var ar=[];try{ar=areasLoad();}catch(e){}
  var ov=document.createElement('div');ov.className='ob-ov';ov.onclick=function(e){if(e.target===ov)ov.remove();};
  ov.innerHTML='<div class="ob-card" role="dialog" aria-label="Objetivo"><h3>'+(o?'Editar objetivo':'Nuevo objetivo')+'</h3>'+
    '<label>Nombre</label><input id="ob-n" placeholder="Ej: Catálogo mayorista" value="'+(o?calEsc(o.n):'')+'">'+
    '<label>Área</label><select id="ob-a"><option value="">Sin área</option>'+ar.map(function(a){return '<option value="'+a.id+'"'+(o&&o.area===a.id?' selected':(!o&&area_filtro===a.id?' selected':''))+'>'+calEsc(a.n)+'</option>';}).join('')+'</select>'+
    '<label>Fecha meta (opcional)</label><input id="ob-m" type="date" value="'+(o&&o.meta||'')+'">'+
    '<div class="ob-acts">'+(o?'<button class="ob-b rojo izq" onclick="obBorrar(\''+o.id+'\')">Borrar</button><button class="ob-b" onclick="obCumplir(\''+o.id+'\')">'+(o.done?'Reabrir':'Marcar cumplido')+'</button>':'')+'<button class="ob-b" onclick="this.closest(\'.ob-ov\').remove()">Cancelar</button><button class="ob-b dark" onclick="obGuardar(\''+(o?o.id:'')+'\')">Guardar</button></div></div>';
  document.body.appendChild(ov);setTimeout(function(){var n=document.getElementById('ob-n');if(n)n.focus();},50);}
function obGuardar(id){var n=(document.getElementById('ob-n').value||'').trim();if(!n){document.getElementById('ob-n').focus();return;}
  var a=obLoad();var o=id?a.find(function(x){return x.id===id;}):null;
  if(!o){o={id:'ob'+Date.now().toString(36),done:false};a.push(o);}
  o.n=n;o.area=document.getElementById('ob-a').value;o.meta=document.getElementById('ob-m').value;o.ts=Date.now();
  obStore(a);var ov=document.querySelector('.ob-ov');if(ov)ov.remove();rTareas();}
function obCumplir(id){var a=obLoad();var o=a.find(function(x){return x.id===id;});if(!o)return;o.done=!o.done;o.ts=Date.now();obStore(a);var ov=document.querySelector('.ob-ov');if(ov)ov.remove();rTareas();try{showToast(o.done?'✓ Objetivo cumplido':'Objetivo reabierto');}catch(e){}}
function obBorrar(id){if(!confirm('¿Borrar este objetivo? Sus tareas no se borran: pasan a "sin objetivo".'))return;
  var a=obLoad().filter(function(x){return x.id!==id;});obStore(a);
  var tl=tarLoad();var cambio=false;tl.forEach(function(t){if(t.obj===id){delete t.obj;cambio=true;}});if(cambio)tarStore(tl);
  var ov=document.querySelector('.ob-ov');if(ov)ov.remove();rTareas();}
var _rTareasV3=rTareas;
rTareas=function(){
  var el=document.getElementById('tar-root');if(!el)return _rTareasV3.apply(this,arguments);
  var tl=tarLoad();var pend=tl.filter(function(t){return !t.done;}).length;var nob=obLoad().filter(function(o){return !o.done;}).length;
  var hd=document.querySelector('#view-tareas .nv-head');
  if(hd)hd.innerHTML='<div><div class="v3-lt">Trabajo y proyectos</div><h2 class="nv-title">Objetivos y tareas</h2><div class="nv-sub">'+nob+(nob===1?' objetivo en curso':' objetivos en curso')+' · '+pend+(pend===1?' tarea pendiente':' tareas pendientes')+'</div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="nv-btn ghost" onclick="repasoAbrir()">Repaso semanal</button><button class="nv-btn ghost" onclick="obEditar()">+ Objetivo</button><button class="nv-btn" onclick="tarAbrir()">+ Tarea</button></div>';
  var seg='<div class="v3-seg"><button class="'+(v3_tarTab!=='lista'?'on':'')+'" onclick="v3TarTab(\'obj\')">Por objetivo</button><button class="'+(v3_tarTab==='lista'?'on':'')+'" onclick="v3TarTab(\'lista\')">Por fecha</button></div>';
  if(v3_tarTab==='lista'){var r=_rTareasV3.apply(this,arguments);el.insertAdjacentHTML('afterbegin',seg);return r;}
  el.innerHTML=seg+obHTML();
};

// ═══ NOTAS tipo Notion (v3) — mismas notas de siempre, editor nuevo ═══
var nx_sel=null,nx_q='',nx_f={t:'todas',id:''},nx_t=null;
function nxIrObj(oid){nx_f={t:'obj',id:oid};nx_sel=null;goSection('notas');}
function nxFiltrar(t,id){nx_f={t:t,id:id||''};rNotas();}
function nxHace(ts){if(!ts)return '';var m=Math.round((Date.now()-ts)/60000);if(m<1)return 'recién';if(m<60)return 'hace '+m+' min';var h=Math.round(m/60);if(h<24)return 'hace '+h+' h';var d=new Date(ts);return d.getDate()+' '+CAL_MESES[d.getMonth()].slice(0,3);}
function nxResumen(n){var t=(n.texto||'').replace(/\s+/g,' ').trim();if(t)return t.slice(0,70);var it=(n.items||[]).map(function(i){return i.texto;}).filter(Boolean);if(it.length)return it.slice(0,3).join(' · ');if((n.adj||[]).length)return (n.adj.length)+' archivo'+(n.adj.length>1?'s':'');return 'Sin contenido';}
function nxPasa(n){if(nx_f.t==='pin'&&!n.pin)return false;if(nx_f.t==='obj'&&n.obj!==nx_f.id)return false;if(nx_f.t==='area'&&n.area!==nx_f.id)return false;
  if(nx_q){var q=nx_q.toLowerCase();return ((n.titulo||'')+' '+(n.texto||'')+' '+(n.items||[]).map(function(i){return i.texto;}).join(' ')+' '+(n.adj||[]).map(function(a){return a.nombre;}).join(' ')).toLowerCase().indexOf(q)>=0;}return true;}
function nxSideHTML(arr){
  var obs=[];try{obs=obLoad().filter(function(o){return !o.done;});}catch(e){}var ars=[];try{ars=areasLoad();}catch(e){}
  var cnt=function(f){return arr.filter(f).length;};
  var fb=function(t,id,lbl,dot,c){var on=nx_f.t===t&&(nx_f.id||'')===(id||'');return '<button class="nx-f'+(on?' on':'')+'" onclick="nxFiltrar(\''+t+'\',\''+(id||'')+'\')">'+(dot?'<span class="d" style="background:'+dot+'"></span>':'')+'<span>'+lbl+'</span><span class="c">'+c+'</span></button>';};
  var h='<div class="nx-top"><h2>Notas</h2><button class="nx-new" onclick="ntNueva(\'nota\')">'+v3Ic('plus',13)+'Nueva</button></div>'+
    '<label class="nx-bus">'+v3Ic('busca',14)+'<input id="nx-q" placeholder="Buscar en tus notas" value="'+calEsc(nx_q)+'" oninput="nx_q=this.value;nxPintarLista()"></label>'+
    fb('todas','','Todas',null,arr.length)+fb('pin','','Fijadas',null,cnt(function(n){return n.pin;}));
  var obC=obs.filter(function(o){return cnt(function(n){return n.obj===o.id;})>0||(nx_f.t==='obj'&&nx_f.id===o.id);});
  if(obC.length)h+='<div class="nx-g">Por objetivo</div>'+obC.map(function(o){var a=null;try{a=o.area?areaGet(o.area):null;}catch(e){}return fb('obj',o.id,calEsc(o.n),a?areaPal(a).dot:'#D77FA1',cnt(function(n){return n.obj===o.id;}));}).join('');
  var arC=ars.filter(function(a){return cnt(function(n){return n.area===a.id;})>0;});
  if(arC.length)h+='<div class="nx-g">Áreas</div>'+arC.map(function(a){return fb('area',a.id,calEsc(a.n),areaPal(a).dot,cnt(function(n){return n.area===a.id;}));}).join('');
  return h+'<div class="nx-list" id="nx-list"></div>';}
function nxPintarLista(){var el=document.getElementById('nx-list');if(!el)return;
  var arr=notasLoad().filter(nxPasa).sort(function(a,b){return (b.pin?1:0)-(a.pin?1:0)||(b.upd||+b.id)-(a.upd||+a.id);});
  el.innerHTML=arr.length?arr.map(function(n){var tt=nxTono(n);return '<a class="nx-it'+(n.id===nx_sel?' on':'')+'" id="nx-it-'+n.id+'"'+(tt?' style="--nxt:'+tt[1]+'"':'')+' onclick="nxAbrir(\''+n.id+'\')"><b>'+nxDot(n)+(n.pin?'· ':'')+calEsc(n.titulo||'Sin título')+'</b><small>'+calEsc(nxResumen(n))+'</small></a>';}).join(''):'<div class="v3-mut" style="font-size:12.5px;padding:10px">'+(nx_q?'No encontré nada.':'No hay notas acá todavía.')+'</div>';}
function nxEdHTML(n){
  if(!n)return '<div class="nx-vacio">'+v3Ic('nota',34,1.2)+'<div>Elegí una nota de la izquierda<br>o creá una nueva.</div><button class="nx-new" onclick="ntNueva(\'nota\')">'+v3Ic('plus',13)+'Nueva nota</button></div>';
  var obs=[];try{obs=obLoad();}catch(e){}var ars=[];try{ars=areasLoad();}catch(e){}
  var o=n.obj?obs.find(function(x){return x.id===n.obj;}):null;var a=n.area?(function(){try{return areaGet(n.area);}catch(e){return null;}})():null;
  var bc=[a?calEsc(a.n):'',o?calEsc(o.n):''].filter(Boolean).join(' / ');
  var its=(n.items||[]).map(function(i){return '<div class="nx-li'+(i.done?' done':'')+'"><button class="v3-ck'+(i.done?' on':'')+'" onclick="nxItem(\''+n.id+'\',\''+i.id+'\',\'t\')" aria-label="Tildar">'+(i.done?v3Ic('chk',11,3):'')+'</button><input type="text" value="'+calEsc(i.texto||'')+'" oninput="nxItemTx(\''+n.id+'\',\''+i.id+'\',this.value)"><button class="nx-x" aria-label="Quitar" onclick="nxItem(\''+n.id+'\',\''+i.id+'\',\'x\')">✕</button></div>';}).join('');
  return '<button class="nx-back" onclick="nx_sel=null;rNotas()">‹ Notas</button>'+
    '<div class="nx-bc">'+(bc?bc+' · ':'')+'editado '+nxHace(n.upd||+n.id)+'</div>'+
    '<textarea class="nx-tit" id="nx-tit" rows="1" placeholder="Sin título" oninput="nxCampo(\''+n.id+'\',\'titulo\',this.value.replace(/\\n/g,\' \'));this.style.height=\'auto\';this.style.height=this.scrollHeight+\'px\'" onkeydown="if(event.key===\'Enter\'){event.preventDefault();var t=document.getElementById(\'nx-txt\');if(t)t.focus();}">'+calEsc(n.titulo||'')+'</textarea>'+
    '<div class="nx-props"><select onchange="nxCampo(\''+n.id+'\',\'area\',this.value,1)"><option value="">Área</option>'+ars.map(function(x){return '<option value="'+x.id+'"'+(n.area===x.id?' selected':'')+'>'+calEsc(x.n)+'</option>';}).join('')+'</select>'+
      '<select onchange="nxCampo(\''+n.id+'\',\'obj\',this.value,1)"><option value="">Objetivo</option>'+obs.filter(function(x){return !x.done||x.id===n.obj;}).map(function(x){return '<option value="'+x.id+'"'+(n.obj===x.id?' selected':'')+'>'+calEsc(x.n)+'</option>';}).join('')+'</select>'+
      '<span class="nx-tonos" role="group" aria-label="Color">'+['']. concat(Object.keys(NX_TONOS)).map(function(k){var t=NX_TONOS[k];return '<button class="nx-tn'+((n.tono||'')===k?' on':'')+'" title="'+(k?k.charAt(0).toUpperCase()+k.slice(1):'Sin color')+'" aria-label="'+(k||'Sin color')+'" style="'+(t?'background:'+t[0]+';color:'+t[0]:'')+'" onclick="nxCampo(\''+n.id+'\',\'tono\',\''+k+'\',1)">'+(k?'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':'')+'</button>';}).join('')+'</span>'+
      '<button class="nx-pb'+(n.pin?' on':'')+'" onclick="nxCampo(\''+n.id+'\',\'pin\','+(!n.pin)+',1)">'+(n.pin?'Fijada':'Fijar')+'</button><button class="nx-pb rojo" onclick="nxBorrar(\''+n.id+'\')">Borrar</button></div>'+
    '<textarea class="nx-txt" id="nx-txt" placeholder="Escribí acá…" oninput="nxCampo(\''+n.id+'\',\'texto\',this.value);nxAuto(this)">'+calEsc(n.texto||'')+'</textarea>'+
    '<div class="nx-h">Checklist</div><div id="nx-items">'+its+'</div>'+
    '<div class="nx-li"><span style="width:19px;display:flex;color:#C9BDB6">'+v3Ic('plus',14)+'</span><input type="text" id="nx-newit" placeholder="Agregar ítem" onkeydown="if(event.key===\'Enter\'){nxItemAdd(\''+n.id+'\',this.value);}"></div>'+
    '<div class="nx-h">Imágenes y archivos</div><div class="nx-adj" id="nx-adj"></div>'+
    '<label class="nx-up">'+v3Ic('plus',14)+'Subir fotos o archivos<input type="file" multiple style="display:none" onchange="nt_actual=\''+n.id+'\';ntSubir(this.files);this.value=\'\'"></label>';}
function nxPintarAdj(sub){var el=document.getElementById('nx-adj');if(!el||!nx_sel)return;var n=ntGet(nx_sel);
  var h=(n&&n.adj||[]).map(function(a){var img=(a.tipo||'').indexOf('image')===0;
    return '<a class="nx-a" href="'+a.url+'" target="_blank" rel="noopener">'+(img?'<img src="'+a.url+'" alt="'+calEsc(a.nombre)+'" loading="lazy">':'<div class="fl"><b>'+calEsc(ntAdjIcono(a.tipo,a.nombre))+'</b>'+calEsc(a.nombre)+'</div>')+'<button class="nx-x" aria-label="Quitar" onclick="event.preventDefault();event.stopPropagation();nt_actual=\''+n.id+'\';ntAdjBorrar(\''+a.id+'\')">✕</button></a>';}).join('');
  (sub||[]).forEach(function(nm){h+='<div class="nx-a"><div class="fl"><b>SUBIENDO</b>'+calEsc(nm)+'</div></div>';});el.innerHTML=h;}
var _ntPintarAdjNX=ntPintarAdj;ntPintarAdj=function(sub){try{_ntPintarAdjNX.apply(this,arguments);}catch(e){}try{nxPintarAdj(sub);if(nx_sel)nxPintarLista();}catch(e){}};
function nxAuto(t){if(!t)return;t.style.height='auto';t.style.height=Math.max(120,t.scrollHeight)+'px';}
var NX_TONOS={fandango:['#B53389','#FBEFF6'],rosa:['#CC8799','#FBF1F3'],lila:['#8E78C4','#F5F1FC'],salvia:['#77957B','#F0F5F0'],cielo:['#5F8FC9','#EEF4FB'],moka:['#8A6A5A','#F6F1EE'],menta:['#4E9A94','#EBF6F5']};
function nxTono(n){return n&&n.tono&&NX_TONOS[n.tono]?NX_TONOS[n.tono]:null;}
function nxDot(n){var t=nxTono(n);return t?'<i class="nx-dot" style="background:'+t[0]+'"></i>':'';}
function nxCampo(id,k,v,re){ntUpd(id,function(n){n[k]=v;});
  if(re){rNotas();return;}
  clearTimeout(nx_t);nx_t=setTimeout(function(){var n=ntGet(id);var it=document.getElementById('nx-it-'+id);if(n&&it)it.innerHTML='<b>'+nxDot(n)+(n.pin?'· ':'')+calEsc(n.titulo||'Sin título')+'</b><small>'+calEsc(nxResumen(n))+'</small>';},250);}
function nxItemAdd(id,t){t=(t||'').trim();if(!t)return;ntUpd(id,function(n){if(!n.items)n.items=[];n.items.push({id:String(Date.now()),texto:t,done:false});});rNotas();setTimeout(function(){var i=document.getElementById('nx-newit');if(i)i.focus();},30);}
function nxItemTx(id,iid,v){ntUpd(id,function(n){var i=(n.items||[]).find(function(x){return x.id===iid;});if(i)i.texto=v;});}
function nxItem(id,iid,op){ntUpd(id,function(n){if(op==='x')n.items=(n.items||[]).filter(function(x){return x.id!==iid;});else{var i=(n.items||[]).find(function(x){return x.id===iid;});if(i)i.done=!i.done;}});rNotas();}
function nxBorrar(id){nt_actual=id;var antes=notasLoad().length;try{ntBorrar();}catch(e){}if(notasLoad().length<antes){nx_sel=null;rNotas();}}
function nxAbrir(id){nx_sel=id;nt_actual=id;rNotas();}
ntNueva=function(tipo){var arr=notasLoad();var n={id:String(Date.now()),tipo:tipo||'nota',titulo:'',texto:'',items:[],color:'#FFFFFF',pin:false,upd:Date.now()};
  if(nx_f.t==='obj')n.obj=nx_f.id;if(nx_f.t==='area')n.area=nx_f.id;if(nx_f.t==='pin')n.pin=true;
  arr.unshift(n);notasStore(arr);nx_sel=n.id;nt_actual=n.id;if(aSection!=='notas')goSection('notas');else rNotas();setTimeout(function(){var t=document.getElementById('nx-tit');if(t)t.focus();},60);};
var _rNotasNX=rNotas;
rNotas=function(){var w=document.querySelector('#view-notas .nv-wrap');if(!w)return _rNotasNX.apply(this,arguments);
  var arr=notasLoad();if(nx_sel&&!arr.find(function(n){return n.id===nx_sel;}))nx_sel=null;
  var n=nx_sel?ntGet(nx_sel):null;
  w.innerHTML='<div class="nx'+(n?' abierta':'')+'"><aside class="nx-side">'+nxSideHTML(arr)+'</aside><main class="nx-ed"'+(nxTono(n)?' style="--nxt:'+nxTono(n)[1]+';--nxc:'+nxTono(n)[0]+'"':'')+'>'+nxEdHTML(n)+'</main></div>';
  nxPintarLista();if(n){nxPintarAdj();nxAuto(document.getElementById('nx-txt'));var tt=document.getElementById('nx-tit');if(tt){tt.style.height='auto';tt.style.height=tt.scrollHeight+'px';}}};
// desde cada objetivo: botón para ver sus notas
var _obCardNX=obCard;obCard=function(o,tl){var h=_obCardNX.apply(this,arguments);var c=0;try{c=notasLoad().filter(function(n){return n.obj===o.id;}).length;}catch(e){}
  return h.replace('<button class="ob-more"','<button class="ob-more" aria-label="Notas del objetivo" title="Notas" onclick="nxIrObj(\''+o.id+'\')" style="font-size:11.5px;gap:4px">'+v3Ic('nota',15)+(c?c:'')+'</button><button class="ob-more"');};

// ═══ v4 · menú de ajustes y estado de guardado ═══
function v4Menu(ev){ev.stopPropagation();var m=document.getElementById('v4-menu');if(m){m.remove();return;}
  m=document.createElement('div');m.id='v4-menu';m.className='v4-menu';
  var osc=document.body.classList.contains('theme-dark');
  m.innerHTML='<button onclick="v4MenuX();areasEditar()">'+v3Ic('ar',16)+'Áreas y colores</button><button onclick="v4MenuX();themeToggle()">'+v3Ic('tema',16)+(osc?'Modo claro':'Modo oscuro')+'</button><button onclick="v4MenuX();syncTodo();setTimeout(v4Sync,2500)">'+v3Ic('sync',16)+'Sincronizar ahora</button>';
  document.body.appendChild(m);var b=ev.currentTarget.getBoundingClientRect();m.style.left=b.left+'px';m.style.bottom=(window.innerHeight-b.top+8)+'px';m.style.width=b.width+'px';
  setTimeout(function(){document.addEventListener('click',v4MenuX,{once:true});},0);}
function v4MenuX(){var m=document.getElementById('v4-menu');if(m)m.remove();}
function v4Sync(){var t=document.getElementById('v4-sync'),d=document.getElementById('v4-dot');if(!t)return;var err='';try{err=lastSyncError;}catch(e){}
  if(err){t.textContent='Sin conexión';d.className='v4-dot off';}else{t.textContent='Todo guardado';d.className='v4-dot';}}
setInterval(v4Sync,4000);setTimeout(v4Sync,1500);

// ═══ v5 · paleta Fandango · Puce · Xanadu ═══
var V5_COLORES=[['Fandango','#B53389','entre el rosa y el morado, con carácter'],['Puce','#CC8799','un rosa empolvado, suave y antiguo'],['Xanadu','#77957B','verde de hoja, calmo y natural'],['Glicina','#A48CC8','lila de flor de primavera'],['Moka','#8A6A5A','marrón de café con leche'],['Rosa té','#D9A3A8','rosa tibio de taza de porcelana'],['Salvia','#9DB29A','verde suave de hierba seca']];

// ═══ v6 · tareas por fecha: filas finas y limpias ═══
function v6Dot(c){return '<i class="v6-dot" style="background:'+c+'"></i>';}
areaFiltroHTML=function(){
  return '<div class="ar-bar v6-chips"><button class="ar-chip'+(!area_filtro?' on':'')+'" onclick="areaFiltrar(\'\')">Todas</button>'+
    areasLoad().map(function(a){var p=areaPal(a);return '<button class="ar-chip'+(area_filtro===a.id?' on':'')+'" onclick="areaFiltrar(\''+a.id+'\')">'+v6Dot(p.dot)+calEsc(a.n)+'</button>';}).join('')+
    '<button class="ar-chip ar-edit" title="Editar áreas" onclick="areasEditar()">'+v3Ic('ar',14)+'</button></div>';};
tarFila=function(t,opts){opts=opts||{};var h=tarHoy(),m=[];
  if(t.fecha&&(opts.fecha!==false||(!t.done&&t.fecha<h))){var late=!t.done&&t.fecha<h;
    m.push('<span'+(late?' class="late"':'')+'>'+(t.fecha===h?'Hoy':t.fecha===tarSumarDias(h,1)?'Mañana':tarFechaTxt(t.fecha))+'</span>');}
  if(t.hora)m.push('<span>'+t.hora+'</span>');
  if(t.monto)m.push('<span class="mo">'+tarMonto(t.monto)+'</span>');
  if(t.rep)m.push('<span>↻ '+CAL_REP_TXT[t.rep]+'</span>');
  if(t.area){var a=areaGet(t.area);if(a)m.push('<span>'+v6Dot(areaPal(a).dot)+calEsc(a.n)+'</span>');}
  if(t.nota)m.push('<span class="no">'+calEsc(t.nota)+'</span>');
  var mv=!t.done?'<div class="v6-mv">'+(t.fecha!==h?'<button onclick="event.stopPropagation();tarMover(\''+t.id+'\',\'hoy\')">Hoy</button>':'')+'<button onclick="event.stopPropagation();tarMover(\''+t.id+'\',\'manana\')">Mañana</button><button onclick="event.stopPropagation();tarMover(\''+t.id+'\',\'lunes\')">Lunes</button></div>':'';
  return '<div class="tr-row v6-r'+(t.done?' done':'')+'">'+
    '<button class="v6-ck'+(t.done?' on':'')+'" aria-label="Hecha" onclick="tarToggleAnim(\''+t.id+'\',this)">'+(t.done?'<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':'')+'</button>'+
    '<div class="v6-tx" onclick="tarAbrir(\''+t.id+'\')"><b>'+calEsc(t.t)+'</b>'+(m.length?'<div class="v6-mt">'+m.join('<em>·</em>')+'</div>':'')+'</div>'+mv+
    '<button class="v6-st'+(t.prio?' on':'')+'" title="Importante" onclick="tarPrio(\''+t.id+'\')">★</button></div>';};
tarGrupo=function(titulo,lista,opts,clase){if(!lista.length)return '';
  return '<div class="v6-gh'+(clase?' '+clase:'')+'"><span class="sq"></span>'+titulo+'<span class="n">'+lista.length+'</span></div><div class="v6-grp">'+lista.sort(tarOrden).map(function(t){return tarFila(t,opts);}).join('')+'</div>';};
