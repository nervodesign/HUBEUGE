// ═══════════════════════════════════════
// PARQUE FUTURA — inquilinos, cobros y servicios
// ═══════════════════════════════════════
var PF_UNIDADES=[{"id": "PA_A", "n": "PA \"A\"", "gasMed": "PA", "pGas": 33.33, "pEpec": 18, "pAgua": 15}, {"id": "PA_B", "n": "PA \"B\"", "gasMed": "PA", "pGas": 33.33, "pEpec": 12.75, "pAgua": 15}, {"id": "PA_C", "n": "PA \"C\"", "gasMed": "PA", "pGas": 33.33, "pEpec": 14.75, "pAgua": 15}, {"id": "PB_A", "n": "PB \"A\"", "gasMed": "PB", "pGas": 30, "pEpec": 20, "pAgua": 15}, {"id": "PB_B", "n": "PB \"B\"", "gasMed": "PB", "pGas": 30, "pEpec": 11.25, "pAgua": 15}, {"id": "PB_C", "n": "PB \"C\"", "gasMed": "PB", "pGas": 40, "pEpec": 15.99, "pAgua": 15}, {"id": "LOCAL", "n": "LOCAL", "gasMed": "", "pGas": 0, "pEpec": 7.25, "pAgua": 10}];
var pf_mes=null,pf_edit=null;
var PF_FREC={Mensual:1,Bimestral:2,Trimestral:3,Cuatrimestral:4,Semestral:6,Anual:12};
function pfLoad(){try{var v=localStorage.getItem('hub_pf');return v?JSON.parse(v):null;}catch(e){return null;}}
function pfStore(d){localStorage.setItem('hub_pf',JSON.stringify(d));markUpdated('hub_pf');sbSchedulePush();}
function pfMod(fn){var d=pfLoad();fn(d);pfStore(d);rParque();}
function pfR2(x){return Math.round((Number(x)||0)*100)/100;}
function pfIn(v){return v===''||v==null?'':String(v).replace('.',',');}
function $m(n){n=pfR2(n);var dec=Math.abs(n%1)>0.004;return(n<0?'-':'')+'$'+Math.abs(n).toLocaleString('es-AR',{minimumFractionDigits:dec?2:0,maximumFractionDigits:2});}
function pfNum(v){if(v===''||v==null)return 0;if(typeof v==='number')return v;var s=String(v).replace(/\$/g,'').replace(/\s/g,'').replace('%','');if(s.indexOf(',')>=0)s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return Number(s)||0;}
function pfMesKey(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}
function pfMesLbl(k,corto){var p=k.split('-');var m=CAL_MESES[+p[1]-1];return (corto?m.slice(0,3):m.charAt(0).toUpperCase()+m.slice(1))+' '+p[0];}
function pfMesMov(k,n){var p=k.split('-');return pfMesKey(new Date(+p[0],+p[1]-1+n,1));}
function pfUni(d,id){return d.unidades.find(function(u){return u.id===id;});}
function pfInqAct(d,u){return d.inquilinos.find(function(i){return i.u===u&&i.activo;});}
function pfFecha(iso){if(!iso)return '—';var p=iso.split('-');return p[2]+'/'+p[1]+'/'+p[0];}
function pfProxAjuste(i){if(!i.ultAj||!PF_FREC[i.frec])return '';var p=i.ultAj.split('-');return calISO(new Date(+p[0],+p[1]-1+PF_FREC[i.frec],+p[2]));}
function pfDias(iso){if(!iso)return 9999;return Math.round((calParse(iso)-calParse(calISO(new Date())))/86400000);}

// ── cálculo de cada renglón del mes ──
function pfLinea(d,k,uid){
  var m=d.meses[k];if(!m)return null;var l=m.lin[uid];if(!l||l.vacio)return null;
  var u=pfUni(d,uid)||{};var b=m.bol||{};var ov=l.ov||{};
  var gas,epec,agua;
  if(l.fijo){gas=l.gas||0;epec=l.epec||0;agua=l.agua||0;}
  else{
    var pg=l.pGas!=null?l.pGas:u.pGas,pe=l.pEpec!=null?l.pEpec:u.pEpec,pa=l.pAgua!=null?l.pAgua:u.pAgua;
    var gb=u.gasMed==='PA'?(b.gasPA||0):u.gasMed==='PB'?(b.gasPB||0):0;
    gas=pfR2(gb*(pg||0)/100);epec=pfR2((b.epec||0)*(pe||0)/100);agua=pfR2((b.agua||0)*(pa||0)/100);
  }
  if(ov.gas!=null&&ov.gas!=='')gas=pfNum(ov.gas);if(ov.epec!=null&&ov.epec!=='')epec=pfNum(ov.epec);if(ov.agua!=null&&ov.agua!=='')agua=pfNum(ov.agua);
  var extra=(l.extras||[]).reduce(function(s,x){return s+pfNum(x.m);},0);
  var tot=pfR2(gas+epec+agua+(l.alq||0)+extra);
  var pag=(l.pagos||[]).reduce(function(s,p){return s+pfNum(p.m);},0);
  pag=pfR2(pag);if(pag>0&&Math.abs(tot-pag)<10)pag=tot; // diferencias de redondeo del Excel
  var est=tot<=0?'—':pag>tot?'A favor':pag>=tot?'Abonado':pag>0?'Parcial':'Pendiente';
  return{uid:uid,u:u,n:l.n,gas:gas,epec:epec,agua:agua,alq:l.alq||0,extras:l.extras||[],extra:extra,tot:tot,pag:pag,saldo:tot-pag,est:est,l:l};
}
function pfVacio(d,k,uid){
  var m=d.meses[k];if(!m)return 0;var l=m.lin[uid];if(!l||!l.vacio)return 0;if(l.vacTot!=null)return l.vacTot;
  var u=pfUni(d,uid)||{};var b=m.bol||{};
  var pg=l.pGas!=null?l.pGas:u.pGas,pe=l.pEpec!=null?l.pEpec:u.pEpec,pa=l.pAgua!=null?l.pAgua:u.pAgua;
  var gb=u.gasMed==='PA'?(b.gasPA||0):u.gasMed==='PB'?(b.gasPB||0):0;
  return pfR2(pfR2(gb*(pg||0)/100)+pfR2((b.epec||0)*(pe||0)/100)+pfR2((b.agua||0)*(pa||0)/100));
}
function pfMesTot(d,k){
  var r={tot:0,pag:0,saldo:0,favor:0,alq:0,serv:0,lineas:[]};var m=d.meses[k];if(!m)return r;
  d.unidades.forEach(function(u){var x=pfLinea(d,k,u.id);if(!x)return;r.lineas.push(x);r.tot+=x.tot;r.pag+=Math.min(x.pag,x.tot);r.saldo+=Math.max(0,x.saldo);r.favor+=Math.max(0,-x.saldo);r.alq+=x.alq;});
  r.vac=d.unidades.reduce(function(s,u){return s+pfVacio(d,k,u.id);},0);
  var b=m.bol||{};r.serv=(b.gasPA||0)+(b.gasPB||0)+(b.epec||0)+(b.agua||0)+(pfNum(m.gastos)||0);
  return r;
}
// % efectivos de un renglón (si es un monto fijo, se deduce de las boletas)
function pfPctDe(d,k,uid){
  var u=pfUni(d,uid)||{};var r={pGas:u.pGas,pEpec:u.pEpec,pAgua:u.pAgua};if(!k||!d.meses[k])return r;
  var m=d.meses[k],l=m.lin[uid]||{},b=m.bol||{};
  if(l.pGas!=null)r.pGas=l.pGas;if(l.pEpec!=null)r.pEpec=l.pEpec;if(l.pAgua!=null)r.pAgua=l.pAgua;
  if(l.fijo&&!l.vacio){var gb=u.gasMed==='PA'?b.gasPA:u.gasMed==='PB'?b.gasPB:0;
    if(gb&&l.gas!=null)r.pGas=Math.round(l.gas/gb*10000)/100;if(b.epec&&l.epec!=null)r.pEpec=Math.round(l.epec/b.epec*10000)/100;if(b.agua&&l.agua!=null)r.pAgua=Math.round(l.agua/b.agua*10000)/100;}
  return r;
}
function pfMarcarCobrado(k){
  if(!confirm('¿Marcar todo '+pfMesLbl(k)+' como cobrado?'))return;
  pfMod(function(d){d.unidades.forEach(function(u){var x=pfLinea(d,k,u.id);if(!x||x.saldo<=0)return;var l=d.meses[k].lin[u.id];l.pagos=(l.pagos||[]).concat([{m:pfR2(x.saldo),f:''}]);});});
  showToast('✓ '+pfMesLbl(k)+' marcado como cobrado');
}
// deja fijos los montos de un mes, tal cual están
function pfCongelar(d,k){var m=d.meses[k];
  d.unidades.forEach(function(u){var l=m.lin[u.id];if(!l)return;
    if(l.vacio){l.vacTot=pfVacio(d,k,u.id);return;}
    var x=pfLinea(d,k,u.id);l.gas=x.gas;l.epec=x.epec;l.agua=x.agua;l.fijo=true;delete l.ov;});
  m.cerrado=true;}
function pfMesCerrar(k){
  if(!confirm('¿Cerrar '+pfMesLbl(k)+'? Los montos quedan congelados tal cual están ahora. Vas a poder seguir anotando pagos.'))return;
  pfMod(function(d){pfCongelar(d,k);});
  showToast(pfMesLbl(k)+' cerrado');
}
function pfMesReabrir(k){if(!confirm('¿Reabrir '+pfMesLbl(k)+' para corregir? Los montos siguen como estaban hasta que cambies algo.'))return;pfMod(function(d){d.meses[k].cerrado=false;});}
function pfVaciar(){
  var k=pf_mes,uid=pf_edit;
  if(!confirm('¿Marcar esta unidad como vacía en '+pfMesLbl(k)+'? No se le cobra nada este mes y sus servicios quedan a tu cargo.'))return;
  pfMod(function(d){var l=d.meses[k].lin[uid];var u=pfUni(d,uid);d.meses[k].lin[uid]={vacio:true,pGas:l.pGas!=null?l.pGas:u.pGas,pEpec:l.pEpec!=null?l.pEpec:u.pEpec,pAgua:l.pAgua!=null?l.pAgua:u.pAgua};});
  document.getElementById('pf-lmodal').classList.remove('on');
}
function pfOcupar(uid){
  var k=pf_mes;var d=pfLoad();var u=pfUni(d,uid);var i=pfInqAct(d,uid);
  var n=prompt('¿Quién ocupa '+u.n+' en '+pfMesLbl(k)+'?',i?i.n:'');if(n===null||!n.trim())return;
  var a=prompt('Alquiler de ese mes ($)',i?i.alq:'');if(a===null)return;
  pfMod(function(d){var l=d.meses[k].lin[uid]||{};d.meses[k].lin[uid]={n:n.trim(),inq:i?i.id:'',alq:pfNum(a),pGas:l.pGas!=null?l.pGas:u.pGas,pEpec:l.pEpec!=null?l.pEpec:u.pEpec,pAgua:l.pAgua!=null?l.pAgua:u.pAgua,pagos:[]};});
}
var PFX_I={doc:'<path d="M6 3.5h9l3.5 3.5V20.5H6z"/><path d="M14.5 3.5V7.5h4"/>',alert:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.3v.2"/>',puerta:'<path d="M6 20.5V4h12v16.5M3.5 20.5h17"/><circle cx="14.5" cy="12.5" r=".6"/>',ajuste:'<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',img:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>',wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/>'};
function pfxIc(k,s){return '<svg width="'+(s||15)+'" height="'+(s||15)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PFX_I[k]+'</svg>';}
function pfEstTag(e){var c={'Abonado':'background:#E6F1E9;color:#3F7351','A favor':'background:#E7F0FA;color:#3F6FA8','Parcial':'background:#FBEAF1;color:#A3446C','Pendiente':'background:#F0EBFA;color:#6C56A8'}[e]||'background:#F5F2F2;color:#7D6F68';return '<span class="tg" style="'+c+'">'+e+'</span>';}

// ── RESUMEN ──
function pfAlertas(d){
  var a=[];var hoyk=pfMesKey();
  d.inquilinos.filter(function(i){return i.activo;}).forEach(function(i){
    var u=pfUni(d,i.u);var fin=pfVence(i),dv=pfDias(fin);
    if(fin&&dv<0)a.push({c:'#B0675C',t:'Contrato vencido · '+u.n+' — '+i.n,s:'Venció el '+pfFecha(fin),f:calISO(new Date()),tar:'Renovar contrato '+u.n+' ('+i.n+')'});
    else if(fin&&dv<=90)a.push({c:'#D4AE3E',t:'Vence contrato · '+u.n+' — '+i.n,s:'El '+pfFecha(fin)+' (en '+dv+' días)',f:fin,tar:'Vence contrato '+u.n+' ('+i.n+')'});
    var pa=pfProxAjuste(i),dp=pfDias(pa);
    if(pa&&dp<=30)a.push({c:dp<0?'#B0675C':'#5B7FC0',t:'Actualizar alquiler · '+u.n+' — '+i.n,s:(dp<0?'Tocaba el ':'Toca el ')+pfFecha(pa)+' ('+i.frec.toLowerCase()+')',f:pa<calISO(new Date())?calISO(new Date()):pa,tar:'Actualizar alquiler '+u.n+' ('+i.n+')'});
  });
  d.unidades.forEach(function(u){if(!pfInqAct(d,u.id))a.push({c:'#9C958C',t:u.n+' está vacía',s:'Sin inquilino activo'});});
  Object.keys(d.meses).sort().forEach(function(k){if(k>=hoyk)return;pfMesTot(d,k).lineas.forEach(function(x){if(x.saldo>0)a.push({c:'#B0675C',t:'Deuda '+pfMesLbl(k)+' · '+x.u.n+' — '+x.n,s:'Debe '+$m(x.saldo),go:k});});});
  return a;
}
function pfAgendar(t,f){var a=tarLoad();a.push({id:String(Date.now()),t:t,fecha:f||calISO(new Date()),area:'parque',done:false,prio:false,nota:'',rep:''});tarStore(a);showToast('✓ Agregada a Tareas (Parque Futura)');}
// ── COBROS DEL MES ──
function pfBol(campo,v){var k=pf_mes;pfMod(function(d){d.meses[k].bol[campo]=pfNum(v);});}
function pfGastos(v){var k=pf_mes;pfMod(function(d){d.meses[k].gastos=pfNum(v);});}
// editar renglón
function pfLineaAbrir(uid){
  var d=pfLoad();var x=pfLinea(d,pf_mes,uid);if(!x)return;pf_edit=uid;
  document.getElementById('pf-l-tit').textContent=x.u.n+' — '+(x.n||'')+' · '+pfMesLbl(pf_mes);
  var ov=x.l.ov||{};var cer=!!(d.meses[pf_mes]&&d.meses[pf_mes].cerrado);var dis=cer?' disabled':'';
  document.getElementById('pf-l-body').innerHTML=
    (cer?'<div class="pf-lock" style="margin:0 0 12px">🔒 Mes cerrado: los montos están congelados. Podés anotar pagos y notas.</div>':'')+
    '<div class="pf-f"><label style="grid-column:1/-1">Inquilino este mes<input id="pfl-n" value="'+calEsc(x.n||'')+'"'+dis+'></label></div>'+
    '<div class="pf-f">'+(x.u.gasMed?'<label>Gas<input id="pfl-gas" inputmode="decimal" value="'+pfIn(x.gas)+'"'+dis+'></label>':'')+'<label>Luz (EPEC)<input id="pfl-epec" inputmode="decimal" value="'+pfIn(x.epec)+'"'+dis+'></label><label>Agua<input id="pfl-agua" inputmode="decimal" value="'+pfIn(x.agua)+'"'+dis+'></label><label>Alquiler<input id="pfl-alq" inputmode="decimal" value="'+pfIn(x.alq)+'"'+dis+'></label></div>'+
    (function(){var pc=pfPctDe(d,pf_mes,uid);return '<div class="pf-f" style="margin-top:-2px">'+(x.u.gasMed?'<label>% gas<input inputmode="decimal" value="'+pfIn(pc.pGas)+'"'+dis+' onchange="pfPct(\''+uid+'\',\'pGas\',this.value);pfLineaAbrir(\''+uid+'\')"></label>':'')+'<label>% luz<input inputmode="decimal" value="'+pfIn(pc.pEpec)+'"'+dis+' onchange="pfPct(\''+uid+'\',\'pEpec\',this.value);pfLineaAbrir(\''+uid+'\')"></label><label>% agua<input inputmode="decimal" value="'+pfIn(pc.pAgua)+'"'+dis+' onchange="pfPct(\''+uid+'\',\'pAgua\',this.value);pfLineaAbrir(\''+uid+'\')"></label></div>';})()+
    (cer?'':'<div style="margin:-2px 0 10px;display:flex;gap:18px;flex-wrap:wrap"><a style="font-size:13px;color:#A35E70;text-decoration:underline;cursor:pointer" onclick="document.getElementById(\'pfl-alq\').value=0;document.getElementById(\'pfl-nota\').value=document.getElementById(\'pfl-nota\').value||\'Unidad libre — solo paga servicios\'">Este mes solo paga servicios (sin alquiler)</a><a style="font-size:13px;color:#B0675C;text-decoration:underline;cursor:pointer" onclick="pfVaciar()">Esta unidad quedó vacía este mes</a></div>')+
    '<div style="font-size:12px;color:#9A8E84;margin:-4px 0 12px">Si cambiás gas, luz o agua a mano, ese valor queda fijo y no se recalcula con las boletas. <a style="color:#A35E70;text-decoration:underline;cursor:pointer" onclick="pfLineaReset()">Volver al cálculo automático</a></div>'+
    '<div class="sec-h" style="margin-top:6px">Cargos extra</div><div id="pfl-extras">'+(x.extras.map(function(e,i){return pfExtraRow(e,i);}).join(''))+'</div><button class="nt-ib" onclick="document.getElementById(\'pfl-extras\').insertAdjacentHTML(\'beforeend\',pfExtraRow({c:\'\',m:\'\'},Date.now()))">+ Agregar cargo (ej: expensas, deuda anterior)</button>'+
    '<div class="sec-h">Pagos recibidos</div><div id="pfl-pagos">'+((x.l.pagos||[]).map(function(p,i){return pfPagoRow(p,i);}).join(''))+'</div><button class="nt-ib" onclick="document.getElementById(\'pfl-pagos\').insertAdjacentHTML(\'beforeend\',pfPagoRow({m:\'\',f:calISO(new Date())},Date.now()))">+ Registrar pago</button>'+
    '<div class="pf-sum">Total <b>'+$m(x.tot)+'</b> · Pagado <b>'+$m(x.pag)+'</b> · '+(x.saldo>0?'Falta <b style="color:#B0675C">'+$m(x.saldo)+'</b>':x.saldo<0?'A favor <b style="color:#2F5573">'+$m(-x.saldo)+'</b>':'<b style="color:#355B33">Al día ✓</b>')+'</div>'+
    '<textarea class="nv-in" id="pfl-nota" rows="2" placeholder="Nota del mes (opcional)" style="width:100%;box-sizing:border-box;resize:none;margin-top:10px">'+calEsc(x.l.nota||'')+'</textarea>';
  document.getElementById('pf-lmodal').classList.add('on');
}
function pfExtraRow(e,i){return '<div class="pf-row"><input class="nv-in" placeholder="Concepto" value="'+calEsc(e.c||'')+'" data-x="c"><input class="nv-in" placeholder="$ monto" inputmode="decimal" value="'+pfIn(e.m)+'" data-x="m" style="max-width:140px"><button class="nv-x" onclick="this.parentNode.remove()">✕</button></div>';}
function pfPagoRow(p,i){return '<div class="pf-row"><input class="nv-in" placeholder="$ monto" inputmode="decimal" value="'+pfIn(p.m)+'" data-p="m"><input class="nv-in" type="date" value="'+(p.f||'')+'" data-p="f" style="max-width:170px"><button class="nv-x" onclick="this.parentNode.remove()">✕</button></div>';}
function pfLineaReset(){var k=pf_mes,uid=pf_edit;pfMod(function(d){var l=d.meses[k].lin[uid];delete l.ov;delete l.fijo;});pfLineaAbrir(uid);}
function pfLineaGuardar(){
  var k=pf_mes,uid=pf_edit;var d0=pfLoad();var x=pfLinea(d0,k,uid);
  pfMod(function(d){
    var l=d.meses[k].lin[uid];l.ov=l.ov||{};
    if(!d.meses[k].cerrado)['gas','epec','agua'].forEach(function(c){var i=document.getElementById('pfl-'+c);if(!i)return;var v=pfNum(i.value);if(v!==x[c]){if(l.fijo)l[c]=v;else l.ov[c]=v;}});
    var cer=!!d.meses[k].cerrado;
    if(cer){l.pagos=Array.prototype.map.call(document.querySelectorAll('#pfl-pagos .pf-row'),function(r){return{m:pfNum(r.querySelector('[data-p=m]').value),f:r.querySelector('[data-p=f]').value};}).filter(function(p){return p.m;});l.nota=document.getElementById('pfl-nota').value.trim();return;}
    var nn=document.getElementById('pfl-n');if(nn&&nn.value.trim())l.n=nn.value.trim();
    l.alq=pfNum(document.getElementById('pfl-alq').value);
    l.extras=Array.prototype.map.call(document.querySelectorAll('#pfl-extras .pf-row'),function(r){return{c:r.querySelector('[data-x=c]').value.trim(),m:pfNum(r.querySelector('[data-x=m]').value)};}).filter(function(e){return e.c||e.m;});
    l.pagos=Array.prototype.map.call(document.querySelectorAll('#pfl-pagos .pf-row'),function(r){return{m:pfNum(r.querySelector('[data-p=m]').value),f:r.querySelector('[data-p=f]').value};}).filter(function(p){return p.m;});
    l.nota=document.getElementById('pfl-nota').value.trim();
  });
  document.getElementById('pf-lmodal').classList.remove('on');showToast('Guardado ✓');
}

// ── PDF y WhatsApp ──
function pfHoyTxt(){var n=new Date();return String(n.getDate()).padStart(2,'0')+'/'+String(n.getMonth()+1).padStart(2,'0')+'/'+n.getFullYear();}
function pfMembrete(sub){return '<div class="mb"><div class="mb-l"><div class="mb-n">PARQUE FUTURA</div><div class="mb-s">Administración de alquileres · Córdoba</div></div><div class="mb-r">'+sub+'</div></div>';}
function pfDetalleHTML(d,k,uid){
  var x=pfLinea(d,k,uid);if(!x)return '';
  var filas=(x.u.gasMed?[['Gas natural','Servicio',x.gas]]:[]).concat([['Energía eléctrica (EPEC)','Servicio',x.epec],['Agua','Servicio',x.agua],['Alquiler','Canon locativo del período',x.alq]]).concat(x.extras.map(function(e){return[e.c||'Otro concepto','Cargo adicional',pfNum(e.m)];}));
  return '<div class="pg">'+pfMembrete('Liquidación N.º '+k.replace('-','')+'-'+uid.replace('_',''))+
    '<h1>Liquidación mensual</h1><div class="per">Período: '+pfMesLbl(k)+'</div>'+
    '<table class="dat"><tr><th>Unidad</th><td>'+x.u.n+'</td><th>Fecha de emisión</th><td>'+pfHoyTxt()+'</td></tr><tr><th>Locatario/a</th><td colspan="3">'+calEsc(x.n||'')+'</td></tr></table>'+
    '<table class="det"><thead><tr><th>Concepto</th><th>Detalle</th><th class="r">Importe</th></tr></thead><tbody>'+
    filas.map(function(f){return '<tr><td>'+calEsc(f[0])+'</td><td class="mu">'+f[1]+'</td><td class="r">'+$m(f[2])+'</td></tr>';}).join('')+
    '</tbody><tfoot><tr><td colspan="2">TOTAL A ABONAR</td><td class="r">'+$m(x.tot)+'</td></tr>'+
    (x.pag?'<tr class="sub"><td colspan="2">Pagos recibidos</td><td class="r">'+$m(x.pag)+'</td></tr><tr class="sub"><td colspan="2">'+(x.saldo>0?'Saldo pendiente':'Saldo')+'</td><td class="r">'+$m(Math.max(0,x.saldo))+'</td></tr>':'')+'</tfoot></table>'+
    (x.l.nota?'<p class="obs"><b>Observaciones:</b> '+calEsc(x.l.nota)+'</p>':'')+
    '<p class="pie">Por favor, confirmar fecha de pago a la brevedad.</p>'+
    '<div class="ft">Parque Futura · Documento emitido el '+pfHoyTxt()+'</div></div>';
}
var PF_PDF_CSS='@page{size:A4;margin:18mm}body{font-family:Georgia,"Times New Roman",serif;color:#1B2433;margin:0;background:#fff}.pg{max-width:640px;margin:36px auto;padding:0 8px;page-break-after:always}.mb{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px double #1F3A5F;padding-bottom:12px;margin-bottom:28px}.mb-n{font-size:20px;letter-spacing:.32em;color:#1F3A5F;font-weight:700}.mb-s{font-family:Arial,Helvetica,sans-serif;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#5B6B82;margin-top:4px}.mb-r{font-family:Arial,Helvetica,sans-serif;font-size:10.5px;color:#5B6B82;letter-spacing:.06em;text-align:right}h1{font-size:24px;font-weight:400;color:#1F3A5F;margin:0;letter-spacing:.02em;text-transform:uppercase}.per{font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#4A5A72;margin:4px 0 22px}table{width:100%;border-collapse:collapse}.dat{font-family:Arial,Helvetica,sans-serif;font-size:13px;margin-bottom:24px;border:1px solid #C9D3E1}.dat th{background:#EEF2F8;color:#1F3A5F;text-align:left;font-weight:600;padding:8px 10px;width:22%;border:1px solid #C9D3E1;font-size:11.5px;text-transform:uppercase;letter-spacing:.05em}.dat td{padding:8px 10px;border:1px solid #C9D3E1}.det{font-family:Arial,Helvetica,sans-serif;font-size:13.5px}.det thead th{background:#1F3A5F;color:#fff;text-align:left;padding:9px 10px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:600}.det td{padding:10px;border-bottom:1px solid #DCE3EC}.det .mu{color:#6B7A90;font-size:12px}.r{text-align:right!important;font-variant-numeric:tabular-nums;white-space:nowrap}.det tfoot td{padding:12px 10px;font-weight:700;color:#1F3A5F;border-top:2px solid #1F3A5F;font-size:15px}.det tfoot tr.sub td{font-weight:400;font-size:13px;color:#33435A;border-top:1px solid #DCE3EC;padding:8px 10px}.obs{font-family:Arial,Helvetica,sans-serif;font-size:12.5px;color:#33435A;margin-top:18px;padding:10px 12px;background:#F5F7FB;border-left:3px solid #1F3A5F}.pie{font-size:14px;margin-top:26px;color:#1B2433;font-style:italic}.ft{font-family:Arial,Helvetica,sans-serif;margin-top:40px;padding-top:10px;border-top:1px solid #C9D3E1;font-size:10px;color:#7A889C;letter-spacing:.08em;text-transform:uppercase;text-align:center}h2{font-family:Arial,Helvetica,sans-serif;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:#1F3A5F;padding:7px 10px;margin:22px 0 0}.kv{display:grid;grid-template-columns:190px 1fr;font-family:Arial,Helvetica,sans-serif;font-size:13px;border:1px solid #C9D3E1;border-top:none}.kv b{background:#EEF2F8;color:#1F3A5F;font-weight:600;padding:7px 10px;border-top:1px solid #C9D3E1;font-size:12px}.kv span{padding:7px 10px;border-top:1px solid #C9D3E1}.gar{font-family:Arial,Helvetica,sans-serif;font-size:13px;border:1px solid #C9D3E1;border-top:none}.gar td{padding:8px 10px;border-top:1px solid #C9D3E1}.firma{display:flex;justify-content:space-between;gap:40px;margin-top:60px;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#5B6B82;text-align:center}.firma div{flex:1;border-top:1px solid #1B2433;padding-top:6px}@media print{.pg{margin:0 auto}}';
function pfAbrirPDF(titulo,cuerpo){
  var w=window.open('','_blank');if(!w){showToast('Activá las ventanas emergentes para generar el PDF');return;}
  w.document.write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>'+titulo+'</title><style>'+PF_PDF_CSS+'</style></head><body>'+cuerpo+'</body></html>');
  w.document.close();setTimeout(function(){w.print();},400);
}
function pfPDF(k,uid){var d=pfLoad();var x=pfLinea(d,k,uid);pfAbrirPDF('Parque Futura '+x.u.n+' '+pfMesLbl(k),pfDetalleHTML(d,k,uid));}
function pfPDFTodos(k){var d=pfLoad();pfAbrirPDF('Parque Futura '+pfMesLbl(k),d.unidades.map(function(u){return pfDetalleHTML(d,k,u.id);}).join(''));}
function pfWhats(k,uid){
  var d=pfLoad();var x=pfLinea(d,k,uid);var i=pfInqAct(d,uid);
  var t='*PARQUE FUTURA — '+x.u.n+'*\nDetalle '+pfMesLbl(k)+'\n\n'+(x.u.gasMed?'Gas: '+$m(x.gas)+'\n':'')+'Luz (EPEC): '+$m(x.epec)+'\nAgua: '+$m(x.agua)+'\nAlquiler: '+$m(x.alq)+'\n'+x.extras.map(function(e){return e.c+': '+$m(e.m)+'\n';}).join('')+'\n*TOTAL: '+$m(x.tot)+'*\n\nPor favor, confirmar fecha de pago a la brevedad.';
  var tel=(i&&i.tel||'').replace(/[^\d]/g,'');
  window.open('https://wa.me/'+(tel?tel:'')+'?text='+encodeURIComponent(t),'_blank');
}
function pfFichaPDF(id){
  var d=pfLoad();var i=d.inquilinos.find(function(x){return x.id===id;});var u=pfUni(d,i.u);
  var kv=function(arr){return '<div class="kv">'+arr.filter(function(a){return a[1];}).map(function(a){return '<b>'+a[0]+'</b><span>'+calEsc(String(a[1]))+'</span>';}).join('')+'</div>';};
  var ing=i.ingreso||{},sal=i.salida||{};
  var c='<div class="pg">'+pfMembrete('Ficha del locatario')+'<h1>'+calEsc(i.n)+'</h1><div class="per">Unidad '+u.n+' · '+(pfVencido(i)?'Contrato vencido':i.activo?'Contrato vigente':i.sig?'Contrato anterior, renovado':'Ex locatario/a')+' · Emitida el '+pfHoyTxt()+'</div>'+
    '<h2>Datos personales</h2>'+kv([['DNI',i.dni],['Domicilio',i.dom],['Teléfono',i.tel],['Correo electrónico',i.mail]])+
    '<h2>Contrato de locación</h2>'+kv([['Canon mensual vigente',i.alq?$m(i.alq):''],['Inicio',pfFecha(i.ini)],['Vencimiento',pfFecha(pfVence(i))],['Actualización',i.frec],['Último ajuste',pfFecha(i.ultAj)],['Próximo ajuste',pfFecha(pfProxAjuste(i))],['Proporción energía eléctrica',u.pEpec+'%'],['Proporción agua',u.pAgua+'%'],['Proporción gas',u.gasMed?u.pGas+'%':'']])+
    '<h2>Garantes</h2>'+((i.gar||[]).length?'<table class="gar">'+i.gar.map(function(g){var co=[g.dom,g.tel,g.mail].filter(Boolean).map(calEsc).join(' · ');return '<tr><td><b>'+calEsc(g.n)+'</b>'+(co?'<br><span style="color:#6B7A90;font-size:12px">'+co+'</span>':'')+(g.obs?'<br><span style="color:#6B7A90;font-size:12px">'+calEsc(g.obs)+'</span>':'')+'</td><td class="r">DNI '+calEsc(g.dni||'')+'</td></tr>';}).join('')+'</table>':'<div class="kv"><span style="grid-column:1/-1">Sin garantes registrados</span></div>')+
    (Object.keys(ing).length?'<h2>Acta de ingreso</h2>'+kv([['Fecha',pfFecha(ing.f)],['Depósito en garantía',ing.dep?$m(ing.dep):''],['Medidor energía eléctrica',ing.luz],['Medidor gas',ing.gas],['Medidor agua',ing.agua],['Llaves entregadas',ing.llaves],['Estado / inventario',ing.estado]]):'')+
    (Object.keys(sal).length?'<h2>Acta de salida</h2>'+kv([['Fecha',pfFecha(sal.f)],['Medidor energía eléctrica',sal.luz],['Medidor gas',sal.gas],['Medidor agua',sal.agua],['Llaves devueltas',sal.llaves],['Estado del inmueble',sal.estado],['Depósito devuelto',sal.dep?$m(sal.dep):''],['Descuentos / deudas',sal.desc]]):'')+
    (i.notas?'<h2>Observaciones</h2><div class="kv"><span style="grid-column:1/-1;white-space:pre-wrap">'+calEsc(i.notas)+'</span></div>':'')+
    '<div class="firma"><div>Firma locador/a</div><div>Firma locatario/a</div></div><div class="ft">Parque Futura · Documento emitido el '+pfHoyTxt()+'</div></div>';
  pfAbrirPDF('Ficha '+i.n,c);
}

// ── INQUILINOS ──
function pfInqNuevo(uid){
  var id='i'+Date.now();
  pfMod(function(d){d.inquilinos.push({id:id,u:uid,n:'',dni:'',alq:0,ini:calISO(new Date()),fin:'',frec:'Cuatrimestral',ultAj:calISO(new Date()),gar:[],tel:'',mail:'',notas:'',activo:true,ingreso:{f:calISO(new Date())},salida:{}});});
  pfInqAbrir(id,'ingreso',true);
}
var PF_CAMPOS_IO=[['f','Fecha','date'],['luz','Medidor luz'],['gas','Medidor gas'],['agua','Medidor agua'],['llaves','Llaves'],['estado','Estado del depto / inventario','area']];
function pfIOHTML(tipo,o){
  var c=PF_CAMPOS_IO.concat(tipo==='ingreso'?[['dep','Depósito ($)']]:[['dep','Depósito devuelto ($)'],['desc','Descuentos / deudas']]);
  return '<div class="pf-f">'+c.map(function(x){var v=o[x[0]]||'';
    return x[2]==='area'?'<label style="grid-column:1/-1">'+x[1]+'<textarea data-io="'+tipo+'.'+x[0]+'" rows="3">'+calEsc(v)+'</textarea></label>':'<label>'+x[1]+'<input data-io="'+tipo+'.'+x[0]+'" '+(x[2]==='date'?'type="date"':'')+' value="'+calEsc(v)+'"></label>';}).join('')+'</div>';
}
function pfInqAbrir(id,foco,nuevo){
  var d=pfLoad();var i=d.inquilinos.find(function(x){return x.id===id;});if(!i)return;var u=pfUni(d,i.u);pf_edit=id;
  document.getElementById('pf-i-tit').textContent=(nuevo?'Nuevo inquilino · ':'')+u.n+(i.n?' — '+i.n:'');
  var f=function(lbl,k,v,t){return '<label>'+lbl+'<input data-k="'+k+'" '+(t?'type="'+t+'"':'')+' value="'+calEsc(v==null?'':v)+'"></label>';};
  document.getElementById('pf-i-body').innerHTML=
    '<div class="sec-h" style="margin-top:0">Datos</div><div class="pf-f">'+f('Nombre','n',i.n)+f('DNI','dni',i.dni)+f('Teléfono (con código, ej 549351…)','tel',i.tel)+f('Correo','mail',i.mail)+f('Domicilio','dom',i.dom)+'</div>'+
    '<div class="sec-h">Contrato</div><div class="pf-f">'+f('Alquiler actual ($)','alq',i.alq?Number(i.alq).toLocaleString('es-AR',{maximumFractionDigits:2}):'')+f('Inicio','ini',i.ini,'date')+f('Fin','fin',i.fin,'date')+
      '<label>Frecuencia de ajuste<select data-k="frec">'+['','Mensual','Bimestral','Trimestral','Cuatrimestral','Semestral','Anual'].map(function(o){return '<option '+(o===i.frec?'selected':'')+'>'+o+'</option>';}).join('')+'</select></label>'+f('Último ajuste','ultAj',i.ultAj,'date')+'</div>'+
    '<div class="sec-h">Reparto de servicios de la unidad '+u.n+'</div><div class="pf-f">'+(u.gasMed?'<label>% gas (boleta '+u.gasMed+')<input data-u="pGas" value="'+pfIn(u.pGas)+'"></label>':'')+'<label>% luz (EPEC)<input data-u="pEpec" value="'+pfIn(u.pEpec)+'"></label><label>% agua<input data-u="pAgua" value="'+pfIn(u.pAgua)+'"></label></div>'+
    '<div class="sec-h" id="pfi-garantes">Garantes</div><div id="pfi-gar">'+(i.gar||[]).map(pfGarRow).join('')+'</div><button class="nt-ib" onclick="document.getElementById(\'pfi-gar\').insertAdjacentHTML(\'beforeend\',pfGarRow({}))">+ Agregar garante</button>'+
    '<div class="sec-h" id="pfi-ingreso">🔑 Ingreso</div>'+pfIOHTML('ingreso',i.ingreso||{})+
    '<div class="sec-h" id="pfi-salida">🚪 Salida</div>'+pfIOHTML('salida',i.salida||{})+
    (i.activo?'<label class="pf-chk"><input type="checkbox" id="pfi-sale"> Este inquilino ya se fue (la unidad queda libre)</label>':'')+
    '<div class="sec-h">Notas</div><textarea class="nv-in" data-k="notas" rows="4" style="width:100%;box-sizing:border-box;resize:vertical">'+calEsc(i.notas||'')+'</textarea>';
  document.getElementById('pf-i-borrar').style.display=nuevo?'none':'inline-block';
  document.getElementById('pf-imodal').classList.add('on');
  if(foco)setTimeout(function(){var e=document.getElementById('pfi-'+foco);if(e)e.scrollIntoView({behavior:'smooth',block:'start'});if(foco==='salida'){var c=document.getElementById('pfi-sale');if(c)c.checked=true;var fi=document.querySelector('[data-io="salida.f"]');if(fi&&!fi.value)fi.value=calISO(new Date());}},120);
}
var PF_GAR=[['n','Nombre y apellido'],['dni','DNI'],['dom','Domicilio'],['tel','Teléfono'],['mail','Correo'],['obs','Notas']];
function pfGarRow(g){return '<div class="pf-row pf-gar" data-id="'+calEsc(g.id||'')+'"><div class="pf-f">'+PF_GAR.map(function(c){return '<label>'+c[1]+'<input data-g="'+c[0]+'"'+(c[0]==='tel'?' type="tel"':c[0]==='mail'?' type="email"':'')+' value="'+calEsc(g[c[0]]||'')+'"></label>';}).join('')+'</div><button class="nv-x" aria-label="Quitar garante" onclick="this.parentNode.remove()">✕</button></div>';}
function pfInqGuardar(){
  var id=pf_edit;var B=document.getElementById('pf-i-body');
  pfMod(function(d){
    var i=d.inquilinos.find(function(x){return x.id===id;});var u=pfUni(d,i.u);
    B.querySelectorAll('[data-k]').forEach(function(e){var k=e.getAttribute('data-k');i[k]=k==='alq'?pfNum(e.value):e.value.trim();});
    B.querySelectorAll('[data-u]').forEach(function(e){u[e.getAttribute('data-u')]=pfNum(String(e.value).replace('%',''));});
    i.gar=Array.prototype.map.call(B.querySelectorAll('#pfi-gar .pf-row'),function(r,j){var g={id:r.getAttribute('data-id')||'g'+Date.now().toString(36)+j};PF_GAR.forEach(function(c){g[c[0]]=r.querySelector('[data-g='+c[0]+']').value.trim();});return g;}).filter(function(g){return PF_GAR.some(function(c){return g[c[0]];});});
    i.ingreso={};i.salida={};
    B.querySelectorAll('[data-io]').forEach(function(e){var p=e.getAttribute('data-io').split('.');var v=e.value.trim();if(v)i[p[0]][p[1]]=p[1]==='dep'?pfNum(v):v;});
    var s=document.getElementById('pfi-sale');if(s&&s.checked){i.activo=false;if(!i.salida.f)i.salida.f=calISO(new Date());}
    // si el mes actual ya existe y la unidad estaba vacía, sumarlo
    var k=pfMesKey();var m=d.meses[k];if(i.activo&&m&&m.lin[i.u]&&m.lin[i.u].vacio)m.lin[i.u]={n:i.n,inq:i.id,alq:i.alq,pagos:[]};
  });
  document.getElementById('pf-imodal').classList.remove('on');showToast('Guardado ✓');
}
function pfInqBorrar(){var id=pf_edit,i0=pfLoad().inquilinos.find(function(x){return x.id===id;})||{},D=i0.docs||[];if(!confirm('¿Borrar este inquilino y toda su ficha'+(D.length?', con sus '+D.length+' documentos':'')+'? (los cobros de los meses quedan)'))return;D.forEach(function(f){pqDocSacar(f.p).catch(function(){});});pfMod(function(d){pqRenVolver(d,id);d.inquilinos=d.inquilinos.filter(function(x){return x.id!==id;});});document.getElementById('pf-imodal').classList.remove('on');}

function pfImportar(f){
  if(!f)return;var r=new FileReader();
  r.onload=function(){try{var d=JSON.parse(r.result);if(!d.unidades||!d.inquilinos||!d.meses)throw 0;pfStore(d);pf_mes=null;rParque();showToast('Datos de Parque Futura cargados ✓');}catch(e){alert('Ese archivo no parece el de Parque Futura.');}};
  r.readAsText(f);
}


function pfReemplazar(f){
  if(!f)return;
  if(pfLoad()&&!confirm('Esto reemplaza TODO lo de Parque Futura por el contenido del archivo "'+f.name+'". Lo que cargaste a mano después de importarlo se pierde. ¿Seguir?'))return;
  pfImportar(f);
}
function pfExportar(){
  var d=pfLoad();if(!d){showToast('Todavía no hay datos para descargar');return;}
  var b=new Blob([JSON.stringify(d,null,1)],{type:'application/json'});var u=URL.createObjectURL(b);
  var a=document.createElement('a');a.href=u;a.download='parque_futura_copia_'+calISO(new Date())+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},2000);
}

var PF_AVISOS=[];
function pfYaAgendada(t){return tarLoad().some(function(x){return !x.done&&x.t===t;});}
function pfAgendarAviso(i,btn){
  var x=PF_AVISOS[i];if(!x)return;
  var f=x.f||calISO(new Date());
  if(pfYaAgendada(x.tar)){showToast('Ya estaba agendada');}
  else{pfAgendar(x.tar,f);}
  if(btn){var s=document.createElement('span');s.className='pf-agok';s.textContent='✓ Agendada '+(f===calISO(new Date())?'para hoy':'para el '+calParse(f).getDate()+'/'+(calParse(f).getMonth()+1));btn.replaceWith(s);}
  if(typeof navBadges==='function')navBadges();
}

// ── PARQUE FUTURA: monto inicial + 4 aumentos con fecha, en la ficha del inquilino ──
var AUM_CSS=document.createElement('style');AUM_CSS.textContent=''
+'.aum-t{display:flex;flex-direction:column;gap:8px}'
+'.aum-r{display:grid;grid-template-columns:120px 1fr 1fr 90px;gap:8px;align-items:center;background:#FBF7F3;border-radius:12px;padding:8px 10px}'
+'.aum-r b{font-size:13px;font-weight:500;color:#5B4A3F}.aum-r input{border:1.5px solid #EFE6DD;border-radius:10px;padding:7px 9px;font:inherit;font-size:14px;background:#fff;min-width:0;width:100%;box-sizing:border-box}'
+'.aum-r .pc{font-size:12px;color:#34603A;text-align:right}.aum-r.ini{background:#F3EEFA}'
+'.aum-nota{font-size:12px;color:#8E7B6B;margin:2px 2px 0}'
+'@media(max-width:600px){.aum-r{grid-template-columns:1fr 1fr}.aum-r b{grid-column:1/-1}.aum-r .pc{grid-column:1/-1;text-align:left}}';
document.head.appendChild(AUM_CSS);
function aumLbl(j){return pqAumN(j);}
function aumFila(j,x){x=x||{};return '<div class="aum-r'+(j?'':' ini')+'"><b>'+aumLbl(j)+'</b><input data-am="'+j+'" inputmode="decimal" placeholder="Monto $" value="'+(x.m?pfIn(x.m):'')+'" oninput="aumPct();aumSync()"><input data-af="'+j+'" type="date" onchange="aumSync()" value="'+(x.f||'')+'"><span class="pc"></span></div>';}
function aumSync(){var B=document.getElementById('pf-i-body');if(!B)return;var ult=null,uj=-1;B.querySelectorAll('#aum-t .aum-r').forEach(function(r,j){var m=pfNum(r.querySelector('[data-am]').value);if(m){ult={m:m,f:r.querySelector('[data-af]').value};uj=j;}});if(!ult)return;
  var a=B.querySelector('[data-k="alq"]');if(a)a.value=ult.m.toLocaleString('es-AR',{maximumFractionDigits:2});var u=B.querySelector('[data-k="ultAj"]');if(u&&uj>0&&ult.f)u.value=ult.f;}
function aumMas(){var t=document.getElementById('aum-t');t.insertAdjacentHTML('beforeend',aumFila(t.querySelectorAll('.aum-r').length));}
function aumPct(){var rs=document.querySelectorAll('#aum-t .aum-r');if(!rs.length)return;var base=pfNum(rs[0].querySelector('[data-am]').value);
  rs.forEach(function(r,j){var pc=r.querySelector('.pc');if(!j){pc.textContent='';return;}var v=pfNum(r.querySelector('[data-am]').value);
    pc.textContent=(base&&v)?('+'+(Math.round((v/base-1)*1000)/10).toString().replace('.',',')+'% del inicial'):'';});}
function aumHTML(i){var a=i.aum||[];var h='<div class="sec-h">Monto inicial y aumentos</div><div class="aum-t" id="aum-t">';
  var n=Math.max(8,a.length+1);for(var j=0;j<n;j++)h+=aumFila(j,a[j]);
  return h+'</div><button class="nt-ib" style="margin-top:8px" onclick="aumMas()">+ Agregar otro aumento</button><p class="aum-nota">Los meses anteriores no se tocan. El último monto que completes pasa a ser el alquiler actual, desde el mes de su fecha.</p>';}
var _pfInqAbrirAUM=pfInqAbrir;
pfInqAbrir=function(id){var r=_pfInqAbrirAUM.apply(this,arguments);
  try{var d=pfLoad();var i=d.inquilinos.find(function(x){return x.id===id;});var B=document.getElementById('pf-i-body');
    // con el inquilino viviendo ahí, el alquiler y sus aumentos se manejan en la carpeta del depto
    if(i.activo){['alq','ultAj'].forEach(function(c){var e=B.querySelector('[data-k="'+c+'"]').closest('label');if(c==='ultAj'||i.n)e.style.display='none';else e.firstChild.nodeValue='Alquiler base inicial ($)';});
      if(i.n)B.querySelector('[data-k="frec"]').closest('.pf-f').insertAdjacentHTML('afterend','<button class="nt-ib" onclick="document.getElementById(\'pf-imodal\').classList.remove(\'on\');pqv.t=\'mes\';pqv.f=\''+i.u+'\';pqFicha(\''+i.u+'\')">Ver alquiler y aumentos</button>');return r;}
    var hs=B.querySelectorAll('.sec-h'),ref=null;hs.forEach(function(e){if(!ref&&/Reparto/.test(e.textContent))ref=e;});
    var w=document.createElement('div');w.innerHTML=aumHTML(i);
    if(ref)while(w.firstChild)B.insertBefore(w.firstChild,ref);else while(w.firstChild)B.appendChild(w.firstChild);aumPct();}catch(e){}
  return r;};
var _pfInqGuardarAUM=pfInqGuardar;
pfInqGuardar=function(){
  var id=pf_edit,B=document.getElementById('pf-i-body'),nuevo=[];
  if(B&&B.querySelector('#aum-t'))var nr=B.querySelectorAll('#aum-t .aum-r').length;for(var j=0;j<nr;j++){var m=pfNum(B.querySelector('[data-am="'+j+'"]').value),f=B.querySelector('[data-af="'+j+'"]').value;nuevo.push(m||f?{m:m,f:f}:null);}
  var r=_pfInqGuardarAUM.apply(this,arguments);
  if(!nuevo.length)return r;
  pfMod(function(d){var i=d.inquilinos.find(function(x){return x.id===id;});if(!i)return;
    var viejo=(i.aum||[]).filter(function(x){return x&&x.m;}).pop()||null;
    while(nuevo.length&&!nuevo[nuevo.length-1])nuevo.pop();i.aum=nuevo;
    var ult=null,uj=-1;nuevo.forEach(function(x,j){if(x&&x.m){ult=x;uj=j;}});if(!ult)return;
    i.alq=ult.m;if(uj>0&&ult.f)i.ultAj=ult.f;
    if(!ult.f)return;var desde=ult.f.slice(0,7);
    Object.keys(d.meses||{}).forEach(function(k){var mm=d.meses[k];if(k<desde||mm.cerrado)return;var l=mm.lin&&mm.lin[i.u];if(l&&!l.vacio&&l.inq===i.id)l.alq=ult.m;});
  });
  return r;};

// ── PARQUE FUTURA: marcar una deuda como "Incobrable" (no suma como pendiente) ──
var _pfLineaINC=pfLinea;
pfLinea=function(d,k,uid){var x=_pfLineaINC.apply(this,arguments);if(!x||!x.l||!x.l.incob)return x;
  x.deudaInc=Math.max(0,x.saldo);x.saldo=Math.min(0,x.saldo);x.est='Incobrable';return x;};
var _pfMesTotINC=pfMesTot;
pfMesTot=function(d,k){var r=_pfMesTotINC.apply(this,arguments);r.incob=0;(r.lineas||[]).forEach(function(x){if(x.deudaInc){r.incob+=x.deudaInc;r.tot-=x.deudaInc;}});return r;};
var _pfEstTagINC=pfEstTag;
pfEstTag=function(e){if(e==='Incobrable')return '<span class="tg" style="background:#EDE8E3;color:#6E5B4E;text-decoration:line-through">Incobrable</span>';return _pfEstTagINC.apply(this,arguments);};
var _pfLineaAbrirINC=pfLineaAbrir;
pfLineaAbrir=function(uid){var r=_pfLineaAbrirINC.apply(this,arguments);
  try{var d=pfLoad();var l=d.meses[pf_mes].lin[uid];var x=_pfLineaINC(d,pf_mes,uid);var B=document.getElementById('pf-l-body');
    var w=document.createElement('label');w.id='pfl-incw';w.style.cssText='display:flex;gap:8px;align-items:center;background:#F4F1EC;border-radius:12px;padding:10px 12px;margin:0 0 12px;font-size:14px;color:#5B4A3F;cursor:pointer';
    w.innerHTML='<input type="checkbox" id="pfl-inc" '+(l.incob?'checked':'')+' style="width:18px;height:18px"><span><b style="font-weight:500">Incobrable</b> · no se suma como pendiente'+(x&&x.saldo>0?' (deuda '+$m(x.saldo)+')':'')+'</span>';
    B.insertBefore(w,B.firstChild);}catch(e){}
  return r;};
var _pfLineaGuardarINC=pfLineaGuardar;
pfLineaGuardar=function(){var k=pf_mes,uid=pf_edit,c=document.getElementById('pfl-inc');var v=c?c.checked:null;
  var r=_pfLineaGuardarINC.apply(this,arguments);
  if(v!==null)pfMod(function(d){var l=d.meses[k]&&d.meses[k].lin[uid];if(!l)return;if(v)l.incob=true;else delete l.incob;});
  return r;};

// ── PARQUE FUTURA: el detalle también como imagen (para quien no puede abrir el PDF) ──
function pfImagen(k,uid){
  var d=pfLoad();var x=pfLinea(d,k,uid);if(!x)return;showToast('Armando la imagen…');
  var nombre='Parque Futura '+x.u.n.replace(/"/g,'')+' '+pfMesLbl(k)+'.png';
  var fr=document.createElement('iframe');fr.style.cssText='position:fixed;left:-9999px;top:0;width:720px;height:1200px;border:0';document.body.appendChild(fr);
  var doc=fr.contentDocument;doc.open();
  doc.write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>'+PF_PDF_CSS+'.pg{margin:0 auto;padding:28px 32px;page-break-after:auto}body{background:#fff}</style></head><body>'+pfDetalleHTML(d,k,uid)+'</body></html>');doc.close();
  var s=doc.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  s.onload=function(){fr.contentWindow.html2canvas(doc.querySelector('.pg'),{scale:2,backgroundColor:'#ffffff'}).then(function(c){
    c.toBlob(function(b){fr.remove();if(!b){showToast('No se pudo armar la imagen');return;}
      var f=null;try{f=new File([b],nombre,{type:'image/png'});}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:nombre}).catch(function(){});return;}
      var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nombre;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);showToast('✓ Imagen descargada');},'image/png');
  }).catch(function(){fr.remove();showToast('No se pudo armar la imagen');});};
  s.onerror=function(){fr.remove();showToast('No se pudo armar la imagen (sin internet)');};
  doc.head.appendChild(s);
}

// ── PARQUE FUTURA: marcar el detalle como "Enviado" ──
var ENV_CSS=document.createElement('style');ENV_CSS.textContent='.pf-env{border:0;border-radius:99px;font:inherit;font-size:11.5px;padding:4px 9px;cursor:pointer;background:#F3EFEA;color:#7D6F65;white-space:nowrap}.pf-env.on{background:#E4F0E3;color:#355B33;font-weight:500}';document.head.appendChild(ENV_CSS);ENV_CSS.textContent+='@media(min-width:901px){.pf-tr{grid-template-columns:minmax(140px,1.5fr) repeat(6,minmax(0,1fr)) 116px 112px!important}}';
function pfEnvTxt(f){if(!f)return '';var p=f.split('-');return +p[2]+'/'+(+p[1]);}
function pfEnv(k,uid){pfMod(function(d){var l=d.meses[k]&&d.meses[k].lin[uid];if(!l)return;if(l.env)delete l.env;else l.env=calISO(new Date());});}
var _pfLineaAbrirENV=pfLineaAbrir;pfLineaAbrir=function(uid){var r=_pfLineaAbrirENV.apply(this,arguments);try{var b=document.getElementById('pfl-envb');var l=pfLoad().meses[pf_mes].lin[uid];if(b)b.textContent=l.env?'✓ Enviado':'✉️ Marcar enviado';}catch(e){}return r;};
