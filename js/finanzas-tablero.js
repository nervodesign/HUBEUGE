// ═══ Finanzas · tablero del mes ═══
// Solo cambia cómo se ve y cómo se carga: usa los mismos datos (S.meses) y guarda con ctMete (js/contame.js).
// Todo lo que había antes sigue completo en "Ver todo el detalle".
Object.assign(V3I,{
  luz:'<path d="M9.500 18h5M10.500 21h3M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2V16h5v-.1c0-.8.4-1.500 1-2A6 6 0 0 0 12 3z"/>',auto:'<path d="M4 16v-3.500l2-5h12l2 5V16M4 16h16M4 12.500h16M6 16v2.500M18 16v2.500M7.500 14.300h.01M16.500 14.300h.01"/>',
  carro:'<path d="M3 4h2l2.200 10.500h10.300L19.500 7H6"/><circle cx="9" cy="18.500" r="1.300"/><circle cx="16" cy="18.500" r="1.300"/>',cel:'<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>',taza:'<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2.250 2.250 0 0 1 0 4.500H16M8 3.500v2M12 3.500v2"/>',
  bolsa:'<path d="M6 8h12l1 12H5zM9 10.500V7a3 3 0 0 1 6 0v3.500"/>',regalo:'<path d="M4.500 11h15v9h-15zM3.500 7.500h17V11h-17zM12 7.500V20M12 7.500C9 7.500 7.500 6.300 7.500 5s2-2 3-.8c.8.9 1.500 2.300 1.500 3.300zM12 7.500c3 0 4.500-1.200 4.500-2.500s-2-2-3-.8c-.8.9-1.500 2.300-1.500 3.300z"/>',
  avion:'<path d="M21 4L3 11l6 2.500M21 4l-7 17-5-7.500M21 4L9 13.500"/>',papel:'<path d="M6 3h12v18l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500L6 21zM9 8h6M9 12h6"/>',sube:'<path d="M12 19V5M6 11l6-6 6 6"/>',ojo:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
  ojono:'<path d="M4 4l16 16M9.900 5.800c.7-.2 1.400-.3 2.100-.3 6 0 9.500 6.500 9.500 6.500a17 17 0 0 1-3 3.600M6.200 7.600A16.500 16.500 0 0 0 2.500 12S6 18.500 12 18.500c1.600 0 3-.4 4.200-1"/>'});
var F7_IC={epec:'luz',ecogas:'luz',internet:'casa',expensas:'casa',arreglos_dpto:'casa',incorp_dpto:'casa',celular:'cel',suscripciones:'cel',caja_jub:'papel',imp_sellos:'papel',imp_iva:'papel',psicologa:'salud',mariana:'salud',gimnasio:'salud',obra_social:'salud',farmacia:'salud',ingles:'ingles',
  seguro_auto:'auto',muni_auto:'auto',rentas_auto:'auto',diesel:'auto',verduleria:'carro',carniceria:'carro',polleria:'carro',super_casa:'carro',super_propio:'carro',dietetica:'carro',ropa:'bolsa',personales:'bolsa',salidas:'taza',cafe:'taza',delivery:'taza',vacaciones:'avion',regalos:'regalo',regalo_usd:'regalo',parque_futura:'pf'};
function f7Ic(c){return v3Ic(F7_IC[c]||(IS_ING.has(c)?'baja':IS_AHO.has(c)?'chan':'papel'),20,1.5);}
// Compras de todos los días: están entre los "gastos fijos", pero no son un servicio que se paga una vez por mes.
var F7_DIA={verduleria:1,carniceria:1,polleria:1,diesel:1,super_casa:1,super_propio:1};
var f7={usd:0,tr:'',cat:'',cal:0,mov:0};
function f7Oculto(){try{return localStorage.getItem('hub_ojo')==='1';}catch(e){return false;}}
function f7Ojo(){try{localStorage.setItem('hub_ojo',f7Oculto()?'0':'1');}catch(e){}f7Pinta(aM);}
function f7P(n,u){return f7Oculto()?'••••••':(n<0?'−\u00a0':'')+(u?'USD\u00a0':'$\u00a0')+Math.round(Math.abs(n)).toLocaleString('es-AR');}

// ── servicios del mes ──
function f7Limpio(d){return String(d||'').replace(/\s*\(\d+\/[\d?]+\)\s*$/,'').replace(/\s*\(reconstruido de PDF\)\s*/i,'').trim().toLowerCase();}
function f7Servicios(y,m){var a=fxLoad()||(anioVer===y?fxInit(m):[]);a=a.filter(function(f){return !F7_DIA[f.cat];});var M=mesesDe(y),tx=(M&&M[m]&&M[m].txns)||[];
  return a.map(function(f){var solo=a.filter(function(x){return x.cat===f.cat;}).length===1,es=function(t){return t.cat===f.cat&&(solo||f7Limpio(t.desc)===f7Limpio(f.desc));},
    pago=tx.filter(es).reduce(function(s,t){return s+t.monto;},0),ult=0,mp=f.mp||'';
    for(var k=1;k<=12&&!ult;k++){var yy=y,mm=m-k;if(mm<0){mm+=12;yy--;}var L=mesesDe(yy);if(!L||!L[mm])break;var h=(L[mm].txns||[]).filter(es);if(h.length){ult=h.reduce(function(s,t){return s+t.monto;},0);mp=mp||h[h.length-1].mp||'';}}
    return {id:f.id,d:fx2Limpio(f.desc)||fxCatL(f.cat),cat:f.cat,mp:mp,pago:pago,ult:ult||+f.nuevo||0};}).sort(function(p,q){return (p.pago?1:0)-(q.pago?1:0);});}

// ── tablero ──
function f7Monta(i){var v=document.getElementById('view-m'+i);if(!v||document.getElementById('f7-'+i))return;
  var d=document.createElement('details');d.className='f7-mas';d.id='f7-mas-'+i;d.innerHTML='<summary>Ver todo el detalle<small>Formulario completo, sueldo en dólares, notas, meta, proyección y todos los movimientos</small>'+v3Ic('chev',20)+'</summary><div class="f7-vie"></div>';
  while(v.firstChild)d.lastChild.appendChild(v.firstChild);var t=document.createElement('div');t.className='f7';t.id='f7-'+i;v.appendChild(t);v.appendChild(d);}
function f7Abre(id){var d=document.getElementById('f7-mas-'+aM);d.open=true;setTimeout(function(){var e=document.getElementById(id)||d;e.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});},60);}
function f7Carga(t,id){cgAbrir(t,anioVer,aM);if(id)cgServ(id);}
function f7Tramo(k){f7.tr=f7.tr===k?'':k;f7Pinta(aM);}
function f7Cat(k){f7.cat=f7.cat===k?'':k;f7Pinta(aM);}
function f7Pinta(i,cuenta){
  var el=document.getElementById('f7-'+i);if(!el)return;var c=calcM(i),ok=finSePuede(anioVer,i),C=allC(),hoy=new Date(),act=anioVer===hoy.getFullYear()&&i===hoy.getMonth(),B=function(k,t,ac){return '<button onclick="'+ac+'"'+(ok?'':' disabled')+'><i>'+v3Ic(k,24,1.6)+'</i>'+t+'</button>';};
  var usdM=usdContribM(i),usdT=totalUSDPool(),pc=c.ing>0?Math.round(c.aho/c.ing*100):0,chip=f7.usd?(usdM?'Este mes sumaste '+f7P(usdM,1):'Este mes todavía no sumaste dólares'):c.ing<=0?'Todavía no cargaste ingresos este mes':c.neto<0?'Gastaste más de lo que entró':pc>=S.meta?'Ahorraste el '+pc+'%, cumpliste tu meta':'Ahorraste el '+pc+'%, tu meta es '+S.meta+'%';
  var solo=c.ing<=0&&c.gas>0,gr=f7.usd?usdT:solo?c.gas:c.neto;
  // la plata del mes, en una sola tira
  var tot=Math.max(c.ing,c.gas+c.aho)||0,TR=[['fijo','Fijos y servicios',c.fijo],['vari','Día a día',c.vari],['aho','Ahorro',c.aho],['neto','Te queda',Math.max(0,c.neto)]].filter(function(x){return x[2]>0;}),t=TR.find(function(x){return x[0]===f7.tr;});
  var tira=TR.length?'<section class="f7-s f7-ti"><div class="f7-h"><h2>'+(t?t[1]:'A dónde fue tu plata')+'</h2><b class="n'+(t?' ve':'')+'">'+(t?f7P(t[2])+' <small>'+Math.round(t[2]/tot*100)+'%</small>':(solo?'':'Entraron '+f7P(c.ing)))+'</b></div><div class="f7-tira'+(t?' eli':'')+'">'+TR.map(function(x){return '<button class="'+x[0]+(t===x?' on':'')+'" style="flex:'+Math.max(x[2]/tot,.05).toFixed(3)+'" aria-pressed="'+(t===x)+'" aria-label="'+x[1]+': '+f7P(x[2])+'" onclick="f7Tramo(\''+x[0]+'\')"></button>';}).join('')+'</div><div class="f7-le">'+TR.map(function(x){return '<button class="'+x[0]+(t===x?' on':'')+'" onclick="f7Tramo(\''+x[0]+'\')"><i></i>'+x[1]+'</button>';}).join('')+'</div></section>':'';
  // servicios
  var sv=f7Servicios(anioVer,i),fal=sv.filter(function(s){return !s.pago;}),serv='<section class="f7-s f7-sv"><div class="f7-h"><h2>Servicios</h2><span>'+(!sv.length?'':fal.length?(fal.length===1?'Falta 1':'Faltan '+fal.length):'Todo pagado')+'</span></div><div class="f7-car">'+
    sv.map(function(s){return '<button class="'+(s.pago?'ya':'')+'" onclick="'+(s.pago||!ok?"f7Abre('tx-"+i+"')":"f7Carga('serv','"+calEsc(s.id)+"')")+'"><i>'+(s.pago?v3Ic('chk',20,2):f7Ic(s.cat))+'</i><b>'+calEsc(s.d)+'</b><small>'+(s.pago?'Pagado<br>'+f7P(s.pago):s.ult?'Mes pasado<br>'+f7P(s.ult):'Sin pagar')+'</small></button>';}).join('')+
    (ok?'<button class="nu" onclick="f7Carga(\'serv\');cgServNuevo()"><i>'+v3Ic('plus',20,1.8)+'</i><b>Sumar servicio</b></button>':'')+'</div></section>';
  // en qué se fue
  var ct=cT(i),an=i>0?cT(i-1):(function(){var L=mesesDe(anioVer-1),r={};if(L)L[11].txns.forEach(function(x){r[x.cat]=(r[x.cat]||0)+x.monto;});return r;})(),cs=Object.keys(ct).filter(function(k){return ct[k]>0&&cgTipo(k)==='gasto'&&!IS_USD_MOV.has(k);}).sort(function(a,b){return ct[b]-ct[a];}),mx=ct[cs[0]]||1,todas=f7.cat==='*'||cs.indexOf(f7.cat)>5;
  var enq='<section class="f7-s f7-eq"><div class="f7-h"><h2>En qué se fue</h2><span>'+(c.gas?f7P(c.gas):'')+'</span></div>'+(cs.length?cs.slice(0,todas?99:6).map(function(k){var on=f7.cat===k,df=ct[k]-(an[k]||0);return '<button class="f7-c'+(on?' on':'')+'" aria-expanded="'+on+'" onclick="f7Cat(\''+calEsc(k)+'\')"><i>'+f7Ic(k)+'</i><span><span class="r"><b>'+calEsc((C[k]||{l:k}).l)+'</b><b>'+f7P(ct[k])+'</b></span><span class="b"><u style="width:'+Math.max(2,ct[k]/mx*100).toFixed(1)+'%"></u></span>'+
      (on?'<small>El '+Math.round(ct[k]/c.gas*100)+'% de lo que gastaste. '+(an[k]?(Math.abs(df)<1?'Igual que el mes pasado.':f7P(Math.abs(df))+(df>0?' más':' menos')+' que el mes pasado.'):'El mes pasado no gastaste en esto.')+'</small>':'')+'</span></button>';}).join('')+(cs.length>6?'<button class="f7-lk" onclick="f7.cat=\''+(todas?'':'*')+'\';f7Pinta('+i+')">'+(todas?'Ver menos':'Ver las '+cs.length)+'</button>':''):'<p class="f7-va">Todavía no hay gastos este mes.</p>')+'</section>';
  // últimos movimientos
  var tx=S.meses[i].txns,ls=tx.map(function(x,k){return [x,k];}).sort(function(a,b){return (parseInt(b[0].fecha,10)||0)-(parseInt(a[0].fecha,10)||0)||b[1]-a[1];}).slice(0,6);
  var mov='<section class="f7-s f7-mv"><div class="f7-h"><h2>Últimos movimientos</h2>'+(tx.length?'<button class="f7-lk" onclick="f7Abre(\'tx-'+i+'\')">Ver los '+tx.length+'</button>':'')+'</div>'+(ls.length?ls.map(function(p){var x=p[0],tp=cgTipo(x.cat),u=IS_USD_MOV.has(x.cat),l=(C[x.cat]||{l:x.cat}).l;return '<div class="f7-m '+tp+'"><i>'+f7Ic(x.cat)+'</i><span><b>'+calEsc(x.desc||l)+'</b><small>'+(x.fecha||'')+(x.desc&&fvNorm(x.desc)!==fvNorm(l)?' · '+calEsc(l):'')+(x.mpLabel?' · '+calEsc(x.mpLabel):'')+'</small></span><b class="n">'+(tp==='ing'?'+ ':'')+f7P(x.monto,u)+'</b></div>';}).join(''):'<p class="f7-va">Cargá el primero con los botones de arriba.</p>')+'</section>';
  el.innerHTML='<div class="f7-top" style="--foto:url(\'../'+v7Foto(i)+'\')"><div class="f7-me"><button onclick="finMonthStep(-1)" aria-label="Mes anterior">'+v3Ic('chev',20)+'</button><button class="q" aria-expanded="'+!!f7.cal+'" onclick="f7.cal=!f7.cal;f7Pinta('+i+')">'+MESES[i]+' '+anioVer+(act?'':ok?'':'<small>Cerrado</small>')+'</button><button onclick="finMonthStep(1)" aria-label="Mes siguiente">'+v3Ic('chev',20)+'</button></div>'+
      (f7.cal?'<div class="f7-cal"><div>'+MS.map(function(m,k){return '<button class="'+(k===i?'on':'')+'" onclick="f7.cal=0;goFin(\'month\','+k+')">'+m+'</button>';}).join('')+'</div><div>'+aniosDisp().map(function(y){return '<button class="'+(y===anioVer?'on':'')+'" onclick="f7.cal=0;'+(y===anioVer?'f7Pinta('+i+')':'finAnio('+y+')')+'">'+y+'</button>';}).join('')+'</div></div>':'')+
      '<div class="f7-mo"><span>'+(f7.usd?'Tus dólares juntados':solo?'Gastaste este mes':c.neto<0?'Te pasaste este mes':'Te queda este mes')+'</span><div><button class="'+(f7.usd?'':'on')+'" onclick="f7.usd=0;f7Pinta('+i+')">Pesos</button><button class="'+(f7.usd?'on':'')+'" onclick="f7.usd=1;f7Pinta('+i+')">Dólares</button></div></div>'+
      '<div class="f7-gr"><b id="f7-n-'+i+'">'+f7P(gr,f7.usd)+'</b><button onclick="f7Ojo()" aria-label="'+(f7Oculto()?'Mostrar':'Ocultar')+' los montos">'+v3Ic(f7Oculto()?'ojono':'ojo',24)+'</button></div>'+
      '<button class="f7-chip" onclick="'+(f7.usd&&ok&&!finCerrado(anioVer)?"f7Abre('usd-"+i+"')":"goFin('ahorros')")+'">'+chip+v3Ic('chev',16)+'</button>'+
      (!ok?'':'<div class="f7-ac">'+B('baja','Ingreso',"f7Carga('ing')")+B('sube','Gasto',"f7Carga('gasto')")+B('luz','Servicio',"f7Carga('serv')")+B('chan','Ahorro',"f7Carga('aho')")+'</div>')+'</div>'+
    '<div class="f7-ho">'+serv+tira+'<div class="f7-2">'+enq+mov+'</div></div>';
  if(cuenta&&!f7Oculto())animateCount(document.getElementById('f7-n-'+i),gr,{fmt:function(n){return f7P(n,f7.usd);},duration:700});}
var _rMonthF7=rMonth;rMonth=function(i){try{f7Monta(i);}catch(e){console.log(e);}var r=_rMonthF7.apply(this,arguments);try{var k=anioVer+'-'+i,nu=f7.k!==k||f7.sec!==1;if(f7.k!==k)f7.tr=f7.cat='';f7.k=k;f7.sec=1;f7Pinta(i,nu);}catch(e){console.log(e);}return r;};
// La solapa de arriba: el mes y el año ahora se eligen en el tablero.
buildFinSubNav=function(){var b=function(v,t){return '<button class="stab '+(aV===v?'on':'')+'" onclick="goFin(\''+v+'\')">'+t+'</button>';};
  return b('month','Mes')+b('anual','Año')+b('ahorros','Ahorros')+b('inv','Inversiones')+b('limits','Alertas')+b('search','Buscar')+(aV==='month'?'<button class="stab pdf" onclick="exportPDF()">PDF del mes</button>':'<span class="an">'+aniosDisp().map(function(y){return '<button class="stab '+(y===anioVer?'on':'')+'" onclick="finAnio('+y+')">'+y+(finCerrado(y)?' cerrado':'')+'</button>';}).join('')+'</span>');};
// En el mes en curso se puede cargar aunque el año ya esté cerrado, así que ahí no va el aviso de "solo para mirar".
var _finROF7=finRO;finRO=function(){var r=_finROF7.apply(this,arguments);var b=document.getElementById('fin-ro-banner');if(b&&aSection==='fin'&&aV==='month'&&finCerrado(anioVer)&&finSePuede(anioVer,aM))b.style.display='none';return r;};
var _renderAllF7=renderAll;renderAll=function(){if(aSection!=='fin')f7.sec=0;var r=_renderAllF7.apply(this,arguments);if(aSection==='fin')finRO();return r;};

// ── movimiento suave al entrar a una sección (no se repite cuando la pantalla se actualiza sola) ──
var v7ent=0,v7entT;['goSection','goFin'].forEach(function(n){var f=window[n];window[n]=function(){v7ent=1;return f.apply(this,arguments);};});
var _renderAllEnt=renderAll;renderAll=function(){var r=_renderAllEnt.apply(this,arguments);if(v7ent&&aSection!=='casa'){v7ent=0;document.body.classList.add('entra');clearTimeout(v7entT);v7entT=setTimeout(function(){document.body.classList.remove('entra');},700);}return r;};
