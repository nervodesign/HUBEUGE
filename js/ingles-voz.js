// ═══ ENGLISH ACADEMY · la voz ═══
// Dos caminos, siempre gratis y sin mandar nada afuera:
// 1) Voces de estudio: un paquete de audios grabados, que se carga una vez por dispositivo (base "english-voz"). Suena aunque el iPhone esté en silencio.
// 2) La voz del dispositivo, eligiendo la más natural. El iPhone no le presta a las páginas las voces mejoradas que se bajan en Ajustes.
// hub_en_voz: voz elegida, solo en este dispositivo (cada aparato tiene las suyas).
var enVoces=[],enVocesEs=[],enHabla=null;
var EN_VRARA=/^(albert|bad news|bahh|bells|boing|bubbles|cellos|wobble|fred|good news|jester|junior|kathy|organ|superstar|ralph|trinoids|whisper|zarvox|deranged|hysterical|princess|bruce|agnes|vicki|victoria|pipe organ|buenas noticias|malas noticias|bufón|burbujas|campanas|violonchelos|órgano|susurro|superestrella|trinoides|tambaleo)(?=\s|$|\()/i,EN_VROBOT=/^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
function enVLang(v){return String(v.lang||'').replace('_','-');}
// Cuánto se parece a una persona. Las que necesitan internet quedan últimas: mandan el texto a otra empresa.
function enVPunt(v){var n=v.name||'',p=30;if(EN_VRARA.test(n)||/speech\.synthesis\.voice\.(?!.*(samantha|daniel|alex|karen|moira|tessa))/i.test(v.voiceURI||''))return -1;if(/premium/i.test(n+v.voiceURI))p=100;else if(/enhanced|mejorada|natural|neural/i.test(n+v.voiceURI))p=90;else if(/^(ava|zoe|evan|joelle|noelle|nathan|allison|susan|tom|serena|jamie|stephanie|kate|oliver)\b/i.test(n))p=70;else if(/^(samantha|daniel)\b/i.test(n))p=60;else if(EN_VROBOT.test(n))p=10;return v.localService===false?Math.min(p,5):p;}
function enVOrden(l){var ya={};return l.filter(function(v){var k=v.name+enVLang(v);if(ya[k]||enVPunt(v)<0)return false;return ya[k]=1;}).sort(function(a,b){return enVPunt(b)-enVPunt(a);});}
function enLeerVoces(){try{var t=speechSynthesis.getVoices(),f=function(r){return t.filter(function(v){return r.test(v.lang);});};enVoces=enVOrden(f(/^en[-_]/i));enVocesEs=enVOrden(f(/^es[-_]/i)).sort(function(a,b){var q=function(v){return /AR/i.test(v.lang)?3:/MX|419|US/i.test(v.lang)?2:1;};return (enVPunt(b)>10)-(enVPunt(a)>10)||q(b)-q(a)||enVPunt(b)-enVPunt(a);});}catch(e){}}
if('speechSynthesis' in window){enLeerVoces();try{speechSynthesis.addEventListener('voiceschanged',enLeerVoces);}catch(e){}}
function enVElegida(l){try{return JSON.parse(localStorage.getItem('hub_en_voz')||'{}')[l]||'';}catch(e){return '';}}
function enVDe(l){return enVoces.filter(function(x){return enVLang(x).toLowerCase()===l.toLowerCase();});}
// "otra" es la segunda persona de un diálogo: una voz distinta y natural, aunque tenga otro acento.
function enVoz(lang,otra){var v=enVDe(lang);if(!v.length)v=enVoces;var e=enVElegida(lang),una=v.find(function(x){return x.name===e;})||v[0]||null;if(!otra)return una;
  var r=v.concat(enVoces).filter(function(x){return una&&x.name!==una.name;});return r.find(function(x){return enVPunt(x)>10;})||una;}

// ── voces de estudio (paquete) ──
// Archivo: 4 bytes con el largo del índice, el índice en JSON y después los audios pegados.
// Índice: {schema, kind:'voice-pack', version, id, title, voices:{us:…, uk:…}, items:[[clave, desde, largo]]}. Clave: acento + a|b + '|' + frase.
var enVIdx=null,enVA=null,enVU='';
function enVDB(){return new Promise(function(ok,no){var r=indexedDB.open('english-voz',1);r.onupgradeneeded=function(){r.result.createObjectStore('a');r.result.createObjectStore('p');};r.onsuccess=function(){ok(r.result);};r.onerror=function(){no(r.error);};});}
function enVDBx(st,modo,fn){return enVDB().then(function(db){return new Promise(function(ok,no){var t=db.transaction(st,modo),q=fn(t);t.oncomplete=function(){db.close();ok(q&&q.result);};t.onerror=t.onabort=function(){db.close();no(t.error);};});});}
function enVLimpia(t){return String(t).replace(/\*\*|_/g,'').replace(/\s+/g,' ').trim();}
function enVCargar(){return enVDBx('p','readonly',function(t){return t.objectStore('p').getAll();}).then(function(ps){enVIdx={n:0,k:{},ps:ps||[]};enVIdx.ps.forEach(function(p){p.k.forEach(function(k){if(!enVIdx.k[k]){enVIdx.k[k]=1;enVIdx.n++;}});});}).catch(function(){enVIdx={n:0,k:{},ps:[]};});}
enVCargar();
function enVClave(ac,b,t){if(!enVIdx||!enVIdx.n)return '';var a=/GB/.test(ac)?'uk':'us',x=enVLimpia(t),o=a==='uk'?'us':'uk',c=b?[a+'b|',a+'a|',o+'b|',o+'a|']:[a+'a|',o+'a|'];for(var i=0;i<c.length;i++)if(enVIdx.k[c[i]+x])return c[i]+x;return '';}
function enVImportar(f){if(!f)return;var d=document.getElementById('ev-e');if(d)d.textContent='Cargando las voces…';
  return f.arrayBuffer().then(function(b){var n=b.byteLength>4?new DataView(b).getUint32(0,true):0,j=null;if(n&&n<b.byteLength)try{j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));}catch(e){}
    if(!j||j.kind!=='voice-pack'||!Array.isArray(j.items)||!j.id)throw new Error('formato');var base=4+n;if(j.items.some(function(x){return typeof x[0]!=='string'||!(x[1]>=0)||!(x[2]>0)||base+x[1]+x[2]>b.byteLength;}))throw new Error('cortado');
    return enVDBx(['a','p'],'readwrite',function(t){var a=t.objectStore('a');j.items.forEach(function(x){a.put(b.slice(base+x[1],base+x[1]+x[2]),x[0]);});return t.objectStore('p').put({id:j.id,t:j.title||'Voces de estudio',v:j.voices||{},m:j.mime||'audio/mp4',k:j.items.map(function(x){return x[0];}),f:enHoy()},j.id);}).then(enVCargar).then(function(){showToast('Listo: '+j.items.length+' frases con la voz nueva');enVozVer();});
  }).catch(function(e){console.warn('Voces:',e&&e.message);var d=document.getElementById('ev-e');if(d)d.textContent=/formato|cortado/.test(e&&e.message)?'Ese archivo no es un paquete de voces, o está incompleto.':'No hay lugar en este dispositivo para guardar las voces.';});}
function enVQuitar(){if(!confirm('¿Quito las voces de estudio de este dispositivo? Tus clases y tu avance no cambian.'))return;enVDBx(['a','p'],'readwrite',function(t){t.objectStore('a').clear();return t.objectStore('p').clear();}).then(enVCargar).then(enVozVer);}

// Con el iPhone en silencio, la voz del navegador se calla salvo que haya un audio sonando: se sostiene uno mudo mientras habla.
var enPiso=null,enPisoT=0,enWavM='';
function enWavMudo(){if(!enWavM){var n=8000,c=function(x){return String.fromCharCode(x&255,x>>8&255,x>>16&255,x>>24&255);};enWavM='data:audio/wav;base64,'+btoa('RIFF'+c(36+n)+'WAVEfmt '+c(16)+'\x01\x00\x01\x00'+c(8000)+c(8000)+'\x01\x00\x08\x00data'+c(n)+Array(n+1).join('\x80'));}return enWavM;}
function enSosten(){if(enGr)return;clearTimeout(enPisoT);try{if(!enPiso){enPiso=new Audio(enWavMudo());enPiso.loop=true;enPiso.setAttribute('playsinline','');}
    var p=enPiso.play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function enPisoFin(ya){clearTimeout(enPisoT);var f=function(){if(enPiso&&(ya||!enHabla))try{enPiso.pause();}catch(e){}};if(ya)f();else enPisoT=setTimeout(f,900);}

// En trozos por oración: respira donde corresponde y no se corta en los textos largos.
function enTrozos(t){var o=[];String(t).split(/\n+/).forEach(function(p){var a='';(p.match(/[^.!?]+(?:[.!?]+["”’']?|$)\s*/g)||[p]).forEach(function(f){if(a&&(a+f).length>150){o.push(a.trim());a='';}a+=f;});if(a.trim())o.push(a.trim());});return o;}
// t: un texto, o líneas [[quién, texto]]. Quién "es" se lee en español. o.linea(i) avisa qué línea empieza.
function enDecir(t,alFin,otra,o){
  o=o||{};var hay='speechSynthesis' in window;if(!hay&&!(enVIdx&&enVIdx.n)){showToast('Este navegador no puede leer en voz alta');return;}
  var ocup=hay&&(speechSynthesis.speaking||speechSynthesis.pending);enCallar();enDespertar();enSosten();var g=enL().cfg,ac=t&&t.v||g.voz,vel=+g.vel||0.9;if(t&&t.v)t=t.t;
  var ps=Array.isArray(t)?t:[[otra?'B':'A',t]],quien=[],yo={},cola=[];enHabla=yo;
  ps.forEach(function(p,i){var es=p[0]==='es',b=false;if(!es){if(quien.indexOf(p[0])<0)quien.push(p[0]);b=quien.indexOf(p[0])%2===1;}var k=es?'':enVClave(ac,b,p[1]);
    if(k)cola.push({i:i,k:k,b:b,t:enVLimpia(p[1])});else enTrozos(String(p[1]).replace(/\*\*|_/g,'')).forEach(function(x){cola.push({i:i,t:x,b:b,es:es});});});
  if(cola.some(function(c){return c.k;}))try{if(!enVA){enVA=new Audio();enVA.setAttribute('playsinline','');}enVA.src=enWavMudo();var pz=enVA.play();if(pz&&pz.catch)pz.catch(function(){});}catch(e){}
  var n=0,ult=-1,fin=function(mal){clearTimeout(yo.w);if(enHabla!==yo)return;enHabla=null;enPisoFin();if(mal)showToast(mal);else if(alFin)alFin();},
    sig=function(){clearTimeout(yo.w);if(enHabla!==yo)return;if(n>=cola.length){fin();return;}var c=cola[n++],pausa=ult>=0&&c.i!==ult?220:0;var ir=function(){if(enHabla!==yo)return;if(c.i!==ult){ult=c.i;if(o.linea)o.linea(c.i);}(c.k?grabada:leida)(c);};if(pausa)setTimeout(ir,pausa);else ir();},
    decir=function(u){try{speechSynthesis.resume();}catch(e){}speechSynthesis.speak(u);},
    grabada=function(c){enVDBx('a','readonly',function(x){return x.objectStore('a').get(c.k);}).then(function(b){if(enHabla!==yo)return;if(!b)throw new Error('falta');if(enVU)URL.revokeObjectURL(enVU);var p=enVIdx.ps.find(function(z){return z.k.indexOf(c.k)>=0;});enVU=URL.createObjectURL(new Blob([b],{type:p&&p.m||'audio/mp4'}));
        enVA.onended=function(){sig();};enVA.src=enVU;enVA.preservesPitch=true;enVA.defaultPlaybackRate=enVA.playbackRate=vel>=1?1:vel>=0.8?0.92:0.7;return enVA.play();}).catch(function(e){if(enHabla===yo&&(!e||e.name!=='AbortError'))leida(c);});},
    leida=function(c){if(!hay){fin('No se pudo reproducir. Probá de nuevo');return;}var u=new SpeechSynthesisUtterance(c.t),v=c.es?enVocesEs[0]:enVoz(ac,c.b);u.lang=c.es?'es-AR':ac;if(v){u.voice=v;u.lang=enVLang(v);}u.rate=c.es?1:vel;if(c.b&&v===enVoz(ac))u.pitch=0.8;yo.u=u;
      // si la voz queda trabada, se reintenta una vez con la voz propia del dispositivo
      var va=0,prueba=function(){if(enHabla!==yo||va)return;if(!yo.re){yo.re=1;var u2=new SpeechSynthesisUtterance(u.text);u2.lang=u.lang;u2.rate=u.rate;u2.onstart=u.onstart;u2.onend=u.onend;u2.onerror=u.onerror;u.onend=u.onerror=null;yo.u=u2;try{speechSynthesis.cancel();}catch(e){}setTimeout(function(){if(enHabla===yo)decir(u2);},120);yo.w=setTimeout(prueba,3000);}
        else{try{speechSynthesis.cancel();}catch(e){}fin('La voz no arrancó. Cerrá la app, abrila y probá de nuevo');}};
      u.onstart=function(){va=1;clearTimeout(yo.w);};yo.w=setTimeout(prueba,3000);u.onend=sig;u.onerror=function(e){if(enHabla===yo&&e.error!=='interrupted'&&e.error!=='canceled')fin('No se pudo reproducir. Probá de nuevo');};decir(u);};
  if(ocup)setTimeout(sig,120);else sig();}
function enCallar(){enHabla=null;enPisoFin();if(enVA)try{enVA.onended=null;enVA.pause();}catch(e){}try{speechSynthesis.cancel();}catch(e){}}

// cada botón lleva su propia frase: no depende de qué otra pantalla se dibuje después
function enBotonVoz(t,tx){if(!('speechSynthesis' in window)&&!(enVIdx&&enVIdx.n))return '';if(!t||typeof t==='object'&&!t.length&&!t.t)return '';return '<button data-voz="'+calEsc(JSON.stringify(t))+'" class="en-voz'+(tx===''?' ch':'')+'" '+(tx===''?'aria-label="Escuchar" ':'')+'onclick="event.stopPropagation();enDecir(JSON.parse(this.dataset.voz))">'+plIc('son',tx===''?18:20)+(tx===''?'':'<span>'+(tx||'Escuchar')+'</span>')+'</button>';}
var EN_VELS=[[0.6,'Lenta'],[0.9,'Media'],[1.05,'Natural']],EN_ACS=[['en-US','EE. UU.'],['en-GB','Británico']];
function enVBots(l,k){var g=enL().cfg;return l.map(function(v){var on=k==='vel'?+g.vel===v[0]:g[k]===v[0];return '<button class="'+(on?'on':'')+'" aria-pressed="'+on+'" onclick="enCfg(\''+k+'\','+(k==='vel'?v[0]:'\''+v[0]+'\'')+',this)">'+v[1]+'</button>';}).join('');}
function enVelocidad(){return '<div class="en-vel"><div><span>Velocidad</span>'+enVBots(EN_VELS,'vel')+'</div><div><span>Acento</span>'+enVBots(EN_ACS,'voz')+'</div></div>';}
function enCfg(k,v,b){enL().cfg[k]=v;enGuardar();if(document.getElementById('ev-e'))enVozVer();else if(b){var c=b.closest('.en-vel'),t=document.createElement('div');t.innerHTML=enVelocidad();c.replaceWith(t.firstChild);}
  if(k==='voz'&&enVoces.length&&!enVDe(v).length&&!enVIdx.n)showToast('Este dispositivo no tiene ese acento. Uso el que hay');}

// ── pantalla "La voz" ──
var EN_VDEMO="Hi! It's nice to meet you. Shall we start today's lesson?";
function enVozVer(){var g=enL().cfg,l=enVDe(g.voz).slice(0,6),e=(enVoz(g.voz)||{}).name,n=enVIdx?enVIdx.n:0;
  plAbrir('<h2 class="g">La voz en inglés</h2><div class="en-caja en-vp"><b>Voces de estudio</b><p>'+(n?n+' frases de tus clases, con voz natural.':'Todavía no las cargaste en este dispositivo.')+'</p><label class="pl-link en-arch">'+(n?'Cargar otro paquete':'Cargar el paquete')+'<input type="file" onchange="enVImportar(this.files[0]);this.value=\'\'"></label>'+(n?'<button class="pl-link" onclick="enVQuitar()">Quitar de este dispositivo</button>':'')+'<p class="en-pista" id="ev-e" role="status"></p></div>'+
    '<div class="en-vel"><div><span>Acento</span>'+enVBots(EN_ACS,'voz')+'</div><div><span>Velocidad</span>'+enVBots(EN_VELS,'vel')+'</div></div>'+enSec('Voz del dispositivo')+'<p class="en-pista">'+(n?'Se usa en las frases que no están en el paquete. ':'')+'Tocá una para escucharla y elegirla.</p>'+
    (l.length?'<div class="pl-card en-vl">'+l.map(function(v){var on=v.name===e;return '<button class="pl-fila" aria-pressed="'+on+'" data-n="'+enE(v.name)+'" onclick="enVozElegir(this.dataset.n)"><span class="t"><b>'+enE(v.name.replace(/\s*\(.*$/,''))+'</b><small>'+(v.localService===false?'Necesita internet: lee la frase otra empresa':enVPunt(v)>=90?'Muy natural':enVPunt(v)>=60?'Clara':enVPunt(v)>10?'Del dispositivo':'Algo robótica')+'</small></span>'+(on?plIc('chk',18):plIc('son',18))+'</button>';}).join('')+'</div>':enNada('Este dispositivo no tiene voces en ese acento.')));}
function enVozElegir(n){var o={};try{o=JSON.parse(localStorage.getItem('hub_en_voz')||'{}');}catch(e){}o[enL().cfg.voz]=n;localStorage.setItem('hub_en_voz',JSON.stringify(o));enVozVer();
  var v=enVoces.find(function(x){return x.name===n;});if(!v)return;enCallar();enDespertar();enSosten();var yo=enHabla={},u=yo.u=new SpeechSynthesisUtterance(EN_VDEMO);u.voice=v;u.lang=enVLang(v);u.rate=+enL().cfg.vel||0.9;u.onend=u.onerror=function(){if(enHabla===yo){enHabla=null;enPisoFin();}};speechSynthesis.speak(u);}
