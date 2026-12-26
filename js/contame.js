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
  d.innerHTML='<div class="ct-c"><header><div><h2>Contame</h2><small>Lo anoto en su lugar</small></div><button class="ct-x" aria-label="Cerrar" onclick="ctCerrar()">'+plIc('x',20)+'</button></header><div class="ct-m" id="ct-m" aria-live="polite"></div><div class="ct-cmds" id="ct-cmds"></div><form class="ct-in" onsubmit="ctEnviar();return false"><textarea id="ct-t" rows="1" aria-label="Escribí lo que querés anotar" placeholder="Escribí / o contame…" enterkeyhint="send" oninput="ctEscribe()" onkeydown="ctTecla(event)"></textarea><button aria-label="Enviar">'+v3Ic('envia',20,1.9)+'</button></form></div>';
  document.body.appendChild(d);document.body.classList.add('ct-on');
  if(!ct.m.length)ct.m.push({a:1,h:'Escribí <b>/</b> y elegí, o contame con tus palabras.<br><small>Podés pegar varios gastos juntos, uno por renglón.</small>'});
  ctPinta();ctTam();if(window.visualViewport)visualViewport.addEventListener('resize',ctTam);if(innerWidth>700)ctEl('ct-t').focus();}
function ctCerrar(){var d=ctEl('ct');if(!d)return;d.remove();document.body.classList.remove('ct-on');if(window.visualViewport)visualViewport.removeEventListener('resize',ctTam);if(aSection==='midia'||aSection==='fin'||aSection==='tareas'||aSection==='notas'||aSection==='calendario')renderAll();}
function ctTam(){var d=ctEl('ct');if(d&&window.visualViewport){d.style.height=visualViewport.height+'px';d.style.top=visualViewport.offsetTop+'px';ctBajar();}}
function ctBajar(){var m=ctEl('ct-m');if(m)m.scrollTop=m.scrollHeight;}
function ctPinta(){var el=ctEl('ct-m');if(!el)return;var pend=ct.m.filter(function(x){return x.p&&x.e==='ver';});
  el.innerHTML=ct.m.map(function(x,i){return '<div class="'+(x.a?'ct-a'+(x.ok?' ok':''):'ct-y')+'">'+(x.p?ctFicha(x,i):x.h)+(x.b?'<div class="ct-b">'+x.b.map(function(b,j){return '<button class="'+(b[2]||'')+'" onclick="ctBoton('+i+','+j+')">'+b[0]+'</button>';}).join('')+'</div>':'')+'</div>';}).join('')+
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
  else if(c==='sueldo'){if(u){ctDice('Tu sueldo en dólares va en Finanzas, arriba del mes, con su tipo de cambio.',{b:[['Ir a Finanzas',function(){ctCerrar();goSection('fin');},'g']]});return;}
    p.cat=/parque|futura/.test(n)?'parque_futura':/rendimiento|interes|plazo fijo/.test(n)?'rendimientos':/nervo/.test(n)||!p.desc||/^sueldo$/i.test(p.desc)?'sueldo_nervo':'otros_ing';if(!p.desc&&p.cat==='sueldo_nervo')p.desc='Nervo';}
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
  var f='<div class="ct-f">'+R('Categoría',calEsc(cl))+(p.usd?R('Dólares','USD '+ctNum(p.usd))+R('Pesos','$ '+ctNum(p.monto))+R('Cambio','$ '+ctNum(p.monto/p.usd)):R('Monto',ctTxtMonto(p)))+(p.mp&&MP[p.mp]?R('Pago',calEsc(MP[p.mp].l)):'')+(p.ct?R('Cuota',(p.cc||1)+' de '+p.ct):'')+R('Fecha',ctCuando(p.f))+(p.desc&&fvNorm(p.desc)!==fvNorm(cl)?R('Detalle',calEsc(p.desc)):'')+'</div>';
  if(x.e==='ver')return 'Voy a guardar '+(p.usd?'esta compra':IS_ING.has(p.cat)?'este ingreso':IS_AHO.has(p.cat)||p.cat==='regalo_usd'?'este ahorro':'este gasto')+':'+f+'<div class="ct-b"><button class="g" onclick="ctGuardar('+i+')">Guardar</button><button onclick="ctEditar('+i+')">Cambiar</button><button class="q" aria-label="Descartar" onclick="ctQuitar('+i+')">'+plIc('x',18)+'</button></div>';
  if(x.e==='no')return 'Listo, no lo guardé.';
  return '<span class="ct-t">'+plIc('chk',16)+calEsc(cl)+' · '+ctTxtMonto(p)+'</span><small>En Finanzas, '+CAL_MESES[p.f.getMonth()].toLowerCase()+' de '+p.f.getFullYear()+'</small><div class="ct-b"><button onclick="ctDeshacer('+i+')">Deshacer</button></div>';}
function ctVal(id){var v=String((ctEl(id)||{}).value||'').trim();if(/\d\.\d{3}(\D|$)/.test(v))v=v.replace(/\./g,'');return parseFloat(v.replace(',','.'));}
function ctUnaEdicion(){ct.m.forEach(function(x){if(x.e==='editar')x.e='ver';});}
function ctEditar(i){ctUnaEdicion();var x=ct.m[i];x.e='editar';ctPinta();ctEl('ct-e-c').value=x.p.cat;ctEl('ct-e-p').value=x.p.mp||'';ctEl('ct-e-m').closest('.ct-a').scrollIntoView({block:'nearest'});}
function ctEditado(i){var x=ct.m[i],p=x.p,m=ctVal('ct-e-m'),f=ctEl('ct-e-f').value,c=ctEl('ct-e-c').value;if(!(m>0)){showToast('Revisá el monto');ctEl('ct-e-m').focus();return;}if(!f){showToast('Elegí la fecha');return;}
  p.monto=m;if(p.usd){var u=ctVal('ct-e-u');if(!(u>0)){showToast('Revisá los dólares');return;}p.usd=USD_COMPRA_CATS.has(c)?u:0;}p.cat=c;p.mp=ctEl('ct-e-p').value;p.f=calParse(f);p.desc=ctEl('ct-e-d').value.trim();x.e='ver';ctPinta();}
function ctQuitar(i){ct.m[i].e='no';ctPinta();}
function ctGuardar(i,calla){var x=ct.m[i],p=x.p;if(x.e!=='ver')return false;var y=p.f.getFullYear(),m=p.f.getMonth();
  if(!finSePuede(y,m)){ctDice(CAL_MESES[m]+' de '+y+' ya está cerrado, así que no lo guardé. Cambiá la fecha, o reabrí el '+y+' desde Finanzas.');ctPinta();return false;}
  var M=mesesDe(y);if(!M||!M[m]){ctDice('No encontré ese mes en Finanzas.');ctPinta();return false;}
  var d=p.desc;if(p.ct)d=(d?d+' ':'')+'('+(p.cc||1)+'/'+p.ct+')';
  var t={desc:d,monto:p.monto,cat:p.cat,fecha:('0'+p.f.getDate()).slice(-2)+'/'+('0'+(m+1)).slice(-2),mp:p.mp||'',mpLabel:(MP[p.mp]&&MP[p.mp].l)||''};if(p.usd)t.montoUsd=p.usd;
  M[m].txns.push(t);save();x.e='ok';x.ok=1;x.t=JSON.stringify(t);if(!calla)ctPinta();return true;}
function ctGuardarTodo(){ct.m.slice().forEach(function(x,i){if(x.p&&x.e==='ver')ctGuardar(i,1);});ctPinta();}
function ctDeshacer(i){var x=ct.m[i],y=x.p.f.getFullYear(),m=x.p.f.getMonth(),l=(mesesDe(y)||[])[m];if(!l||x.e!=='ok')return;
  for(var k=l.txns.length-1;k>=0;k--)if(JSON.stringify(l.txns[k])===x.t){l.txns.splice(k,1);save();x.e='ver';x.ok=0;ctPinta();return;}showToast('Ese movimiento ya cambió: revisalo en Finanzas');}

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
