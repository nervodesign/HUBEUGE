// ═══ CONTAME · chat para anotar gastos, tareas, listas y notas ═══
// Funciona en el dispositivo, sin servicios externos ni inteligencia artificial: usa los lectores de la app (fvParse y tarParse).
// La plata nunca se guarda sola: primero se muestra y se confirma. La charla no se guarda en ningún lado.
var CT_CMD=[['pago','Verdulería $15.000 Galicia'],['sueldo','Nervo $500.000'],['ahorros','500 usd, compra de dólares'],['tarea','Llamar al contador mañana 10 hs'],['lista','Súper: leche, pan, café'],['nota','Una idea para no olvidarme'],['hoy','Qué tengo hoy']];
var CT_ALIAS={gasto:'pago',pagos:'pago',gastos:'pago',ingreso:'sueldo',cobro:'sueldo',ahorro:'ahorros',tareas:'tarea',listas:'lista',notas:'nota',idea:'nota'};
var ct={m:[],esp:null};
function ctEl(id){return document.getElementById(id);}
function ctNum(n){return Number(n).toLocaleString('es-AR',{maximumFractionDigits:2});}

// ── abrir y dibujar ──
function ctAbrir(){
  if(ctEl('ct'))return;var d=document.createElement('div');d.id='ct';d.className='ct';d.setAttribute('role','dialog');d.setAttribute('aria-label','Contame');
  d.innerHTML='<div class="ct-c"><header><span class="v7-oso">'+window.HUB_LOGO+'</span><div><h2>Contame</h2><small>Lo anoto en su lugar</small></div><button class="ct-x" aria-label="Todas las secciones" onclick="ctCerrar();v7Menu()">'+v3Ic('menu',20,1.8)+'</button><button class="ct-x" aria-label="Cerrar" onclick="ctCerrar()">'+plIc('x',20)+'</button></header><div class="ct-m" id="ct-m" aria-live="polite"></div><div class="ct-cmds" id="ct-cmds"></div><div class="ct-ch" id="ct-ch"></div><form class="ct-in" onsubmit="ctEnviar();return false"><textarea id="ct-t" rows="1" aria-label="Escribí lo que querés anotar" placeholder="Pagué 15 mil de súper…" enterkeyhint="send" oninput="ctEscribe()" onkeydown="ctTecla(event)"></textarea><button type="button" class="ct-mic" aria-label="Hablar" onclick="ctHablar(this)">'+V7_MIC+'</button><button class="ct-env" aria-label="Enviar">'+v3Ic('envia',20,1.9)+'</button></form></div>';
  document.body.appendChild(d);document.body.classList.add('ct-on');
  ctPinta();ctTam();if(window.visualViewport)visualViewport.addEventListener('resize',ctTam);if(innerWidth>768)ctEl('ct-t').focus();}
var V7_MIC='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function ctHablar(b){fvMic(b,ctEl('ct-t'),function(){ctEnviar();});}
// Accesos: la plata abre la carga simple; lo demás deja el comando listo para escribir.
var CT_ACC=[['Gasto','fin',"cgAbrir('gasto')"],['Ingreso','baja',"cgAbrir('ing')"],['Ahorro','chan',"cgAbrir('aho')"],['Servicio','luz',"cgAbrir('serv')"],['Tarea','chkc',"ctElige('tarea')"],['Evento','cal','ctCerrar();calAgregarEvento(tarHoy())'],['Lista','list',"ctElige('lista')"],['Nota','nota',"ctElige('nota')"]];
function ctAccesos(){return CT_ACC.map(function(a,i){return '<button type="button" class="k'+i+'" onclick="'+a[2]+'"><i>'+v3Ic(a[1],22,1.6)+'</i>'+a[0]+'</button>';}).join('');}
function ctCerrar(){var d=ctEl('ct');if(!d)return;d.remove();document.body.classList.remove('ct-on');if(window.visualViewport)visualViewport.removeEventListener('resize',ctTam);if(aSection==='midia'||aSection==='fin'||aSection==='tareas'||aSection==='notas'||aSection==='calendario')renderAll();}
function ctTam(){var d=ctEl('ct');if(d&&window.visualViewport){d.style.height=visualViewport.height+'px';d.style.top=visualViewport.offsetTop+'px';ctBajar();}}
function ctBajar(){var m=ctEl('ct-m');if(m)m.scrollTop=m.scrollHeight;}
function ctPinta(){var el=ctEl('ct-m');if(!el)return;var ch=ctEl('ct-ch'),ante=ct.vis||0;ct.vis=ct.m.length;ch.innerHTML=ct.m.length?ctAccesos():'';
  if(!ct.m.length){el.innerHTML='<div class="ct-cero">'+v7Oso()+'<h3>¿Qué anotamos?</h3><p>Hablá o escribí con tus palabras. También podés pegar varios gastos juntos, uno por renglón.</p><div class="ct-acc">'+ctAccesos()+'</div></div>';return;}var pend=ct.m.filter(function(x){return x.p&&x.e==='ver';});
  el.innerHTML=ct.m.map(function(x,i){return '<div class="'+(x.a?'ct-a'+(x.ok?' ok':''):'ct-y')+(i>=ante?' nue':'')+(x.p&&x.e==='ver'?' fic':'')+'">'+(x.p?ctFicha(x,i):x.h)+(x.b?'<div class="ct-b">'+x.b.map(function(b,j){return '<button class="'+(b[2]||'')+'" onclick="ctBoton('+i+','+j+')">'+b[0]+'</button>';}).join('')+'</div>':'')+'</div>';}).join('')+
    (pend.length>1?'<div class="ct-b ct-tod"><button class="g" onclick="ctGuardarTodo()">Guardar los '+pend.length+'</button></div>':'');ctBajar();}
function ctDice(h,o){ct.m.push(Object.assign({a:1,h:h},o||{}));}
function ctBoton(i,j){var x=ct.m[i],b=x.b&&x.b[j];if(!b)return;x.b=null;b[1](x);ctPinta();}
function ctEscribe(){var t=ctEl('ct-t'),v=t.value,m=v.match(/^\/([a-zñáéíóú]*)$/i),k=ctEl('ct-cmds');t.style.height='auto';t.style.height=Math.min(140,t.scrollHeight+2)+'px';
  var l=m?CT_CMD.filter(function(c){return c[0].indexOf(fvNorm(m[1]))===0;}):[];
  k.innerHTML=l.map(function(c){return '<button type="button" onclick="ctElige(\''+c[0]+'\')"><b>/'+c[0]+'</b><small>'+c[1]+'</small></button>';}).join('');k.className='ct-cmds'+(l.length?' on':'');}
function ctElige(c){var t=ctEl('ct-t');if(c==='hoy'){t.value='/hoy';ctEnviar();return;}t.value='/'+c+' ';ctEscribe();t.focus();}
function ctTecla(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ctEnviar();}else if(e.key==='Escape')ctCerrar();}
function ctEnviar(){var t=ctEl('ct-t'),v=t.value.trim();if(!v)return;t.value='';ctEscribe();
  ct.m.push({h:calEsc(v).replace(/^\/(\S+)/,'<b class="k">/$1</b>').replace(/\n/g,'<br>')});
  var ult='';v.split(/\n+/).map(function(s){return s.trim();}).filter(Boolean).forEach(function(s,i,l){var m=s.match(/^\/(\S+)\s*(.*)$/);if(m){ult=fvNorm(m[1]);ult=CT_ALIAS[ult]||ult;if(m[2]||i===l.length-1||ult==='hoy')ctOrden(ult,m[2]);}else if(ult)ctOrden(ult,s);else ctLibre(s);});
  ctPinta();}

// ── entender ──
function ctOrden(c,t){ct.esp=null;
  var d=CT_CMD.find(function(x){return x[0]===c;});if(!d){ctDice('No conozco <b>/'+calEsc(c)+'</b>. Tenés: '+CT_CMD.map(function(x){return '/'+x[0];}).join(', ')+'.');return;}
  if(c==='hoy'){ctDia(0);return;}
  if(!t){if(!ct.m.length||ct.m[ct.m.length-1].a)return;ctDice('Contame un poco más. Por ejemplo: <b>/'+c+'</b> '+d[1]);return;}
  if(c==='pago'||c==='sueldo'||c==='ahorros')ctPlata(c,t);else if(c==='tarea')ctTarea(t);else if(c==='lista')ctLista(t);else ctNota(t);}
function ctLibre(s){var n=fvNorm(s).replace(/[¿?¡!]/g,'').trim(),e=ct.esp,x;
  if(e){ct.esp=null;x=fvMonto(n);if(x&&n.replace(x.txt,'').replace(/pesos|\$|a\s|ars/g,'').trim().length<4){ctPesos(e,x.v);return;}}
  if(/^(que|q) (tengo|hay|tenia)\b/.test(n)||/^(mi )?agenda (de )?(hoy|manana)/.test(n)){ctDia(/pasado manana/.test(n)?2:/manana/.test(n)?1:0);return;}
  if(/^lista\b/.test(n)){ctLista(s.replace(/^lista\s*(de|del)?\s*(la |el )?/i,''));return;}
  if(/^(nota|idea|anota una idea)\b\s*:?/.test(n)){ctNota(s.replace(/^\S+\s*:?\s*/,''));return;}
  var tp=tarParse(s),mo=fvMonto(n.replace(/\b\d{1,2}(:\d{2})?\s?(hs?|horas)\b/g,' ')),hecho=/\b(pague|gaste|cobre|compre|ahorre|guarde|me pagaron|me pago|me depositaron|me transfirieron|me entraron|me entro)\b/.test(n),
    futuro=!!tp.hora||(tp.fecha&&tp.fecha>tarHoy());
  if(mo&&hecho){ctPlata(/ahorr|guarde|compre.*(dolar|usd|verdes)/.test(n)?'ahorros':/\b(cobre|me (pagaron|pago|depositaron|transfirieron|entraron|entro))\b/.test(n)?'sueldo':'pago',s);return;}
  if(mo&&!futuro&&(/\$|\bmil\b|lucas?|\d\.\d{3}/.test(n)||FV_MP.some(function(z){return z[0].test(n);}))){ctPlata('pago',s);return;}
  if(futuro||tp.fecha||/^(no olvidar|acordarme|recordar|tengo que|hay que|\S+(ar|er|ir|arle|erle|irle|arme|erme|irme))\b/.test(n)){ctTarea(s);return;}
  ctDice('¿Dónde lo anoto?',{b:[['Tarea',function(){ctTarea(s);},'g'],['Nota',function(){ctNota(s);}]].concat(mo?[['Gasto',function(){ctPlata('pago',s);}]]:[])});}

// Fecha escrita como 15/12 y monto en dólares: se leen antes, para que no se confundan con pesos.
function ctFecha(t){var h=new Date(),r={t:t,f:null},m=t.match(/(?:^|\s)(?:el\s+)?(\d{1,2})\/(\d{1,2})(?=\s|$|,)/);
  if(m&&+m[2]>=1&&+m[2]<=12&&+m[1]>=1&&+m[1]<=31){var f=new Date(h.getFullYear(),+m[2]-1,+m[1]);if(f-h>31*864e5)f.setFullYear(f.getFullYear()-1);r.f=f;r.t=t.replace(m[0],' ').trim();}return r;}
var CT_N='(\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:[.,]\\d+)?)\\s*(mil\\b|k\\b)?',CT_U='(?:usd|u\\$s|us\\$|u\\$d|dolares|dolar|verdes)';
function ctDolar(t){var n=t.normalize('NFD').replace(/[\u0300-\u036f]/g,''),m=n.match(new RegExp('\\$?\\s*'+CT_N+'\\s*'+CT_U+'(?![a-z])','i'))||n.match(new RegExp(CT_U+'\\s*'+CT_N,'i'));
  if(!m)return null;var v=fvMonto((m[1]+(m[2]?' '+m[2]:'')).toLowerCase());return v?{v:v.v,t:(n.slice(0,m.index)+' '+n.slice(m.index+m[0].length)).trim()}:null;}
function ctPlata(c,t){
  var fe=ctFecha(t),u=ctDolar(fe.t),base=u?u.t:fe.t,p,q;
  q=fvParse((c==='sueldo'?'cobré ':c==='ahorros'?'ahorré ':'pagué ')+base);
  var con$=fvNorm(base).match(/\$\s*(\d[\s\S]*)/),m$=con$&&fvMonto(con$[1]);
  p={c:c,cat:q.cat,monto:m$?m$.v:q.monto,usd:0,mp:q.mp,f:fe.f||q.fecha,desc:ctLimpio(q.desc),cc:q.cc,ct:q.ct};
  if(!fe.f&&p.f>new Date())p.f.setMonth(p.f.getMonth()-1); // "el 30" dicho el 2 de enero es del mes pasado
  var n=fvNorm(base);
  if(c==='pago'){if(IS_ING.has(p.cat)||IS_AHO.has(p.cat))p.cat='otros';if(u){p.cat='gasto_usd';p.monto=u.v;}}
  else if(c==='sueldo'){if(u){ctDice('Tu sueldo en dólares va en Finanzas, en Ingreso, con el valor del dólar.',{b:[['Ir a Finanzas',function(){ctCerrar();goSection('fin');f7Mfa();},'g']]});return;}
    p.cat=/parque|futura|comision/.test(n)?'parque_futura':/rendimiento|interes|plazo fijo/.test(n)?'rendimientos':/nervo/.test(n)||!p.desc||/^sueldo$/i.test(p.desc)?'sueldo_nervo':'otros_ing';if(!p.desc&&p.cat==='sueldo_nervo')p.desc='Nervo';}
  else if(u){if(/regal/.test(n)){p.cat='regalo_usd';p.monto=u.v;}else{p.cat=/uala/.test(fvNorm(t))?'dolar_uala':'dolar_efectivo';p.usd=u.v;p.desc=p.desc||'Compra de dólares';
      if(!p.monto){ct.esp=p;ctDice('¿Cuántos pesos pagaste por los USD '+ctNum(u.v)+'? También podés decirme a cuánto lo compraste.');return;}ctPesos(p,p.monto);return;}}
  else if(!IS_AHO.has(p.cat))p.cat='ahorro_ars';
  if(!p.monto){ctDice('Me falta el monto. Por ejemplo: <b>/'+c+'</b> '+CT_CMD.find(function(x){return x[0]===c;})[1]);return;}
  ctMuestra(p);}
function ctPesos(p,v){p.monto=v/p.usd<10?Math.round(v*p.usd*100)/100:v;ctMuestra(p);} // un número chico es el tipo de cambio
function ctLimpio(d){d=String(d||'').replace(/^[\s\-–,:.\/$]+|[\s\-–,:.\/$]+$/g,'').replace(/^(x|por|de)\s+/i,'').trim();return d?d.charAt(0).toUpperCase()+d.slice(1):'';}
function ctMuestra(p){ct.m.push({a:1,p:p,e:'ver'});}

// ── ficha de plata: se ve, se corrige y recién ahí se guarda ──
function ctEsUsd(p){return IS_USD_MOV.has(p.cat);}
function ctTxtMonto(p){return (ctEsUsd(p)?'USD ':'$ ')+ctNum(p.monto);}
function ctCuando(f){var i=calISO(f);return i===tarHoy()?'Hoy':i===tarSumarDias(tarHoy(),-1)?'Ayer':f.getDate()+' de '+CAL_MESES[f.getMonth()].toLowerCase()+(f.getFullYear()!==new Date().getFullYear()?' de '+f.getFullYear():'');}
function ctFicha(x,i){var p=x.p,cl=(AC[p.cat]||allC()[p.cat]||{}).l||'Otros',R=function(a,b){return '<div><span>'+a+'</span><b>'+b+'</b></div>';};
  if(x.e==='editar')return 'Corregí lo que haga falta:<div class="ct-f ed"><label>Monto<input id="ct-e-m" inputmode="decimal" value="'+String(p.monto).replace('.',',')+'"></label>'+(p.usd?'<label>Dólares<input id="ct-e-u" inputmode="decimal" value="'+String(p.usd).replace('.',',')+'"></label>':'')+'<label>Categoría<select id="ct-e-c">'+catOpts()+'</select></label><label>Pago<select id="ct-e-p">'+mpOpts()+'</select></label><label>Fecha<input id="ct-e-f" type="date" value="'+calISO(p.f)+'"></label><label>Detalle<input id="ct-e-d" value="'+calEsc(p.desc)+'"></label></div><div class="ct-b"><button class="g" onclick="ctEditado('+i+')">Listo</button></div>';
  var f='<div class="ct-f">'+(p.usd?'':'<div class="ct-big"><b>'+ctTxtMonto(p)+'</b></div>')+R('Categoría',calEsc(cl))+(p.usd?R('Dólares','USD '+ctNum(p.usd))+R('Pesos','$ '+ctNum(p.monto))+R('Cambio','$ '+ctNum(p.monto/p.usd)):'')+(p.mp&&MP[p.mp]?R('Pago',calEsc(MP[p.mp].l)):'')+(p.ct?R('Cuota',(p.cc||1)+' de '+p.ct):'')+R('Fecha',ctCuando(p.f))+(p.desc&&fvNorm(p.desc)!==fvNorm(cl)?R('Detalle',calEsc(p.desc)):'')+'</div>';
  if(x.e==='ver')return 'Voy a guardar '+(p.usd?'esta compra':IS_ING.has(p.cat)?'este ingreso':IS_AHO.has(p.cat)||p.cat==='regalo_usd'?'este ahorro':'este gasto')+':'+f+'<div class="ct-b"><button class="g" onclick="ctGuardar('+i+')">Guardar</button><button onclick="ctEditar('+i+')">Cambiar</button><button class="q" aria-label="Descartar" onclick="ctQuitar('+i+')">'+plIc('x',18)+'</button></div>';
  if(x.e==='no')return 'Listo, no lo guardé.';
  return '<span class="ct-t">'+plIc('chk',16)+calEsc(cl)+' · '+ctTxtMonto(p)+'</span><small>En Finanzas, '+CAL_MESES[p.f.getMonth()].toLowerCase()+' de '+p.f.getFullYear()+'</small><div class="ct-b"><button onclick="ctDeshacer('+i+')">Deshacer</button></div>';}
function ctVal(id){var v=String((ctEl(id)||{}).value||'').trim();if(/\d\.\d{3}(\D|$)/.test(v))v=v.replace(/\./g,'');return parseFloat(v.replace(',','.'));}
function ctUnaEdicion(){ct.m.forEach(function(x){if(x.e==='editar')x.e='ver';});}
function ctEditar(i){ctUnaEdicion();var x=ct.m[i];x.e='editar';ctPinta();ctEl('ct-e-c').value=x.p.cat;ctEl('ct-e-p').value=x.p.mp||'';ctEl('ct-e-m').closest('.ct-a').scrollIntoView({block:'nearest'});}
function ctEditado(i){var x=ct.m[i],p=x.p,m=ctVal('ct-e-m'),f=ctEl('ct-e-f').value,c=ctEl('ct-e-c').value;if(!(m>0)){showToast('Revisá el monto');ctEl('ct-e-m').focus();return;}if(!f){showToast('Elegí la fecha');return;}
  p.monto=m;if(p.usd){var u=ctVal('ct-e-u');if(!(u>0)){showToast('Revisá los dólares');return;}p.usd=USD_COMPRA_CATS.has(c)?u:0;}p.cat=c;p.mp=ctEl('ct-e-p').value;p.f=calParse(f);p.desc=ctEl('ct-e-d').value.trim();x.e='ver';ctPinta();}
function ctQuitar(i){ct.m[i].e='no';ctPinta();}
// Único lugar donde el chat y la carga simple escriben en Finanzas. Devuelve el movimiento guardado, o un texto con el motivo si no se puede.
function ctMete(p){var y=p.f.getFullYear(),m=p.f.getMonth();
  if(!finSePuede(y,m))return CAL_MESES[m]+' de '+y+' ya está cerrado, así que no lo guardé. Cambiá la fecha, o reabrí el '+y+' desde Finanzas.';
  var M=mesesDe(y);if(!M||!M[m])return 'No encontré ese mes en Finanzas.';
  var d=p.desc;if(p.ct)d=(d?d+' ':'')+'('+(p.cc||1)+'/'+p.ct+')';
  var t={desc:d,monto:p.monto,cat:p.cat,fecha:('0'+p.f.getDate()).slice(-2)+'/'+('0'+(m+1)).slice(-2),mp:p.mp||'',mpLabel:(MP[p.mp]&&MP[p.mp].l)||''};if(p.usd)t.montoUsd=p.usd;
  M[m].txns.push(t);save();return t;}
function ctSaca(p,t){var l=(mesesDe(p.f.getFullYear())||[])[p.f.getMonth()];if(!l)return false;for(var k=l.txns.length-1;k>=0;k--)if(JSON.stringify(l.txns[k])===t){l.txns.splice(k,1);save();return true;}return false;}
function ctGuardar(i,calla){var x=ct.m[i],t;if(x.e!=='ver')return false;t=ctMete(x.p);
  if(typeof t==='string'){ctDice(t);ctPinta();return false;}
  x.e='ok';x.ok=1;x.t=JSON.stringify(t);if(!calla)ctPinta();return true;}
function ctGuardarTodo(){ct.m.slice().forEach(function(x,i){if(x.p&&x.e==='ver')ctGuardar(i,1);});ctPinta();}
function ctDeshacer(i){var x=ct.m[i];if(x.e!=='ok')return;if(ctSaca(x.p,x.t)){x.e='ver';x.ok=0;ctPinta();}else showToast('Ese movimiento ya cambió: revisalo en Finanzas');}

// ── carga simple: el monto, en qué y listo. Guarda los mismos datos de siempre ──
var cg=null,CG_DEF={gasto:['super_propio','verduleria','diesel','farmacia','salidas','otros'],ing:['sueldo_nervo','parque_futura','rendimientos','otros_ing'],aho:['ahorro_ars','dolar_efectivo','dolar_uala','regalo_usd']};
function cgTipo(c){return IS_ING.has(c)?'ing':IS_AHO.has(c)||c==='regalo_usd'?'aho':'gasto';}
// Lo que más usás, primero: se cuenta en tus propios movimientos.
function cgMas(q,t,n,def,ve){var c={},C=allC();todosAnios().forEach(function(a){a[1].forEach(function(m){(m.txns||[]).forEach(function(x){if(x[q]&&cgTipo(x.cat)===t&&(!ve||ve(x[q])))c[x[q]]=(c[x[q]]||0)+1;});});});
  return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).concat(def).filter(function(k,i,l){return l.indexOf(k)===i&&(q==='cat'?C[k]:MP[k]);}).slice(0,n);}
function cgAbrir(t,y,m){
  var h=new Date(),f=new Date(h.getFullYear(),h.getMonth(),h.getDate());if(m!==undefined&&(y!==h.getFullYear()||m!==h.getMonth()))f=new Date(y,m,Math.min(h.getDate(),new Date(y,m+1,0).getDate()));
  cg={t:t||'gasto',fi:0,cat:'',mp:'',f:f,base:f,cu:0,man:0,todasC:0,todasP:0,sv:'',nue:0,nn:''};var d=ctEl('cg');if(d)d.remove();d=document.createElement('div');d.id='cg';d.className='ct cg';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cargar movimiento');
  d.innerHTML='<form class="cg-c" onsubmit="cgGuardar();return false"><header><h2>Cargar</h2><button type="button" class="ct-x" aria-label="Cerrar" onclick="cgCerrar()">'+plIc('x',18)+'</button></header><div class="cg-s"><div class="cg-t" id="cg-t"></div>'+
    '<label class="cg-m"><span id="cg-mo">$</span><input id="cg-n" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Monto" oninput="cgMonto(this)"></label>'+
    '<label class="cg-u" id="cg-uw"><small>Dólares que compraste</small><input id="cg-u" inputmode="decimal" autocomplete="off" placeholder="USD" oninput="cgBoton()"></label>'+
    '<label class="cg-u" id="cg-tw"><small>Valor del dólar hoy</small><input id="cg-tc" inputmode="decimal" autocomplete="off" placeholder="$" oninput="cgBoton()"><span id="cg-eq"></span></label><div id="cg-r"></div><input id="cg-d" class="cg-d" autocomplete="off" aria-label="Detalle" placeholder="Detalle (opcional)" oninput="cgDetalle(this.value)"></div><footer><button class="cg-ok" id="cg-ok">Guardar</button></footer></form>';
  d.addEventListener('click',function(e){if(e.target===d)cgCerrar();});d.addEventListener('keydown',function(e){if(e.key==='Escape')cgCerrar();});document.body.appendChild(d);cgPinta();ctEl('cg-n').focus();}
function cgCerrar(){var d=ctEl('cg');if(d)d.remove();cg=null;}
function cgChip(on,t,ac){return '<button type="button" class="'+(on?'on':'')+'" aria-pressed="'+!!on+'" onclick="'+ac+'">'+t+'</button>';}
// Servicio: luz, gas, expensas, internet, celular. Gasto: primero si es fijo o variable, y abajo solo las opciones de ese.
function cgEsFijo(){return cg.t==='serv'||(cg.t==='gasto'&&!!cg.fi);}
function cgPinta(){
  var C=allC(),T=cg.t,t=T==='serv'?'gasto':T,y=cg.f.getFullYear(),g=fnDe(y),fijo=cgEsFijo(),ic=function(k,c){return f7Ic(k,15)+calEsc(c);},ops=[],mas=0;
  ctEl('cg-t').innerHTML=[['ing','Ingreso'],['gasto','Gasto'],['serv','Servicio'],['aho','Ahorro']].map(function(x){return cgChip(T===x[0],x[1],"cgCambia('"+x[0]+"')");}).join('');
  var cat=function(k){return [cg.cat===k&&!cg.sv,ic(k,(C[k]||{l:k}).l),"cgCat('"+k+"')",k];};
  if(fijo){var sv=f7Servicios(y,cg.f.getMonth()).filter(function(z){return z.s===(T==='serv');}),ya={};
    ops=sv.map(function(z){ya[z.cat]=1;return [cg.sv===z.id||(!cg.sv&&cg.cat===z.cat),(z.pago?v3Ic('chk',14,2):f7Ic(z.cat,15))+calEsc(z.d),"cgServ('"+calEsc(z.id)+"')",z.cat];});
    var re=Object.keys(C).filter(function(k){return !ya[k]&&!fkOc(k)&&g(k)==='f'&&fnEsServ(k)===(T==='serv');});if(T==='serv'||cg.todasC||!sv.length)ops=ops.concat(re.map(cat));else mas=re.length;}
  else{var ve=t==='gasto'?function(k){return g(k)==='v';}:0,l=cgMas('cat',t,99,CG_DEF[t].concat(Object.keys(C).filter(function(k){return cgTipo(k)===t;})),ve).filter(function(k){return !ve||ve(k)||k==='gasto_usd';});if(t==='gasto')l=l.filter(function(k){return k!=='gasto_usd';}).concat(fkOc('gasto_usd')?[]:'gasto_usd');
    if(t==='gasto'&&!cg.todasC&&l.length>8){mas=l.length-7;l=l.slice(0,7);}ops=l.map(cat);if(t==='ing')ops.splice(1,0,[cg.cat==='mfa',f7Ic('mfa',15)+'Sueldo MFA (USD)',"cgCat('mfa')",'mfa']);}
  if(cg.cat&&!cg.nue&&!ops.some(function(o){return o[3]===cg.cat;}))ops.unshift(cat(cg.cat));
  var h='<h3>'+{ing:'¿De dónde entró?',gasto:'¿En qué gastaste?',serv:'¿Qué servicio pagaste?',aho:'¿Cómo ahorraste?'}[T]+'</h3>'+(T==='gasto'?'<div class="cg-fv">'+cgChip(cg.fi,'Fijo','cgFijo(1)')+cgChip(!cg.fi,'Variable','cgFijo(0)')+'</div>':'')+
    '<div class="cg-ch">'+ops.map(function(o){return cgChip(o[0],o[1],o[2]);}).join('')+(mas?cgChip(0,'Ver '+mas+' más','cg.todasC=1;cgPinta()'):'')+(t==='gasto'?cgChip(cg.nue,v3Ic('plus',14,1.8)+(T==='serv'?'Otro servicio':cg.fi?'Otro fijo':'Otro gasto'),'cgNuevo()'):'')+'</div>'+
    (cg.nue?'<label class="fn-c nue"><span>¿Cómo se llama? Queda guardado para la próxima</span><input id="cg-nn" autocomplete="off" maxlength="24" placeholder="'+(T==='serv'?'Por ejemplo, agua':cg.fi?'Por ejemplo, pilates':'Por ejemplo, peluquería')+'" value="'+calEsc(cg.nn)+'" oninput="cg.nn=this.value;cgBoton()"></label>':'');
  var ps=cgMas('mp',t,4,['galicia','mercadopago','visa','efectivo']);if(cg.mp&&ps.indexOf(cg.mp)<0)ps.unshift(cg.mp);if(cg.todasP)ps=ps.concat(Object.keys(MP).filter(function(k){return ps.indexOf(k)<0;}));
  h+='<h3>'+(t==='gasto'?'¿Con qué pagaste?':'¿Dónde?')+'</h3><div class="cg-ch">'+ps.map(function(k){return cgChip(cg.mp===k,calEsc(MP[k].l),"cg.mp=cg.mp==='"+k+"'?'':'"+k+"';cgPinta()");}).join('')+(cg.todasP?'':cgChip(0,'Ver todos','cg.todasP=1;cgPinta()'))+'</div>';
  var i=calISO(cg.f),hoy=tarHoy(),ay=tarSumarDias(hoy,-1),suelto=i!==hoy&&i!==ay;
  h+='<h3>¿Cuándo?</h3><div class="cg-ch">'+cgChip(i===hoy,'Hoy','cgDia(tarHoy())')+cgChip(i===ay,'Ayer','cgDia(tarSumarDias(tarHoy(),-1))')+'<label class="cg-f'+(suelto?' on':'')+'">'+(suelto?ctCuando(cg.f):'Otro día')+'<input type="date" id="cg-f" aria-label="Otro día" value="'+i+'" onchange="cgDia(this.value)"></label>'+(t==='gasto'?cgChip(cg.cu,'En cuotas','cg.cu=!cg.cu;cgPinta()'):'')+'</div>'+
    (cg.cu&&t==='gasto'?'<div class="cg-cu">Cuota <input id="cg-cc" inputmode="numeric" aria-label="Número de cuota" value="'+(cg.cc||1)+'" oninput="cg.cc=parseInt(this.value,10)||1"> de <input id="cg-ct" inputmode="numeric" aria-label="Total de cuotas" value="'+(cg.ct||'')+'" placeholder="3" oninput="cg.ct=parseInt(this.value,10)||0"></div>':'');
  ctEl('cg-d').style.display=cg.sv||cg.nue&&fijo?'none':'';ctEl('cg-r').innerHTML=h;ctEl('cg-uw').classList.toggle('on',USD_COMPRA_CATS.has(cg.cat)&&cg.cat!=='ahorro_ars');ctEl('cg-tw').classList.toggle('on',cg.cat==='mfa');if(cg.cat==='mfa'&&!ctEl('cg-tc').value){var tc=(fnMes(y,cg.f.getMonth())||{}).tc||fnUltTc();ctEl('cg-tc').value=tc?ctNum(tc):'';}ctEl('cg-mo').textContent=IS_USD_MOV.has(cg.cat)||cg.cat==='mfa'?'USD':'$';cgBoton();}
function cgLimpia(){if(cg.sv){ctEl('cg-d').value='';ctEl('cg-n').value='';}cg.sv='';cg.cat='';cg.man=0;cg.nue=0;cg.todasC=0;}
function cgCambia(t){cgLimpia();cg.t=t;cg.fi=0;cg.todasP=0;cgPinta();cgDetalle(ctEl('cg-d').value);}
function cgFijo(f){cgLimpia();cg.fi=f?1:0;cgPinta();}
function cgCat(k){var on=cg.cat===k&&!cg.sv;cgLimpia();cg.cat=on?'':k;cg.man=on?0:1;if(!on&&k==='mfa')cg.mp=fnArq();else if(cg.mp===fnArq())cg.mp='';cgPinta();}
function cgNuevo(){var on=cg.nue;cgLimpia();cg.nue=on?0:1;cg.man=1;cgPinta();var e=ctEl('cg-nn');if(e)e.focus();}
function cgDia(v){if(v)cg.f=calParse(v);cgPinta();}
// Mientras escribís el detalle, propone la categoría. Si ya elegiste una, no la cambia.
function cgDetalle(v){if(cg.man)return;var c='';if(fvNorm(v).length>2)try{var q=fvParse((cg.t==='ing'?'cobré ':cg.t==='aho'?'ahorré ':'pagué ')+v);c=q.cat&&q.cat!=='otros'&&q.cat!=='otros_ing'&&cgTipo(q.cat)===(cg.t==='serv'?'gasto':cg.t)?q.cat:'';}catch(e){}if(c!==cg.cat){cg.cat=c;if(c&&cg.t==='gasto')cg.fi=fnDe(cg.f.getFullYear())(c)==='f'?1:0;cgPinta();}}
function cgMonto(i){var v=i.value.replace(/[^\d,]/g,''),p=v.split(','),e=p[0].replace(/^0+(?=\d)/,'').replace(/\B(?=(\d{3})+$)/g,'.');i.value=e+(p.length>1?','+p[1].slice(0,2):'');cgBoton();}
function cgNum(id){var v=String((ctEl(id)||{}).value||'').trim();if(/,/.test(v)||/\d\.\d{3}(\D|$)/.test(v))v=v.replace(/\./g,'');return parseFloat(v.replace(',','.'))||0;}
function cgBoton(){var n=cgNum('cg-n'),b=ctEl('cg-ok'),el=cg.nue?cg.nn.trim():cg.cat;b.classList.toggle('no',!n||!el);b.textContent=!n?'Poné el monto':!el?(cg.nue?'Escribí cómo se llama':cg.t==='serv'?'Elegí el servicio':'Elegí en qué'):'Guardar '+(IS_USD_MOV.has(cg.cat)||cg.cat==='mfa'?'USD ':'$ ')+ctNum(n);
  if(cg.cat==='mfa'){var tc=cgNum('cg-tc'),ya=+(fnMes(cg.f.getFullYear(),cg.f.getMonth())||{}).usd_mfa||0;ctEl('cg-eq').textContent=(n&&tc?'Son $ '+Math.round(n*tc).toLocaleString('es-AR')+' en pesos. ':'')+(ya?'Ya tenés USD '+ctNum(ya)+' en '+CAL_MESES[cg.f.getMonth()].toLowerCase()+': esto se suma.':'');}}
// Un gasto que no estaba en la lista: si ya hay uno con ese nombre usa ese, si no lo crea.
function cgCrea(no,fijo,serv){var C=allC(),n=fvNorm(no).trim(),k=Object.keys(C).find(function(c){return cgTipo(c)==='gasto'&&!IS_USD_MOV.has(c)&&fvNorm(C[c].l).trim()===n;});if(k)return k;k='custom_'+(slugifyCat(no)||Date.now().toString(36));if(C[k])return k;
  var l=loadCustomCats(),o={key:k,label:no,color:'#CC8799'};if(fijo)o.g='f';if(serv)o.s=1;l.push(o);saveCustomCats(l);AC=allC();return k;}
function cgGuardar(){var n=cgNum('cg-n');if(!(n>0)){ctEl('cg-n').focus();return;}if(cg.nue&&!cg.nn.trim()){ctEl('cg-nn').focus();return;}if(!cg.nue&&!cg.cat){var r=ctEl('cg-r');r.classList.remove('ojo');r.offsetTop;r.classList.add('ojo');return;}
  if(cg.cu&&cg.t!=='ing'&&cg.t!=='aho'&&!(cg.ct>0)){ctEl('cg-ct').focus();showToast('¿En cuántas cuotas?');return;}
  if(cg.cat==='mfa'){cgMfa(n);return;}
  var y=cg.f.getFullYear(),fijo=cgEsFijo(),nue=cg.nue,no=cg.nn.trim(),fo=nue&&fnFoto(),can=loadCustomCats().length;if(nue&&finSePuede(y,cg.f.getMonth()))cg.cat=cgCrea(no,fijo,cg.t==='serv');
  var de=ctEl('cg-d').value.trim(),p={cat:cg.cat,monto:n,usd:USD_COMPRA_CATS.has(cg.cat)&&cg.cat!=='ahorro_ars'?cgNum('cg-u'):0,mp:cg.mp,f:cg.f,desc:nue&&fijo?no:de,cc:cg.cc||1,ct:cg.cu&&(cg.t==='gasto'||cg.t==='serv')?cg.ct:0},t=ctMete(p);
  if(typeof t==='string'){showToast(t);return;}var js=JSON.stringify(t),creo=loadCustomCats().length>can;cgCerrar();
  if(fijo){var L=fxLoad()||fxInit(p.f.getMonth());if(!L.some(function(z){return z.cat===p.cat;})&&(nue||fnDe(y)(p.cat)==='f')){L.push({id:'fx'+Date.now().toString(36),desc:nue?no:fnCat(p.cat),cat:p.cat,mp:p.mp,manual:true,nuevo:n});fxStore(L);if(!nue)fo=0;}}
  if(ctEl('ct')){ct.m.push({a:1,p:p,e:'ok',ok:1,t:js});ctPinta();return;}
  var ver=function(){if(creo)try{buildFinViews();renderAll();return;}catch(e){}if(aSection==='fin'){try{if(aV==='month')rMonth(aM);else if(anioVer===p.f.getFullYear())rMonth(p.f.getMonth());}catch(e){}}else if(aSection==='midia')rMiDia();};ver();
  showUndoToast('Guardado: '+ctTxtMonto(p),function(){if(ctSaca(p,js)){if(nue)fnVuelve(fo);ver();}});}
// Sueldo en dólares: se suma al del mes, con el valor del dólar (si ya había, queda el promedio).
function cgMfa(n){var f=cg.f,y=f.getFullYear(),m=f.getMonth(),t=cgNum('cg-tc');if(!finSePuede(y,m)){showToast(CAL_MESES[m]+' de '+y+' ya está cerrado');return;}if(!t){ctEl('cg-tc').focus();showToast('Poné el valor del dólar');return;}
  var M=fnMes(y,m)||mesesDe(y)[m],a=+M.usd_mfa||0,at=+M.tc||t,mp=cg.mp||fnArq(),u=Math.round((a+n)*100)/100;cgCerrar();fnMfaPone(y,m,u,Math.round((a*at+n*t)/u*100)/100,'Guardado: USD '+ctNum(n)+' de MFA',calISO(f),mp);if(aSection==='midia')rMiDia();}
// Fijos: se elige cuál y ya vienen puestos el nombre, la categoría, con qué lo pagás y el último monto.
function cgServ(id){var x=f7Servicios(cg.f.getFullYear(),cg.f.getMonth()).find(function(z){return z.id===id;});if(!x)return;cg.sv=id;cg.cat=x.cat;cg.man=1;cg.nue=0;cg.mp=x.mp;ctEl('cg-d').value=x.desc;var n=ctEl('cg-n');n.value=x.ult?String(Math.round(x.ult)):'';cgMonto(n);cgPinta();n.focus();n.select();}

// ── tareas, listas, notas y el día ──
function ctId(){return String(Date.now())+Math.floor(Math.random()*900+100);}
function ctTarea(s){var p=tarParse(s),id=ctId(),a=tarLoad();a.push({id:id,t:ctLimpio(p.t)||p.t,fecha:p.fecha||'',hora:p.hora,area:p.area||'',monto:p.monto,done:false,prio:false,nota:'',rep:''});tarStore(a);
  var b=[['Deshacer',function(x){tarStore(tarLoad().filter(function(t){return t.id!==id;}));x.h='Listo, la saqué.';x.ok=0;}]];
  if(!p.fecha)b.unshift(['Para hoy',function(x){var l=tarLoad(),t=l.find(function(z){return z.id===id;});if(t){t.fecha=tarHoy();tarStore(l);}x.h=ctTxtTarea(p,'hoy');},'g']);
  ctDice(ctTxtTarea(p,p.fecha?tarFechaTxt(p.fecha):'sin fecha'),{ok:1,b:b});}
function ctTxtTarea(p,f){return '<span class="ct-t">'+plIc('chk',16)+calEsc(ctLimpio(p.t)||p.t)+'</span><small>En Tareas, '+f+(p.hora?' a las '+p.hora:'')+'</small>';}
function ctLista(s){var m=s.match(/^([^:]+):\s*([\s\S]*)$/),ti=ctLimpio(m?m[1]:/,/.test(s)?'Lista rápida':s),it=(m?m[2]:/,/.test(s)?s:'').split(/,|;|\s+y\s+(?=\S+$)/).map(ctLimpio).filter(Boolean);
  var a=notasLoad(),n=a.find(function(x){return x.tipo==='lista'&&fvNorm(x.titulo).trim()===fvNorm(ti);}),nueva=!n,ids=[];
  if(!n){n={id:ctId(),tipo:'lista',titulo:ti,texto:'',items:[],color:'#FFFFFF',pin:false,upd:Date.now()};a.unshift(n);}
  it.forEach(function(t){if(n.items.some(function(z){return !z.done&&fvNorm(z.texto)===fvNorm(t);}))return;var i=ctId();ids.push(i);n.items.push({id:i,texto:t,done:false});});n.upd=Date.now();notasStore(a);
  var id=n.id;ctDice('<span class="ct-t">'+plIc('chk',16)+calEsc(ti)+'</span><small>'+(ids.length?(nueva?'Lista nueva con ':'Sumé ')+(ids.length===1?'1 cosa':ids.length+' cosas'):nueva?'Lista nueva, todavía vacía':'Ya estaba todo anotado')+', en Notas</small>',{ok:1,b:[['Abrir',function(){ctCerrar();goSection('notas');ntAbrir(id);},'g'],['Deshacer',function(x){var l=notasLoad();if(nueva)l=l.filter(function(z){return z.id!==id;});else{var q=l.find(function(z){return z.id===id;});if(q)q.items=q.items.filter(function(z){return ids.indexOf(z.id)<0;});}notasStore(l);x.h='Listo, lo saqué.';x.ok=0;}]]});}
function ctNota(s){var id=ctId(),a=notasLoad();a.unshift({id:id,tipo:'nota',titulo:'',texto:s,items:[],color:'#FFFFFF',pin:false,upd:Date.now()});notasStore(a);
  ctDice('<span class="ct-t">'+plIc('chk',16)+'Nota guardada</span><small>'+calEsc(s.length>80?s.slice(0,80)+'…':s)+'</small>',{ok:1,b:[['Abrir',function(){ctCerrar();goSection('notas');ntAbrir(id);},'g'],['Deshacer',function(x){notasStore(notasLoad().filter(function(z){return z.id!==id;}));x.h='Listo, la saqué.';x.ok=0;}]]});}
function ctDia(d){var f=tarSumarDias(tarHoy(),d),q=['Hoy','Mañana','Pasado mañana'][d],l=calDelDia(f).map(function(e){return [e.horaIni||'',e.titulo];}).concat(tarLoad().filter(function(t){return !t.done&&(t.fecha===f||(!d&&t.fecha&&t.fecha<f));}).map(function(t){return [t.fecha===f?t.hora||'':'',t.t+(t.fecha<f?' (de antes)':'')];})).sort(function(a,b){return (a[0]||'99')<(b[0]||'99')?-1:1;});
  ctDice(l.length?q+' tenés:<div class="ct-f">'+l.map(function(x){return '<div><span>'+(x[0]||'Sin hora')+'</span><b>'+calEsc(x[1])+'</b></div>';}).join('')+'</div>':q+' tenés el día libre.');}
