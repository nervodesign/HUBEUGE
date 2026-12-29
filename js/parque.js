// ═══ PARQUE FUTURA · edificio, planilla, carpeta de cada depto, porcentajes y año ═══
// Las cuentas, los PDF y las fichas están en js/app.js (funciones pf…). Acá van las pantallas y las reglas de cada mes.
var pq={v:'mes',m:'ed',f:'',solo:false,al:false,est:{},mes:'',nu:null};
var PQ_SERV={pGas:'gas',pEpec:'epec',pAgua:'agua'},PQ_C=['pGas','pEpec','pAgua'];

// ── guardar, con "Deshacer" ──
function pqMod(fn,msg,luego){
  var antes=localStorage.getItem('hub_pf'),d=pfLoad();fn(d);pfStore(d);var desp=localStorage.getItem('hub_pf');
  if(luego)pqLuego();else rParque();
  if(msg&&antes!==desp)showUndoToast(msg,function(){if(localStorage.getItem('hub_pf')!==desp){showToast('Hubo otro cambio después, no se pudo deshacer');return;}pfStore(JSON.parse(antes));rParque();});
}
// Al salir de un casillero se vuelve a dibujar recién cuando soltás el dedo, así no se pierde el botón que estabas tocando.
var pq_dedo=false;
document.addEventListener('pointerdown',function(){pq_dedo=true;},true);
['pointerup','pointercancel'].forEach(function(e){document.addEventListener(e,function(){pq_dedo=false;},true);});
function pqLuego(){if(pq_dedo){setTimeout(pqLuego,60);return;}setTimeout(rParque,40);}

// ── porcentajes: de un mes solo o de ahí en adelante ──
// l.pm guarda el porcentaje habitual cuando un mes tiene uno distinto: el mes siguiente vuelve a ese.
function pqPctBase(d,k,uid){var p=pfPctDe(d,k,uid),l=k&&d.meses[k]&&d.meses[k].lin[uid];if(l&&l.pm)PQ_C.forEach(function(c){if(l.pm[c]!=null)p[c]=l.pm[c];});return p;}
// Los meses viejos sin porcentaje propio usan el de la unidad: se les anota antes de cambiarlo, así no varían.
function pqPctFijar(d){Object.keys(d.meses).forEach(function(k){d.unidades.forEach(function(u){var l=d.meses[k].lin[u.id];if(l)PQ_C.forEach(function(c){if(l[c]==null&&u[c]!=null)l[c]=u[c];});});});}
function pqPctLinea(d,k,uid,c,v){
  var l=d.meses[k].lin[uid];if(!l)return;
  if(l.fijo&&!l.vacio){var p=pfPctDe(d,k,uid);l.ov=l.ov||{};PQ_C.forEach(function(x){l[x]=p[x];if(l.ov[PQ_SERV[x]]==null&&l[PQ_SERV[x]]!=null)l.ov[PQ_SERV[x]]=l[PQ_SERV[x]];delete l[PQ_SERV[x]];});delete l.fijo;}
  if(l.ov)delete l.ov[PQ_SERV[c]];l[c]=v;}
function pqPctPoner(d,uid,c,v,k,solo){
  pqPctFijar(d);var u=pfUni(d,uid);if(!u)return;
  if(solo){var m=d.meses[k];if(!m||m.cerrado||!m.lin[uid])return;var l=m.lin[uid],b=pfPctDe(d,k,uid)[c];l.pm=l.pm||{};if(l.pm[c]==null)l.pm[c]=b;if(l.pm[c]===v)delete l.pm[c];if(!Object.keys(l.pm).length)delete l.pm;pqPctLinea(d,k,uid,c,v);return;}
  Object.keys(d.meses).sort().forEach(function(x){var m=d.meses[x];if(x<k||m.cerrado||!m.lin[uid])return;var l=m.lin[uid];if(x!==k&&l.pm&&l.pm[c]!=null){l.pm[c]=v;return;}if(l.pm){delete l.pm[c];if(!Object.keys(l.pm).length)delete l.pm;}pqPctLinea(d,x,uid,c,v);});
  u[c]=v;}
function pfPct(uid,campo,v){var k=pf_mes;pfMod(function(d){pqPctPoner(d,uid,campo,pfNum(String(v).replace('%','')),k,true);});}
function pqPctSet(uid,c,v){var k=pf_mes,s=pq.solo;v=pfNum(String(v).replace('%',''));pqMod(function(d){pqPctPoner(d,uid,c,v,k,s);},'Porcentaje guardado '+(s?'solo en '+pqMesN(k):'desde '+pqMesN(k)+' en adelante'),true);}
// Una unidad en 0%: su parte se reparte entre las demás, en proporción.
function pqRepartir(uid){var k=pf_mes,s=pq.solo,n=pqN(pfUni(pfLoad(),uid));
  pqMod(function(d){var u0=pfUni(d,uid),P={};d.unidades.forEach(function(u){P[u.id]=pfPctDe(d,k,u.id);});
    PQ_C.forEach(function(c){if(c==='pGas'&&!u0.gasMed)return;var mio=P[uid][c]||0,re=d.unidades.filter(function(u){return u.id!==uid&&(c!=='pGas'||u.gasMed===u0.gasMed)&&P[u.id][c]>0;});var su=re.reduce(function(a,u){return a+P[u.id][c];},0);if(!mio||!su)return;
      var q=0;re.forEach(function(u,i){var v=i===re.length-1?pfR2(su+mio-q):pfR2(P[u.id][c]*(su+mio)/su);q+=v;pqPctPoner(d,u.id,c,v,k,s);});pqPctPoner(d,uid,c,0,k,s);});
  },n+' en 0%, su parte quedó repartida');}

// ── alquiler: cada monto rige desde un mes ──
function pqAlqDe(i,k){var a=(i.aum||[]).filter(function(x){return x&&x.m;}),z=a[a.length-1];if(a.length<2||!z.f||z.f.slice(0,7)<=k)return i.alq;var r=a[0];a.forEach(function(x,j){if(j&&x.f&&x.f.slice(0,7)<=k)r=x;});return r.m;}
function pqAlqPoner(d,i,m,k){
  var a=(i.aum||[]).filter(function(x){return x&&(x.m||x.f);});if(!a.some(function(x){return x.m;}))a=i.alq?[{m:i.alq,f:i.ini||''}]:[];
  var pri=a.shift(),ex=a.find(function(x){return x.f&&x.f.slice(0,7)===k;});
  if(!pri)pri={m:m,f:i.ini||k+'-01'};else if(!a.length&&pri.f&&pri.f.slice(0,7)>=k)pri.m=m;else if(ex)ex.m=m;else a.push({m:m,f:k+'-01'});
  a.sort(function(x,y){return (x.f||'9999')<(y.f||'9999')?-1:1;});i.aum=[pri].concat(a);
  var z=i.aum.filter(function(x){return x.m;}).pop();i.alq=z.m;if(a.length&&z.f)i.ultAj=z.f;
  var sig=a.find(function(x){return x.f&&x.f.slice(0,7)>k;}),hasta=sig?sig.f.slice(0,7):'9999';
  Object.keys(d.meses).forEach(function(x){var me=d.meses[x],l=me.lin&&me.lin[i.u];if(x<k||x>=hasta||me.cerrado||!l||l.vacio||!l.alq)return;if(l.inq===i.id||(!l.inq&&l.n===i.n))l.alq=m;});}
function pqAlqGuardar(uid){var m=pfNum(document.getElementById('pq-al-m').value),k=document.getElementById('pq-al-k').value;if(!m){document.getElementById('pq-al-m').focus();return;}
  pq.al=false;pqMod(function(d){pqAlqPoner(d,pqInq(d,uid),m,k);},'Alquiler nuevo desde '+pqMesN(k));}

// ── armar un mes nuevo ──
function pqMesNuevo(d,k){var an=pfMesMov(k,-1),ant=d.meses[an],lin={};
  d.unidades.forEach(function(u){var i=pqInq(d,u.id),p=pqPctBase(d,ant?an:null,u.id),l={pGas:p.pGas,pEpec:p.pEpec,pAgua:p.pAgua};lin[u.id]=i?Object.assign({n:i.n,inq:i.id,alq:pqAlqDe(i,k)},l,{pagos:[]}):Object.assign({vacio:true},l);});
  d.meses[k]={bol:{gasPA:0,gasPB:0,epec:0,agua:0},gastos:0,lin:lin};}
function pfMesCrear(k){pfMod(function(d){if(!d.meses[k])pqMesNuevo(d,k);});}

// ── ficha del inquilino: ingreso, salida y porcentajes ──
var _pfInqNuevoPQ=pfInqNuevo;
pfInqNuevo=function(uid){var i=pfLoad().inquilinos.find(function(x){return x.u===uid&&x.activo&&!x.n;});if(i)pfInqAbrir(i.id,'ingreso',true);else _pfInqNuevoPQ(uid);};
var _pfInqGuardarPQ=pfInqGuardar;
pfInqGuardar=function(){
  var id=pf_edit,B=document.getElementById('pf-i-body'),d0=pfLoad(),i0=d0.inquilinos.find(function(x){return x.id===id;}),uid=i0&&i0.u,u0=uid&&pfUni(d0,uid),cam={},vac={},H=pfMesKey(),act=i0&&i0.activo;
  if(u0){B.querySelectorAll('[data-u]').forEach(function(e){var c=e.getAttribute('data-u'),v=pfNum(String(e.value).replace('%',''));if(v!==(u0[c]||0))cam[c]=v;});
    if(Object.keys(cam).length){pqPctFijar(d0);pfStore(d0);}
    Object.keys(d0.meses).forEach(function(k){var l=d0.meses[k].lin[uid];if(l&&l.vacio)vac[k]=pfPctDe(d0,k,uid);});}
  var r=_pfInqGuardarPQ.apply(this,arguments);if(!u0)return r;
  pfMod(function(d){
    Object.keys(cam).forEach(function(c){pqPctPoner(d,uid,c,cam[c],H,false);});
    var i=d.inquilinos.find(function(x){return x.id===id;});if(!i)return;
    // entra: ocupa los meses abiertos que estaban vacíos desde que ingresa
    if(i.activo&&i.n)Object.keys(vac).forEach(function(k){var m=d.meses[k];if(m.cerrado||k<H||(i.ini&&k<i.ini.slice(0,7)))return;var p=vac[k];m.lin[uid]={n:i.n,inq:i.id,alq:pqAlqDe(i,k),pGas:cam.pGas!=null?cam.pGas:p.pGas,pEpec:cam.pEpec!=null?cam.pEpec:p.pEpec,pAgua:cam.pAgua!=null?cam.pAgua:p.pAgua,pagos:[]};});
    // se va: los meses abiertos posteriores a la salida quedan vacíos, salvo que ya tengan un pago
    if(act&&!i.activo&&i.salida&&i.salida.f)Object.keys(d.meses).forEach(function(k){var m=d.meses[k],l=m.lin[uid];if(m.cerrado||k<=i.salida.f.slice(0,7)||!l||l.vacio||l.inq!==id||(l.pagos||[]).length)return;var p=pfPctDe(d,k,uid);m.lin[uid]={vacio:true,pGas:p.pGas,pEpec:p.pEpec,pAgua:p.pAgua};if(l.pm)m.lin[uid].pm=l.pm;});
  });return r;};

// ── pagos ──
function pqTodo(uid){var k=pf_mes,x=pfLinea(pfLoad(),k,uid);if(!x||x.saldo<=0)return;pqMod(function(d){var l=d.meses[k].lin[uid];l.pagos=(l.pagos||[]).concat([{m:pfR2(x.saldo),f:calISO(new Date())}]);},pqN(x.u)+' pagó todo');}
function pqPago(uid){var k=pf_mes,e=document.getElementById('pq-pg'),m=pfNum(e.value),f=document.getElementById('pq-pf').value;if(!m){e.focus();return;}e.value='';pqMod(function(d){var l=d.meses[k].lin[uid];l.pagos=(l.pagos||[]).concat([{m:m,f:f}]);},'Pago anotado: '+$m(m));}
function pqPagoX(uid,n){var k=pf_mes;pqMod(function(d){d.meses[k].lin[uid].pagos.splice(n,1);},'Pago borrado');}

// ── cerrar un año y empezar el siguiente ──
function pqAnoCerrar(d,y){var c=[];Object.keys(d.meses).forEach(function(k){if(k.slice(0,4)===y&&!d.meses[k].cerrado){pfCongelar(d,k);c.push(k);}});d.anos=d.anos||{};d.anos[y]={f:calISO(new Date()),m:c};}
function pqAnoAbrir(y){pqMod(function(d){(d.anos[y].m||[]).forEach(function(k){if(d.meses[k])d.meses[k].cerrado=false;});delete d.anos[y];},'Año '+y+' abierto otra vez');}
function pqAnoNuevo(y){pq.nu={y:String(y),al:{},pc:{}};pq.v='nuevo';rParque();}
function pqAnoListo(){var n=pq.nu,y=n.y,k=(+y+1)+'-01';
  pf_mes=k;pq.v='mes';pq.m='ed';pq.nu=null;
  pqMod(function(d){pqPctFijar(d);pqAnoCerrar(d,y);if(!d.meses[k])pqMesNuevo(d,k);
    Object.keys(n.al).forEach(function(uid){var i=pqInq(d,uid);if(i&&n.al[uid]&&n.al[uid]!==pqAlqDe(i,k))pqAlqPoner(d,i,n.al[uid],k);});
    Object.keys(n.pc).forEach(function(x){var p=x.split('|');pqPctPoner(d,p[0],p[1],n.pc[x],k,false);});
  },y+' cerrado. ¡Arrancó '+(+y+1)+'!');}

// ── ayudas de pantalla ──
function pqMesN(k){return CAL_MESES[+k.slice(5)-1]+(k.slice(0,4)===pfMesKey().slice(0,4)?'':' '+k.slice(0,4));}
function pqN(u){return u.n==='LOCAL'?'Local':u.n.replace(/"/g,'');}
function pqLet(u){return pqN(u).trim().slice(-1).toUpperCase();}
function pqInq(d,uid){return d.inquilinos.find(function(i){return i.u===uid&&i.activo&&i.n;});}
function pqR(n){return $m(Math.round(n||0));}
function pqEst(x){return !x?['va','Vacío']:x.l.incob&&x.deudaInc?['in','Incobrable']:x.saldo<0?['ok','A favor '+pqR(-x.saldo)]:x.saldo<=0?['ok','Pagó todo']:x.pag>0?['pa','Falta '+pqR(x.saldo)]:['no','Falta pagar'];}
function pqVer(v,m){pq.v=v;if(m)pq.m=m;pq.f='';rParque();}
function pqMover(n){pf_mes=pfMesMov(pf_mes,n);rParque();}
function pqIr(k,uid){pf_mes=k;pq.v='mes';pq.f=uid||'';rParque();}
function pqFicha(uid,al){pq.f=uid;pq.al=!!al;rParque();if(uid){var f=document.querySelector('.pq-fi');if(f){f.scrollTop=0;(al?document.getElementById('pq-al-m'):f).focus({preventScroll:!al});}}}
function pqSeg(o,on,fn){return '<div class="pq-seg">'+o.map(function(x){return '<button class="'+(x[0]===on?'on':'')+'" aria-pressed="'+(x[0]===on)+'" onclick="'+fn.replace('$',x[0])+'">'+x[1]+'</button>';}).join('')+'</div>';}
function pqIn(id,v,ch,x){return '<input id="'+id+'" inputmode="decimal" value="'+v+'" onfocus="this.select()" onchange="'+ch+'"'+(x||'')+'>';}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&aSection==='parque'&&pq.f&&!document.querySelector('.nv-modal.on'))pqFicha('');});

// ── pantalla ──
function rParque(){
  var el=document.getElementById('pf-root');if(!el)return;var d=pfLoad();
  if(!d){el.innerHTML='<div class="pq"><section class="cj" style="max-width:640px"><h1>Parque Futura</h1><p>Acá vas a tener tus departamentos, los cobros de cada mes, los PDF para mandar y el resumen del año.</p><div class="pq-ini"><label class="pqsi">Traer mis datos<input type="file" accept=".json,application/json" hidden onchange="pfImportar(this.files[0])"></label><button class="cj-l" onclick="pfStore({unidades:PF_UNIDADES,inquilinos:[],meses:{},v:1});rParque()">Empezar vacío</button></div></section></div>';return;}
  if(!pf_mes){pf_mes=pfMesKey();if(!d.meses[pf_mes]){var ks=Object.keys(d.meses).sort();if(ks.length)pf_mes=ks[ks.length-1];}}
  var foco=document.activeElement&&el.contains(document.activeElement)?document.activeElement.id:'',fi=el.querySelector('.pq-fi'),y=fi?fi.scrollTop:0;
  var h='<div class="pq"><header class="pq-top"><h1>Parque Futura</h1>'+pqSeg([['mes','El mes'],['pct','Porcentajes'],['anio','El año']],pq.v==='nuevo'?'anio':pq.v,"pqVer('$')")+pqMenuHTML(d)+'</header>'+
    (pq.v==='pct'?pqPctHTML(d):pq.v==='anio'?pqAnioHTML(d):pq.v==='nuevo'?pqNuevoHTML(d):pq.v==='ant'?pqAntHTML(d):pqMesHTML(d));
  if(pq.f&&d.meses[pf_mes])h+=pqFichaHTML(d,pq.f);
  el.innerHTML=h+'</div>';
  if(foco){var e=document.getElementById(foco);if(e)e.focus({preventScroll:true});}
  fi=el.querySelector('.pq-fi');if(fi)fi.scrollTop=y;pqVentanas();
}
// Las ventanas parten de como estaban y se abren o cierran a la vista.
function pqVentanas(){var v=document.querySelectorAll('#pf-root .efd');if(!v.length)return;var nuevo=pq.mes!==pf_mes;pq.mes=pf_mes;
  var cam=[];v.forEach(function(b){var u=b.dataset.u,e=b.dataset.e,a=nuevo?'no':pq.est[u]||'no';pq.est[u]=e;if(a!==e&&!(nuevo&&(e==='va'||e==='in'))){b.classList.remove(e);b.classList.add(a);cam.push([b,a,e]);}});
  if(!cam.length)return;v[0].offsetWidth;cam.forEach(function(c,i){setTimeout(function(){c[0].classList.remove(c[1]);c[0].classList.add(c[2]);},60+i*130);});}
function pqMenuHTML(d){var k=pf_mes,m=d.meses[k],b=function(t,f){return '<button onclick="this.closest(\'details\').open=false;'+f+'">'+t+'</button>';};
  return '<details class="pq-mas"><summary aria-label="Más opciones"><span>···</span></summary><div>'+(m?b('Resúmenes de todos en PDF','pfPDFTodos(\''+k+'\')')+b('Marcar todo el mes como cobrado','pfMarcarCobrado(\''+k+'\')')+(m.cerrado?b('Volver a abrir '+pqMesN(k),'pfMesReabrir(\''+k+'\')'):b('Cerrar '+pqMesN(k),'pfMesCerrar(\''+k+'\')')):'')+
    (d.inquilinos.some(function(i){return !i.activo;})?b('Inquilinos anteriores',"pqVer('ant')"):'')+b('Descargar una copia','pfExportar()')+'<label>Reemplazar con un archivo<input type="file" accept=".json,application/json" hidden onchange="pfReemplazar(this.files[0]);this.value=\'\'"></label></div></details>';}
function pqNavHTML(x){return '<div class="pq-nav"><button aria-label="Mes anterior" onclick="pqMover(-1)">'+plIc('chev',18)+'</button><h2>'+pfMesLbl(pf_mes)+'</h2><button aria-label="Mes siguiente" onclick="pqMover(1)">'+plIc('chev',18)+'</button>'+(x||'')+'</div>';}
function pqFaltaMes(d){var k=pf_mes;return '<section class="cj pq-arma"><h2>'+pfMesLbl(k)+' todavía no está armado</h2><p>Se arma con tus inquilinos, sus alquileres y los porcentajes de siempre. Después cargás las boletas.</p><button class="pqsi" onclick="pfMesCrear(\''+k+'\')">Armar '+pqMesN(k)+'</button></section>';}

// ── el mes ──
function pqMesHTML(d){
  var k=pf_mes,m=d.meses[k],h=pqNavHTML(m?pqSeg([['ed','Edificio'],['pl','Planilla']],pq.m,"pqVer('mes','$')"):'');if(!m)return h+pqFaltaMes(d);
  var r=pfMesTot(d,k),tot=r.lineas.length,okn=r.lineas.filter(function(x){return x.saldo<=0;}).length,ceros=!r.serv&&!m.cerrado;
  if(m.cerrado)h+='<p class="pq-cer"><b>Mes cerrado.</b> Los montos quedaron fijos. Podés seguir anotando pagos.<button class="cj-l" onclick="pfMesReabrir(\''+k+'\')">Volver a abrir</button></p>';
  var hero='<section class="pq-hero"><div><small>'+(r.saldo>0?'Falta cobrar':'Todo cobrado')+'</small><b>'+pqR(r.saldo>0?r.saldo:r.pag)+'</b></div><div class="der"><span>Cobrado <b>'+pqR(r.pag)+'</b></span><span>Total del mes <b>'+pqR(r.tot)+'</b></span></div><span class="ba"><i style="width:'+(r.tot?Math.min(100,r.pag/r.tot*100):0)+'%"></i></span><small>'+okn+' de '+tot+' ya pagaron todo</small></section>';
  var bol=m.bol||{},dis=m.cerrado?' disabled':'',bole='<section class="cj">'+cjCab('bol','Boletas del edificio')+'<div class="pq-bo">'+[['gasPA','Gas planta alta'],['gasPB','Gas planta baja'],['epec','Luz'],['agua','Agua']].map(function(x){return '<label><span>'+x[1]+'</span>'+pqIn('pq-b-'+x[0],bol[x[0]]?$m(bol[x[0]]):'',"pqBol('"+x[0]+"',this.value)",dis+' placeholder="$0"')+'</label>';}).join('')+'<label class="todo"><span>Otros (no se reparten)</span>'+pqIn('pq-b-g',m.gastos?$m(m.gastos):'',"pqBol('',this.value)",dis+' placeholder="$0"')+'</label></div></section>';
  if(pq.m==='pl')return h+'<div class="pq-a1">'+hero+bole+'</div>'+pqPlanillaHTML(d,k,r)+pqDatosHTML(d);
  var deb=r.lineas.filter(function(x){return x.saldo>0;}),pisos=[['PA','Planta alta'],['PB','Planta baja']],base=d.unidades.filter(function(u){return u.gasMed!=='PA'&&u.gasMed!=='PB';});
  h+='<div class="pq-e"><section class="ef" aria-label="Edificio"><div class="ef-co"></div><div class="ef-de"></div><div class="ef-fr"><div class="ef-le"><span>PARQUE FUTURA</span></div>'+pisos.map(function(p){return '<div class="ef-pi"><h3>'+p[1]+'</h3><div>'+d.unidades.filter(function(u){return u.gasMed===p[0];}).map(function(u){return pqDeptoHTML(d,k,u);}).join('')+'</div></div>';}).join('')+'</div><div class="ef-zo">'+base.map(function(u){var x=pfLinea(d,k,u.id),e=pqEst(x);return '<button class="ef-lo" onclick="pqFicha(\''+u.id+'\')"><b>'+pqN(u)+'</b><span>'+(x?calEsc(x.n||'')+' · '+pqR(x.tot):'Vacío. Servicios a tu cargo: '+pqR(pfVacio(d,k,u.id)))+'</span>'+(x?'<em>'+e[1]+'</em>':'')+'</button>';}).join('')+'</div><div class="ef-ve"></div></section>'+
    '<div class="pq-la">'+hero+'<section class="cj pq-de">'+(deb.length?cjCab('fin','Les falta pagar')+deb.map(function(x){return '<div class="cj-r"><button class="nm" onclick="pqFicha(\''+x.uid+'\')"><b>'+pqN(x.u)+' · '+calEsc(x.n||'')+'</b><small>'+pqR(x.saldo)+(x.pag?' (ya pagó '+pqR(x.pag)+')':'')+'</small></button><button class="pqsi" onclick="pqTodo(\''+x.uid+'\')">Pagó todo</button></div>';}).join(''):'<p class="pq-bien">'+plIc('chk',22)+'<b>'+(tot?'Pagaron todos':'No hay cobros este mes')+'</b></p>')+(tot?'<button class="cj-l pq-to" onclick="pfPDFTodos(\''+k+'\')">'+cjIc('bol',16)+'Resúmenes de todos en PDF</button>':'')+'</section>'+bole+'</div></div>'+pqAvisosHTML(d);return h;}
var PQ_PL='<path d="M7 27h12l-1.700 13H8.700z" fill="#A5502F"/><path d="M13 28C11 18 6 15 2 15c1 6 5 11 11 13zM13 28c2-10 7-13 11-13-1 6-5 11-11 13z" fill="#5E7F4A"/><path d="M13 28C9 18 10 8 13 3c3 5 4 15 0 25z" fill="#7C9C5E"/>';
function pqDeptoHTML(d,k,u){var x=pfLinea(d,k,u.id),e=pqEst(x),n=x?calEsc(x.n||'Sin nombre'):'Vacío',p=function(c){return '<svg class="ef-pl '+c+'" viewBox="0 0 26 42" aria-hidden="true">'+PQ_PL+'</svg>';};
  return '<button class="efd '+e[0]+'" data-u="'+u.id+'" data-e="'+e[0]+'" onclick="pqFicha(\''+u.id+'\')" aria-label="'+calEsc(pqN(u))+', '+n+(x?', '+calEsc(e[1]):'')+'"><span class="ef-v"><i class="ef-ma"></i><i class="ef-vi"><i class="ef-lu"></i><i class="ef-c1"></i><i class="ef-c2"></i><i class="ef-cr"></i></i><i class="ef-h i"></i><i class="ef-h r"></i><i class="ef-ba"></i>'+p('x')+p('y')+'</span><span class="ef-c"><span class="ef-n"><strong>'+pqLet(u)+'</strong><span><b>'+n+'</b><small>'+(x?pqR(x.tot):'Servicios '+pqR(pfVacio(d,k,u.id)))+'</small></span></span><span class="ef-e">'+(x?e[1]:'Sumar inquilino')+'</span></span></button>';}
function pqBol(c,v){var k=pf_mes;pqMod(function(d){var m=d.meses[k];m.bol=m.bol||{};if(c)m.bol[c]=pfNum(v);else m.gastos=pfNum(v);},'',true);}
function pqAvisosHTML(d){PF_AVISOS=[];var a=pfAlertas(d);
  return '<section class="cj pq-av">'+cjCab('av','Para tener en cuenta')+(a.length?'<div class="pq-avs">'+a.map(function(x){var act=/^Actualizar/.test(x.t),b='';
    if(act){var u=d.unidades.find(function(y){return x.t.indexOf('· '+y.n+' —')>=0;});if(u&&d.meses[pf_mes])b='<button class="cj-l" onclick="pqFicha(\''+u.id+'\',1)">Actualizar</button>';}
    else if(x.go){var g=d.unidades.find(function(y){return x.t.indexOf('· '+y.n+' —')>=0;});b='<button class="cj-l" onclick="pqIr(\''+x.go+'\',\''+(g?g.id:'')+'\')">Ver</button>';}
    if(x.tar&&!act)b+=pfYaAgendada(x.tar)?'<span class="pq-ag">Agendado</span>':'<button class="cj-l" onclick="pfAgendarAviso('+(PF_AVISOS.push(x)-1)+',this)">Agendar</button>';
    return '<div class="cj-r"><span><b>'+calEsc(x.t.replace(/"/g,''))+'</b><small>'+calEsc(x.s)+'</small></span>'+b+'</div>';}).join('')+'</div>':'<p class="pq-nada">Todo en orden.</p>')+'</section>';}
function pqPlanillaHTML(d,k,r){var ex=r.lineas.some(function(x){return x.extra;}),t=function(c,v){return '<td'+(c?' class="'+c+'"':'')+'>'+v+'</td>';};
  return '<section class="cj pq-pw" tabindex="0" aria-label="Planilla del mes"><table class="pq-t"><thead><tr><th>Depto</th><th>Inquilino</th><th>Alquiler</th><th>Gas</th><th>Luz</th><th>Agua</th>'+(ex?'<th>Otros</th>':'')+'<th>Total</th><th>Pagó</th><th>Falta</th><th>Enviado</th><th></th></tr></thead><tbody>'+
    d.unidades.map(function(u){var x=pfLinea(d,k,u.id);if(!x)return '<tr class="va" onclick="pqFicha(\''+u.id+'\')">'+t('','<b>'+pqN(u)+'</b>')+t('','Vacío')+'<td colspan="'+(ex?10:9)+'" class="iz">Servicios a tu cargo: '+pqR(pfVacio(d,k,u.id))+'</td></tr>';
      var e=pqEst(x);return '<tr class="'+e[0]+'" onclick="pqFicha(\''+u.id+'\')">'+t('','<b>'+pqN(u)+'</b>')+t('',calEsc(x.n||''))+t('',pqR(x.alq))+t('',u.gasMed?pqR(x.gas):'—')+t('',pqR(x.epec))+t('',pqR(x.agua))+(ex?t('',x.extra?pqR(x.extra):'—'):'')+t('','<b>'+pqR(x.tot)+'</b>')+t('',pqR(x.pag))+t('fa',x.saldo>0?pqR(x.saldo):'—')+
        t('','<button class="cj-l" onclick="event.stopPropagation();pfEnv(\''+k+'\',\''+u.id+'\')">'+(x.l.env?'El '+pfEnvTxt(x.l.env):'Marcar')+'</button>')+t('',x.saldo>0?'<button class="pqsi" onclick="event.stopPropagation();pqTodo(\''+u.id+'\')">Pagó todo</button>':'<span class="es">'+(e[0]==='ok'?plIc('chk',16)+'Listo':e[1])+'</span>')+'</tr>';}).join('')+
    '</tbody><tfoot><tr><td colspan="2">Total</td><td>'+pqR(r.alq)+'</td><td colspan="'+(ex?4:3)+'"></td><td>'+pqR(r.tot)+'</td><td>'+pqR(r.pag)+'</td><td>'+pqR(r.saldo)+'</td><td colspan="2"></td></tr></tfoot></table></section>';}
function pqDatosHTML(d){var L=d.unidades.map(function(u){return [u,pqInq(d,u.id)];}).filter(function(x){return x[1];});if(!L.length)return '';
  return '<section class="cj pq-pw" tabindex="0" aria-label="Datos de los inquilinos"><h2>Datos de los inquilinos</h2><table class="pq-t dat"><thead><tr>'+['Depto','Inquilino','Teléfono','Mail','DNI','Vence','Aumento','Próximo','Garante'].map(function(x){return '<th>'+x+'</th>';}).join('')+'</tr></thead><tbody>'+L.map(function(x){var i=x[1],pa=pfProxAjuste(i);return '<tr onclick="pfInqAbrir(\''+i.id+'\')"><td><b>'+pqN(x[0])+'</b></td>'+[i.n,i.tel,i.mail,i.dni,i.fin?pfFecha(i.fin):'',i.frec,pa?pfFecha(pa):'',(i.gar||[]).map(function(g){return g.n;}).join(', ')].map(function(v){return '<td>'+(v?calEsc(String(v)):'—')+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></section><p class="pq-des">Deslizá las planillas para ver el resto</p>';}

// ── la carpeta de cada depto ──
function pqFichaHTML(d,uid){
  var k=pf_mes,u=pfUni(d,uid),x=pfLinea(d,k,uid),i=x&&x.l.inq&&d.inquilinos.find(function(y){return y.id===x.l.inq;})||pqInq(d,uid),e=pqEst(x),cer=d.meses[k].cerrado,p=pfPctDe(d,k,uid),piso=u.gasMed==='PA'?'Planta alta':u.gasMed==='PB'?'Planta baja':'En la base';
  var re=function(a,b,v,c){return '<div class="re '+(c||'')+'"><span>'+a+(b?'<small>'+b+'</small>':'')+'</span><b>'+v+'</b></div>';},h='<div class="pq-ve" onclick="if(event.target===this)pqFicha(\'\')"><div class="pq-fi" role="dialog" aria-modal="true" aria-label="'+calEsc(pqN(u))+'" tabindex="-1"><header><strong>'+pqN(u)+'</strong><span><b>'+(x?calEsc(x.n||''):i?calEsc(i.n):'Vacío')+'</b><small>'+piso+'</small></span><button class="ce" aria-label="Cerrar" onclick="pqFicha(\'\')">'+plIc('x',20)+'</button></header><div class="cu"><section>';
  if(x){var ov=x.l.ov||{},pc=function(c){return ov[PQ_SERV[c]]!=null&&ov[PQ_SERV[c]]!==''?'a mano':pfIn(p[c])+'%';};
    h+='<h3>'+pfMesLbl(k)+'<em class="'+e[0]+'">'+e[1]+'</em></h3>'+re('Alquiler','',$m(x.alq))+(u.gasMed?re('Gas',pc('pGas'),$m(x.gas)):'')+re('Luz',pc('pEpec'),$m(x.epec))+re('Agua',pc('pAgua'),$m(x.agua))+x.extras.map(function(q){return re(calEsc(q.c||'Otro cargo'),'',$m(q.m));}).join('')+re('Total','',$m(x.tot),'to')+
      (x.l.pagos||[]).map(function(q,n){return '<div class="re pg"><span>Pagó'+(q.f?' el '+pfFecha(q.f).slice(0,5):'')+'</span><b>'+$m(q.m)+'</b><button aria-label="Borrar este pago" onclick="pqPagoX(\''+uid+'\','+n+')">'+plIc('x',16)+'</button></div>';}).join('')+
      (x.saldo>0?re('Le falta','',$m(x.saldo),'fa')+'<button class="pqsi" onclick="pqTodo(\''+uid+'\')">Pagó todo</button>':'')+
      '<div class="pq-pp"><input id="pq-pg" inputmode="decimal" placeholder="¿Cuánto pagó?" aria-label="¿Cuánto pagó?" onkeydown="if(event.key===\'Enter\')pqPago(\''+uid+'\')"><input id="pq-pf" type="date" aria-label="Fecha del pago" value="'+calISO(new Date())+'"><button onclick="pqPago(\''+uid+'\')">Anotar</button></div>'+
      (x.l.nota?'<p class="pq-not">'+calEsc(x.l.nota)+'</p>':'')+
      '<div class="pq-en"><button onclick="pfPDF(\''+k+'\',\''+uid+'\')">'+cjIc('bol',18)+'Resumen en PDF</button><button onclick="pfWhats(\''+k+'\',\''+uid+'\')">'+pfxIc('wa',18)+'WhatsApp</button><button onclick="pfImagen(\''+k+'\',\''+uid+'\')">'+pfxIc('img',18)+'Imagen</button><button class="'+(x.l.env?'si':'')+'" onclick="pfEnv(\''+k+'\',\''+uid+'\')">'+plIc('chk',16)+(x.l.env?'Enviado '+pfEnvTxt(x.l.env):'Marcar enviado')+'</button></div><button class="cj-l pq-edi" onclick="pfLineaAbrir(\''+uid+'\')">Cambiar algo de este mes</button>';
  }else h+='<h3>'+pfMesLbl(k)+'<em>Vacío</em></h3>'+re('Servicios a tu cargo','',$m(pfVacio(d,k,uid)))+(i&&!cer?'<button class="pqsi" onclick="pfOcupar(\''+uid+'\')">Cobrarle este mes a '+calEsc(i.n)+'</button>':i?'':'<button class="pqsi" onclick="pfInqNuevo(\''+uid+'\')">Registrar un inquilino nuevo</button>'+(cer?'':'<button class="cj-l pq-edi" onclick="pfOcupar(\''+uid+'\')">Ocuparlo solo este mes</button>'))+'<button class="cj-l pq-edi" onclick="pf_mes=\''+k+'\';pqVer(\'pct\')">Repartir sus porcentajes</button>';
  h+='</section>';
  if(i){var pa=pfProxAjuste(i),g=(i.gar||[]).map(function(y){return y.n;}).join(', '),io=i.ingreso||{};
    h+='<section><h3>Datos del inquilino<button class="cj-l" onclick="pfInqAbrir(\''+i.id+'\')">Editar</button></h3>'+[['Teléfono',i.tel],['Mail',i.mail],['DNI',i.dni],['Contrato',i.ini||i.fin?pfFecha(i.ini)+' al '+pfFecha(i.fin):''],['Aumento',i.frec?i.frec+(pa?', próximo '+pfFecha(pa):''):''],['Garante',g],['Depósito',io.dep?$m(io.dep):''],['Llaves',io.llaves],['Notas',i.notas]].filter(function(q){return q[1];}).map(function(q){return '<div class="da"><span>'+q[0]+'</span><b>'+calEsc(String(q[1]))+'</b></div>';}).join('')+
      (i.activo?pq.al?pqAlqHTML(d,i,uid):'<button class="pq-sua" onclick="pqFicha(\''+uid+'\',1)">Actualizar alquiler</button>':'')+
      '<div class="pq-en"><button onclick="pfFichaPDF(\''+i.id+'\')">Ficha en PDF</button>'+(i.activo?'<button onclick="pfInqAbrir(\''+i.id+'\',\'salida\')">Registrar salida</button>':'')+'</div></section>';}
  return h+'</div></div></div>';}
function pqAlqHTML(d,i,uid){var pa=pfProxAjuste(i),ab=Object.keys(d.meses).filter(function(k){return !d.meses[k].cerrado;}).sort(),H=pfMesKey(),ini=ab.find(function(k){return k>=pfMesMov(H,-6);})||H,op=[],k=ini<H?ini:H,def=pa?pa.slice(0,7):pf_mes;for(var n=0;n<19;n++){op.push(k);k=pfMesMov(k,1);}if(op.indexOf(def)<0)def=op.indexOf(pf_mes)>=0?pf_mes:H;
  var act=pqAlqDe(i,pfMesMov(def,-1));return '<div class="pq-alq"><b>Alquiler nuevo</b><small>Ahora paga '+$m(act)+(i.frec?', ajuste '+i.frec.toLowerCase():'')+'</small><label>Monto<input id="pq-al-m" inputmode="decimal" placeholder="$0" oninput="var v=pfNum(this.value),a='+(act||0)+';document.getElementById(\'pq-al-p\').textContent=v&&a?(v>=a?\'+\':\'\')+pfIn(Math.round((v/a-1)*1000)/10)+\'%\':\'\'"></label><label>Rige desde<select id="pq-al-k">'+op.map(function(x){return '<option value="'+x+'"'+(x===def?' selected':'')+'>'+pfMesLbl(x)+'</option>';}).join('')+'</select></label><p>Los meses anteriores quedan como estaban. <b id="pq-al-p"></b></p><div class="pq-en"><button onclick="pqFicha(\''+uid+'\')">Cancelar</button><button class="pqsi" onclick="pqAlqGuardar(\''+uid+'\')">Guardar</button></div></div>';}

// ── porcentajes ──
function pqTablaPct(d,k,val,set,dis,rep){var su={PA:0,PB:0,pEpec:0,pAgua:0},f=function(v){return pfIn(Math.round(v*100)/100);},ok=function(v){return '<b class="'+(Math.abs(v-100)<.6?'bi':'ma')+'">'+f(v)+'%</b>';};
  var G=[['PA','Planta alta'],['PB','Planta baja'],['','']].map(function(g){var us=d.unidades.filter(function(u){return (u.gasMed||'')===g[0];});if(!us.length)return '';
    return (g[1]?'<h3>'+g[1]+'</h3>':'')+us.map(function(u){var l=d.meses[k]&&d.meses[k].lin[u.id],n=l?(l.vacio?'Vacío':l.n):(pqInq(d,u.id)||{n:'Vacío'}).n;
      return '<div class="pqr"><span><b>'+pqN(u)+'</b><small>'+calEsc(n||'')+'</small>'+(rep&&!dis&&PQ_C.some(function(c){return val(u,c)>0;})?'<button class="cj-l" onclick="pqRepartir(\''+u.id+'\')">Poner en 0 y repartir</button>':'')+'</span>'+PQ_C.map(function(c){if(c==='pGas'&&!u.gasMed)return '<i>No lleva</i>';var v=val(u,c)||0;su[c==='pGas'?u.gasMed:c]+=v;var pm=rep&&l&&l.pm&&l.pm[c]!=null;return '<label'+(pm?' class="pm" title="Distinto solo este mes. Lo habitual es '+pfIn(l.pm[c])+'%"':'')+'>'+pqIn('pq-p-'+u.id+c,f(v),set+"('"+u.id+"','"+c+"',this.value)",(dis?' disabled':'')+' aria-label="'+{pGas:'Gas',pEpec:'Luz',pAgua:'Agua'}[c]+' '+calEsc(pqN(u))+'"')+'<em>%</em></label>';}).join('')+'</div>';}).join('');}).join('');
  return '<div class="pqr ca"><span></span><span>Gas</span><span>Luz</span><span>Agua</span></div>'+G+'<div class="pqr su"><span><b>Suma</b><small>Tiene que dar 100%</small></span><span>'+ok(su.PA)+' alta<br>'+ok(su.PB)+' baja</span><span>'+ok(su.pEpec)+'</span><span>'+ok(su.pAgua)+'</span></div>';}
function pqPctHTML(d){var k=pf_mes,m=d.meses[k],n=pqMesN(k);if(!m)return pqNavHTML()+pqFaltaMes(d);
  return pqNavHTML(m.cerrado?'':pqSeg([['',CAL_MESES[+k.slice(5)-1].charAt(0).toUpperCase()+CAL_MESES[+k.slice(5)-1].slice(1)+' en adelante'],['1','Solo '+CAL_MESES[+k.slice(5)-1]]],pq.solo?'1':'',"pq.solo=!!'$';rParque()"))+
    '<p class="pq-ex">'+(m.cerrado?'Este mes está cerrado, sus porcentajes no cambian.':pq.solo?'Lo que cambies vale solo para '+n+'. Los demás meses siguen con los porcentajes de siempre.':'Lo que cambies vale desde '+n+' en adelante. Los meses anteriores no se tocan.')+'</p><section class="cj pq-pc">'+pqTablaPct(d,k,function(u,c){return pfPctDe(d,k,u.id)[c];},'pqPctSet',m.cerrado,true)+'</section>';}

// ── el año ──
function pqAnioHTML(d){
  var y=pf_mes.slice(0,4),H=pfMesKey(),ce=d.anos&&d.anos[y],ks=[],T={tot:0,pag:0,saldo:0,alq:0,serv:0};for(var i=1;i<=12;i++)ks.push(y+'-'+String(i).padStart(2,'0'));
  var R=ks.map(function(k){var r=d.meses[k]?pfMesTot(d,k):null;if(r)Object.keys(T).forEach(function(c){T[c]+=r[c];});return [k,r];}),mx=Math.max.apply(null,R.map(function(x){return x[1]?x[1].tot:0;}).concat([1]));
  var hay=R.some(function(x){return x[1];}),h='<div class="pq-nav"><button aria-label="Año anterior" onclick="pf_mes=\''+(+y-1)+'-12\';rParque()">'+plIc('chev',18)+'</button><h2>'+y+'</h2><button aria-label="Año siguiente" onclick="pf_mes=\''+(+y+1)+'-01\';rParque()">'+plIc('chev',18)+'</button></div>';
  if(ce)h+='<p class="pq-cer"><b>'+y+' cerrado.</b> Los montos quedaron fijos y se puede consultar cuando quieras.<button class="cj-l" onclick="pqAnoAbrir(\''+y+'\')">Volver a abrir</button></p>';
  else if(hay&&H>=y+'-12')h+='<section class="pq-hero pq-emp"><div><b>Empezar '+(+y+1)+'</b><small>Cerrás '+y+' y arrancás enero con los alquileres y porcentajes listos.</small></div><button class="pqsi" onclick="pqAnoNuevo(\''+y+'\')">Empezar</button></section>';
  if(!hay)return h+'<section class="cj"><p class="pq-nada">Todavía no hay cobros en '+y+'.</p></section>';
  return h+'<section class="cj pq-gr"><div class="pq-to4">'+[['Cobrado',T.pag],['Falta cobrar',T.saldo],['Alquileres',T.alq],['Servicios y gastos',T.serv]].map(function(x){return '<span><small>'+x[0]+'</small><b>'+pqR(x[1])+'</b></span>';}).join('')+'</div><div class="pq-bars">'+R.map(function(x,n){var r=x[1],m=CAL_MESES[n].slice(0,3);return r?'<button onclick="pqIr(\''+x[0]+'\')" aria-label="'+pfMesLbl(x[0])+': cobrado '+pqR(r.pag)+', falta '+pqR(r.saldo)+'"><u><i class="f" style="height:'+r.saldo/mx*100+'%"></i><i style="height:'+r.pag/mx*100+'%"></i></u>'+m+'<span>'+pqR(r.pag)+(r.saldo?'<br>Falta '+pqR(r.saldo):'')+'</span></button>':'<div><u></u>'+m+'</div>';}).join('')+'</div><p class="pq-ley"><i></i>Cobrado<i class="f"></i>Falta cobrar</p></section>'+
    '<section class="cj pq-pw" tabindex="0" aria-label="Mes a mes"><table class="pq-t an"><thead><tr><th>Mes</th><th>A cobrar</th><th>Alquileres</th><th>Servicios</th><th>Cobrado</th><th>Falta</th></tr></thead><tbody>'+R.filter(function(x){return x[1];}).map(function(x){var r=x[1];return '<tr onclick="pqIr(\''+x[0]+'\')" class="'+(r.saldo?'pa':'ok')+'"><td><b>'+pfMesLbl(x[0]).split(' ')[0]+'</b></td><td>'+pqR(r.tot)+'</td><td>'+pqR(r.alq)+'</td><td>'+pqR(r.serv)+'</td><td>'+pqR(r.pag)+'</td><td class="fa">'+(r.saldo?pqR(r.saldo):'—')+'</td></tr>';}).join('')+'</tbody><tfoot><tr><td>Total</td><td>'+pqR(T.tot)+'</td><td>'+pqR(T.alq)+'</td><td>'+pqR(T.serv)+'</td><td>'+pqR(T.pag)+'</td><td>'+pqR(T.saldo)+'</td></tr></tfoot></table></section>';}
function pqNuAl(uid,v){pq.nu.al[uid]=pfNum(v);pqLuego();}
function pqNuPc(uid,c,v){pq.nu.pc[uid+'|'+c]=pfNum(String(v).replace('%',''));pqLuego();}
function pqNuevoHTML(d){
  var n=pq.nu,y=n.y,s=+y+1,k=s+'-01',dic=y+'-12',ya=!!d.meses[k],bk=ya?k:d.meses[dic]?dic:null,deu=[],sin=[];
  CAL_MESES.forEach(function(m,i){var x=y+'-'+String(i+1).padStart(2,'0');if(!d.meses[x])return;var r=pfMesTot(d,x);if(!r.serv&&!d.meses[x].cerrado)sin.push(m);r.lineas.forEach(function(l){if(l.saldo>0)deu.push([l,m]);});});
  var P=function(i,t){return '<header class="pq-pa"><i>'+i+'</i><h2>'+t+'</h2></header>';};
  return '<div class="pq-nav"><h2>Empezar '+s+'</h2><button class="cj-l" onclick="pqVer(\'anio\')">Volver</button></div><div class="pq-ny"><section class="cj">'+P(1,'Cerrar '+y)+'<p>Los meses quedan fijos, con sus pagos y sus PDF. Podés seguir anotando pagos.</p><div class="pq-ms">'+CAL_MESES.map(function(m,i){var x=d.meses[y+'-'+String(i+1).padStart(2,'0')];return '<span class="'+(!x?'fu':sin.indexOf(m)>=0||deu.some(function(q){return q[1]===m;})?'pe':'')+'">'+m.slice(0,3)+'</span>';}).join('')+'</div>'+(sin.length?'<p class="pq-ojo">Sin boletas cargadas: '+sin.join(', ')+'. Cargalas antes de cerrar.</p>':'')+
      deu.map(function(q){return '<div class="cj-r"><span><b>'+pqN(q[0].u)+' debe '+q[1]+'</b><small>La vas a seguir viendo en '+s+'</small></span><strong>'+pqR(q[0].saldo)+'</strong></div>';}).join('')+'</section>'+
    '<section class="cj">'+P(2,'Alquileres de enero')+'<p>Cambiá solo los que aumentan.</p>'+d.unidades.map(function(u){var i=pqInq(d,u.id);if(!i)return '';var pa=pfProxAjuste(i),aj=pa&&pa.slice(0,7)<=k,v=n.al[u.id]||pqAlqDe(i,k);return '<div class="pq-al"><b>'+pqN(u)+'</b><span>'+calEsc(i.n)+(aj?'<small>Le toca aumento</small>':'')+'</span>'+pqIn('pq-n-'+u.id,$m(v),"pqNuAl('"+u.id+"',this.value)",' class="'+(aj?'aj':'')+'" aria-label="Alquiler '+calEsc(pqN(u))+'"')+'</div>';}).join('')+'</section>'+
    '<section class="cj">'+P(3,'Porcentajes '+s)+'<p>Son los de siempre. Los que pongas acá te duran todo el año, y después podés cambiar un mes solo.</p><div class="pq-pc">'+pqTablaPct(d,bk,function(u,c){var q=n.pc[u.id+'|'+c];return q!=null?q:pqPctBase(d,bk,u.id)[c];},'pqNuPc',false,false)+'</div></section></div>'+
    '<div class="pq-fin"><button class="pqsi" onclick="pqAnoListo()">Cerrar '+y+' y empezar enero</button><small>No se borra nada. Podés volver a abrir '+y+' cuando quieras.</small></div>';}
function pqAntHTML(d){return '<div class="pq-nav"><h2>Inquilinos anteriores</h2><button class="cj-l" onclick="pqVer(\'mes\')">Volver</button></div><section class="cj">'+d.inquilinos.filter(function(i){return !i.activo;}).map(function(i){return '<div class="cj-r"><button class="nm" onclick="pfInqAbrir(\''+i.id+'\')"><b>'+calEsc(i.n||'Sin nombre')+'</b><small>'+pqN(pfUni(d,i.u))+(i.salida&&i.salida.f?' · Salió el '+pfFecha(i.salida.f):'')+'</small></button><button class="cj-l" onclick="pfFichaPDF(\''+i.id+'\')">Ficha en PDF</button></div>';}).join('')+'</section>';}
