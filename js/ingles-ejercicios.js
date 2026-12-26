// ═══ ENGLISH ACADEMY · motor de ejercicios ═══
// Un solo motor para clases, temas, repasos y evaluaciones. Formato en ENGLISH_ACADEMY_IMPORT_SCHEMA.md.
var EN_EJ={multiple_choice:'Elegí la opción correcta',choose_tense:'Elegí el tiempo verbal',fill_blank:'Completá el espacio',verb_conjugation:'Conjugá el verbo',true_false:'¿Verdadero o falso?',match_pairs:'Uní los pares',sentence_order:'Ordená la oración',error_correction:'Corregí la oración',translation:'Traducí al inglés',dictation:'Escuchá y escribí',writing:'Escribí',speaking:'Hablá'};
var enX=null; // tanda actual
var EN_OPC={multiple_choice:1,choose_tense:1,true_false:1},EN_ESC={fill_blank:1,verb_conjugation:1,error_correction:1,translation:1,dictation:1};
function enEmpezarTanda(o){enX=Object.assign({i:0,res:{},vuelta:1,sel:null,ini:Date.now()},o);enX.lista=o.lista.slice();enX.total=enX.lista.length;enPintaEj();}
function enMezcla(a,s){a=a.slice();var h=0;String(s).split('').forEach(function(c){h=(h*31+c.charCodeAt(0))>>>0;});for(var i=a.length-1;i>0;i--){h=(h*1103515245+12345)>>>0;var j=(h>>>8)%(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function enEj(){return enX.lista[enX.i];}
function enHabDe(e){return e.skill||(e.type==='dictation'?'listening':EN_HAB[e.type]?e.type:enX&&enX.hab||'grammar');}
function enHueco(e){return enE(e.question).replace(/_{2,}/g,'<span class="en-hu">&nbsp;</span>');}

function enPintaEj(){
  var d=document.getElementById(enX.en);if(!d)return;var e=enEj(),r=enX.r;if(!e){enFinTanda();return;}
  var T=EN_T[e.type],h='<div class="en-ej'+(r?'':' entra')+'">'+(enX.jue?enHud()+'<div class="pl-lt"><span>'+EN_EJ[e.type]+'</span></div>':'<div class="pl-lt"><span>'+EN_EJ[e.type]+'</span><span>'+(enX.vuelta>1?'Otra vuelta · ':'')+(enX.i+1)+' de '+enX.lista.length+'</span></div>');
  if(e.passage)h+='<details class="en-pas" open><summary>'+enE(e.passage.title)+'</summary><div lang="en">'+enParrafos(e.passage.text)+'</div></details>';
  if(e.audio)h+=enBotonVoz(e.audio.lines,'Escuchar el audio');
  if(e.context)h+='<p class="en-ctx">'+enMd(e.context)+'</p>';
  if(e.type==='dictation'||e.say)h+=enBotonVoz(e.say||e.answer[0])+(enX.jue&&!r?enVelocidad():'');
  if(e.type!=='dictation'&&e.question&&!(T&&T.sinQ))h+='<p class="en-q"'+(e.type==='translation'||e.type==='writing'||e.type==='speaking'||e.type==='classify'||/[¿¡áéíóúñ]/i.test(e.question)?'':' lang="en"')+'>'+enHueco(e)+'</p>';
  if(e.hint&&!r)h+='<p class="en-pista">'+enMd(e.hint)+'</p>';
  if(T)h+=T.ver(e,r);
  else if(EN_OPC[e.type]){var op=e.type==='true_false'?['Verdadero','Falso']:e.options,ok=e.type==='true_false'?(e.answer?0:1):e.answer,or=e.type==='true_false'?[0,1]:enMezcla(op.map(function(x,i){return i;}),e.id+enX.vuelta);
    h+='<div class="en-ops">'+or.map(function(k){return '<button '+(r?'disabled ':'')+'class="'+(r?(k===ok?'ok':k===enX.sel?'mal':''):'')+'" onclick="enElegir('+k+')"><span>'+enE(op[k])+'</span>'+(r&&k===ok?plIc('chk',18):r&&k===enX.sel?plIc('x',18):'')+'</button>';}).join('')+'</div>';}
  else if(EN_ESC[e.type]){h+='<textarea class="en-in" id="en-in" lang="en" rows="'+(e.type==='fill_blank'||e.type==='verb_conjugation'?1:2)+'" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" aria-label="Tu respuesta" placeholder="Tu respuesta" '+(r?'disabled':'')+' oninput="enX.sel=this.value;enBtn()" onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();enComprobar();}">'+enE(enX.sel||'')+'</textarea>';}
  else if(e.type==='sentence_order'){var s=enX.sel||[],w=enMezcla(e.words.map(function(x,i){return i;}),e.id);
    h+='<div class="en-arm" data-zo="arm" aria-label="Tu oración">'+(s.length?s.map(function(k,i){return '<button data-ar="p'+k+'" lang="en" '+(r?'disabled':'')+' onclick="enX.sel.splice('+i+',1);enPintaEj()">'+enE(e.words[k])+'</button>';}).join(''):'<span>Tocá las palabras en orden, o arrastralas</span>')+'</div>'+
      '<div class="en-pal" data-zo="pal">'+w.map(function(k){var u=s.indexOf(k)>=0;return '<button data-ar="p'+k+'" lang="en" '+(u||r?'disabled':'')+' onclick="(enX.sel=enX.sel||[]).push('+k+');enSon(\'toque\');enPintaEj()">'+enE(e.words[k])+'</button>';}).join('')+'</div>';}
  else if(e.type==='match_pairs'){var m=enX.sel||(enX.sel={de:-1,u:{}}),dr=enMezcla(e.pairs.map(function(x,i){return i;}),e.id+'d'),ya=Object.keys(m.u).map(function(k){return m.u[k];});
    h+='<div class="en-par"><div>'+e.pairs.map(function(p,i){var v=i in m.u;return '<button lang="en" aria-pressed="'+(m.de===i)+'" class="'+(m.de===i?'on ':'')+(r?(m.u[i]===i||e.pairs[m.u[i]][1]===p[1]?'ok':'mal'):v?'v':'')+'" '+(r?'disabled':'')+' onclick="enPar(0,'+i+')">'+(v?'<i>'+(i+1)+'</i>':'')+enE(p[0])+'</button>';}).join('')+'</div><div>'+
      dr.map(function(k){var q=Object.keys(m.u).find(function(a){return m.u[a]===k;});return '<button class="'+(q!=null?'v':'')+'" '+(r?'disabled':'')+' onclick="enPar(1,'+k+')">'+(q!=null?'<i>'+(+q+1)+'</i>':'')+enE(e.pairs[k][1])+'</button>';}).join('')+'</div></div>'+(r?'':'<p class="en-pista">Tocá una de la izquierda y después su par.</p>');}
  else if(e.type==='writing'){h+='<textarea class="en-in lar" id="en-in" lang="en" rows="7" aria-label="Tu texto" placeholder="Write here…" oninput="enX.sel=this.value;enBorrador(this.value);enBtn();enPalabras()">'+enE(enX.sel!=null?enX.sel:(enX.sel=enL().txt[e.id]||''))+'</textarea><p class="en-pista" id="en-npal"></p>';}
  else if(e.type==='speaking'){h+=enUtiles(e.useful)+enGrabadorHTML(e.id);}
  if(r)h+=enCorreccion(e,r);
  d.innerHTML=h+'</div>';
  enPie();if(e.type==='writing')enPalabras();
  if(e.type==='speaking')enGrabLista(e.id);
  if(r){var c=d.querySelector('.en-dev');if(c)c.scrollIntoView({block:'nearest'});}
  else if(EN_ESC[e.type]&&enX.i&&window.matchMedia('(min-width:769px)').matches){var t=document.getElementById('en-in');if(t)t.focus();}}
function enPalabras(){var p=document.getElementById('en-npal'),e=enEj();if(p&&e){var n=(enX.sel||'').trim().split(/\s+/).filter(Boolean).length;p.textContent=n+(n===1?' palabra':' palabras')+(e.words_target?' · meta: '+e.words_target:'');}}
function enBorrador(t){clearTimeout(enBorrador.t);var id=enEj().id;enBorrador.t=setTimeout(function(){enL().txt[id]=t;enGuardar();},900);}
function enListo(){var e=enEj(),s=enX.sel;if(EN_T[e.type])return !!EN_T[e.type].listo(e,s);if(e.type==='speaking')return true;if(e.type==='sentence_order')return s&&s.length===e.words.length;if(e.type==='match_pairs')return s&&Object.keys(s.u).length===e.pairs.length;return !!String(s==null?'':s).trim();}
function enBtn(){var b=document.getElementById('en-ok');if(b)b.disabled=!enListo();}
function enPie(){
  var p=document.getElementById(enX.pie),e=enEj();if(!p||!e)return;if(!enX.r&&EN_T[e.type]&&EN_T[e.type].sinPie){p.innerHTML='';return;}var ab=e.type==='writing'||e.type==='speaking',r=enX.r;
  if(r&&r.auto===undefined&&ab)p.innerHTML='';
  else p.innerHTML=r?'<button class="pl-btn" id="en-sig" onclick="enSiguiente()">Seguir</button>':EN_OPC[e.type]?'<button class="pl-btn g" onclick="enNoSe()">No lo sé</button>':
    (ab?'':'<button class="pl-btn g" onclick="enNoSe()">No lo sé</button>')+'<button class="pl-btn" id="en-ok" '+(enListo()?'':'disabled')+' onclick="enComprobar()">'+(ab?'Ver respuesta modelo':'Comprobar')+'</button>';}
function enElegir(k){if(enX.r)return;enX.sel=k;enComprobar();}
function enPar(l,k){var m=enX.sel;if(!l){if(k in m.u){delete m.u[k];}m.de=m.de===k?-1:k;}else{var q=Object.keys(m.u).find(function(a){return m.u[a]===k;});if(q!=null)delete m.u[q];if(m.de>=0){m.u[m.de]=k;var n=enEj().pairs.findIndex(function(x,i){return !(i in m.u);});m.de=n;}}enPintaEj();}
function enNoSe(){enX.nose=true;if(EN_OPC[enEj().type])enX.sel=-1;enComprobar();}

function enCorregir(e,s){
  if(EN_T[e.type])return EN_T[e.type].ok(e,s||{});
  if(e.type==='true_false')return (s===0)===e.answer;
  if(EN_OPC[e.type])return s===e.answer;
  if(e.type==='sentence_order'){var o=enNorm((s||[]).map(function(k){return e.words[k];}).join(' '));return e.answer.some(function(a){return enNorm(a)===o;});}
  if(e.type==='match_pairs')return e.pairs.every(function(p,i){var u=s.u[i];return u===i||(u!=null&&e.pairs[u][1]===p[1]);});
  return e.answer.some(function(a){return enNorm(a)===enNorm(s||'');});}
function enComprobar(){
  if(enX.r||(!enX.nose&&!enListo()))return;var e=enEj(),ab=e.type==='writing'||e.type==='speaking';
  if(ab){enX.r={};if(e.type==='writing'){clearTimeout(enBorrador.t);enL().txt[e.id]=enX.sel;enGuardar();}enPintaEj();return;}
  var ok=!enX.nose&&enCorregir(e,enX.sel);enX.r={auto:1,ok:ok};enAnotar(e,ok,1);enX.comb=ok&&enX.vuelta===1?(enX.comb||0)+1:0;enSon(ok?'bien':'casi',ok?enX.comb-1:0);if(!ok&&navigator.vibrate)try{navigator.vibrate(15);}catch(z){}enPintaEj();}
function enAuto(v){enX.r={auto:0,ok:v>=2,v:v};enAnotar(enEj(),v>=2,0,v);enPintaEj();enSiguiente();}
// Guarda el primer intento aparte de los siguientes. Lo fallado vuelve en los repasos.
function enAnotar(e,ok,auto,v){
  var l=enL(),x=l.ej[e.id],h=enHoy(),hab=enHabDe(e),T=EN_T[e.type],nuevo=!x||x.u!==h;
  if(enX.jue)enPuntos(e,ok,v);else if(!enX.nose&&nuevo&&!(T&&T.libre))enXp(ok?enX.vuelta===1?5:2:1);
  if(e._s)enFuente(e,ok);else if(e.mistake){var pe=l.err.find(function(q){return q.id===e.mistake;});if(pe&&pe.e!=='ok')enErrResultado(pe,ok);}
  if(enX.vuelta>1&&ok&&enX.res[e.id])enX.res[e.id].des=1;
  if(T&&T.libre){enGuardar();return;}
  if(enX.vuelta===1)enX.res[e.id]={ok:ok,auto:auto,h:hab,t:e.topic||enX.tema||'',v:v,r:enTexto(e)};
  if(e.id&&e.type!=='writing'&&e.type!=='speaking'&&!enX.suelto&&!e._s){
    if(!x)x=l.ej[e.id]={i:ok?1:0,n:1,b:ok?1:0,h:hab,t:e.topic||enX.tema||'',f:h};else{x.n++;if(ok)x.b++;}x.u=h;x.o=ok?1:0;
    if(e._nr||(enX.jue&&enX.jue.review===false)){}else if(!ok){x.s=0;x.p=plMas(h,1);}else if(x.p&&x.p<=h){x.s=(x.s||0)+1;if(x.s>=3){delete x.p;}else x.p=plMas(h,EN_PASOS[x.s]);}}
  if(enX.alResponder)enX.alResponder(e,ok);
  else if(!ok&&!enX.nose&&auto&&enX.vuelta===1&&!(e._s&&(e._s.err||e._s.voc||e._s.ver))&&!e.mistake&&(e.type==='error_correction'||e.type==='translation'||e.type==='sentence_order'||e.type==='fill_blank'||e.type==='verb_conjugation'||e.type==='spot_error')){
    var hu=/_{2,}/,f=function(t){return hu.test(e.question||'')?e.question.replace(hu,t):t;};
    enError({m:f(enTexto(e)),b:e.type==='spot_error'?enArreglada(e):f(e.answer[0]),x:e.why||'',g:e.topic||enX.tema||'other',cl:enX.clase||'',ej:e.example?[e.example]:[],ei:e.id,o:'ejercicio'});}
  enGuardar();}
function enTexto(e){var s=enX.sel;if(EN_T[e.type])return EN_T[e.type].texto(e,s);if(e.type==='sentence_order')return (s||[]).map(function(k){return e.words[k];}).join(' ');if(EN_ESC[e.type]||e.type==='writing')return String(s||'').trim();if(e.type==='true_false')return s===0?'True':'False';if(EN_OPC[e.type])return e.options[s]||'';return '';}

// Qué cambió entre lo que escribió y la respuesta más parecida.
function enDif(a,b){var x=enNorm(a).split(' ').filter(Boolean),y=enNorm(b).split(' ').filter(Boolean),t=[],i,j;
  for(i=0;i<=x.length;i++){t[i]=[];for(j=0;j<=y.length;j++)t[i][j]=!i||!j?0:x[i-1]===y[j-1]?t[i-1][j-1]+1:Math.max(t[i-1][j],t[i][j-1]);}
  var so=[],fa=[];i=x.length;j=y.length;while(i||j){if(i&&j&&x[i-1]===y[j-1]){i--;j--;}else if(j&&(!i||t[i][j-1]>=t[i-1][j]))fa.unshift(y[--j]);else so.unshift(x[--i]);}
  return {so:so,fa:fa,n:so.length+fa.length};}
function enPorque(e){
  var s=enX.sel;if(enX.nose)return 'No pasa nada: verlo ahora también es aprender. Va a volver en tus repasos.';
  if(EN_T[e.type])return EN_T[e.type].porque(e,s);
  if(EN_OPC[e.type]){var k=e.type==='true_false'?String(s===0):String(s);if(e.wrong&&e.wrong[k])return enMd(e.wrong[k]);return e.type==='true_false'?'La afirmación es '+(e.answer?'verdadera':'falsa')+'.':'“'+enE(e.options[s])+'” no cumple la regla de esta oración.';}
  if(e.type==='match_pairs')return 'Los que quedaron marcados no se corresponden. Abajo están los pares correctos.';
  var t=enTexto(e),n=enNorm(t);if(e.wrong)for(var w in e.wrong)if(enNorm(w)===n)return enMd(e.wrong[w]);
  var d=e.answer.map(function(a){return enDif(t,a);}).sort(function(a,b){return a.n-b.n;})[0],q=function(a){return a.map(function(z){return '<strong lang="en">'+enE(z)+'</strong>';}).join(', ');};
  if(d.so.slice().sort().join()===d.fa.slice().sort().join())return 'Usaste las palabras justas, pero en otro orden.';
  return (d.fa.length?'Te faltó: '+q(d.fa)+'. ':'')+(d.so.length?(d.fa.length?'En su lugar pusiste: ':'Está de más: ')+q(d.so)+'.':'');}
function enCorreccion(e,r){
  if(e.type==='writing'||e.type==='speaking'){
    return '<div class="en-dev"><b>Una respuesta posible</b><p lang="en">'+enMd(e.model)+'</p>'+enBotonVoz(e.model,'Escuchar el modelo')+(e.model_es?'<details><summary>Ver traducción</summary><p>'+enMd(e.model_es)+'</p></details>':'')+
      (e.check&&e.check.length?'<b>Compará con lo tuyo</b><ul>'+e.check.map(function(c){return '<li>'+enMd(c)+'</li>';}).join('')+'</ul>':'')+
      '<b>¿Cómo te salió?</b><p class="en-pista">Es tu propia valoración; se guarda aparte de lo que corrige la app.</p><div class="en-auto"><button onclick="enAuto(1)">Me costó</button><button onclick="enAuto(2)">Bien, con errores</button><button onclick="enAuto(3)">Me salió bien</button></div>'+
      '<button class="pl-link" onclick="enErrNuevo(\''+enE(e.topic||'')+'\')">Anotar una corrección</button></div>';}
  var T=EN_T[e.type],J=enX.jue,c=T?T.sol(e):e.type==='true_false'?(e.answer?'Verdadero':'Falso'):EN_OPC[e.type]?enE(e.options[e.answer]):e.type==='match_pairs'?e.pairs.map(function(p){return enE(p[0])+' → '+enE(p[1]);}).join('<br>'):enE(e.answer[0]);
  var ot=!EN_OPC[e.type]&&!T&&e.answer&&e.answer.length>1?e.answer.slice(1,4):[];
  return '<div class="en-dev '+(r.ok?'ok':'mal')+'" role="status"><b>'+(enX.nose?'Mirá cómo es':enAnimo(r.ok))+(r.ok&&enX.comb>2?'<span class="en-mu">'+enX.comb+' seguidas</span>':'')+(J&&enX.gano?'<span class="en-mas">+'+enX.gano+'</span>':'')+'</b>'+
    (r.ok?'':'<p>'+enPorque(e)+'</p>')+(!c||(T&&T.sinPie)||(r.ok&&EN_OPC[e.type])?'':'<p class="en-sol"><small>Respuesta correcta</small><span lang="en">'+c+'</span></p>')+
    (ot.length?'<p><small>También vale</small><span lang="en">'+ot.map(enE).join('<br>')+'</span></p>':'')+
    (e.parts?'<div class="en-frases">'+enPartes(e.parts)+'</div>':'')+(e.es?'<p><small>En español</small>'+enE(e.es)+'</p>':'')+(e.why?'<p>'+enMd(e.why)+'</p>':'')+(e.timeline?enLinea(e.timeline):'')+enUsUk(e)+(e.rule?'<p><small>Regla</small>'+enMd(e.rule)+'</p>':'')+
    (EN_OPC[e.type]&&e.wrong&&e.type!=='true_false'?enOtras(e):'')+(e.example&&(!r.ok||J||e.type==='translation')?'<p><small>Otro ejemplo</small><em lang="en">'+enE(e.example[0])+'</em><br>'+enE(e.example[1])+'</p>':'')+'</div>';}
function enSiguiente(){
  enX.r=null;enX.sel=null;enX.nose=false;enX.pista=0;enX.gano=0;enX.i++;
  if(enX.i>=enX.lista.length&&enX.vuelta===1&&!enX.examen){var f=enX.lista.filter(function(e){var r=enX.res[e.id];return r&&!r.ok&&r.auto;});if(f.length){enX.lista=f;enX.i=0;enX.vuelta=2;}}
  enPintaEj();enArriba();}
function enFinTanda(){var x=enX;enX=null;var t=enTotales(x.res);x.alFin(x.res,t,x);}
function enOtras(e){var l=Object.keys(e.wrong).filter(function(k){return e.options[k]!=null&&+k!==e.answer&&+k!==enX.sel;});return l.length?'<details><summary>Por qué no las otras</summary>'+l.map(function(k){return '<p><strong lang="en">'+enE(e.options[k])+'</strong><br>'+enMd(e.wrong[k])+'</p>';}).join('')+'</details>':'';}
function enHayVoz(v){return enVoces.some(function(x){return x.lang.replace('_','-')===v;});}
function enUsUk(e){if(!e.us&&!e.uk)return '';return '<div class="en-usuk">'+[['us','EE. UU.','en-US'],['uk','Reino Unido','en-GB']].map(function(a){return e[a[0]]?'<div><small>'+a[1]+'</small><b lang="'+a[2]+'">'+enE(e[a[0]])+'</b>'+(enHayVoz(a[2])?enBotonVoz({v:a[2],t:e[a[0]]},''):'')+'</div>':'';}).join('')+'</div>';}
function enTotales(res){var o={ok:0,n:0,h:{}};Object.keys(res).forEach(function(k){var r=res[k],a=r.auto?'a':'s';o.h[r.h]=o.h[r.h]||{a:[0,0],s:[0,0]};if(r.auto){o.n++;if(r.ok)o.ok++;o.h[r.h].a[1]++;if(r.ok)o.h[r.h].a[0]++;}else{o.h[r.h].s[1]++;o.h[r.h].s[0]+=(r.v||0)/3;}});return o;}

// ── voz del navegador ──
var enVoces=[],enHabla=null;
function enLeerVoces(){try{enVoces=speechSynthesis.getVoices().filter(function(v){return /^en[-_]/i.test(v.lang);});}catch(e){}}
if('speechSynthesis' in window){enLeerVoces();try{speechSynthesis.addEventListener('voiceschanged',enLeerVoces);}catch(e){}}
function enVoz(lang,otra){var v=enVoces.filter(function(x){return x.lang.replace('_','-').toLowerCase()===lang.toLowerCase();});if(!v.length)v=enVoces;
  var pr=/Samantha|Ava|Allison|Daniel|Serena|Kate|Google|Natural|Premium|Enhanced/i;v=v.slice().sort(function(a,b){return pr.test(b.name)-pr.test(a.name);});return v[otra&&v.length>1?1:0]||null;}
// Con el iPhone en silencio, la voz del navegador se calla salvo que haya un audio sonando: se sostiene uno mudo mientras habla.
var enPiso=null,enPisoT=0;
function enSosten(){if(enGr)return;clearTimeout(enPisoT);try{if(!enPiso){var n=8000,c=function(x){return String.fromCharCode(x&255,x>>8&255,x>>16&255,x>>24&255);};
    enPiso=new Audio('data:audio/wav;base64,'+btoa('RIFF'+c(36+n)+'WAVEfmt '+c(16)+'\x01\x00\x01\x00'+c(8000)+c(8000)+'\x01\x00\x08\x00data'+c(n)+Array(n+1).join('\x80')));enPiso.loop=true;enPiso.setAttribute('playsinline','');}
    var p=enPiso.play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function enPisoFin(ya){clearTimeout(enPisoT);var f=function(){if(enPiso&&(ya||!enHabla))try{enPiso.pause();}catch(e){}};if(ya)f();else enPisoT=setTimeout(f,900);}
function enDecir(t,alFin,otra){
  if(!('speechSynthesis' in window)){showToast('Este navegador no puede leer en voz alta');return;}
  var ocup=speechSynthesis.speaking||speechSynthesis.pending;enCallar();enDespertar();enSosten();var g=enL().cfg,ac=t&&t.v||g.voz;if(t&&t.v)t=t.t;var ps=Array.isArray(t)?t:[[otra?'B':'A',t]],n=0,quien=[],yo={};enHabla=yo;
  var decir=function(u){try{speechSynthesis.resume();}catch(e){}speechSynthesis.speak(u);};
  var sig=function(){clearTimeout(yo.w);if(enHabla!==yo)return;if(n>=ps.length){enHabla=null;enPisoFin();if(alFin)alFin();return;}var p=ps[n++];if(quien.indexOf(p[0])<0)quien.push(p[0]);
    var u=new SpeechSynthesisUtterance(String(p[1]).replace(/\*\*|_/g,'')),b=quien.indexOf(p[0])%2===1,v=enVoz(ac,b);u.lang=ac;if(v){u.voice=v;u.lang=v.lang;}u.rate=+g.vel||0.9;if(b)u.pitch=0.8;yo.u=u;
    // si la voz queda trabada, se reintenta una vez con la voz propia del dispositivo
    var va=0,prueba=function(){if(enHabla!==yo||va)return;if(!yo.re){yo.re=1;var u2=new SpeechSynthesisUtterance(u.text);u2.lang=ac;u2.rate=u.rate;u2.onstart=u.onstart;u2.onend=u.onend;u2.onerror=u.onerror;u.onend=u.onerror=null;yo.u=u2;try{speechSynthesis.cancel();}catch(e){}setTimeout(function(){if(enHabla===yo)decir(u2);},120);yo.w=setTimeout(prueba,3000);}
      else{enHabla=null;enPisoFin();try{speechSynthesis.cancel();}catch(e){}showToast('La voz no arrancó. Cerrá la app, abrila y probá de nuevo');}};
    u.onstart=function(){va=1;clearTimeout(yo.w);};yo.w=setTimeout(prueba,3000);u.onend=sig;u.onerror=function(e){if(enHabla===yo&&e.error!=='interrupted'&&e.error!=='canceled'){clearTimeout(yo.w);enHabla=null;enPisoFin();showToast('No se pudo reproducir. Probá de nuevo');}};decir(u);};
  if(ocup)setTimeout(sig,120);else sig();}
function enCallar(){enHabla=null;enPisoFin();try{speechSynthesis.cancel();}catch(e){}}
// cada botón lleva su propia frase: no depende de qué otra pantalla se dibuje después
function enBotonVoz(t,tx){if(!('speechSynthesis' in window))return '';if(!t||typeof t==='object'&&!t.length&&!t.t)return '';return '<button data-voz="'+calEsc(JSON.stringify(t))+'" class="en-voz'+(tx===''?' ch':'')+'" '+(tx===''?'aria-label="Escuchar" ':'')+'onclick="event.stopPropagation();enDecir(JSON.parse(this.dataset.voz))">'+plIc('son',tx===''?18:20)+(tx===''?'':'<span>'+(tx||'Escuchar')+'</span>')+'</button>';}
function enVelocidad(){var g=enL().cfg;return '<div class="en-vel"><div><span>Velocidad</span>'+[[0.6,'Lenta'],[0.9,'Media'],[1.05,'Natural']].map(function(v){return '<button class="'+(+g.vel===v[0]?'on':'')+'" aria-pressed="'+(+g.vel===v[0])+'" onclick="enCfg(\'vel\','+v[0]+',this)">'+v[1]+'</button>';}).join('')+'</div><div><span>Acento</span>'+[['en-US','EE. UU.'],['en-GB','Británico']].map(function(v){return '<button class="'+(g.voz===v[0]?'on':'')+'" aria-pressed="'+(g.voz===v[0])+'" onclick="enCfg(\'voz\',\''+v[0]+'\',this)">'+v[1]+'</button>';}).join('')+'</div></div>';}
function enCfg(k,v,b){enL().cfg[k]=v;enGuardar();if(b){var c=b.closest('.en-vel'),t=document.createElement('div');t.innerHTML=enVelocidad();c.replaceWith(t.firstChild);}
  if(k==='voz'&&enVoces.length&&!enVoces.some(function(x){return x.lang.replace('_','-')===v;}))showToast('Este dispositivo no tiene ese acento. Uso el que hay');}

// ── grabador ──
var enGr=null;
function enGrabadorHTML(id){if(!navigator.mediaDevices||!window.MediaRecorder)return '<p class="en-pista">Este navegador no puede grabar. Practicá en voz alta igual y después compará con el modelo.</p>';
  return '<div class="en-grab" id="en-grab"><button class="pl-btn g" onclick="enGrabar(\''+enE(id)+'\')">Grabarme</button><div id="en-grabs"></div><p class="en-pista">Las grabaciones quedan solo en este dispositivo.</p></div>';}
function enGrabar(id){
  if(enGr){enGr.r.stop();return;}enCallar();
  enCallar();enPisoFin(1);enSesion('play-and-record');navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
    var r=new MediaRecorder(s),p=[];enGr={r:r,s:s};r.ondataavailable=function(e){if(e.data.size)p.push(e.data);};
    r.onstop=function(){s.getTracks().forEach(function(t){t.stop();});var tirar=enGr&&enGr.tirar;enGr=null;enSesion();enGrabBtn();if(tirar||!p.length)return;enDBx('readwrite',function(o){return o.put({id:id+'|'+Date.now(),ej:id,f:enHoy(),b:new Blob(p,{type:r.mimeType})});}).then(function(){enGrabLista(id);}).catch(function(){showToast('No se pudo guardar la grabación en este dispositivo');});};
    r.start();enGrabBtn();
  }).catch(function(e){showToast(e&&e.name==='NotAllowedError'?'Para grabarte, permití el micrófono en el navegador':'No encontré un micrófono');});}
function enGrabBtn(){var b=document.querySelector('#en-grab .pl-btn');if(b){b.textContent=enGr?'Terminar grabación':'Grabarme';b.classList.toggle('g',!enGr);}}
function enGrabParar(){if(enGr){enGr.tirar=true;try{enGr.r.stop();}catch(e){}}}
var enUrls=[];
function enGrabLista(id){enDBx('readonly',function(o){return o.getAll();}).then(function(a){var d=document.getElementById('en-grabs');if(!d)return;enUrls.forEach(URL.revokeObjectURL);enUrls=[];
  d.innerHTML=(a||[]).filter(function(x){return !id||x.ej===id;}).reverse().map(function(x){var u=URL.createObjectURL(x.b);enUrls.push(u);return '<div class="en-gr"><small>'+enFecha(x.f)+'</small><audio controls preload="metadata" src="'+u+'"></audio><button class="pl-x" aria-label="Borrar grabación" onclick="enGrabBorrar(\''+enE(x.id)+'\',\''+enE(id||'')+'\')">'+plIc('x',18)+'</button></div>';}).join('');}).catch(function(){});}
function enGrabBorrar(k,id){if(confirm('¿Borrar esta grabación?'))enDBx('readwrite',function(o){return o.delete(k);}).then(function(){enGrabLista(id);});}
function enUtiles(u){return u&&u.length?'<div class="en-util"><b>Te puede servir</b>'+u.map(function(x){return '<div><span lang="en">'+enE(x[0])+'</span><small>'+enE(x[1])+'</small></div>';}).join('')+'</div>':'';}
