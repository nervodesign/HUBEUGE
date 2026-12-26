
// ═══ ENGLISH ACADEMY · portadas, introducción de la clase y gramática en cuadros ═══
// Se arma solo con lo importado: acá no hay contenido académico.
// Portadas: fotos CC0 de StockSnap en img/ingles. Una clase puede elegir la suya con "cover"; si no, va por orden.
var EN_TAPAS=['escribir','lampara','personas','manana','ciudad','escritorio','escuchar','equipo','charla','agenda','libros','musica','noche','telefono','historias','viaje','lista','recuerdos','reloj','festejo'];
function enTapa(L,cl){var i=enC.orden.indexOf(L.id),k=EN_TAPAS.indexOf(L.cover)>=0?L.cover:EN_TAPAS[(i<0?0:i)%EN_TAPAS.length];return '<img class="en-tapa '+(cl||'')+'" src="img/ingles/'+k+'.jpg" alt="" width="960" height="540" '+(cl==='min'?'loading="lazy"':'')+' onerror="this.remove()">';}

// Una fórmula "Subject + verb + complement" pasa a piezas de color. Con otra forma, queda como texto.
function enPieza(t){var x=t.toLowerCase().replace(/[?.()]/g,'').trim();
  return /^subject$/.test(x)?'s':/^not$/.test(x)?'n':/^(how|what|when|where|who|why|wh)/.test(x)?'q':/verb|participle|past form|-ing/.test(x)&&!/adverb/.test(x)?'v':/^(be|am|is|are|was|were|do|does|did|have|has|haven|hasn|don|didn|will|can|there)\b/.test(x)?'x':'c';}
function enFormula(f){return String(f).split(/\s+OR\s+/).map(function(o){var p=o.split(/\s+\+\s+/);if(p.length<2)return '<span class="en-fsim" lang="en">'+o.split(/\s+\/\s+/).map(enE).join('<br>')+'</span>';
  return '<span class="en-piezas" lang="en">'+p.map(function(w){return '<span class="p-'+enPieza(w)+'">'+enE(w)+'</span>';}).join('')+'</span>';}).join('<small class="en-o">o también</small>');}
var EN_FORMAS=[[/^(afirm|positiv|affirm)/i,'mas','+'],[/^neg/i,'men','−'],[/^(preg|inter|quest)/i,'pre','?']];
function enForma(r){var t=EN_FORMAS.find(function(z){return z[0].test(r[0]);})||[0,'mas',''],ej=r[2]||'';if(t[1]!=='pre'&&/\?\s*$/.test(ej))ej=''; // un ejemplo en pregunta no ilustra una afirmación
  if(ej===r[1])ej='';ej=ej.split(' / ')[0];
  return '<div class="en-forma '+t[1]+'"><div class="t"><i aria-hidden="true">'+t[2]+'</i><b>'+enE(r[0])+'</b></div>'+enFormula(r[1])+(ej?'<div class="ej">'+enBotonVoz(ej,'')+'<span lang="en">'+enE(ej)+'</span></div>':'')+'</div>';}
function enArmados(g){return [].concat(g.structure||[]).filter(function(x){return x&&x.formula;});}
function enFormas(g){if((g.formulas||[]).length)return '<div class="en-formas">'+g.formulas.map(enForma).join('')+'</div>';var a=enArmados(g);
  return a.length?'<div class="en-formas una"><div class="en-forma"><div class="t"><b>Cómo se arma</b></div>'+a.map(function(x){return '<div class="en-arma">'+enFormula(x.formula)+'</div>';}).join('')+'</div></div>':'';}
function enSenales(g){var s=(g.signals||[]).filter(function(x){return typeof x==='string';});return s.length?'<div class="en-sen"><small>Palabras que te avisan</small><div>'+s.map(function(x){return '<span lang="en">'+enE(x)+'</span>';}).join('')+'</div></div>':'';}
function enGuia(g){return enFormas(g)+(g.timeline?enLinea(g.timeline):'')+enSenales(g);}

// Texto corto a la vista y el resto plegado.
function enCorto(t,n){t=String(t||'');n=n||2;var o=t.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)||[t];if(o.length<=n||t.length<200)return '<p>'+enMd(t)+'</p>';return '<p>'+enMd(o.slice(0,n).join('').trim())+'</p>'+enMasDe('Leer más','<p>'+enMd(o.slice(n).join('').trim())+'</p>');}
function enMasDe(t,h,ab){return '<details class="en-pleg"'+(ab?' open':'')+'><summary>'+t+plIc('chev',16)+'</summary><div>'+h+'</div></details>';}
function enExplica(bl,guia){var o='',i=0;bl=bl||[];while(i<bl.length){var b=bl[i],s=bl[i+1];
    if(typeof b==='string'){o+=enCorto(b);i++;}
    else if(b.h&&s&&s.list){o+=s.list.length>2?enMasDe(enMd(b.h),enBloques([s])):enBloques([b,s]);i+=2;}
    else if(b.h&&s&&s.table&&guia){o+=enMasDe(enMd(b.h),enBloques([s]));i+=2;}
    else if(b.examples&&b.examples.length>5){o+=enEjemplos(b.examples.slice(0,4))+enMasDe('Ver '+(b.examples.length-4)+' ejemplos más',enEjemplos(b.examples.slice(4)));i++;}
    else if(b.vs){o+='<h3>Así no, así sí</h3>'+enVs(b.vs);i++;}
    else{o+=enBloques([b]);i++;}}
  return o;}

// ── introducción de la clase ──
function enIntro(L){var g=(L.topics||[]).map(function(t){return enC.grammar[t];}).filter(Boolean)[0],me=L.goals||[],de=L.intro||(g&&[].concat(g.what||[]).filter(function(x){return typeof x==='string';})[0])||'',pa=g&&[].concat(g.purpose||[]).filter(function(x){return typeof x==='string';})[0];
  var f=g&&((g.formulas||[])[0]?enForma(g.formulas[0]):enFormas({structure:enArmados(g).slice(0,3)})),ej=(L.examples||[])[0];
  return enTapa(L)+'<h2 class="g">'+enE(L.title)+'</h2><p class="en-pista">'+L.minutes+' minutos. Podés salir cuando quieras: seguís desde el mismo lugar.</p>'+
    (de?'<h3>Qué vas a ver</h3>'+enCorto(de):'<p class="pl-p">'+enMd(L.goal)+'</p>')+(pa?'<div class="en-caja"><b>Para qué te sirve</b><p>'+enMd(pa)+'</p></div>':'')+
    (f?'<h3>La idea en un vistazo</h3><div class="en-formas una">'+f+'</div>':ej?'<h3>Un ejemplo</h3>'+enEjemplos([ej]):'')+
    (me.length?'<h3>Al terminar vas a poder</h3><ul class="en-metas">'+me.map(function(x){return '<li>'+plIc('chk',16)+'<span>'+enMd(x)+'</span></li>';}).join('')+'</ul>':'')+'<h3>El recorrido</h3>'+enMapa();}

// ── tema de la biblioteca: guía a la vista, detalle plegado ──
function enTemaCuadros(g){var ps=enTemaPartes(g),ya={'Fórmulas':1,'Línea de tiempo':1,'Palabras que te avisan':1,'Errores típicos de quienes hablamos español':1,'Ejemplos':1,'Resumen rápido':1},vi={},que=[].concat(g.what||[]);
  if(!(g.formulas||[]).length){delete ya['Fórmulas'];if(enArmados(g).length&&enArmados(g).length===[].concat(g.structure).length)ya['Cómo se arma']=1;}if((g.signals||[]).some(function(x){return typeof x!=='string';}))delete ya['Palabras que te avisan'];
  if(que.length===1&&typeof que[0]==='string')ya['Qué es']=1;
  var guia=enGuia(g),det=ps.filter(function(p){if(ya[p[0]]||vi[p[1]])return false;return vi[p[1]]=1;});
  return (ya['Qué es']?enCorto(que[0]):'')+(guia?'<h3 class="en-h3">De un vistazo</h3>'+guia:'')+(g.summary?'<div class="en-caja en-clave"><b>La clave</b>'+enBloques([].concat(g.summary).every(function(x){return typeof x==='string';})?[{list:[].concat(g.summary)}]:[].concat(g.summary))+'</div>':'')+
    (g.errors?'<h3 class="en-h3">Así no, así sí</h3>'+enVs(g.errors):'')+(g.examples?'<h3 class="en-h3">Ejemplos</h3>'+enExplica([{examples:g.examples}]):'')+
    (det.length?'<h3 class="en-h3">Para profundizar</h3><div class="en-plegs">'+det.map(function(p){return enMasDe(p[0],p[1]);}).join('')+'</div>':'');}

// ── recordatorio: un archivo de calendario con alarma, en los días de estudio ──
function enRecordar(){var g=enL().cfg;plAbrir('<h2 class="g">Recordatorio de inglés</h2><p class="pl-p">Se suma al calendario de tu teléfono, con aviso los días de clase: '+g.dias.slice().sort(function(a,b){return (a||7)-(b||7);}).map(function(d){return ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d];}).join(', ')+'.</p><label class="pl-cam"><span>¿A qué hora te aviso?</span><input type="time" id="en-hora" value="'+(g.hora||'09:00')+'"></label><p class="en-pista">Cuando se abra el calendario, tocá Agregar. Si después cambiás la hora, borrá el aviso anterior desde tu calendario.</p>','<button class="pl-btn" onclick="enRecordarOk()">Agregar a mi calendario</button>');}
function enRecIcs(){var g=enL().cfg,h=g.hora.replace(':','')+'00',pl=enPlan(),hoy=enHoy(),pend=enC.orden.filter(function(id){return !(enL().cl[id]||{}).fin;}),f=(pl[pend[0]]||hoy)<hoy?hoy:pl[pend[0]]||hoy;
  var fin=hoy===f&&new Date().toTimeString().slice(0,5)>=g.hora?plMas(f,1):f;while(g.dias.indexOf(calParse(fin).getDay())<0)fin=plMas(fin,1);var d=fin.replace(/-/g,''),e=function(m){var x=new Date(2000,0,1,+g.hora.slice(0,2),+g.hora.slice(3)+m);return ('0'+x.getHours()).slice(-2)+('0'+x.getMinutes()).slice(-2)+'00';};
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mi agenda//English Academy//ES','BEGIN:VEVENT','UID:ingles-'+d+h+'@mi-agenda','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+d+'T'+h,'DURATION:PT40M','RRULE:FREQ=WEEKLY;BYDAY='+g.dias.map(function(x){return ['SU','MO','TU','WE','TH','FR','SA'][x];}).join(',')+';COUNT='+Math.max(1,pend.length),'SUMMARY:Clase de inglés','DESCRIPTION:Abrí Mi agenda y entrá a English Academy.','URL:'+location.origin+location.pathname,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Tu clase de inglés','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');}
function enRecordarOk(){var v=document.getElementById('en-hora').value;if(!v){showToast('Elegí una hora');return;}if(!enL().cfg.dias.length){showToast('Primero elegí tus días de estudio');return;}enL().cfg.hora=v;enGuardar();
  var u=URL.createObjectURL(new Blob([enRecIcs()],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download='clase-de-ingles.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},60000);plCerrar();if(aSection==='ingles')rIngles();}
