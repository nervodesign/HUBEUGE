// ═══ ENGLISH ACADEMY · el camino de la unidad y los videos de gramática ═══
// Un video de YouTube por tema: [id, minutos, canal]. Solo se conecta con YouTube al tocar play.
var EN_VID={
  'sentence-structure':['OserH3YLBgg',8,'English Evolution'],articles:['RDkx4J__-QY',7,'Ellii'],'verb-to-be':['5kjCcBsBzUs',3,'Acquire English'],'word-order':['LWigoLHN9WU',12,'Learn English with Rebecca'],'it-there':['hrXZ6nVcfWo',9,'Simple English Videos'],
  'present-simple':['nvVdIJ0las0',5,'Ellii'],frequency:['p8I5zw2Rels',6,'Ellii'],'present-continuous':['AKzG_ZS-Ydg',5,'Ellii'],'present-questions':['YIkewDhlSwQ',5,'Ellii'],'present-contrast':['4_tLjSQtthw',8,'Ellii'],
  'past-simple':['MI3S3kdkofo',6,'Ellii'],'past-verbs-ed':['u30HSIUjjWU',9,'Learning English with Flor'],'past-cont':['RlEF3-onNWU',7,'Ellii'],'past-questions':['nrjfZmccwAM',11,'Sparkle English'],'past-narrative':['8mF2PCVt-rE',5,'photocopiables'],
  'present-perfect':['553eeL1Dvho',6,'Ellii'],'perfect-adverbs':['8_nhtAwI0dA',6,'BBC Learning English'],'perfect-vs-past':['Fvws1GraBtk',9,'Ellii'],'since-for':['kt60HOGXvaY',6,'Oxford English Now'],'month1-review':['FGQPFqqduec',6,'BBC Learning English']};
function enVidDe(t){return Object.prototype.hasOwnProperty.call(EN_VID,t)&&enC.grammar[t]?EN_VID[t]:null;}
function enVidVisto(t){return (enL().gram[t]||{}).vid;}
function enVidFoto(v){return '<img src="https://i.ytimg.com/vi/'+v[0]+'/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility=\'hidden\'"><i>'+plIc('play',14)+'</i>';}
// El reproductor: la foto pasa a ser el video en el mismo lugar.
function enVidHTML(t,tit){var v=enVidDe(t);return v?'<div class="en-vid"><button type="button" class="im" aria-label="Ver el video: '+enE(enTema(t))+'" onclick="enVidPlay(this,\''+t+'\')">'+enVidFoto(v)+'</button><small>'+(tit||'Miralo primero')+', '+v[1]+' min. De '+enE(v[2])+'. <a href="https://www.youtube.com/watch?v='+v[0]+'" target="_blank" rel="noopener">Abrir en YouTube</a></small></div>':'';}
function enVidPlay(b,t){var v=enVidDe(t);if(!v)return;enCallar();var d=document.createElement('div');d.className='im';d.innerHTML='<iframe title="Video: '+enE(enTema(t))+'" src="https://www.youtube-nocookie.com/embed/'+v[0]+'?autoplay=1&playsinline=1&rel=0&cc_load_policy=1&cc_lang_pref=en&hl=es" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';b.replaceWith(d);var g=enL().gram;(g[t]||(g[t]={})).vid=enHoy();enGuardar();}
// Tres preguntas de lo que ya trae el tema, una de cada tipo. Primero las que costaron o no se hicieron.
function enVidQ(t){var a=enUOrdEj(enC.grammar[t].exercises||[]),o=[];['multiple_choice','sentence_order','error_correction'].forEach(function(k){var e=a.find(function(x){return x.type===k;});if(e)o.push(e);});return o.concat(a.filter(function(x){return o.indexOf(x)<0;})).slice(0,3);}
function enVideoVer(t){enCargar().then(function(){if(!enVidDe(t))return;var n=enVidQ(t).length;enK=null;
  enCapa('Video',(enVidHTML(t,'Con subtítulos en inglés')?'<div class="en-paso"><h2 class="g">'+enE(enTema(t))+'</h2>'+enVidHTML(t,'Con subtítulos en inglés')+'<button class="pl-link iz" onclick="enTemaVer(\''+t+'\')">Leer la explicación del tema</button></div>':''),n?enBtnA(n===1?'Responder 1 pregunta':'Responder '+n+' preguntas',"enVidPreg('"+t+"')"):enBtnA('Listo','enSalir()'));});}
function enVidPreg(t){enTandaSuelta('Después del video',enVidQ(t),{tema:t,hab:'grammar',titFin:'Video y preguntas, listo'});}

// ── el camino: una parada por clase ──
function enCuando(L,c,f){if(c.fin)return 'Hecha';var h=enHoy(),d=f?Math.round((calParse(f)-calParse(h))/864e5):-1,x=!f?'':d===0?'Hoy':d===1?'Mañana':d>1&&d<7?PL_DIAS[(calParse(f).getDay()+6)%7]:enFecha(f);return (x?x+', ':'')+L.minutes+' min'+(c.paso?', empezada':'');}
var enCaW=0;
function enCamino(U,sig){
  var l=enL(),plan=enPlan(),r=document.getElementById('en-root'),W=Math.max(300,(r&&r.clientWidth||innerWidth)-(innerWidth>768?0:36)),n=U.cl.length,ce=W<620||n>7,y=44,P=[],XS=[50,116,68,126,62];enCaW=ce?1:2;
  U.cl.forEach(function(L,i){var s=L===sig;if(ce){if(i)y+=s||U.cl[i-1]===sig?116:96;P.push([XS[i%5],y]);}else P.push([W*(i+.5)/n,i%2?92:52]);});
  var cu=function(a){return a.map(function(p,i){if(!i)return 'M'+p;var q=a[i-1],m=ce?(q[1]+p[1])/2:(q[0]+p[0])/2;return ce?'C'+q[0]+','+m+' '+p[0]+','+m+' '+p:'C'+m+','+q[1]+' '+m+','+p[1]+' '+p;}).join(' ');},he=0;while(he<n&&(l.cl[U.cl[he].id]||{}).fin)he++;
  return '<div class="en-cam'+(ce?'':' ho')+'" style="height:'+(ce?y+52:238)+'px"><svg aria-hidden="true"><path class="p" d="'+cu(P)+'"/>'+(he?'<path class="h" pathLength="1" d="'+cu(P.slice(0,Math.min(n,he+1)))+'"/>':'')+'</svg>'+U.cl.map(function(L,i){
    var c=l.cl[L.id]||{},s=L===sig,R=s?36:30,p=P[i],w=Math.min(176,W/n-10);
    return '<button type="button" class="en-par'+(c.fin?' ya':s?' va':'')+'" style="'+(ce?'left:'+(p[0]-R)+'px;top:'+(p[1]-R)+'px;width:'+(W-p[0]+R)+'px':'left:'+(p[0]-w/2)+'px;top:'+(p[1]-R)+'px;width:'+w+'px')+'" onclick="enAbrirClase(\''+enE(L.id)+'\')"><span class="f">'+enTapa(L,'min')+(c.fin?'<u>'+plIc('chk',12)+'</u>':'')+'</span><span class="t"><b lang="en">'+enE(L.title)+'</b><small>'+enCuando(L,c,plan[L.id])+'</small>'+(s?'<span class="go">'+(c.paso?'Seguir':'Empezar')+'</span>':'')+'</span></button>';}).join('')+'</div>';}
// Arriba de la unidad: el video del tema que toca y el camino.
function enUArriba(U,sig){var t=sig?(sig.topics||[]).find(enVidDe):U.nue.find(function(x){return enVidDe(x)&&!enVidVisto(x);}),v=t&&enVidDe(t);
  return (v?'<button type="button" class="en-vfi" onclick="enVideoVer(\''+t+'\')"><span class="im">'+enVidFoto(v)+'</span><span><small class="k">'+(enVidVisto(t)?'Ya lo viste':'Mirá esto primero')+'</small><b>'+enE(enTema(t))+'</b><small>'+v[1]+' min y '+enVidQ(t).length+' preguntas</small></span></button>':'')+enCamino(U,sig);}
// Empezar la unidad de cero: olvida clases, ejercicios, palabras, errores, juegos y evaluación de esa unidad.
// Quedan los apuntes y las palabras favoritas. Lo anterior se guarda en este dispositivo para poder volver.
function enCeroPedir(){var U=enUnidad(en_uni);plAbrir('<h2 class="g">Empezar de cero</h2><p class="pl-p">Las '+U.cl.length+' clases de esta unidad vuelven a quedar sin hacer, junto con sus ejercicios, palabras, errores y juegos. Tus apuntes quedan. Las otras unidades no cambian.</p>',enBtnA('Empezar de cero',"plCerrar();enCero('"+enE(en_uni)+"')")+enBtnA('Cancelar','plCerrar()',1));}
function enCero(k){var U=enUnidad(k),l=enL(),fav={},x=[],su=function(t,id){var o=enC[t][id];if(o)x.push([t,o]);};if(!U.cl.length)return false;
  localStorage.setItem('hub_en_antes',JSON.stringify({f:enHoy(),u:k,t:JSON.stringify(l)}));
  U.cl.forEach(function(L){su('lesson',L.id);enJuegosDe(L.id).forEach(function(g){su('games',g.id);});});U.nue.forEach(function(t){su('grammar',t);});U.ess.concat(U.ext).forEach(function(v){if((l.voc[v]||{}).fav)fav[v]={n:0,fav:1};su('vocabulary',v);});if(U.s)enJuegosSem(U.s).forEach(function(g){su('games',g.id);});if(U.ev)su('assessments',U.ev.id);
  enMuestraOlvidar(x);Object.assign(l.voc,fav);
  // lo hecho con versiones anteriores de esas clases también
  ['ej','jue','txt','prod','corr'].forEach(function(q){Object.keys(l[q]||{}).forEach(function(i){if(U.ids.some(function(c){return i===c||i.indexOf(c+'-')===0;}))delete l[q][i];});});
 l.err=l.err.filter(function(e){return e.o==='importado'||(U.ids.indexOf(e.cl)<0&&U.nue.indexOf(e.g)<0);});
  if(!Object.keys(l.cl).some(function(i){return l.cl[i].fin;})){l.xp={};l.seg={};}
  l.cfg.base={id:U.cl[0].id,f:enHoy()};localStorage.removeItem('hub_en_abierta');enGuardar();if(aSection==='ingles')rIngles();showUndoToast('Unidad en cero',enCeroVolver);return true;}
function enCeroVolver(){var a=JSON.parse(localStorage.getItem('hub_en_antes')||'null');if(!a)return;localStorage.setItem('hub_en',a.t);enL();enGuardar();localStorage.removeItem('hub_en_antes');if(aSection==='ingles')rIngles();showToast('Listo, volvió tu avance');}
addEventListener('resize',function(){if(aSection!=='ingles'||!en_uni||en_utab!=='uni'||!enCaW||!document.querySelector('.en-cam'))return;clearTimeout(enCamino.t);enCamino.t=setTimeout(function(){if(aSection==='ingles'&&en_uni&&en_utab==='uni')rIngles();},200);});
