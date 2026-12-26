// ═══ ENGLISH ACADEMY · juegos (Play & Learn) ═══
// Un juego es una tanda de ejercicios con otra presentación: usa el mismo motor, las mismas correcciones y los mismos repasos.
// Se importan con kind "games" y van dentro de una clase (lesson) o de una semana (week). También se arman solos con las bibliotecas.
// t: tipos de ejercicio que toma de la biblioteca cuando el juego usa "source".
var EN_JUE={
  sentence_builder:{n:'Sentence Builder',d:'Armá la oración, palabra por palabra.',t:['sentence_order'],i:'<path d="M4 7h6v4H4zM12 7h8v4h-8zM4 14h9v4H4zM15 14h5v4h-5z"/>'},
  error_detective:{n:'Error Detective',d:'Encontrá qué está mal y corregilo.',t:['spot_error','error_correction'],i:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M9 9l4 4M13 9l-4 4"/>'},
  tense_challenge:{n:'Tense Challenge',d:'Elegí el tiempo verbal que pide cada situación.',t:['choose_tense','verb_conjugation','fill_blank','multiple_choice'],i:'<path d="M3 12h18M18 9l3 3-3 3"/><circle cx="8" cy="12" r="2"/><path d="M13 9v6"/>'},
  memory_match:{n:'Memory Match',d:'Encontrá los pares.',t:['memory','match_pairs'],i:'<rect x="4" y="5" width="9" height="12" rx="2"/><path d="M16 8l3 .8-2.6 10.4-7-1.700"/>'},
  word_challenge:{n:'Word Challenge',d:'Descubrí la palabra con las pistas.',t:['word_guess'],i:'<rect x="3" y="9" width="5" height="6" rx="1"/><rect x="9.500" y="9" width="5" height="6" rx="1"/><path d="M16 15h5"/>'},
  verb_master:{n:'Verb Master',d:'Infinitivo, pasado y participio.',t:['verb_conjugation','classify'],i:'<path d="M4 18l4-12 4 12M5.500 14h5M15 6v12M15 6h5M15 12h4M15 18h5"/>'},
  listen_guess:{n:'Listen & Guess',d:'Escuchá y descubrí qué dice.',t:['dictation'],i:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="1.500"/><rect x="17" y="13" width="4" height="7" rx="1.500"/>'},
  american_british:{n:'American vs. British',d:'Lo mismo, dicho de cada lado del océano.',t:[],i:'<path d="M4 5h7v8H7l-3 3zM20 9h-6v7h3l3 3z"/>'},
  conversation:{n:'Conversation Simulator',d:'Elegí cómo seguir la charla.',t:['conversation'],i:'<path d="M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5"/>'},
  meeting:{n:'Meeting Simulator',d:'Una reunión de trabajo, con preguntas que no esperabas.',t:['conversation'],i:'<rect x="4" y="10" width="16" height="6" rx="2"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="6" r="2"/><path d="M7 16v4M17 16v4"/>'},
  beat_mistakes:{n:'Beat Your Mistakes',d:'Tus errores reales, convertidos en desafío.',t:[],i:'<path d="M12 3l2.500 5.500 6 .7-4.400 4 1.200 5.800L12 16l-5.300 3 1.200-5.800-4.400-4 6-.7z"/>'},
  mixed:{n:'Repaso integrador',d:'Un poco de todo lo que viste.',t:null,i:'<path d="M4 7h4l8 10h4M4 17h4l2-2.500M14 9.500L16 7h4M18 5l2 2-2 2M18 15l2 2-2 2"/>'}};
var EN_NIV={1:'Inicial',2:'Intermedio',3:'Desafiante'},EN_CAL={best:'Muy natural',ok:'Se entiende, y hay una opción mejor',off:'Acá no encaja'},EN_REG={formal:'Formal',informal:'Informal',professional:'Profesional',neutral:'Neutro'};
function enJIc(k,z){return '<svg width="'+(z||24)+'" height="'+(z||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(EN_JUE[k]||EN_JUE.mixed).i+'</svg>';}
// Imagen importada: dibujo SVG o foto incluida en el archivo. Va siempre en <img>: ahí un SVG no puede ejecutar nada ni salir a internet.
var EN_IMG=/^(<svg[\s>][\s\S]*<\/svg>|data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+)$/;
function enImg(t,alt){return EN_IMG.test(String(t).trim())?'<img alt="'+enE(alt||'')+'" src="'+(t.trim()[0]==='<'?'data:image/svg+xml,'+encodeURIComponent(t.trim()):enE(t.trim()))+'">':enE(t);}

// ── tipos de ejercicio propios de los juegos (sirven también en clases, temas y evaluaciones) ──
Object.assign(EN_EJ,{spot_error:'Tocá lo que está mal',memory:'Encontrá los pares',word_guess:'Descubrí la palabra',classify:'Ubicá cada tarjeta en su grupo',conversation:'Elegí cómo seguir'});
var EN_T={
  spot_error:{sinQ:1,
    ver:function(e,r){var s=enX.sel||{},w=e.question.split(/\s+/),d=enDonde(e);return '<div class="en-pal en-ora" role="group" aria-label="Oración">'+w.map(function(x,i){var es=i>=d[0]&&i<d[1];return '<button lang="en" '+(r?'disabled ':'')+'aria-pressed="'+(s.w===i)+'" class="'+(r?(es?'ok':s.w===i?'mal':''):s.w===i?'on':'')+'" onclick="enSpot('+i+')">'+enE(x)+'</button>';}).join('')+'</div>'+
      (s.w==null&&!r?'<p class="en-pista">Tocá la palabra que está mal.</p>':s.w==null?'':'<p class="en-rot">¿Cómo tendría que ir?</p>'+(e.options?'<div class="en-ops">'+enMezcla(e.options,e.id).map(function(o){var bien=e.answer.some(function(a){return enNorm(a)===enNorm(o);});return '<button lang="en" '+(r?'disabled ':'')+'aria-pressed="'+(s.t===o)+'" class="'+(r?(bien?'ok':s.t===o?'mal':''):s.t===o?'on':'')+'" onclick="enSpotOp('+e.options.indexOf(o)+')"><span>'+enE(o)+'</span></button>';}).join('')+'</div>':
        '<input class="en-in" id="en-in" lang="en" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" aria-label="Tu corrección" placeholder="Tu corrección" '+(r?'disabled ':'')+'value="'+enE(s.t||'')+'" oninput="enX.sel.t=this.value;enBtn()" onkeydown="if(event.key===\'Enter\')enComprobar()">'));},
    listo:function(e,s){return s&&s.w!=null&&!!String(s.t||'').trim();},
    ok:function(e,s){var d=enDonde(e);return s.w>=d[0]&&s.w<d[1]&&e.answer.some(function(a){return enNorm(a)===enNorm(s.t);});},
    texto:function(e){return e.question;},sol:function(e){return enE(enArreglada(e));},
    porque:function(e,s){var d=enDonde(e);if(!s||s.w==null)return '';if(e.wrong)for(var k in e.wrong)if(enNorm(k)===enNorm(s.t))return enMd(e.wrong[k]);return s.w>=d[0]&&s.w<d[1]?'Encontraste el lugar justo. Falta ajustar la corrección.':'Esa parte está bien. Mirá <strong lang="en">'+enE(e.error)+'</strong>.';}},
  word_guess:{
    ver:function(e,r){var a=e.answer[0],m=e.letters||'',p=enX.pista||0,li=[].map.call(a,function(c,i){return i;}).filter(function(i){return /[a-z]/i.test(a[i])&&(m[i]||'_')==='_';}),ab=enMezcla(li,e.id).slice(0,p);
      return '<div class="en-let" role="img" aria-label="Palabra de '+a.length+' letras">'+[].map.call(a,function(c,i){var v=r||li.indexOf(i)<0||ab.indexOf(i)>=0;return c===' '?'<i class="es"></i>':'<i class="'+(v?'v':'')+'">'+(v?enE(c):'')+'</i>';}).join('')+'</div>'+
        '<input class="en-in" id="en-in" lang="en" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" aria-label="La palabra" placeholder="La palabra" '+(r?'disabled ':'')+'value="'+enE(enX.sel||'')+'" oninput="enX.sel=this.value;enBtn()" onkeydown="if(event.key===\'Enter\')enComprobar()">'+
        (r||p>=li.length-1?'':'<button class="pl-link iz" onclick="enX.pista=(enX.pista||0)+1;enPintaEj()">Mostrame una letra</button>');},
    listo:function(e,s){return !!String(s||'').trim();},ok:function(e,s){return e.answer.some(function(a){return enNorm(a)===enNorm(s||'');});},texto:function(){return String(enX.sel||'').trim();},sol:function(e){return enE(e.answer[0]);},
    porque:function(e,s){if(e.wrong)for(var k in e.wrong)if(enNorm(k)===enNorm(s))return enMd(e.wrong[k]);return 'La palabra que buscábamos es otra.';}},
  classify:{
    ver:function(e,r){var s=enX.sel||(enX.sel={de:-1,u:{}}),or=enMezcla(e.cards.map(function(x,i){return i;}),e.id),b=function(k){return '<button data-ar="c'+k+'" lang="en" '+(r?'disabled ':'')+'aria-pressed="'+(s.de===k)+'" class="'+(s.de===k?'on ':'')+(r?(e.cards[k][1]===s.u[k]?'ok':'mal'):'')+'" onclick="event.stopPropagation();enClas('+k+')">'+enE(e.cards[k][0])+(r&&e.cards[k][1]!==s.u[k]?'<small>'+enE(e.groups[e.cards[k][1]])+'</small>':'')+'</button>';};
      var q=or.filter(function(k){return !(k in s.u);});return (q.length?'<div class="en-pal" data-zo="q">'+q.map(b).join('')+'</div>':'')+(r?'':'<p class="en-pista">Tocá una tarjeta y después su grupo, o arrastrala.</p>')+'<div class="en-gru n'+e.groups.length+'">'+e.groups.map(function(g,i){return '<div data-zo="g'+i+'" '+(r?'':'role="button" tabindex="0" onkeydown="if(event.key===\'Enter\')enClasA('+i+')" onclick="enClasA('+i+')"')+'><b>'+enE(g)+'</b><div>'+or.filter(function(k){return s.u[k]===i;}).map(b).join('')+'</div></div>';}).join('')+'</div>';},
    listo:function(e,s){return s&&Object.keys(s.u).length===e.cards.length;},ok:function(e,s){return e.cards.every(function(c,i){return s.u[i]===c[1];});},texto:function(){return '';},
    sol:function(e){return e.groups.map(function(g,i){return '<b>'+enE(g)+':</b> '+e.cards.filter(function(c){return c[1]===i;}).map(function(c){return enE(c[0]);}).join(', ');}).join('<br>');},porque:function(e,s){var n=e.cards.filter(function(c,i){return s.u&&s.u[i]===c[1];}).length;return 'Ubicaste bien '+n+' de '+e.cards.length+'. Las otras muestran su grupo.';}},
  memory:{libre:1,sinPie:1,
    ver:function(e,r){var s=enX.sel||(enX.sel={ab:[],ya:{},mov:0}),or=enMezcla(e.pairs.reduce(function(a,p,i){a.push([i,0],[i,1]);return a;},[]),e.id+(enX.sem||''));
      return '<p class="en-pista" role="status">'+(r?'Lo resolviste en '+s.mov+' movimientos.':s.msg||(s.mov?s.mov+(s.mov===1?' movimiento':' movimientos'):'Tocá dos tarjetas para ver si son pareja.'))+'</p><div class="en-mem">'+or.map(function(c){var k=c[0]*2+c[1],v=r||s.ya[c[0]]||s.ab.indexOf(k)>=0,x=e.pairs[c[0]][c[1]],im=EN_IMG.test(x);return '<button '+(r||s.ya[c[0]]?'disabled ':'')+'class="'+(v?'v':'')+(s.ya[c[0]]?' ya':'')+'" aria-label="'+(v?(im?'Imagen':enE(x)):'Tarjeta tapada')+'" onclick="enMem('+k+')">'+(v?(im?enImg(x):'<span'+(c[1]?'':' lang="en"')+'>'+enE(x)+'</span>'):'')+'</button>';}).join('')+'</div>'+
        (r?'<div class="en-ejs">'+e.pairs.map(function(p){var im=EN_IMG.test(p[1]);return '<div>'+(EN_IMG.test(p[0])?enImg(p[0]):enBotonVoz(p[0],''))+'<span><b lang="en">'+(EN_IMG.test(p[0])?'':enE(p[0]))+'</b><small>'+(im?enImg(p[1],p[0]):enE(p[1]))+(p[2]?'<br>'+enMd(p[2]):'')+'</small></span></div>';}).join('')+'</div>':'');},
    listo:function(){return true;},ok:function(){return true;},texto:function(){return '';},sol:function(){return '';},porque:function(){return '';}},
  conversation:{sinQ:1,sinPie:1,
    ver:function(e,r){var s=enX.sel||(enX.sel={k:0,log:[],no:[],pts:0,max:0}),p=e.steps[s.k],h='<div class="en-chat">'+s.log.map(function(m){return '<div class="'+(m.yo?'yo':'')+'">'+(m.yo?'':'<small>'+enE(m.q)+'</small>')+'<p lang="en">'+enE(m.t)+'</p>'+(m.es?'<small>'+enE(m.es)+'</small>':'')+'</div>';}).join('');
      if(r)return h+'</div>';if(!s.fb)h+='<div><small>'+enE(p.who)+'</small><p lang="en">'+enE(p.says)+'</p>'+(s.tr&&p.es?'<small>'+enE(p.es)+'</small>':'')+'</div>';h+='</div>';
      if(s.fb){var c=s.fb,ot=p.choices.filter(function(x){return x!==c;});return h+'<div class="en-dev '+(c.quality==='off'?'mal':'ok')+'" role="status"><b>'+EN_CAL[c.quality]+(c.register?'<span class="en-mu">'+EN_REG[c.register]+'</span>':'')+'</b><p>'+enMd(c.why)+'</p>'+(ot.length&&c.quality!=='off'?'<details><summary>Ver las otras opciones</summary>'+ot.map(function(x){return '<p><strong lang="en">'+enE(x.text)+'</strong><br><small>'+EN_CAL[x.quality]+(x.register?' · '+EN_REG[x.register]:'')+'</small><br>'+enMd(x.why)+'</p>';}).join('')+'</details>':'')+'<button class="pl-btn" onclick="enConvSig()">'+(c.quality==='off'&&!c.next?'Elegir otra':'Seguir la charla')+'</button></div>';}
      return h+'<div class="en-botones">'+enBotonVoz(p.says,'Escuchar')+(p.es&&!s.tr?'<button class="pl-link" onclick="enX.sel.tr=1;enPintaEj()">Ver traducción</button>':'')+'</div><p class="en-rot">'+(p.choices&&p.choices.length?'¿Qué respondés?':'')+'</p>'+
        (p.choices&&p.choices.length?'<div class="en-ops">'+enMezcla(p.choices.map(function(x,i){return i;}),e.id+s.k).map(function(i){var x=p.choices[i],n=s.no.indexOf(i)>=0;return '<button lang="en" '+(n?'disabled class="mal" ':'')+'onclick="enConv('+i+')"><span>'+enE(x.text)+(s.tr&&x.es?'<small lang="es">'+enE(x.es)+'</small>':'')+'</span></button>';}).join('')+'</div>':'<button class="pl-btn" onclick="enConvFin()">Terminar la charla</button>');},
    listo:function(){return true;},ok:function(e,s){return !!s&&!s.mal;},texto:function(){return '';},porque:function(){return 'En algún momento elegiste una frase que no encajaba. Ya viste por qué, y otra vuelta ayuda a fijarla.';},
    sol:function(e){return e.steps.map(function(p){var b=(p.choices||[]).find(function(c){return c.quality==='best';});return '<b>'+enE(p.who)+':</b> '+enE(p.says)+(b?'<br><b>Vos:</b> '+enE(b.text):'');}).join('<br>');}}};
var EN_TIEMPOJ={memory:60,conversation:60,writing:120,speaking:60};
// Dónde está el error dentro de la oración: [desde, hasta) en palabras.
function enDonde(e){var w=e.question.split(/\s+/).map(enNorm),b=enNorm(e.error).split(' '),x=String(e.error).trim().split(/\s+/).map(enNorm);for(var i=0;i+x.length<=w.length;i++)if(x.every(function(z,j){return z===w[i+j];}))return [i,i+x.length];return [-1,-1];}
function enArreglada(e){var w=e.question.split(/\s+/),d=enDonde(e),fin=(w[d[1]-1]||'').match(/[.,!?;:]*$/)[0],a=e.answer[0];if(!d[0])a=a.charAt(0).toUpperCase()+a.slice(1);return w.slice(0,d[0]).concat(/[.,!?;:]$/.test(a)?a:a+fin,w.slice(d[1])).join(' ');}
function enSpot(i){var s=enX.sel||(enX.sel={});s.w=i;enSon('toque');enPintaEj();var t=document.getElementById('en-in');if(t)t.focus();}
function enSpotOp(i){enX.sel.t=enEj().options[i];enComprobar();}
function enClas(k){var s=enX.sel;s.de=s.de===k?-1:k;enPintaEj();}
function enClasA(g,k){var s=enX.sel;if(k==null)k=s.de;if(enX.r||k<0)return;s.u[k]=g;s.de=-1;enSon('toque');enPintaEj();}
function enMem(k){var s=enX.sel,e=enEj(),i=k>>1;if(enX.r||s.ya[i])return;if(s.ab.length>1)s.ab=[];if(s.ab.indexOf(k)>=0)return;s.msg='';s.ab.push(k);
  if(s.ab.length===2){s.mov++;var a=s.ab[0]>>1,p=e.pairs[i];if(a===i){s.ya[i]=1;enSon('par',Object.keys(s.ya).length-1);s.ab=[];s.msg=EN_IMG.test(p[0]+'')||EN_IMG.test(p[1]+'')?'¡Pareja!':p[0]+' = '+p[1];}else{s.msg='No son pareja. Recordá dónde están.';enSon('toque');}}else enSon('toque');
  var f=Object.keys(s.ya).length===e.pairs.length;enPintaEj();if(f){var x=enX;setTimeout(function(){if(enX===x&&enEj()===e&&!enX.r)enComprobar();},500);}}
function enConv(i){var s=enX.sel,p=enEj().steps[s.k],c=p.choices[i];s.fb=c;if(!s.no.length){s.max+=2;s.pts+={best:2,ok:1,off:0}[c.quality];}if(c.quality==='off'){s.mal=1;s.no.push(i);}enSon(c.quality==='off'?'casi':c.quality==='ok'?'paso':'bien');
  s.log.push({q:p.who,t:p.says,es:p.es},{yo:1,t:c.text,es:c.es});if(c.quality==='off'&&!c.next)s.vuelve=2;enPintaEj();}
function enConvSig(){var s=enX.sel,e=enEj(),c=s.fb,n;s.fb=null;if(s.vuelve){s.log.splice(-2);s.vuelve=0;enPintaEj();return;}s.no=[];s.tr=0;n=c.next?(c.next==='end'?-1:e.steps.findIndex(function(x){return x.id===c.next;})):s.k+1;if(n<0||n>=e.steps.length||s.log.length>80){enComprobar();return;}s.k=n;enPintaEj();enBajo();}
function enConvFin(){var s=enX.sel,p=enEj().steps[s.k];s.log.push({q:p.who,t:p.says,es:p.es});enComprobar();}
function enBajo(){var o=document.querySelector('.en-chat>div:last-child');if(o)o.scrollIntoView({block:'nearest',behavior:'smooth'});}

// ── arrastrar (mouse, dedo o lápiz). Siempre hay una alternativa con toques. ──
(function(){var a=null;
  document.addEventListener('pointerdown',function(ev){var b=ev.target.closest&&ev.target.closest('#en-capa [data-ar]:not(:disabled)');if(!b||ev.button||!enX)return;a={b:b,k:b.dataset.ar,x:ev.clientX,y:ev.clientY,id:ev.pointerId};});
  document.addEventListener('pointermove',function(ev){if(!a||ev.pointerId!==a.id)return;if(!a.f){if(Math.hypot(ev.clientX-a.x,ev.clientY-a.y)<8)return;var r=a.b.getBoundingClientRect();a.f=a.b.cloneNode(true);a.f.className+=' en-vuela';a.f.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';document.querySelector('#en-capa .en-cu').appendChild(a.f);a.b.style.opacity=.3;}
    ev.preventDefault();a.f.style.transform='translate('+(ev.clientX-a.x)+'px,'+(ev.clientY-a.y)+'px)';var z=enZona(ev);document.querySelectorAll('#en-capa .en-aca').forEach(function(q){if(q!==z)q.classList.remove('en-aca');});if(z)z.classList.add('en-aca');},{passive:false});
  function enZona(ev){a.f.style.display='none';var z=document.elementFromPoint(ev.clientX,ev.clientY);a.f.style.display='';return z&&z.closest?z.closest('#en-capa [data-zo]'):null;}
  function fin(ev){if(!a||ev.pointerId!==a.id)return;var x=a;if(!x.f){a=null;return;}var z=ev.type==='pointerup'?enZona(ev):null;a=null;x.f.remove();x.b.style.opacity='';
    // el toque que sigue a un arrastre no cuenta como clic
    var q=function(e){e.stopPropagation();e.preventDefault();};window.addEventListener('click',q,true);setTimeout(function(){window.removeEventListener('click',q,true);},60);
    if(enX&&!enX.r&&z)enSoltar(x.k,z,ev);else if(enX)enPintaEj();}
  document.addEventListener('pointerup',fin);document.addEventListener('pointercancel',fin);})();
function enSoltar(k,z,ev){var e=enEj(),n=+k.slice(1),d=z.dataset.zo;
  if(e.type==='classify'){if(d==='q'){delete enX.sel.u[n];enX.sel.de=-1;enPintaEj();}else enClasA(+d.slice(1),n);return;}
  if(e.type==='sentence_order'){var s=(enX.sel||[]).filter(function(x){return x!==n;});if(d==='arm'){var hs=[].filter.call(z.querySelectorAll('[data-ar]'),function(b){return b.dataset.ar!==k;}),i=hs.findIndex(function(b){var r=b.getBoundingClientRect();return ev.clientY<r.top-4||(ev.clientY<=r.bottom+4&&ev.clientX<r.left+r.width/2);});s.splice(i<0?s.length:i,0,n);}enX.sel=s;enSon('toque');enPintaEj();}}

// ── armar la tanda de un juego ──
function enDue(id){var x=enL().ej[id];return x&&x.p&&x.p<=enHoy()?0:x&&x.o===0?1:!x?2:3;}
function enPrecision(t){var x=enPorTema()[t];return x&&x.n>=4?x.i/x.n:null;}
// Elige qué entra: primero lo que toca repasar y lo que falló; después lo nuevo. La dificultad sube solo con buenos resultados.
function enElegirItems(a,max,tema){if(a.length<=max)return a;var p=tema?enPrecision(tema):null,niv=p==null?0:p>=0.85?3:p>=0.6?2:1;
  return enMezcla(a,enHoy()+(tema||'')).map(function(e){return [enDue(e.id)*10+(niv&&e.level?Math.abs(e.level-niv):0),e];}).sort(function(x,y){return x[0]-y[0];}).slice(0,max).map(function(x){return x[1];}).sort(function(x,y){return (x.level||2)-(y.level||2);});}
function enJuegoArmar(g){
  var J=EN_JUE[g.game],s=g.source||{},max=s.max||8,b=[],temas=g.topics||[],l=enL(),pon=function(e,o){if(!b.some(function(x){return x.id===e.id;}))b.push(Object.assign({},o||{},e));};
  var va=function(e){return e&&(!J.t||!J.t.length||J.t.indexOf(e.type)>=0);};
  (s.exercises||[]).forEach(function(i){if(enC.ej[i])pon(enC.ej[i]);});
  (s.lessons||[]).forEach(function(i){var L=enClase(i);if(L)(L.exercises||[]).concat(L.quiz||[]).filter(va).forEach(function(e){pon(e,{topic:(L.topics||[])[0]});});});
  (s.grammar||[]).forEach(function(i){var t=enC.grammar[i];if(!t)return;(t.exercises||[]).filter(va).forEach(function(e){pon(e,{topic:i});});
    if(g.game==='sentence_builder'||g.game==='mixed')(t.examples||[]).forEach(function(x,k){var o=enDeEjemplo(x,'ora-'+i+'-'+k,i);if(o)pon(o);});});
  var ws=(s.vocabulary||[]).map(function(i){return enC.vocabulary[i];}).filter(Boolean).concat((s.categories||[]).length?enVocLista().filter(function(w){return (w.categories||[]).some(function(c){return s.categories.indexOf(c)>=0;});}):[]).filter(function(w,i,a){return a.indexOf(w)===i;});
  if(ws.length){ws=enMezcla(ws,enHoy()).sort(function(x,y){var f=function(w){var v=l.voc[w.id];return !v?1:v.p&&v.p<=enHoy()?0:v.n>=6?3:2;};return f(x)-f(y);});
    if(g.game==='memory_match'){for(var i=0;i<ws.length&&i<max*2;i+=6){var t=ws.slice(i,i+6).filter(function(w,k,a){return a.findIndex(function(z){return z.es===w.es;})===k;});if(t.length>1)pon({id:g.id+'-mem'+i,type:'memory',pairs:t.map(function(w){return [w.en,w.image||w.es];}),_s:{vocs:t.map(function(w){return w.id;})}});}}
    else ws.slice(0,max).forEach(function(w,k){pon(g.game==='listen_guess'?{id:'voc-'+w.id,type:'dictation',answer:[w.en],why:'Escuchaste _'+w.en+'_: '+w.es+'.',es:w.es,example:[w.example,w.example_es],skill:'listening',_s:{voc:w.id}}:enDePalabra(w,k));});}
  var vs=s.verbs===true?enC.verbos:(s.verbs||[]).map(function(i){return enC.verbos.find(function(v){return v.id===i;});}).filter(Boolean);if(vs.length)enDeVerbos(vs,g,max).forEach(function(e){pon(e);});
  if(s.mistakes||g.game==='beat_mistakes')enDeErrores(temas,max).forEach(function(e){pon(e);});
  var propios=(g.items||[]).map(function(e){return Object.assign(temas[0]?{topic:temas[0]}:{},e,g.review===false?{_nr:1}:{});});
  return propios.concat(enElegirItems(b.filter(function(e){return !propios.some(function(x){return x.id===e.id;});}),Math.max(0,s.max?max:max-propios.length),temas[0]));}
function enDeEjemplo(x,id,t){var w=x[0].replace(/\*\*|_/g,'').replace(/[.!]$/,'').split(/\s+/);if(w.length<3||w.length>10)return null;return {id:id,type:'sentence_order',words:w.map(function(z,i){return i||/^I('|$)/.test(z)?z:z.charAt(0).toLowerCase()+z.slice(1);}),context:enE(x[1])===x[1]?x[1]:'',answer:[w.join(' ')],why:'Es el orden de: “'+x[1]+'”.',es:x[1],topic:t,_s:{}};}
function enDePalabra(w,k){var re=new RegExp('\\b'+w.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i'),c=k%2&&re.test(w.example);return {id:'voc-'+w.id,type:'word_guess',question:c?w.example.replace(re,'____'):w.es,context:c?w.example_es:'',answer:[w.en],letters:[].map.call(w.en,function(z,i){return i&&/[a-z]/i.test(z)?'_':z;}).join(''),why:'_'+w.en+'_ es “'+w.es+'”.',es:w.example_es,example:[w.example,w.example_es],skill:'vocabulary',_s:{voc:w.id}};}
function enDeVerbos(vs,g,max){var o=[],l=enL(),h=enHoy();vs=enMezcla(vs,h).sort(function(a,b){var f=function(v){var x=l.ver[v.id];return !x?1:x.p&&x.p<=h?0:2;};return f(a)-f(b);}).slice(0,max);
  vs.forEach(function(v,i){var f=i%2?['pp','past participle']:['past','past simple'],ej=v.examples[i%2],re=new RegExp('\\b('+v[f[0]].split(/\s*\/\s*/).join('|')+')\\b','i');
    if(i%3===2&&ej&&re.test(ej[0]))o.push({id:'vj-'+v.id+'-c',type:'fill_blank',question:ej[0].replace(re,'____')+' ('+v.en+')',answer:v[f[0]].split(/\s*\/\s*/),why:'**'+v.en+' – '+v.past+' – '+v.pp+'**. Acá va el '+f[1]+'.',es:ej[1],_s:{ver:v.id}});
    else o.push({id:'vj-'+v.id+'-'+f[0],type:'verb_conjugation',question:v.en+' → ____ ('+f[1]+')',context:'“'+v.es+'”',answer:v[f[0]].split(/\s*\/\s*/),why:'**'+v.en+' – '+v.past+' – '+v.pp+'**. '+v.group+'.',example:ej,_s:{ver:v.id}});});
  if(vs.length>2)o.push({id:g.id+'-par',type:'match_pairs',pairs:vs.slice(0,5).map(function(v){return [v.en,v.past+' – '+v.pp];}),why:'Conviene aprender las tres formas juntas.',_s:{}});
  var gr=[];vs.forEach(function(v){if(gr.indexOf(v.group)<0)gr.push(v.group);});if(gr.length>1&&vs.length>3){gr=gr.slice(0,3);o.push({id:g.id+'-cla',type:'classify',question:'¿Qué patrón sigue cada verbo?',groups:gr,cards:vs.filter(function(v){return gr.indexOf(v.group)>=0;}).slice(0,8).map(function(v){return [v.en,gr.indexOf(v.group)];}),why:'Los verbos del mismo grupo cambian de la misma manera.',_s:{}});}
  return o;}
// Tus errores: primero reconocer, después corregir, después armar. Sube cuando un error mejora de verdad.
function enDeErrores(temas,max){var h=enHoy(),a=enL().err.filter(function(e){return e.e!=='ok'&&e.m&&e.b&&(!temas.length||temas.indexOf(e.g)>=0);}).sort(function(x,y){return (x.p&&x.p>h?1:0)-(y.p&&y.p>h?1:0)||(y.c||1)-(x.c||1);}).slice(0,Math.max(3,Math.ceil(max/1.5))),o=[];
  a.forEach(function(e,i){var c={why:e.x||'Esta es la forma correcta.',topic:e.g,example:(e.ej||[])[0],_s:{err:e.id}},n=e.n||0,w=e.b.replace(/[.!]$/,'').split(/\s+/);
    if(!n)o.push(Object.assign({id:'mio-'+e.id+'-1',type:'multiple_choice',question:'¿Cuál está bien?',options:[e.b,e.m],answer:0,wrong:{1:c.why}},c));
    else if(n===1||w.length<3||w.length>10)o.push(Object.assign({id:'mio-'+e.id+'-2',type:'error_correction',question:e.m,answer:[e.b]},c));
    else o.push(Object.assign({id:'mio-'+e.id+'-3',type:'sentence_order',words:w,answer:[w.join(' ')]},c));});
  // la misma regla con otros ejemplos
  var ya={};a.forEach(function(e){if(ya[e.g]||!enC.grammar[e.g])return;ya[e.g]=1;enElegirItems((enC.grammar[e.g].exercises||[]).filter(function(x){return x.type!=='writing'&&x.type!=='speaking';}),2,e.g).forEach(function(x){o.push(Object.assign({topic:e.g},x));});});
  return o.slice(0,max);}
// Qué pasa con la biblioteca de donde salió la pregunta.
function enFuente(e,ok){var l=enL(),s=e._s;if(s.voc)l.voc[s.voc]=enSrs(l.voc[s.voc],ok?(enX.pista?1:2):0);if(s.ver)l.ver[s.ver]=enSrs(l.ver[s.ver],ok?2:0);
  if(s.vocs)s.vocs.forEach(function(v){if(!l.voc[v])l.voc[v]={n:0,p:enHoy()};});if(s.err){var x=l.err.find(function(q){return q.id===s.err;});if(x)enErrResultado(x,ok);}}

// ── qué juegos hay ──
function enJuegosDe(cl){return Object.keys(enC.games).map(function(k){return enC.games[k];}).filter(function(g){return g.lesson===cl;}).sort(enOrdJ);}
function enOrdJ(a,b){return (a.order||99)-(b.order||99)||a.id.localeCompare(b.id,'en',{numeric:true});}
function enJuegosSem(s){var a=Object.keys(enC.games).map(function(k){return enC.games[k];}).filter(function(g){return !g.lesson&&g.week===s.n;}).sort(enOrdJ),ids=s.clases.map(function(k){return k.id;}).filter(enClase);
  // sin juego importado, la semana arma su repaso con lo que ya tienen las clases
  if(!a.length&&ids.length>1)a=[{id:'auto-semana-'+s.n,game:'mixed',title:'Repaso de la semana '+s.n,source:{lessons:ids,mistakes:true,max:12},_auto:1}];return a;}
var EN_REF={sentences:['sentence_builder','error_detective'],tenses:['tense_challenge','error_detective'],verbs:['verb_master','tense_challenge'],auxiliaries:['sentence_builder','error_detective'],questions:['sentence_builder','error_detective'],modals:['error_detective','sentence_builder'],prepositions:['sentence_builder','error_detective']};
// Refuerzo a medida: solo si hay con qué, según tus resultados.
function enRefuerzos(){var o=[],t=enPorTema(),l=enL(),n=l.err.filter(function(e){return e.e!=='ok'&&e.m;}).length;
  if(n)o.push({id:'auto-errores',game:'beat_mistakes',title:'Beat Your Mistakes',source:{mistakes:true,max:10},_auto:1,_por:n+(n===1?' error para superar':' errores para superar')});
  Object.keys(t).filter(function(k){return enC.grammar[k]&&enDominio(k,t)==='refuerzo';}).sort(function(a,b){return t[a].i/t[a].n-t[b].i/t[b].n;}).slice(0,3).forEach(function(k){(EN_REF[enC.grammar[k].category]||['error_detective','sentence_builder']).concat('mixed').some(function(j){var g={id:'auto-'+j+'-'+k,game:j,title:enC.grammar[k].title,topics:[k],source:{grammar:[k],mistakes:true,max:8},_auto:1,_por:'Acertás el '+Math.round(t[k].i/t[k].n*100)+'% a la primera'};if(enJuegoArmar(g).length<3)return false;o.push(g);return true;});});
  var d=Object.keys(l.voc).filter(function(v){return enC.vocabulary[v]&&l.voc[v].n<6&&(l.voc[v].f>0||l.voc[v].p<=enHoy());});if(d.length>=3)o.push({id:'auto-palabras',game:'word_challenge',title:'Palabras que se resisten',source:{vocabulary:d,max:8},_auto:1,_por:d.length+' palabras para afirmar'});
  return o;}
var enJAuto={};
function enJuegoFila(g){enJAuto[g.id]=g;var x=enL().jue[g.id];return '<button class="pl-fila en-jf" onclick="enJugar(\''+enE(g.id)+'\')"><span class="en-ji">'+enJIc(g.game,20)+'</span><span class="t"><b>'+enE(g.title)+'</b><small>'+(g._por?enE(g._por):EN_JUE[g.game].n)+(x?' · récord '+x.rec:'')+'</small></span>'+plIc('chev',16)+'</button>';}
function enJugar(id){var g=enC.games[id]||enJAuto[id];if(!g)return;enK=null;enCapa(g.title,'<div class="en-paso"><div id="en-tan"></div></div>','');enJuegoEn(g);}

// ── jugar: presentación, partida y cierre. En una clase, `nav` son los botones para seguir. ──
function enJuegoEn(g,nav){
  var J=EN_JUE[g.game],l=enL(),it=enJuegoArmar(g),d=document.getElementById('en-tan'),p=document.getElementById('en-pie'),x=l.jue[g.id];
  enJuegoEn.g=g;enJuegoEn.nav=nav||'';enJuegoEn.it=it;
  if(!it.length){d.innerHTML='<div class="pl-vacio"><h2>'+(g.game==='beat_mistakes'?'No tenés errores pendientes':'Falta el contenido de este juego')+'</h2><p>'+(g.game==='beat_mistakes'?'Cuando algo te cueste, va a aparecer acá.':'Usa temas o palabras que todavía no importaste.')+'</p></div>';p.innerHTML=nav||enBtnA('Listo','enSalir()');return;}
  var seg=g.time_limit||it.reduce(function(a,e){return a+(EN_TIEMPOJ[e.type]||25);},0);enJuegoEn.seg=seg;
  d.innerHTML='<div class="en-jin"><span class="en-ji g">'+enJIc(g.game,32)+'</span><small>'+J.n+(g.level?' · '+EN_NIV[g.level]:'')+'</small><h2 class="g">'+enE(g.title)+'</h2><p class="pl-p">'+enMd(g.instructions||J.d)+'</p><p class="en-pista">'+it.length+(it.length===1?' desafío':' desafíos')+(x?' · tu récord: '+x.rec+' puntos':'')+'</p>'+
    '<div class="en-modo" role="group" aria-label="Modo"><button class="on" aria-pressed="true" onclick="enModo(this,0)"><b>Sin tiempo</b><small>A tu ritmo</small></button><button aria-pressed="false" onclick="enModo(this,1)"><b>Con tiempo</b><small>'+enReloj(seg)+' en total</small></button></div></div>';enJuegoEn.t=0;
  p.innerHTML=(nav?enBtnA('Saltar por ahora','enIr(1)',1):'')+enBtnA('Jugar','enJuegoIr()');}
function enReloj(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function enModo(b,t){enJuegoEn.t=t;[].forEach.call(b.parentNode.children,function(q){var o=q===b;q.classList.toggle('on',o);q.setAttribute('aria-pressed',o);});}
function enJuegoIr(){enSon('paso');var g=enJuegoEn.g,s=Object.assign({first:10,retry:4,time_bonus:2},g.scoring||{});
  enEmpezarTanda({en:'en-tan',pie:'en-pie',lista:enJuegoEn.it,jue:g,pj:s,pts:0,sem:Date.now(),lim:enJuegoEn.t?enJuegoEn.seg:0,resta:enJuegoEn.seg,clase:g.lesson||'',tema:(g.topics||[])[0]||'',hab:g.game==='listen_guess'?'listening':['memory_match','word_challenge','american_british','conversation','meeting'].indexOf(g.game)>=0?'vocabulary':'grammar',alFin:enJuegoFin});enArriba();
  if(enX&&enX.lim){var x=enX,u=Date.now(),t=setInterval(function(){if(enX!==x){clearInterval(t);return;}var n=Date.now();
    // el reloj se detiene mientras leés una explicación o si salís de la app
    if(!x.r&&!(x.sel&&x.sel.fb)&&document.visibilityState==='visible')x.resta-=Math.min(2,(n-u)/1000);u=n;var o=document.getElementById('en-reloj');if(o)o.textContent=enReloj(x.resta);if(x.resta<=0){clearInterval(t);x.fuera=1;enFinTanda();}},250);}}
function enHud(){var x=enX;return '<div class="en-hud"><span class="pl-barra"><i style="width:'+Math.round((x.i+(x.r?1:0))/x.lista.length*100)+'%"></i></span><div><span>'+(x.vuelta>1?'Otra oportunidad · ':'')+(x.i+1)+' de '+x.lista.length+'</span>'+(x.lim?'<span id="en-reloj" role="timer">'+enReloj(x.resta)+'</span>':'')+'<b aria-label="Puntos">'+x.pts+' pts</b></div></div>';}
function enPuntos(e,ok,v){var x=enX,p=x.pj,n=0;if(e.type==='conversation'&&x.sel&&x.sel.max)n=Math.round((x.vuelta===1?p.first:p.retry)*x.sel.pts/x.sel.max*Math.min(3,x.sel.max/2));else if(e.type==='memory')n=x.nose?0:Math.max(p.retry,Math.round(p.first*Math.min(1,e.pairs.length*2/Math.max(1,x.sel.mov))));else if(ok)n=x.vuelta===1&&!x.pista?p.first:p.retry;if(ok&&x.lim)n+=p.time_bonus;x.pts+=n;x.gano=n;}
function enJuegoFin(res,t,x){
  var g=x.jue,l=enL(),h=enHoy(),j=l.jue[g.id]||(l.jue[g.id]={rec:0,h:[]}),an=j.rec,n=j.n||0,ho=j.h.filter(function(a){return a[0]===h;}).reduce(function(a,b){return Math.max(a,b[1]);},0),ks=Object.keys(res),dp=ks.filter(function(k){return res[k].auto&&(res[k].ok||res[k].des);}).length;
  j.t=g.title;j.n=n+1;j.rec=Math.max(an,x.pts);j.h.push([h,x.pts,t.ok,t.n,dp,x.lim?1:0]);j.h=j.h.slice(-10);var xp=enXp(Math.max(0,x.pts-ho));enTiempo();enNovedad();enGuardar();var re=n&&x.pts>an,fa=x.fuera?enJuegoEn.it.length-ks.length:0,rf=t.n&&t.ok/t.n<0.6&&g.topics&&enC.grammar[g.topics[0]]?g.topics[0]:'';
  document.getElementById('en-tan').innerHTML='<div class="en-fin"><span class="en-ji g sale">'+enJIc(g.game,32)+'</span><h2 class="g">'+(re?'Nuevo récord':fa?'Se terminó el tiempo':'Desafío completo')+'</h2><p class="en-pts"><b class="en-sube" data-n="'+x.pts+'">0</b> puntos</p>'+
    (t.n?'<div class="en-nums"><div><b>'+t.ok+' de '+t.n+'</b><small>a la primera</small></div><div><b>'+dp+' de '+t.n+'</b><small>después de practicar</small></div></div>':'')+'<p class="pl-p">'+(fa?'Te quedaron '+fa+' sin responder. Probá sin tiempo para verlos con calma.':t.n&&t.ok<t.n?'Lo que costó vuelve en tus repasos.':'')+(xp?' Sumaste '+xp+' puntos de hoy.':n?' Los puntos de hoy ya estaban sumados; tu práctica cuenta igual.':'')+(n&&!re?' Tu récord es '+j.rec+'.':'')+'</p>'+
    '<div class="en-botones">'+enBtnA('Volver a jugar','enJuegoEn(enJuegoEn.g,enJuegoEn.nav)',1)+(rf?enBtnA('Repasar la explicación',(enK?'enSalir();':'')+"enTemaVer('"+rf+"')",1):'')+'</div></div>';
  document.getElementById('en-pie').innerHTML=enJuegoEn.nav||enBtnA('Listo','enSalir()');enArriba();enContar();enSon(re?'logro':'fin');if(re||(t.n&&t.ok/t.n>=0.8))enFiesta();}

// ── puntos, objetivo del día y logros ──
function enXp(n){if(!(n>0))return 0;var l=enL(),h=enHoy();l.xp[h]=(l.xp[h]||0)+n;return n;}
// Avisa una sola vez cuando se cumple el objetivo del día o se sube de nivel.
function enNovedad(){var l=enL(),h=enHoy(),n=enNivel(enXpTot()).n,a=l.cfg.nivel||1,m=l.cfg.meta||100,t='';if(n>a){l.cfg.nivel=n;t='¡Llegaste al nivel '+n+'!';}if(l.cfg.cumple!==h&&enXpHoy()>=m){l.cfg.cumple=h;t=t||'Objetivo de hoy cumplido';}if(t)setTimeout(function(){showToast(t);enSon('logro');enFiesta(48);},900);}
function enXpHoy(){return enL().xp[enHoy()]||0;}
function enXpTot(){var x=enL().xp;return Object.keys(x).reduce(function(a,k){return a+x[k];},0);}
function enMetaHTML(){var m=enL().cfg.meta||100,x=enXpHoy();return '<button class="en-meta-d" onclick="enMetaVer()"><span><b>'+(x>=m?'Objetivo de hoy cumplido':'Objetivo de hoy')+'</b><small>'+x+' de '+m+' puntos</small></span><span class="pl-barra"><i style="width:'+Math.min(100,Math.round(x/m*100))+'%"></i></span></button>';}
function enMetaVer(){var m=enL().cfg.meta||100;plAbrir('<h2 class="g">Tu objetivo diario</h2><p class="pl-p">Los puntos miden constancia. Un tema se da por dominado solo con aciertos a la primera, en días distintos.</p><div class="pl-card">'+[[50,'Tranquilo','Un rato de repaso'],[100,'Constante','Una clase corta'],[200,'Intenso','Una clase completa con juegos']].map(function(a){return '<button class="pl-fila" aria-pressed="'+(a[0]===m)+'" onclick="enMetaPoner('+a[0]+')"><span class="pl-pto'+(a[0]===m?' on':'')+'">'+(a[0]===m?plIc('chk',14):'')+'</span><span class="t"><b>'+a[1]+'</b><small>'+a[0]+' puntos · '+a[2]+'</small></span></button>';}).join('')+'</div>');}
function enMetaPoner(n){enL().cfg.meta=n;enGuardar();plCerrar();if(aSection==='ingles')rIngles();}
// dominado: 8 ejercicios o más, 80% a la primera, nada pendiente y práctica en 2 días o más. Un juego solo no alcanza.
function enDominio(k,t){var x=(t||enPorTema())[k];if(!x)return '';if(x.n>=8&&x.i/x.n>=0.8&&!x.p&&Object.keys(x.d).length>1)return 'dominado';return x.n>=3&&x.i/x.n<0.7?'refuerzo':'practica';}
function enLogros(){var l=enL(),t=enPorTema();return enC.sem.filter(function(s){return s.clases.some(function(k){return enClase(k.id);});}).map(function(s){
  var cs=s.clases.filter(function(k){return enClase(k.id);}),he=cs.filter(function(k){return (l.cl[k.id]||{}).fin;}),q=he.map(function(k){return l.cl[k.id].q;}).filter(Boolean),ok=q.reduce(function(a,b){return a+b[0];},0),n=q.reduce(function(a,b){return a+b[1];},0),js=cs.reduce(function(a,k){return a.concat(enJuegosDe(k.id));},[]).concat(enJuegosSem(s)),te={};cs.forEach(function(k){(enClase(k.id).topics||[]).forEach(function(x){te[x]=1;});});te=Object.keys(te);
  return {s:s,l:[['Semana completa',he.length+' de '+s.clases.length+' clases',he.length===s.clases.length],['Buena precisión',n?Math.round(ok/n*100)+'% en las evaluaciones':'85% en las evaluaciones',he.length===s.clases.length&&n&&ok/n>=0.85],['Todos los juegos',js.filter(function(g){return l.jue[g.id];}).length+' de '+js.length,js.length&&js.every(function(g){return l.jue[g.id];})],['Temas dominados',te.filter(function(x){return enDominio(x,t)==='dominado';}).length+' de '+te.length,te.length&&te.every(function(x){return enDominio(x,t)==='dominado';})]]};});}
