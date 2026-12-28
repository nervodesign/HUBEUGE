// ═══ Finanzas · planilla del mes y plan 2027 ═══
// Solo lee los movimientos (S.meses). Lo que se elige acá (qué es fijo, billeteras, ingresos esperados) va en hub_fin_plan y en la lista de fijos: nunca toca un movimiento.
// Servicios: lo de la casa y las comunicaciones. El resto de lo que se repite todos los meses es un gasto fijo.
var FN_SERV={epec:1,ecogas:1,expensas:1,internet:1,celular:1},FN_TARJ={visa:1,master:1,bancocordoba_credito:1},FN_G={f:'Gastos fijos',v:'Gastos variables',ing:'Ingresos',aho:'Ahorro',usd:'En dólares'};
function fnPlan(){try{var p=JSON.parse(localStorage.getItem('hub_fin_plan')||'{}');return p&&typeof p==='object'?p:{};}catch(e){return {};}}
function fnPlanStore(p){localStorage.setItem('hub_fin_plan',JSON.stringify(p));markUpdated('hub_fin_plan');sbSchedulePush();}
// ¿Fijo o variable? Lo que se cambia a mano vale desde 2027: los años anteriores quedan como estaban.
function fnDe(y){var e=fnPlan().g||{},p=y>=2027?e:{},fx={},m={};(fxLoad()||[]).forEach(function(f){if(y>=2027||!e[f.cat])fx[f.cat]=1;});
  return function(c){return m[c]||(m[c]=IS_USD_MOV.has(c)?'usd':IS_ING.has(c)?'ing':IS_AHO.has(c)?'aho':p[c]||(F7_DIA[c]?'v':IS_FIJO.has(c)||fx[c]?'f':'v'));};}
function fnEsServ(c){return !!FN_SERV[c]||loadCustomCats().some(function(x){return x.key===c&&x.s;});}
function fnMes(y,m){return y!==anioVer&&y!==ANIO_BASE&&!(S.anios&&S.anios[y])?null:(mesesDe(y)||[])[m]||null;}
function fnCat(c){return (allC()[c]||{l:c}).l;}
// Desde 2027 los totales de fijos y variables de toda la sección usan esta separación.
var _calcMFn=calcM;calcM=function(i){var r=_calcMFn(i);if(anioVer>=2027){var g=fnDe(anioVer);r.fijo=r.vari=0;S.meses[i].txns.forEach(function(t){var k=g(t.cat);if(k==='f')r.fijo+=t.monto;else if(k==='v'&&(IS_FIJO.has(t.cat)||IS_VAR.has(t.cat)))r.vari+=t.monto;});}return r;};
// Un mes resumido: cuánto se fue en cada categoría y en cada grupo. "pasa" deja solo lo que cumple los filtros.
function fnMesR(y,m,g,pasa){var M=fnMes(y,m)||{txns:[]},c={},t={f:0,v:0,ing:0,aho:0,usd:0},tx=pasa?M.txns.filter(pasa):M.txns;
  tx.forEach(function(x){c[x.cat]=(c[x.cat]||0)+x.monto;t[g(x.cat)]+=x.monto;});return {y:y,m:m,n:MS[m],c:c,t:t,tx:tx,hay:tx.length>0,mfa:+M.usd_mfa||0,tc:+M.tc||0,act:y===anioVer&&m===aM};}
// Los últimos seis meses hasta el que se está mirando.
function fnVent(i,pasa){var g=fnDe(anioVer),L=[];for(var k=5;k>=0;k--){var y=anioVer,m=i-k;while(m<0){m+=12;y--;}if(fnMes(y,m))L.push(fnMesR(y,m,g,pasa));}
  while(L.length>1&&!L[0].hay&&!L[0].mfa)L.shift();return L;}
// La billetera donde entra el sueldo en dólares. Si ya creó una propia con ese nombre, es esa.
function fnArq(){var c=loadCustomMps().find(function(x){return fvNorm(x.label).trim()==='arq';});return c?c.key:'arq';}
function fnDia(t){return Math.min(31,parseInt(t.fecha,10)||1);}

// ── planilla ──
function fnN(n){return f7Oculto()?'•••••':n?(n<0?'−':'')+Math.round(Math.abs(n)).toLocaleString('es-AR'):'<span class="z">—</span>';}
function fnT(l){return l.reduce(function(a,b){return a+b;},0);}
// Cuánto cambió respecto del mes anterior.
function fnCam(l,u){var a=u>0?l[u-1]:0,b=l[u]||0;if(f7Oculto()||!a||!b)return '<span class="z">—</span>';var p=Math.round((b/a-1)*100);return p?(p>0?'+':'−')+Math.abs(p)+'%':'Igual';}
function fnCuadro(cl,ti,R,sum,V,o){o=o||{};var u=V.findIndex(function(x){return x.act;}),con=V.filter(function(x){return x.hay||x.mfa;}).length||1;if(u<0)u=V.map(function(x){return x.hay;}).lastIndexOf(true);
  var cola=function(l,prom){return '<td>'+fnN(prom?fnT(l)/(l.filter(Boolean).length||1):fnT(l)/con)+'</td><td>'+fnCam(l,u)+'</td><td>'+(prom?'':fnN(fnT(l)))+'</td>';};
  return '<table class="cu '+cl+'" style="--n:'+V.length+'"><thead><tr><th scope="col">'+ti+'</th>'+V.map(function(x){return '<th scope="col">'+x.n+'</th>';}).join('')+'<th scope="col">Prom.</th><th scope="col">Cambio</th><th scope="col">Total</th></tr></thead><tbody>'+
    (R.length?R:[['Sin cargar',V.map(function(){return 0;})]]).map(function(r){return '<tr'+(r[4]?' class="'+r[4]+'"':'')+'><th scope="row">'+calEsc(r[0])+'</th>'+r[1].map(function(v,m){var x=V[m],q=r[2]&&(v||finSePuede(x.y,x.m));return '<td'+(m===u?' class="hoy"':'')+'>'+(q?'<button'+(r[2]!=='mfa'||!r[3]&&!r[4]?' data-k="'+x.y+'|'+x.m+'|'+calEsc(r[2])+'"':'')+' aria-label="'+calEsc(r[0])+', '+MESES[x.m]+' '+x.y+'" onclick="'+(r[2]==='mfa'?(r[3]||r[4]?'fnMfa(':'fnCelda(this,')+x.y+','+x.m+(r[3]||r[4]?')':',\'mfa\')'):'fnCelda(this,'+x.y+','+x.m+',\''+calEsc(r[2])+'\')')+'">'+fnN(v)+'</button>':fnN(v))+'</td>';}).join('')+cola(r[1],r[3])+'</tr>';}).join('')+
    (sum?'<tr class="su"><th scope="row">Total</th>'+sum.map(function(v){return '<td>'+fnN(v)+'</td>';}).join('')+cola(sum)+'</tr>':'')+'</tbody></table>';}
function fnAnota(c,y,m){y=y||anioVer;m=m===undefined?aM:m;var g=fnDe(y)(c);if(g==='usd')g=cgTipo(c);cgAbrir(g==='f'?(fnEsServ(c)?'serv':'gasto'):g==='v'?'gasto':g,y,m);if(g==='f'){cg.fi=1;var z=f7Servicios(y,m).filter(function(x){return x.cat===c;});if(z.length===1){cgServ(z[0].id);return;}}cg.cat=c;cg.man=1;cgPinta();}

// Filtros: valen para las dos vistas y se combinan entre sí.
function fnPasaF(){var g=fnDe(anioVer),C=allC(),q=fvNorm(f7.q).trim();if(!f7.fi&&!f7.ca&&!f7.mp&&!q)return null;
  return function(t){return (!f7.fi||g(t.cat)===f7.fi)&&(!f7.ca||t.cat===f7.ca)&&(!f7.mp||(f7.mp==='-'?!t.mp:t.mp===f7.mp))&&(!q||fvNorm((t.desc||'')+' '+(C[t.cat]||{l:t.cat}).l+' '+(t.mpLabel||'')+' '+t.monto).indexOf(q)>=0);};}
function fnMeses(ra,pasa){if(ra==='6')return fnVent(aM,pasa);var g=fnDe(anioVer);if(ra==='mes')return [fnMesR(anioVer,aM,g,pasa)];return MS.map(function(_,m){return fnMesR(+ra,m,g,pasa);});}
// Arriba solo dos renglones: qué período y cómo verlo. Los filtros van en una hoja aparte.
function fnPeriodo(){var mes=f7.h==='mes',V=fnVent(aM),a=V[0],b=V[V.length-1],k=mes?f7.ra:f7.rm,act='',op=function(v,t,on){if(on)act=t;return '<option value="'+v+'"'+(on?' selected':'')+'>'+t+'</option>';},
  h='<select aria-label="Qué período ver" onchange="fnPeriodoPone(this.value)">'+op('6',MS[a.m]+(a.y!==b.y?' '+a.y:'')+' a '+MS[b.m].toLowerCase()+' '+b.y,k==='6')+aniosDisp().map(function(y){return op(y,'Todo '+y,+k===y);}).join('')+
    (mes?'':aniosDisp().map(function(y){return '<optgroup label="'+y+'">'+MESES.map(function(m,n){return op(y+'-'+n,m+' '+y,k==='mes'&&y===anioVer&&n===aM);}).join('')+'</optgroup>';}).join(''))+'</select>';return '<label class="per"><b>'+act+'</b>'+v3Ic('chev',14)+h+'</label>';}
function fnPeriodoPone(v){var p=v.split('-');if(p.length===2){f7.rm='mes';if(+p[0]!==anioVer)finAnio(+p[0],+p[1]);else goFin('month',+p[1]);}else{f7[f7.h==='mes'?'ra':'rm']=v;f7Pinta(aM);}}
function fnFiltros(){return [f7.fi&&[FN_G[f7.fi]||'Dólares','fi'],f7.ca&&[fnCat(f7.ca),'ca'],f7.mp&&[f7.mp==='-'?'Sin anotar':(MP[f7.mp]||{l:f7.mp}).l,'mp'],f7.q.trim()&&['“'+f7.q.trim()+'”','q']].filter(Boolean);}
function fnBotones(ok){var n=fnFiltros().length;return '<div class="bts"><button class="'+(n?'hay':'')+'" onclick="fnFiltra()" aria-label="'+(n?'Filtros: '+n+' puestos':'Filtrar y buscar')+'">'+v3Ic('lupa',18)+(n?'<i>'+n+'</i>':'')+'</button>'+(ok?'<button class="mas1" onclick="f7Carga(\'gasto\')" aria-label="Cargar un movimiento">'+v3Ic('plus',18,1.8)+'</button>':'')+'</div>';}
function fnPlanilla(i){var F=fnFiltros();
  return '<div class="ho" role="group" aria-label="Cómo verla">'+[['mes','Por mes'],['mov','Movimientos']].map(function(x){return '<button class="'+(f7.h===x[0]?'on':'')+'" aria-pressed="'+(f7.h===x[0])+'" onclick="f7.h=\''+x[0]+'\';f7Pinta('+i+')">'+x[1]+'</button>';}).join('')+'</div>'+
    (F.length?'<div class="chs pue">'+F.map(function(x){return '<button class="chp" aria-label="Sacar el filtro '+calEsc(x[0])+'" onclick="f7.'+x[1]+'=\'\';f7Pinta('+i+')">'+calEsc(x[0])+plIc('x',12)+'</button>';}).join('')+'</div>':'')+'<div id="fn-cu">'+fnCuerpo()+'</div>';}
function fnFiltra(){fnHoja('fnfi','Filtrar la planilla','','<button type="button" class="cg-ok" onclick="fnFuera(\'fnfi\')">Ver la planilla</button><div class="fn-pie"><button type="button" onclick="f7.fi=f7.ca=f7.mp=f7.q=\'\';fnFuera(\'fnfi\');f7Pinta(aM)">Sacar los filtros</button></div>');fnFiltraPinta();}
function fnFiltraPinta(){var g=fnDe(anioVer),cs={},ps={},C=allC(),op=function(v,t,s){return '<option value="'+calEsc(v)+'"'+(s===v?' selected':'')+'>'+calEsc(t)+'</option>';},L=function(t,h){return '<label class="fn-c"><span>'+t+'</span>'+h+'</label>';};
  todosAnios().forEach(function(a){a[1].forEach(function(M){(M.txns||[]).forEach(function(t){cs[t.cat]=1;if(t.mp)ps[t.mp]=1;});});});
  document.querySelector('#fnfi .cg-s').innerHTML='<div class="cg-ch">'+[['','Todo'],['f','Fijos'],['v','Variables'],['ing','Ingresos'],['aho','Ahorro'],['usd','Dólares']].map(function(x){return cgChip(f7.fi===x[0],x[1],"fnFiltraPone('fi','"+x[0]+"')");}).join('')+'</div>'+
    L('Buscar','<input type="search" autocomplete="off" placeholder="Farmacia, luz, 15000…" value="'+calEsc(f7.q)+'" oninput="f7.q=this.value;f7Pinta(aM)">')+
    L('Categoría','<select onchange="fnFiltraPone(\'ca\',this.value)">'+op('','Todas',f7.ca)+Object.keys(cs).filter(function(c){return !f7.fi||g(c)===f7.fi;}).sort(function(a,b){return fnCat(a).localeCompare(fnCat(b));}).map(function(c){return op(c,(C[c]||{l:c}).l,f7.ca);}).join('')+'</select>')+
    L('Con qué pagaste','<select onchange="fnFiltraPone(\'mp\',this.value)">'+op('','Todos',f7.mp)+Object.keys(ps).map(function(p){return op(p,(MP[p]||{l:p}).l,f7.mp);}).join('')+op('-','Sin anotar',f7.mp)+'</select>')+
    (f7.h==='mes'?'':L('Orden','<select onchange="fnFiltraPone(\'or\',this.value)">'+op('d','Por fecha',f7.or)+op('m','Por monto',f7.or)+'</select>'));}
function fnFiltraPone(k,v){f7[k]=v;if(k==='fi')f7.ca='';f7Pinta(aM);fnFiltraPinta();}
// Las columnas se reparten el ancho justo: siempre entran meses enteros, ninguno cortado.
function fnAncho(){var e=document.querySelector('#f7-'+aM+' .pla');if(!e)return;var ce=!f7Compu(),W=e.clientWidth,n=parseInt(getComputedStyle(e.querySelector('.cu')).getPropertyValue('--n'),10),nom=ce?114:140,tot=ce?0:104,li=W-nom-tot,k=Math.max(1,Math.min(n+(ce?3:2),Math.floor(li/(ce?74:70))));
  e.style.setProperty('--cw',(li/k).toFixed(3)+'px');e.style.setProperty('--nom',nom+'px');e.style.setProperty('--tot',(ce?li/k:tot).toFixed(3)+'px');
  e.classList.toggle('ang',!ce&&li/k<78);var d=e.querySelector('td.hoy');if(d)e.scrollLeft=Math.max(0,Math.round((d.cellIndex-k)*li/k));}
addEventListener('resize',function(){if(aSection==='fin'&&f7.v==='p')fnAncho();});
function fnCuerpo(){var mes=f7.h==='mes',pasa=fnPasaF(),V=fnMeses(mes?f7.ra:f7.rm,pasa),g=fnDe(anioVer),C=allC(),sinF=!pasa,dol=sinF||(f7.fi==='usd'||f7.fi==='ing')&&!f7.ca&&!f7.mp&&!f7.q,h='',
    s=function(k){return V.map(function(x){return x.t[k];});};
  if(mes){var filas=function(k){var c={};V.forEach(function(x){Object.keys(x.c).forEach(function(z){if(g(z)===k)c[z]=(c[z]||0)+x.c[z];});});return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).map(function(z){return [fnCat(z),V.map(function(x){return x.c[z]||0;}),z];});};
    [['i','ing'],['f','f'],['v','v'],['a','aho']].forEach(function(x){var R=filas(x[1]);if(sinF||R.length)h+=fnCuadro(x[0],FN_G[x[1]],R,s(x[1]),V);});
    if(sinF)h+=fnCuadro('q','Te quedó',[['En pesos',V.map(function(x){return x.t.ing-x.t.f-x.t.v-x.t.aho;})]],null,V);
    if(dol)h+=fnDolares(V,filas('usd'));else if(f7.fi==='usd'||s('usd').some(Boolean)){var R=filas('usd');if(R.length)h+=fnCuadro('u','En dólares',R,null,V);}
    return h?'<div class="pla" tabindex="0" role="region" aria-label="Planilla por mes">'+h+'</div><p class="exp">Tocá un número para corregirlo: cambia también en su mes.</p>':'<p class="exp">No encontré nada con esos filtros.</p>';}
  var tx=[];V.forEach(function(x){var M=fnMes(x.y,x.m);x.tx.forEach(function(t){tx.push([t,x.y,x.m,M.txns.indexOf(t)]);});});
  var tt=function(k){return fnT(s(k));},caja=function(k){var us=k==='usd',l=tx.filter(function(p){return g(p[0].cat)===k;}).sort(function(a,b){return f7.or==='m'?b[0].monto-a[0].monto:b[1]-a[1]||b[2]-a[2]||fnDia(b[0])-fnDia(a[0])||b[3]-a[3];}),mf=us&&dol?V.filter(function(x){return x.mfa;}).reverse():[],cl={f:'f',v:'v',ing:'i',aho:'a',usd:'u'}[k];
    if(!l.length&&!mf.length)return us||!sinF?'':'<table class="cu mv2 '+cl+' k-'+k+'"><caption><span>'+FN_G[k]+'</span><b>'+f7P(0)+'</b></caption><tbody><tr><td class="va">Todavía no hay movimientos</td></tr></tbody></table>';
    var fila=function(d,n,x,q,mt,ac){return '<tr tabindex="0" role="button" onclick="'+ac+'" onkeydown="if(event.key===\'Enter\')this.onclick()"><th scope="row">'+d+'</th><td>'+n+(x?'<small>'+x+'</small>':'')+'</td><td>'+q+'</td><td>'+mt+'</td></tr>';};
    return '<table class="cu mv2 '+cl+' k-'+k+'"><caption><span>'+FN_G[k]+'</span><b>'+(us?(mf.length?f7P(fnT(mf.map(function(x){return x.mfa;})),1):''):f7P(tt(k)))+'</b></caption><thead><tr><th scope="col">Día</th><th scope="col">En qué</th><th scope="col">'+(k==='ing'?'Dónde':'Con qué')+'</th><th scope="col">Monto</th></tr></thead><tbody>'+
      mf.map(function(x){return fila(x.n,'Sueldo MFA',x.tc?'Dólar a '+f7P(x.tc)+': '+f7P(x.mfa*x.tc):'Falta el valor del dólar',calEsc((MP[(fnMes(x.y,x.m)||{}).usd_mp||fnArq()]||{}).l||''),f7P(x.mfa,1),'fnMfa('+x.y+','+x.m+')');}).join('')+
      l.map(function(p){var t=p[0],n=(C[t.cat]||{l:t.cat}).l;return fila(calEsc(t.fecha||''),calEsc(n),t.desc&&fvNorm(t.desc)!==fvNorm(n)?calEsc(t.desc):'',calEsc(t.mpLabel||(MP[t.mp]||{}).l||''),us?f7P(t.monto,1):fnN(t.monto),'fnEdita('+p[1]+','+p[2]+','+p[3]+')');}).join('')+'</tbody></table>';},
    fin=function(n,v,c,z){return '<div class="'+c+'"><small>'+n+'</small><b>'+(z||'')+f7P(v)+'</b></div>';},q=tt('ing')-tt('f')-tt('v')-tt('aho');
  h=['f','v','ing','aho','usd'].map(caja).join('');
  return (sinF?'<div class="tots">'+fin('Entró',tt('ing'),'i')+fin('Fijos',tt('f'),'f','− ')+fin('Variables',tt('v'),'v','− ')+fin('Ahorro',tt('aho'),'a','− ')+fin(q<0?'Te pasaste':'Te queda',q,'q')+'</div>':'<p class="exp">'+(tx.length===1?'1 movimiento':tx.length+' movimientos')+'</p>')+
    (h?'<div class="cajas'+(f7.fi?' una':'')+'">'+h+'</div>':'<p class="exp">No encontré nada con esos filtros.</p>');}
// Todo lo que entró y salió en dólares, mes a mes, con el sueldo pasado a pesos al valor de cada mes.
function fnDolares(V,R){var C=V.map(function(x){return x.tx.reduce(function(s,t){return s+(USD_COMPRA_CATS.has(t.cat)?+t.montoUsd||0:0);},0);}),mfa=V.map(function(x){return x.mfa;}),L=[['Sueldo MFA',mfa,'mfa']],tot=V.map(function(x,n){return x.mfa+C[n]+(x.c.regalo_usd||0)-(x.c.gasto_usd||0);});
  if(C.some(Boolean))L.push(['Comprados',C]);R.forEach(function(r){L.push([r[0],r[2]==='gasto_usd'?r[1].map(function(v){return -v;}):r[1],r[2]]);});
  return fnCuadro('u','En dólares',L,tot,V)+fnCuadro('i','MFA en pesos',[['Valor del dólar',V.map(function(x){return x.mfa?x.tc:0;}),'mfa',1],['En pesos',V.map(function(x){return x.mfa*x.tc;}),'mfa',0,'su']],null,V);}

// ── escribir en la celda ──
// Un casillero es un movimiento del mes: vacío crea uno, con uno solo le cambia el monto. Con varios se abre la lista, para no inventar un ajuste.
var fnCe=null;
function fnMonTx(v){return v?String(Math.round(v*100)/100).replace('.',',').replace(/\B(?=(\d{3})+(?!\d)(?=,|$))/g,'.'):'';}
function fnMonFmt(i){var v=i.value.replace(/[^\d,]/g,''),p=v.split(',');i.value=p[0].replace(/^0+(?=\d)/,'').replace(/\B(?=(\d{3})+$)/g,'.')+(p.length>1?','+p[1].slice(0,2):'');}
function fnMonN(v){return parseFloat(String(v).replace(/\./g,'').replace(',','.'))||0;}
function fnCelda(b,y,m,c){
  if(fnCe)return;var M=fnMes(y,m)||(finSePuede(y,m)&&mesesDe(y)[m])||{txns:[]},ok=finSePuede(y,m),l=(M.txns||[]).filter(function(t){return t.cat===c;}),mfa=c==='mfa';
  if(mfa&&(!ok||!(+M.tc||fnUltTc()))){fnMfa(y,m);return;}
  if(!mfa&&(!ok||f7Oculto()||l.length>1||l[0]&&l[0].casaId||f7.mp||f7.q||USD_COMPRA_CATS.has(c)&&c!=='ahorro_ars')){fnCasilla(y,m,c);return;}
  if(mfa&&f7Oculto()){fnMfa(y,m);return;}
  var td=b.parentNode,t=l[0],h=new Date(),act=y===h.getFullYear()&&m===h.getMonth(),dia=act?h.getDate():Math.min(h.getDate(),new Date(y,m+1,0).getDate()),
    i=document.createElement('input');i.className='cel';i.inputMode='decimal';i.autocomplete='off';i.enterKeyHint='done';i.setAttribute('aria-label',b.getAttribute('aria-label'));i.value=fnMonTx(mfa?+M.usd_mfa:t?t.monto:0);
  fnCe={y:y,m:m,c:c,i:i,b:b,k:b.dataset.k,v:i.value,js:t?JSON.stringify(t):'',dia:dia};b.style.display='none';td.appendChild(i);
  var q=document.createElement('div');q.className='cel-m';q.innerHTML='<small>'+(mfa?'En dólares':t?calEsc([t.fecha,t.mpLabel].filter(Boolean).join(', ')||'Un movimiento'):'Se anota el '+dia+'/'+(m+1))+'</small>'+(mfa?'':t?'<button type="button" data-a="s">Sumar otro</button>':'')+'<button type="button" data-a="d">'+(t?'Corregir o borrar':'Más datos')+'</button>';
  q.addEventListener('pointerdown',function(e){e.preventDefault();});q.addEventListener('mousedown',function(e){e.preventDefault();});q.addEventListener('click',function(e){var a=e.target.dataset.a;if(!a)return;fnCeldaFin(0);if(mfa)fnMfa(y,m);else if(a==='s'||!t)fnAnota(c,y,m);else{var n=fnMes(y,m).txns.indexOf(t);if(n>=0)fnEdita(y,m,n);}});
  document.body.appendChild(q);fnCe.q=q;fnCeldaLugar();
  i.addEventListener('input',function(){fnMonFmt(i);});i.addEventListener('blur',function(){if(fnCe&&fnCe.i===i)fnCeldaFin(1);});
  i.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fnCeldaFin(0);}else if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();var k=e.key==='Tab'?fnCeldaVec(e.shiftKey?-1:1,0):fnCeldaVec(0,e.shiftKey?-1:1);fnCeldaFin(1,innerWidth>768||e.key==='Tab'?k:'');}});
  i.focus({preventScroll:true});i.select();}
// La celda de al lado (Tab) o la de abajo (Enter), dentro del mismo cuadro.
function fnCeldaVec(dx,dy){var td=fnCe.b.parentNode,tr=td.parentNode,x=[].indexOf.call(tr.children,td)+dx;for(var f=dy?(dy>0?tr.nextElementSibling:tr.previousElementSibling):tr;f;f=dy>0?f.nextElementSibling:f.previousElementSibling){var c=f.children[x],b=c&&c.querySelector('button[data-k]');if(b)return b.dataset.k;if(!dy)return '';}return '';}
function fnCeldaVa(k){if(!k)return;var b=[].find.call(document.querySelectorAll('#f7-'+aM+' button[data-k]'),function(x){return x.dataset.k===k;}),p=k.split('|'),l=((fnMes(+p[0],+p[1])||{}).txns||[]).filter(function(t){return t.cat===p[2];});if(b&&(p[2]==='mfa'||l.length<2&&!(l[0]&&l[0].casaId))){b.scrollIntoView({block:'nearest',inline:'nearest'});b.click();}else if(b)b.focus();}
function fnCeldaFin(guarda,k){var e=fnCe;if(!e)return;fnCe=null;var tx=e.i.value,n=fnMonN(tx);k=k||e.sig||'';e.q.remove();e.i.remove();e.b.style.display='';
  if(guarda&&tx!==e.v){if(!(n>0))showToast(e.js||e.c==='mfa'&&e.v?'Quedó como estaba. Para borrarlo, tocá la celda y “Corregir o borrar”':'No anoté nada: el monto tiene que ser mayor a cero');else{fnCeldaPone(e,n);e.pend=0;fnCeldaVa(k);return;}}
  if(e.pend)f7Pinta(aM);fnCeldaVa(k);}
function fnCeldaPone(e,n){var y=e.y,m=e.m,c=e.c,us=IS_USD_MOV.has(c),no=fnCat(c)+', '+MESES[m].toLowerCase()+': ';
  if(!finSePuede(y,m)){showToast('Ese mes está cerrado: queda solo para mirar');return;}
  if(c==='mfa'){var Q=fnMes(y,m)||mesesDe(y)[m];fnMfaPone(y,m,n,+Q.tc||fnUltTc(),'Sueldo MFA, '+MESES[m].toLowerCase()+': USD '+ctNum(n));return;}
  if(!e.js){var s=fnDe(y)(c)==='f'?f7Servicios(y,m).filter(function(x){return x.cat===c;}):[],p={cat:c,monto:n,usd:0,mp:s.length===1?s[0].mp:(fnUlt(c)||{}).b||'',f:new Date(y,m,e.dia),desc:s.length===1?s[0].desc:'',cc:1,ct:0},t=ctMete(p);if(typeof t==='string'){showToast(t);return;}
    var js=JSON.stringify(t);fnRe();showUndoToast('Anotado: '+calEsc(no)+f7P(n,us),function(){if(ctSaca(p,js))fnRe();else showToast('Ese movimiento ya cambió');});return;}
  var M=fnMes(y,m),x=M.txns.findIndex(function(t){return JSON.stringify(t)===e.js;});if(x<0){fnRe();showToast('Ese movimiento cambió recién: probá de nuevo');return;}
  M.txns[x].monto=n;var nu=JSON.stringify(M.txns[x]);save();fnRe();showUndoToast('Corregido: '+calEsc(no)+f7P(n,us),function(){fnMontoVuelve(y,m,[[e.js,nu]]);});}
function fnMontoVuelve(y,m,l){var M=fnMes(y,m),mal=0;l.forEach(function(p){var x=M.txns.findIndex(function(t){return JSON.stringify(t)===p[1];});if(x<0)mal=1;else M.txns[x]=JSON.parse(p[0]);});save();fnRe();if(mal)showToast('Ese movimiento ya cambió: revisalo');}
// Si tocás otra celda mientras escribís, guarda y pasa a esa. Lo que llega de la nube espera a que termines.
document.addEventListener('pointerdown',function(e){if(!fnCe||e.target===fnCe.i)return;var b=e.target.closest&&e.target.closest('.cu button[data-k]');fnCe.sig=b&&b.dataset.k!==fnCe.k&&fnCe.i.value!==fnCe.v?b.dataset.k:'';},true);
// Las opciones van pegadas a la celda, también cuando aparece el teclado del celu.
function fnCeldaLugar(){if(!fnCe||!fnCe.q)return;var q=fnCe.q,r=fnCe.i.getBoundingClientRect(),w=q.offsetWidth,al=q.offsetHeight,v=window.visualViewport,fin=v?v.offsetTop+v.height:innerHeight;q.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';q.style.top=(r.bottom+al+12<fin?r.bottom+6:r.top-al-6)+'px';}
addEventListener('scroll',fnCeldaLugar,{capture:true,passive:true});if(window.visualViewport)visualViewport.addEventListener('resize',fnCeldaLugar);

// ── corregir desde la planilla: son los mismos movimientos de cada mes ──
var fne=null;
function fnHoja(id,ti,cu,pie){var v=ctEl(id);if(v)v.remove();var d=document.createElement('div');d.id=id;d.className='ct cg';d.setAttribute('role','dialog');d.setAttribute('aria-label',ti);d.innerHTML='<form class="cg-c" onsubmit="return false"><header><h2>'+calEsc(ti)+'</h2><button type="button" class="ct-x" aria-label="Cerrar" onclick="fnFuera(\''+id+'\')">'+plIc('x',18)+'</button></header><div class="cg-s">'+cu+'</div><footer>'+(pie||'')+'</footer></form>';
  d.addEventListener('click',function(e){if(e.target===d)fnFuera(id);});d.addEventListener('keydown',function(e){if(e.key==='Escape')fnFuera(id);});document.body.appendChild(d);return d;}
function fnFuera(id){var d=ctEl(id);if(d)d.remove();}
function fnCasilla(y,m,c){var M=fnMes(y,m),l=((M&&M.txns)||[]).map(function(t,n){return [t,n];}).filter(function(p){return p[0].cat===c;}),ok=finSePuede(y,m);if(!l.length){if(ok)fnAnota(c,y,m);return;}
  var us=IS_USD_MOV.has(c);fnHoja('fnc',fnCat(c)+', '+MESES[m].toLowerCase()+(y!==anioVer?' '+y:''),'<div class="fz">'+l.map(function(p){var t=p[0];var ed=ok&&!t.casaId&&!t.montoUsd&&!f7Oculto(),tx='<span><b>'+calEsc(t.desc||fnCat(c))+'</b><small>'+calEsc(t.fecha||'')+(t.mpLabel?', '+calEsc(t.mpLabel):'')+(t.casaId?', viene de Gastos casa':'')+'</small></span>',ab=' onclick="fnFuera(\'fnc\');fnEdita('+y+','+m+','+p[1]+')"';
      return ed?'<div class="fil1 edi"><button type="button" aria-label="Corregir o borrar '+calEsc(t.desc||fnCat(c))+'"'+ab+'>'+tx+'</button><i>'+(us?'USD':'$')+'</i><input inputmode="decimal" autocomplete="off" aria-label="Monto de '+calEsc(t.desc||fnCat(c))+'" data-js="'+calEsc(JSON.stringify(t))+'" value="'+fnMonTx(t.monto)+'" oninput="fnMonFmt(this);fnListaSuma('+(us?1:0)+')" onkeydown="if(event.key===\'Enter\'){event.preventDefault();fnListaOk('+y+','+m+')}"></div>':'<button type="button" class="fil1"'+ab+'>'+tx+'<b class="nu">'+f7P(t.monto,us)+'</b></button>';}).join('')+'<div class="fil1 tot"><span>Total</span><b class="nu" id="fnc-t" data-r="'+fnT(l.map(function(p){return p[0].casaId||p[0].montoUsd?p[0].monto:0;}))+'">'+f7P(fnT(l.map(function(p){return p[0].monto;})),us)+'</b></div></div>',
    ok?'<button type="button" class="cg-ok" id="fnc-ok" style="display:none" onclick="fnListaOk('+y+','+m+')">Guardar los cambios</button><button type="button" class="cg-ok" id="fnc-s" onclick="fnFuera(\'fnc\');fnAnota(\''+calEsc(c)+'\','+y+','+m+')">Sumar otro</button>':'<p class="exp">'+y+' está cerrado: queda solo para mirar.</p>');}
function fnListaSuma(us){var l=[].slice.call(document.querySelectorAll('#fnc .edi input')),c=l.some(function(i){return fnMonN(i.value)!==JSON.parse(i.dataset.js).monto;});ctEl('fnc-t').textContent=f7P((+ctEl('fnc-t').dataset.r||0)+fnT(l.map(function(i){return fnMonN(i.value);})),us);ctEl('fnc-ok').style.display=c?'':'none';ctEl('fnc-s').style.display=c?'none':'';}
function fnListaOk(y,m){var M=fnMes(y,m),h=[],mal=0,l=[].slice.call(document.querySelectorAll('#fnc .edi input')),ce=l.find(function(i){return !(fnMonN(i.value)>0);});if(ce){ce.focus();showToast('Para borrar uno, tocá su nombre');return;}
  if(!finSePuede(y,m)){showToast('Ese mes está cerrado: queda solo para mirar');return;}l.forEach(function(i){var n=fnMonN(i.value);if(n===JSON.parse(i.dataset.js).monto)return;var x=M.txns.findIndex(function(t){return JSON.stringify(t)===i.dataset.js;});if(x<0){mal=1;return;}M.txns[x].monto=n;h.push([i.dataset.js,JSON.stringify(M.txns[x])]);});
  fnFuera('fnc');if(!h.length){fnRe();if(mal)showToast('Ese movimiento cambió recién: probá de nuevo');return;}save();fnRe();showUndoToast(h.length===1?'Movimiento corregido':h.length+' movimientos corregidos',function(){fnMontoVuelve(y,m,h);});}
function fnEdita(y,m,n){var M=fnMes(y,m),t=M&&M.txns[n];if(!t)return;if(!finSePuede(y,m)){showToast('El '+y+' está cerrado: queda solo para mirar');return;}if(t.casaId){showToast('Este viene de Gastos casa: corregilo ahí y acá cambia solo');return;}
  fne={y:y,m:m,n:n,js:JSON.stringify(t)};var d=y+'-'+('0'+(m+1)).slice(-2)+'-'+('0'+Math.min(fnDia(t),new Date(y,m+1,0).getDate())).slice(-2),num=function(v){return String(v).replace('.',',').replace(/\B(?=(\d{3})+(?!\d)(?=,|$))/g,'.');};
  fnHoja('fne','Corregir','<label class="fn-c"><span>Monto</span><input id="fne-m" inputmode="decimal" autocomplete="off" value="'+num(t.monto)+'"></label>'+(t.montoUsd?'<label class="fn-c"><span>Dólares</span><input id="fne-u" inputmode="decimal" value="'+num(t.montoUsd)+'"></label>':'')+'<label class="fn-c"><span>En qué</span><select id="fne-c">'+catOpts()+'</select></label><label class="fn-c"><span>Detalle</span><input id="fne-d" autocomplete="off" value="'+calEsc(t.desc)+'"></label><label class="fn-c"><span>Con qué</span><select id="fne-p">'+mpOpts()+'</select></label><label class="fn-c"><span>Fecha</span><input id="fne-f" type="date" value="'+d+'"></label>',
    '<button type="button" class="cg-ok" onclick="fnEditaOk()">Guardar</button><div class="fn-pie"><button type="button" onclick="fnEditaOk(1)">Borrar este movimiento</button></div>');
  ctEl('fne-c').value=t.cat;ctEl('fne-p').value=t.mp||'';}
function fnEditaOk(borra){var e=fne,M=fnMes(e.y,e.m),t=M&&M.txns[e.n];if(!t||JSON.stringify(t)!==e.js){fnFuera('fne');showToast('Ese movimiento cambió recién: abrilo de nuevo');f7Pinta(aM);return;}
  var x=null,D=M,y=e.y,m=e.m;if(!borra){var v=cgNum('fne-m'),f=ctEl('fne-f').value,c=ctEl('fne-c').value,p=ctEl('fne-p').value;if(!(v>0)){ctEl('fne-m').focus();showToast('Revisá el monto');return;}if(!f||!c){showToast('Completá la fecha y en qué fue');return;}
    y=+f.slice(0,4);m=+f.slice(5,7)-1;D=fnMes(y,m)||(y>=ANIO_BASE&&mesesDe(y)[m]);if(!D||!finSePuede(y,m)){showToast('Ese mes está cerrado: elegí otra fecha');return;}
    x=JSON.parse(e.js);x.monto=v;x.cat=c;x.desc=ctEl('fne-d').value.trim();var fe=f.slice(8,10)+'/'+f.slice(5,7);if(fnDia(x)!==+f.slice(8,10)||D!==M||!x.fecha)x.fecha=fe;if(p!==(x.mp||'')){x.mp=p;x.mpLabel=(MP[p]||{}).l||'';}if(ctEl('fne-u')){var u=cgNum('fne-u');if(u>0)x.montoUsd=u;}}
  var a0=JSON.stringify(M.txns),b0=JSON.stringify(D.txns);if(D===M){if(x)M.txns[e.n]=x;else M.txns.splice(e.n,1);}else{M.txns.splice(e.n,1);D.txns.push(x);}
  var a1=JSON.stringify(M.txns),b1=JSON.stringify(D.txns);fnFuera('fne');save();fnRe();
  showUndoToast(borra?'Movimiento borrado':'Movimiento corregido',function(){var A=fnMes(e.y,e.m),B=fnMes(y,m);if(JSON.stringify(A.txns)!==a1||JSON.stringify(B.txns)!==b1){showToast('Ya hubo otro cambio en ese mes');return;}A.txns=JSON.parse(a0);if(B!==A)B.txns=JSON.parse(b0);save();fnRe();});}
function fnRe(){if(aSection==='fin'&&aV==='month')rMonth(aM);}
// Sueldo en dólares: un dato por mes, con el valor del dólar para saber cuánto es en pesos.
function fnUltTc(){var h=new Date(),y=h.getFullYear(),m=h.getMonth();for(var k=0;k<12;k++){var M=fnMes(y,m);if(M&&+M.tc>0)return +M.tc;if(--m<0){m=11;y--;}}return 0;}
function fnMfa(y,m){var M=fnMes(y,m)||mesesDe(y)[m];if(!finSePuede(y,m)){showToast('El '+y+' está cerrado: queda solo para mirar');return;}fne={y:y,m:m};var n=function(v){return v?ctNum(v):'';};
  fnHoja('fnm','Sueldo MFA, '+MESES[m].toLowerCase(),'<label class="fn-c"><span>Cuánto cobraste, en dólares</span><input id="fnm-u" inputmode="decimal" autocomplete="off" placeholder="0" value="'+n(M.usd_mfa)+'" oninput="fnMfaEq()"></label><label class="fn-c"><span>Valor del dólar</span><input id="fnm-t" inputmode="decimal" autocomplete="off" placeholder="0" value="'+n(M.tc||fnUltTc())+'" oninput="fnMfaEq()"></label><p class="fn-eq" id="fnm-e"></p>','<button type="button" class="cg-ok" onclick="fnMfaOk()">Guardar</button>');fnMfaEq();ctEl('fnm-u').focus();}
function fnMfaEq(){var u=cgNum('fnm-u'),t=cgNum('fnm-t');ctEl('fnm-e').textContent=u&&t?'Son $ '+Math.round(u*t).toLocaleString('es-AR')+' en pesos':'';}
function fnMfaOk(){var y=fne.y,m=fne.m,u=cgNum('fnm-u'),t=cgNum('fnm-t');fnFuera('fnm');fnMfaPone(y,m,u,t,u?'Sueldo MFA: USD '+ctNum(u):'Sueldo MFA en cero');}
function fnMfaPone(y,m,u,t,ti,fe,mp){var M=(fnMes(y,m)||mesesDe(y)[m]),a=[M.usd_mfa,M.tc,M.usd_fecha,M.usd_mp];M.usd_mfa=u;M.tc=t;if(fe)M.usd_fecha=fe;if(mp)M.usd_mp=mp;save();fnRe();showUndoToast(ti,function(){var Q=fnMes(y,m);Q.usd_mfa=a[0];Q.tc=a[1];Q.usd_fecha=a[2];if(a[3]===undefined)delete Q.usd_mp;else Q.usd_mp=a[3];save();fnRe();});}

// ── con cuánto arranca el año: todo lo que tengo menos lo que debo ──
var FN_C={ef:['Ahorros en efectivo','qbil'],cu:['Ahorros en cuenta','qtar'],in:['Inversiones','chan'],pr:['Préstamos que me deben','baja'],de:['Lo que debo','sube']};
function fnFecC(){return '31/12/'+(fnAnioPlan()-1);}
function fnCierre(){var p=fnPlan();if(p.c)return p.c;var l=[];(S.patrimonio||[]).forEach(function(x){if(x.aparte)return;l.push({n:x.label,m:+x.monto||0,u:x.moneda==='USD'?1:0,k:patTipo(x)==='deben'?'pr':/efectivo|cash|billete/i.test(x.label)?'ef':/plazo|fondo|fci|bono|cedear|acci|cripto|invers/i.test(x.label)?'in':'cu'});});
  (S.inversiones||[]).forEach(function(v){if(v.vendido&&!v.venta_parcial)return;var us=v.moneda==='USD';l.push({n:v.desc,m:Math.round(((us?v.total_usd:v.total_ars)||v.qty*v.precio||0)*100)/100,u:us?1:0,k:'in'});});
  (S.prestamos||[]).forEach(function(v){var f=(+v.monto||0)-(+v.recuperado||0);if(f>0)l.push({n:v.nombre,m:f,u:v.moneda==='USD'?1:0,k:'pr'});});return {l:l};}
function fnCSum(c){var r={a:0,u:0,da:0,du:0};c.l.forEach(function(x){if(x.k==='de')r[x.u?'du':'da']+=x.m;else r[x.u?'u':'a']+=x.m;});r.tc=+c.t||fnUltTc();r.tot=r.a-r.da+(r.u-r.du)*r.tc;return r;}
function fnCierreV(){var c=fnCierre(),r=fnCSum(c),propio=!!fnPlan().c,G=function(k){var T=c.l.map(function(x,n){return [x,n];}).filter(function(p){return p[0].k===k;}),a=0,u=0;T.forEach(function(p){if(p[0].u)u+=p[0].m;else a+=p[0].m;});
    return '<section class="bl"><div class="cab"><h2>'+FN_C[k][0]+'</h2><b class="nu">'+([a?f7P(a):'',u?f7P(u,1):''].filter(Boolean).join(' y ')||f7P(0))+'</b></div>'+T.map(function(p){var x=p[0];return '<button class="fil1 '+(k==='de'?'v':'i')+'" onclick="fnFicha(\'c\','+p[1]+')"><i>'+v3Ic(FN_C[k][1],18)+'</i><span><b>'+calEsc(x.n)+'</b></span><b class="nu">'+f7P(x.m,x.u)+'</b></button>';}).join('')+'<button class="mas" onclick="fnFicha(\'c\',-1,\''+k+'\')">+ Sumar</button></section>';};
  return '<div class="res"><img src="img/meses/1.jpg" alt=""><div><small>Lo que tengo al '+fnFecC()+'</small><div class="gra1"><b class="nu">'+f7P(r.tot)+'</b><button onclick="f7Ojo()" aria-label="'+(f7Oculto()?'Mostrar':'Ocultar')+' los montos">'+v3Ic(f7Oculto()?'ojono':'ojo',18)+'</button></div><small>'+f7P(r.a-r.da)+' y '+f7P(r.u-r.du,1)+', ya sin lo que debés</small></div></div>'+
    '<p class="exp">'+(propio?'Es tu punto de partida para el '+fnAnioPlan()+'. Los movimientos del año nuevo empiezan en cero.':'Ya traje lo que tenías cargado en Ahorros, Inversiones y préstamos. Revisá que no haya nada repetido y sumá lo que falte.')+'</p><label class="fn-c tc"><span>Dólar al '+fnFecC()+'</span><input id="fn-tc" inputmode="decimal" value="'+(r.tc?ctNum(r.tc):'')+'" placeholder="0" onchange="fnCTc(this)"></label><div class="dos">'+['ef','cu','in','pr','de'].map(G).join('')+'</div><section class="bl"><div class="cab"><h2>El detalle</h2></div>'+[['ahorros','chan','Ahorros y dólares, con su historial'],['inv','fin','Inversiones, cuotas y préstamos']].map(function(x){return '<button class="lf tm" onclick="goFin(\''+x[0]+'\')"><i>'+v3Ic(x[1],15,1.6)+'</i><span>'+x[2]+'</span><b class="mm">Ver</b></button>';}).join('')+'</section>'+(propio?'<button class="ver" onclick="fnCTrae()">Volver a traer lo de Ahorros e Inversiones</button>':'');}
function fnCPone(c,f,t){var p=fnPlan();p.c=c;fnPlanStore(p);fnListo(f,t);}
function fnCTc(i){var f=fnFoto(),c=fnCierre();c.t=cgNum('fn-tc');fnCPone(c,f,'Dólar guardado');}
function fnCTrae(){var f=fnFoto(),p=fnPlan(),t=(p.c||{}).t;delete p.c;fnPlanStore(p);if(t){var c=fnCierre();c.t=t;p.c=c;fnPlanStore(p);}fnListo(f,'Listo, lo traje de nuevo');}
function f7Tengo(){f7.v='c';if(aSection!=='fin'||aV!=='month')goFin('month',aM);else f7Ve('c');}

// ── el año que viene: ingresos, fijos y billeteras ──
function fnAnioPlan(){return Math.max(2027,new Date().getFullYear());}
function fnHoyPlan(){var h=new Date(),y=fnAnioPlan();return [y,h.getFullYear()===y?h.getMonth():0];}
function fnUlt(cat,des){var h=fnHoyPlan();for(var k=0;k<=6;k++){var y=h[0],m=h[1]-k;while(m<0){m+=12;y--;}var M=fnMes(y,m),l=M?M.txns.filter(function(t){return t.cat===cat;}):[];if(l.length)return {m:l.reduce(function(s,t){return s+t.monto;},0),d:fnDia(l[l.length-1]),b:l[l.length-1].mp||''};if(des)break;}return null;}
function fnIngresos(){var p=fnPlan();if(Array.isArray(p.i))return p.i;var r=[];IS_ING.forEach(function(c){var u=fnUlt(c);if(u)r.push({n:fnCat(c),m:u.m,d:u.d,b:u.b});});
  var h=fnHoyPlan();for(var k=0;k<=3;k++){var y=h[0],m=h[1]-k;while(m<0){m+=12;y--;}var M=fnMes(y,m);if(M&&M.usd_mfa>0){r.push({n:'Sueldo MFA',m:M.usd_mfa,d:+(/^\d{4}-/.test(M.usd_fecha||'')?M.usd_fecha.slice(8,10):parseInt(M.usd_fecha,10))||1,b:M.usd_mp||fnArq(),u:1});break;}}return r;}
function fnFijos(){var h=fnHoyPlan(),L=fxLoad()||[];return f7Servicios(h[0],h[1]).map(function(s){var f=L.find(function(x){return x.id===s.id;})||{};return {id:s.id,n:s.d,m:s.pago&&!f.monto?s.pago:s.ult,d:f.dia||(fnUlt(s.cat)||{}).d||1,b:s.mp||'',cat:s.cat};});}
function fnBill(){var ci={};fnCierre().l.forEach(function(x){if(x.k==='ef'||x.k==='cu')ci[fvNorm(x.n)]=x.m;});var p=fnPlan().b||{},us={},ord=[];todosAnios().forEach(function(a){a[1].forEach(function(m){(m.txns||[]).forEach(function(t){if(t.mp)us[t.mp]=(us[t.mp]||0)+1;});if(+m.usd_mfa>0){var q=m.usd_mp||fnArq();us[q]=(us[q]||0)+1;}});});delete us.transferencia;
  ord=Object.keys(us).sort(function(a,b){return us[b]-us[a];});if(!ord.length)ord=['galicia','mercadopago','efectivo'];loadCustomMps().forEach(function(c){ord.push(c.key);});Object.keys(p).forEach(function(k){ord.push(k);});
  return ord.filter(function(k,i){return ord.indexOf(k)===i&&MP[k]&&!(p[k]&&p[k].x);}).map(function(k){var o=p[k]||{};return {k:k,n:MP[k].l,s:o.s!==undefined?o.s:ci[fvNorm(MP[k].l)],t:o.t||(FN_TARJ[k]?'t':k==='usd_app'||k===fnArq()?'u':'p')};}).sort(function(a,b){return (a.t==='t')-(b.t==='t');});}
function fnSu(l){return l.reduce(function(s,x){return s+(x.u?0:+x.m||0);},0);}
function fnAnio(){var I=fnIngresos(),L=fnFijos(),B=fnBill(),e=fnSu(I),us=I.reduce(function(s,x){return s+(x.u?+x.m||0:0);},0),f=fnSu(L),q=e-f,g=fnDe(2027),bn=function(k){return (MP[k]||{}).l||'';},vs={};
  fnVent(aM).forEach(function(x){Object.keys(x.c).forEach(function(c){if(g(c)==='v'&&c!=='otros'&&!fkOc(c,2027))vs[c]=(vs[c]||0)+x.c[c];});});vs=Object.keys(vs).sort(function(a,b){return vs[b]-vs[a];});
  var li=function(k,T,ti,ex,mas){return '<section class="bl"><div class="cab"><h2>'+ti+'</h2><b class="nu">'+f7P(fnSu(T))+'</b></div><p class="exp">'+ex+'</p><div class="fis" data-s="l'+k+'">'+T.map(function(x,n){return [x,n];}).sort(function(a,b){return a[0].d-b[0].d;}).map(function(p){var x=p[0];return '<button class="fil1 '+k+'" onclick="fnFicha(\''+k+'\','+p[1]+')"><i>'+(k==='i'?v3Ic('baja',18):f7Ic(x.cat,18))+'</i><span><b>'+calEsc(x.n)+'</b><small>El '+x.d+(bn(x.b)?', '+(k==='i'?'entra a ':'sale de ')+calEsc(bn(x.b)):'')+'</small></span><b class="nu">'+(x.m?f7P(x.m,x.u):'Poné el monto')+'</b></button>';}).join('')+'</div><button class="mas" onclick="fnFicha(\''+k+'\',-1)">+ '+mas+'</button></section>';};
  return '<div class="res"><img src="img/meses/1.jpg" alt=""><div><small>Te queda libre por mes</small><b class="nu gra1">'+f7P(q)+'</b><small>Entran '+f7P(e)+(us?' y '+f7P(us,1)+(fnUltTc()?', que son '+f7P(us*fnUltTc()):''):'')+'. Los fijos son '+f7P(f)+'</small></div></div>'+
    '<button class="ten" onclick="f7Tengo()"><span><b>Lo que tengo al '+fnFecC()+'</b><small>Ahorros, inversiones, préstamos y deudas</small></span><b class="nu">'+f7P(fnCSum(fnCierre()).tot)+'</b>'+v3Ic('chev',16)+'</button>'+
    '<section class="bl"><div class="cab"><h2>Mis billeteras</h2></div><p class="exp">Con cuánto arrancás el 1 de enero en cada una</p><div class="bis" data-s="b">'+B.map(function(x,n){var en=fnSu(I.filter(function(z){return z.b===x.k;})),sa=fnSu(L.filter(function(z){return z.b===x.k;}));return '<button class="bi" onclick="fnFicha(\'b\','+n+')"><i>'+v3Ic(x.t==='t'?'qtar':'qbil',17)+'</i><b>'+calEsc(x.n)+'</b><b class="nu">'+(x.t==='t'?'Tarjeta':x.s===undefined?'Poné el monto':f7P(x.s,x.t==='u'))+'</b><small>'+([en?'Entran '+f7P(en):'',sa?'Salen '+f7P(sa):''].filter(Boolean).join('<br>')||'Sin movimientos fijos')+'</small></button>';}).join('')+'<button class="bi nue" onclick="fnFicha(\'b\',-1)"><b>+ Sumar billetera</b></button></div></section>'+
    '<div class="dos">'+li('i',I,'Ingresos','Lo que entra todos los meses','Sumar ingreso')+li('f',L,'Gastos fijos','Lo que pagás todos los meses, por fecha','Sumar gasto fijo')+'</div>'+
    (vs.length?'<section class="bl"><div class="cab"><h2>¿Alguno de estos es fijo?</h2></div><p class="exp">Cuentan como variables. Tocalo y pasa a fijos desde enero de 2027</p><div class="chs">'+vs.map(function(c){return '<button class="chp" onclick="fnPasa(\''+calEsc(c)+'\',\'f\')">'+calEsc(fnCat(c))+'</button>';}).join('')+'</div></section>':'');}
// Deshacer: guarda cómo estaba el plan antes de cada cambio y lo repone si hace falta.
function fnFoto(){return ['hub_fin_plan','hub_fijos_cfg','hub_custom_mps','hub_custom_cats'].map(function(k){return [k,localStorage.getItem(k)];});}
function fnVuelve(f){f.forEach(function(x){if(localStorage.getItem(x[0])===x[1])return;if(x[1]===null)localStorage.setItem(x[0],x[0]==='hub_fin_plan'?'{}':'[]');else localStorage.setItem(x[0],x[1]);markUpdated(x[0]);});sbSchedulePush();MP=mpAll();AC=allC();}
function fnListo(f,t){f7Pinta(aM);showUndoToast(t,function(){fnVuelve(f);f7Pinta(aM);});}
function fnPasa(c,g){var f=fnFoto(),p=fnPlan();p.g=p.g||{};p.g[c]=g;if(g==='f'){var a=fxLista(aM);if(!a.some(function(x){return x.cat===c;})){var u=fnUlt(c)||{};a.push({id:'fx'+Date.now().toString(36),desc:fnCat(c),cat:c,mp:u.b||'',manual:true});fxStore(a);}}fnPlanStore(p);fnListo(f,fnCat(c)+' pasó a '+(g==='f'?'fijos':'variables'));}
var fnf=null;
function fnFicha(k,n,g){var nu=n<0,x=nu?{n:'',m:0,d:1,b:(fnBill()[0]||{}).k,t:'p',k:g}:Object.assign({},(k==='c'?fnCierre().l:k==='i'?fnIngresos():k==='f'?fnFijos():fnBill())[n]);fnf={k:k,n:n,nu:nu,x:x};
  var m=k==='b'?x.s:x.m,fijoN=k==='b'&&!nu&&!loadCustomMps().some(function(c){return c.key===x.k;}),d=document.createElement('div');d.id='fnf';d.className='ct cg';d.setAttribute('role','dialog');d.setAttribute('aria-label',nu?'Sumar':x.n);
  d.innerHTML='<form class="cg-c" onsubmit="fnGuarda();return false"><header><h2>'+(nu?{i:'Nuevo ingreso',f:'Nuevo gasto fijo',b:'Nueva billetera',c:(FN_C[g]||[])[0]}[k]:calEsc(x.n))+'</h2><button type="button" class="ct-x" aria-label="Cerrar" onclick="fnCierra()">'+plIc('x',18)+'</button></header><div class="cg-s">'+
    (fijoN?'':'<label class="fn-c"><span>Nombre</span><input id="fnf-n" autocomplete="off" maxlength="28" value="'+calEsc(x.n)+'"></label>')+'<label class="fn-c" id="fnf-mw"><span>'+({b:'Con cuánto arranca',c:'Cuánto es al '+fnFecC()}[k]||'Cuánto por mes')+'</span><input id="fnf-m" inputmode="decimal" autocomplete="off" placeholder="0" value="'+(m?Math.round(m).toLocaleString('es-AR'):'')+'" oninput="fnMonto(this)"></label>'+(k==='b'||k==='c'?'':'<label class="fn-c"><span>Qué día del mes</span><input id="fnf-d" inputmode="numeric" maxlength="2" value="'+x.d+'"></label>')+'<div id="fnf-r"></div></div><footer><button class="cg-ok">Guardar</button>'+
    (nu?'':'<div class="fn-pie">'+(k==='f'?'<button type="button" onclick="fnSaca(1)">Pasar a variables</button>':'')+'<button type="button" onclick="fnSaca()">Quitar</button></div>')+'</footer></form>';
  d.addEventListener('click',function(e){if(e.target===d)fnCierra();});d.addEventListener('keydown',function(e){if(e.key==='Escape')fnCierra();});document.body.appendChild(d);fnFPinta();if(nu)ctEl('fnf-n').focus();}
function fnCierra(){var d=ctEl('fnf');if(d)d.remove();fnf=null;}
function fnMonto(i){var v=i.value.replace(/\D/g,'').replace(/^0+(?=\d)/,'');i.value=v.replace(/\B(?=(\d{3})+$)/g,'.');}
function fnFPinta(){var x=fnf.x,k=fnf.k,mon=function(on,t,ac){return cgChip(on,t,ac+';fnFPinta()');};
  ctEl('fnf-r').innerHTML=k==='b'?'<h3>Tipo</h3><div class="cg-ch">'+[['p','Pesos'],['u','Dólares'],['t','Tarjeta']].map(function(o){return mon(x.t===o[0],o[1],"fnf.x.t='"+o[0]+"'");}).join('')+'</div>':(k!=='f'?'<h3>En qué moneda</h3><div class="cg-ch">'+mon(!x.u,'Pesos','fnf.x.u=0')+mon(x.u,'Dólares','fnf.x.u=1')+'</div>':'')+(k==='c'?'<h3>Qué es</h3><div class="cg-ch">'+Object.keys(FN_C).map(function(z){return mon(x.k===z,FN_C[z][0],"fnf.x.k='"+z+"'");}).join('')+'</div>':'<h3>'+(k==='i'?'A qué billetera entra':'De dónde sale')+'</h3><div class="cg-ch">'+fnBill().filter(function(b){return k==='f'||b.t!=='t';}).map(function(b){return mon(x.b===b.k,calEsc(b.n),"fnf.x.b='"+b.k+"'");}).join('')+'</div>');
  ctEl('fnf-mw').style.display=k==='b'&&x.t==='t'?'none':'';}
function fnGuarda(){var k=fnf.k,x=fnf.x,n=fnf.n,ni=ctEl('fnf-n'),no=ni?ni.value.trim():x.n,m=cgNum('fnf-m'),f=fnFoto(),p=fnPlan();if(!no){ni.focus();showToast('Escribí el nombre');return;}
  if(k==='i'||k==='f')x.d=Math.min(31,Math.max(1,parseInt(ctEl('fnf-d').value,10)||1));
  if(k==='b'){if(Object.keys(MP).some(function(z){return z!==x.k&&fvNorm(MP[z].l)===fvNorm(no)&&!(p.b&&p.b[z]&&p.b[z].x)&&(!fnf.nu||fnBill().some(function(b){return b.k===z;}));})){showToast('Ya tenés una billetera con ese nombre');return;}
    p.b=p.b||{};if(fnf.nu){x.k=Object.keys(MP).find(function(z){return fvNorm(MP[z].l)===fvNorm(no);});if(!x.k){x.k='custom_mp_'+(slugifyCat(no)||Date.now().toString(36));var c=loadCustomMps();c.push({key:x.k,label:no,group:'billeteras',color:'#6B2C52'});saveCustomMps(c);}}else if(ni){var cs=loadCustomMps(),o=cs.find(function(z){return z.key===x.k;});if(o&&o.label!==no){o.label=no;saveCustomMps(cs);}}
    MP=mpAll();p.b[x.k]={t:x.t};if(x.t!=='t'&&ctEl('fnf-m').value)p.b[x.k].s=m;fnPlanStore(p);}
  else if(k==='c'){var c0=fnCierre(),v0={n:no,m:m,u:x.u?1:0,k:x.k};if(fnf.nu)c0.l.push(v0);else c0.l[n]=v0;p.c=c0;fnPlanStore(p);}
  else if(k==='i'){var I=fnIngresos().slice(),v={n:no,m:m,d:x.d,b:x.b||''};if(x.u)v.u=1;if(fnf.nu)I.push(v);else I[n]=v;p.i=I;fnPlanStore(p);}
  else{var a=fxLista(aM),q=a.find(function(z){return z.id===x.id;});if(q){if(no!==x.n){q.n=no;if(p.n&&p.n[q.cat]){p.n[q.cat]=no;fnPlanStore(p);}}q.mp=x.b||'';q.monto=m;q.dia=x.d;}
    else{var cat=cgCrea(no,1,0);a=fxLista(aM);q=a.find(function(z){return z.cat===cat;});if(!q){q={id:'fx'+Date.now().toString(36),desc:no,cat:cat,manual:true,nuevo:m};a.push(q);}q.mp=x.b||'';q.monto=m;q.dia=x.d;if(fnDe(2027)(cat)!=='f'){p.g=p.g||{};p.g[cat]='f';fnPlanStore(p);}}fxStore(a);}
  fnCierra();fnListo(f,'Guardado: '+no);}
function fnSaca(v){var k=fnf.k,x=fnf.x,n=fnf.n,f=fnFoto(),p=fnPlan();if(v){fnCierra();fnPasa(x.cat,'v');return;}
  if(k==='b'){var us=fnIngresos().concat(fnFijos()).filter(function(z){return z.b===x.k;}).length;if(us){showToast('Primero cambiá de billetera lo que usa '+x.n+': '+(us===1?'hay 1':'son '+us));return;}p.b=p.b||{};p.b[x.k]={x:1};fnPlanStore(p);}
  else if(k==='c'){var c0=fnCierre();c0.l.splice(n,1);p.c=c0;fnPlanStore(p);}
  else if(k==='i'){var I=fnIngresos().slice();I.splice(n,1);p.i=I;fnPlanStore(p);}else fxStore(fxLista(aM).filter(function(z){return z.id!==x.id;}));
  fnCierra();fnListo(f,'Quitaste '+x.n+' del plan');}
