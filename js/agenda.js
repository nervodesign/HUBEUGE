// ═══ AGENDA · día, semana, mes y año, con el mar atrás ═══
// Usa los mismos datos y ventanas de siempre (eventos, tareas, notas, Google, arrastrar). Solo cambia cómo se ve.
var AG_ML=CAL_MESES.map(function(m){return m.charAt(0).toUpperCase()+m.slice(1);});
function agCompu(){return window.innerWidth>768;}
function agEl(id){return document.getElementById(id);}
(function(){
  var v=agEl('view-calendario'),w=v.querySelector('.nv-wrap'),seg=v.querySelector('.nv-seg'),ctrl=v.querySelector('.cal-ctrl'),b;
  b=document.createElement('button');b.id='cal-tab-ano';b.textContent='Año';b.setAttribute('onclick',"calSetView('ano')");seg.appendChild(b);
  b=document.createElement('button');b.className='nv-ib ag-mas';b.setAttribute('aria-label','Agregar evento');b.setAttribute('onclick','calAgregarEvento()');b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';ctrl.appendChild(b);
  var fl=ctrl.querySelectorAll('.nv-ib');fl[0].setAttribute('aria-label','Anterior');fl[1].setAttribute('aria-label','Siguiente');
  var ab=document.createElement('div');ab.id='ag-abajo';ab.innerHTML='<div id="ag-pend"></div>';w.appendChild(ab);
  ab.insertBefore(agEl('cal-areas').parentNode,ab.firstChild);ab.appendChild(agEl('cal-lista'));ab.appendChild(w.querySelector('.cal-gfoot'));
  b=document.createElement('p');b.className='ag-cred';b.textContent='Video del mar: Nature video, HD - 4K (CC BY 3.0)';ab.appendChild(b);
  // ventanita del día: adentro va el panel del día de siempre
  var h=document.createElement('div');h.id='ag-hoja';h.setAttribute('role','dialog');h.setAttribute('aria-label','El día');h.innerHTML='<div class="ag-f"></div>';h.onclick=function(e){if(e.target===h)agCerrar();};
  document.body.appendChild(h);h.firstChild.appendChild(agEl('cal-side'));
  b=document.createElement('div');b.className='ag-pie';b.innerHTML='<button class="nv-btn ghost" onclick="agVerHoras()">Ver por hora</button><button class="nv-btn" onclick="agCerrar()">Listo</button>';h.firstChild.appendChild(b);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!document.querySelector('.nv-modal.on'))agCerrar();});
  // el mar: primero la foto y, cuando el video puede moverse, el video
  var f=document.createElement('div');f.id='ag-mar';f.setAttribute('aria-hidden','true');f.innerHTML='<video muted loop playsinline preload="none"></video>';agEl('content-area').prepend(f);
  var vi=f.firstChild;vi.muted=true;vi.onplaying=function(){vi.classList.add('va');};
  agEl('content-area').addEventListener('scroll',function(e){if(aSection==='calendario'&&e.target.contains(agEl('cal-body'))&&e.target.id!=='cal-body')f.style.transform='translateY(-'+e.target.scrollTop+'px)';},{capture:true,passive:true});
  // en el celular, tocar el texto de un día abre la ventanita: los textos son muy chicos para acertarles
  agEl('cal-body').addEventListener('click',function(e){var c=!agCompu()&&e.target.closest('.nv-ev')&&e.target.closest('.nv-day');if(!c)return;e.stopPropagation();agDia(dg2Iso(c));},true);
})();
function agMar(){var v=document.querySelector('#ag-mar video');if(!v)return;
  if(aSection!=='calendario'||document.hidden){v.pause();return;}
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData))return;
  if(!v.src)v.src='img/mar/olas.mp4';var p=v.play();if(p&&p.catch)p.catch(function(){});}
document.addEventListener('visibilitychange',agMar);
var _goAG=goSection;goSection=function(s){agCerrar();var r=_goAG.apply(this,arguments);agMar();return r;};
function agCerrar(){agEl('ag-hoja').classList.remove('on');}
function agDia(iso){calElegirDia(iso);agEl('ag-hoja').classList.add('on');agEl('ag-hoja').firstChild.scrollTop=0;}
function agVerHoras(){agCerrar();calVerDia(cal_sel);}
function agMes(y,m){cal_fecha=new Date(y,m,1);cal_view='mes';rCalendario();}
// dibuja leyendo los datos una sola vez (el año mira 365 días)
function agRapido(fn){var a=calLoad,b=tarLoad,c=gcalEvsLoad,A=a(),B=b(),C=c();calLoad=function(){return A;};tarLoad=function(){return B;};gcalEvsLoad=function(){return C;};try{return fn();}finally{calLoad=a;tarLoad=b;gcalEvsLoad=c;}}
// ── mes completo ──
rCalMes=function(){
  var y=cal_fecha.getFullYear(),m=cal_fecha.getMonth(),hoy=calISO(new Date()),off=(new Date(y,m,1).getDay()+6)%7,n=Math.ceil((off+new Date(y,m+1,0).getDate())/7)*7,notas={};
  notasLoad().forEach(function(x){if(x.fecha)(notas[x.fecha]=notas[x.fecha]||[]).push(x);});
  var h='<div class="nv-grid ag-dow">'+(agCompu()?['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']:['L','M','M','J','V','S','D']).map(function(d){return '<div class="nv-dow">'+d+'</div>';}).join('')+'</div><div class="nv-grid ag-mes" style="grid-template-rows:repeat('+n/7+',minmax(0,1fr))">';
  agRapido(function(){for(var i=0;i<n;i++){var d=new Date(y,m,1-off+i),iso=calISO(d);
    h+='<div class="nv-day'+(iso===hoy?' today':'')+(iso===cal_sel?' sel':'')+(d.getMonth()!==m?' fu':'')+'" onclick="agDia(\''+iso+'\')"><div class="nv-num">'+d.getDate()+'</div><div class="ag-evs">'+
      (notas[iso]||[]).map(function(x){return '<div class="nv-ev nt-chip" onclick="event.stopPropagation();ntAbrir(\''+x.id+'\')">'+calEsc(x.titulo||(x.tipo==='lista'?'Lista':'Nota'))+'</div>';}).join('')+
      calDelDia(iso).map(calChip).join('')+tarDelDia(iso).sort(tarOrden).map(tarChip).join('')+'</div></div>';}});
  agEl('cal-body').innerHTML=h+'</div>';dg2Init();
};
// muestra lo que entra en cada día y cuenta el resto
function agEntra(){document.querySelectorAll('#cal-body .ag-evs').forEach(function(v){var k=[].slice.call(v.children),a=v.clientHeight,n=k.length;if(v.scrollHeight<=a+1)return;
  while(n>0&&k[n-1].offsetTop-v.offsetTop+k[n-1].offsetHeight>a-16){k[n-1].remove();n--;}
  v.insertAdjacentHTML('beforeend','<div class="ag-n">'+(n?'+':'')+(k.length-n)+(agCompu()?(n?' más':k.length>1?' cosas':' cosa'):'')+'</div>');});}
// ── año ──
function rCalAno(){
  var y=cal_fecha.getFullYear(),H=new Date(),hoy=calISO(H),h='<div class="ag-ano">';
  agRapido(function(){AG_ML.forEach(function(nom,m){var off=(new Date(y,m,1).getDay()+6)%7,t=new Date(y,m+1,0).getDate(),x='';
    for(var i=0;i<off;i++)x+='<i></i>';for(var d=1;d<=t;d++){var iso=calISO(new Date(y,m,d));x+='<i class="'+(iso===hoy?'h':calDelDia(iso).length||tarDelDia(iso).length?'e':'')+'">'+d+'</i>';}
    h+='<button class="ag-mm'+(y===H.getFullYear()&&m===H.getMonth()?' ya':'')+'" onclick="agMes('+y+','+m+')" aria-label="'+nom+' '+y+'"><b>'+nom+'</b><span>'+x+'</span></button>';});});
  agEl('cal-body').innerHTML=h+'</div>';agEl('cal-lista').innerHTML='';
}
var _calNavAG=calNav;calNav=function(d){if(cal_view!=='ano')return _calNavAG.apply(this,arguments);cal_fecha=new Date(cal_fecha.getFullYear()+d,cal_fecha.getMonth(),1);rCalendario();};
// ── día: arriba, los siete días de la semana para saltar de uno a otro ──
function agTira(){var c=document.querySelector('#cal-body .wk-1 .wk-head');if(!c)return;var f=cal_fecha,l=f.getDate()-(f.getDay()+6)%7,hoy=calISO(new Date()),s=calISO(f),h='';
  for(var i=0;i<7;i++){var d=new Date(f.getFullYear(),f.getMonth(),l+i),iso=calISO(d);h+='<button class="wk-hd'+(iso===hoy?' today':'')+(iso===s?' sel':'')+'" onclick="calVerDia(\''+iso+'\')"'+(iso===s?' aria-current="date"':'')+'><small>'+CAL_DIAS[d.getDay()]+'</small><b>'+d.getDate()+'</b></button>';}
  c.className='ag-tira';c.innerHTML=h;}
// el calendario ocupa justo la pantalla
function agAlto(){var b=agEl('cal-body'),ca=agEl('content-area');if(aSection!=='calendario'||!b)return;var arr=0,e=b;while(e&&e!==ca){arr+=e.offsetTop;e=e.offsetParent;}var tb=agEl('nv-tabbar'),pie=agCompu()||!tb?28:tb.offsetHeight+22;
  b.style.height=Math.max(agCompu()?460:400,ca.clientHeight-arr-pie)+'px';}
var _rCalAG=rCalendario;
rCalendario=function(){
  var r;agEl('cal-body').className='nv-card ag-'+cal_view;
  if(cal_view==='ano'){cal_view='dia';var _d=rCalDia;rCalDia=rCalAno;try{r=_rCalAG.apply(this,arguments);}finally{cal_view='ano';rCalDia=_d;}}
  else r=_rCalAG.apply(this,arguments);
  ['dia','semana','mes','ano'].forEach(function(t){var b=agEl('cal-tab-'+t);b.classList.toggle('on',t===cal_view);b.setAttribute('aria-pressed',t===cal_view);});
  var a=area_filtro&&areaGet(area_filtro);
  agEl('cal-titulo').innerHTML=(cal_view==='ano'?cal_fecha.getFullYear():AG_ML[cal_fecha.getMonth()]+'<small>'+cal_fecha.getFullYear()+'</small>')+(a?'<small>· '+calEsc(a.n)+'</small>':'');
  if(cal_view==='dia')agTira();
  var p=[].filter.call(document.querySelectorAll('#cal-side .cs-sec'),function(s){return /pendientes/i.test(s.querySelector('h6').textContent);})[0];agEl('ag-pend').innerHTML='';if(p&&cal_view!=='ano')agEl('ag-pend').appendChild(p);else if(p)p.remove();
  agAlto();if(cal_view==='mes')agEntra();agMar();return r;
};
var ag_t;window.addEventListener('resize',function(){clearTimeout(ag_t);ag_t=setTimeout(function(){if(aSection==='calendario'&&!document.querySelector('.nv-modal.on'))rCalendario();},150);});
