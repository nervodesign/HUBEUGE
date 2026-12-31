// ═══ ENGLISH ACADEMY · libro interactivo ═══
// libro.html es el motor (js/libro.js, css/26-libro.css) y se abre adentro de la app. Acá no hay contenido: llega en un archivo privado (.libro).
// Archivo: largo del índice (4 bytes), índice JSON y después cada audio, foto y PDF. Trae datos, nunca código, y libro.html solo corre código de este sitio.
// El contenido queda en IndexedDB (english-libros) de cada dispositivo. Nunca al repositorio ni a SB_SYNC_KEYS.
// hub_libro: respuestas, marcas y notas de cada libro (privado, se sincroniza). {id del libro: estado del motor}
if(SB_SYNC_KEYS.indexOf('hub_libro')<0)SB_SYNC_KEYS.push('hub_libro');
var lbInfo=null,lb=null;

// ── guardado del contenido ──
function lbDB(){return new Promise(function(ok,no){var r=indexedDB.open('english-libros',1);r.onupgradeneeded=function(){r.result.createObjectStore('l');r.result.createObjectStore('i');};r.onsuccess=function(){ok(r.result);};r.onerror=function(){no(r.error);};});}
function lbDBx(st,modo,fn){return lbDB().then(function(db){return new Promise(function(ok,no){var t=db.transaction(st,modo),q=fn(t);t.oncomplete=function(){db.close();ok(q&&q.result);};t.onerror=t.onabort=function(){db.close();no(t.error);};});});}
function lbPinta(){if(lb)return;if(aSection==='ingles'&&(en_tab==='inicio'||!enViva())&&enC)rIngles();else if(aSection==='midia'&&!(enL().idx||[]).length)rMiDia();}
function lbCargar(){return lbDBx('i','readonly',function(t){return t.objectStore('i').getAll();}).catch(function(){return [];}).then(function(a){(lbInfo||[]).forEach(function(x){if(x.u)URL.revokeObjectURL(x.u);});
    lbInfo=(a||[]).map(function(x){if(!x.ix)lbCompleta(x.id);if(x.tapa)x.u=URL.createObjectURL(new Blob([x.tapa],{type:'image/jpeg'}));return x;});lbPinta();});}
// Un libro cargado antes de que existiera el índice: lo arma una vez.
function lbCompleta(id){lbDBx('l','readonly',function(t){return t.objectStore('l').get(id);}).then(function(x){var ix=lbIx(x.j);return lbDBx('i','readwrite',function(t){var o=t.objectStore('i'),q=o.get(id);q.onsuccess=function(){if(q.result)o.put(Object.assign(q.result,{ix:ix}),id);};}).then(function(){var y=lbTengo(id);if(y)y.ix=ix;lbPinta();});}).catch(function(e){console.warn('Índice del libro:',e&&e.message);});}
lbCargar();
function lbEs(f){return /\.libro$/i.test(f.name);}
function lbLeer(b){var n=b.byteLength>4?new DataView(b).getUint32(0,true):0,j=null,base=4+n;if(n&&base<b.byteLength)try{j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));}catch(e){}
  if(!j||j.kind!=='hubeuge-book'||!j.lib||!enId(j.lib.id)||!enPares([j.lib.titulo])||!enA(j.clases)||!Array.isArray(j.partes))throw new Error('formato');if(j.version!==1)throw new Error('version');
  if(j.partes.some(function(x){return !Array.isArray(x)||typeof x[0]!=='string'||!(x[1]>=0)||!(x[2]>0)||base+x[1]+x[2]>b.byteLength;}))throw new Error('cortado');j.base=base;return j;}
function lbImportar(f){var d=document.getElementById('ei-r');if(d)d.innerHTML='<p class="en-pista">Guardando tu libro…</p>';else showToast('Guardando tu libro…');
  return f.arrayBuffer().then(function(b){var j=lbLeer(b),t=j.partes.find(function(x){return x[0]==='tapa';});
    return lbDBx(['l','i'],'readwrite',function(tr){tr.objectStore('l').put({j:j,b:b},j.lib.id);return tr.objectStore('i').put({id:j.lib.id,t:j.lib.titulo,n:j.lib.unidad,k:j.clases.length,ix:lbIx(j),tapa:t?b.slice(j.base+t[1],j.base+t[1]+t[2]):null,f:Date.now()},j.lib.id);});
  }).then(function(){try{navigator.storage.persist().catch(function(){});}catch(e){}return lbCargar();}).then(function(){plCerrar();showToast('Tu libro ya está listo');return true;}).catch(function(e){console.warn('Libro:',e&&e.message);
    var m=/formato|cortado/.test(e&&e.message)?'Ese archivo no es un libro, o está incompleto.':/version/.test(e&&e.message)?'Ese libro necesita una versión más nueva de la app. Actualizala y probá de nuevo.':'No hay lugar en este dispositivo para guardar el libro.';if(d&&d.isConnected)enImpMal([m]);else showToast(m);return false;});}
// Varios libros elegidos juntos: se guardan de a uno y avisa al final.
function lbVarios(l){var a=Array.prototype.slice.call(l||[]),ok=0,mal=[];if(a.length<2)return a[0]?lbImportar(a[0]):Promise.resolve(false);
  return a.reduce(function(p,f){return p.then(function(){return lbImportar(f);}).then(function(si){if(si)ok++;else mal.push(f.name);});},Promise.resolve()).then(function(){showToast((ok===1?'1 libro listo':ok+' libros listos')+(mal.length?'. No se pudo cargar: '+mal.join(', '):''));return !mal.length;});}

// ── respuestas ──
function lbTodo(){try{return JSON.parse(localStorage.getItem('hub_libro')||'{}')||{};}catch(e){return {};}}
// Junta lo de acá con lo que llegó de otro dispositivo, a partir de lo último guardado: cada respuesta, marca y nota por separado.
function lbJunta(base,mio,otro){var igual=function(a,b){return JSON.stringify(a)===JSON.stringify(b);},o={},ks={};[base,mio,otro].forEach(function(x){Object.keys(x||{}).forEach(function(k){ks[k]=1;});});
  var plano=function(b,m,t){var r={},q={};[t,m].forEach(function(x){Object.keys(x||{}).forEach(function(k){q[k]=1;});});Object.keys(q).forEach(function(k){var v=igual((b||{})[k],(m||{})[k])?(t||{})[k]:(m||{})[k];if(v!==undefined)r[k]=v;});return r;},porId=function(l){var r={};(l||[]).forEach(function(x){r[x.id]=x;});return r;};
  var LU=['p','u','w','v','l'],movi=LU.some(function(k){return !igual(base[k],mio[k]);}),lu=movi?mio:otro; // el lugar va entero: nunca mitad de un aparato y mitad de otro
  Object.keys(ks).forEach(function(k){if(LU.indexOf(k)>=0){if(lu[k]!==undefined)o[k]=lu[k];return;}var b=base[k],m=mio[k],t=otro[k];if(k==='h'||k==='n')o[k]=Object.values(plano(porId(b),porId(m),porId(t)));else if(['r','q','t','g','mal'].indexOf(k)>=0)o[k]=plano(b,m,t);else{var v=igual(b,m)?t:m;if(v!==undefined)o[k]=v;}});return o;}
// ¿Ya se empezó? Hay un lugar leído, o algo hecho en el libro.
function lbEmp(s){return !!(s&&s.p>1&&s.v&&(s.l||['r','q','t','g','mal','h','n'].some(function(k){return s[k]&&Object.keys(s[k]).length;})));}
function lbLugar(s){var c=Object.assign({},s);delete c.p;delete c.u;delete c.w;delete c.v;delete c.l;return JSON.stringify(c);}
function lbGuarda(S){var todo=lbTodo(),nube=JSON.stringify(todo[lb.id]||{});if(nube!==lb.txt)Object.assign(S,lbJunta(JSON.parse(lb.txt),JSON.parse(JSON.stringify(S)),JSON.parse(nube)));
  var antes=lbLugar(JSON.parse(lb.txt)),t=JSON.stringify(S);if(t===nube)return;todo[lb.id]=JSON.parse(t);localStorage.setItem('hub_libro',JSON.stringify(todo));lb.txt=t;
  if(lbLugar(todo[lb.id])!==antes)lbMarca();else lb.paso=1;}
// Sube de a tandas (cada 2 minutos, al salir o al esconder la app): escribir en el libro no llena la conexión.
function lbMarca(){markUpdated('hub_libro');lb.pend=1;if(!lb.tm)lb.tm=setTimeout(function(){if(lb){lb.tm=0;lbSube();}},120000);}
function lbSube(){if(!lb)return;clearTimeout(lb.tm);lb.tm=0;lbTiempo();if(lb.paso){lb.paso=0;markUpdated('hub_libro');lb.pend=1;}
  if(lb.seg>=1){enSumarTiempo(lb.seg);lb.seg=0;enGuardar();lb.pend=1;}if(lb.pend){lb.pend=0;sbSchedulePush();if(document.visibilityState==='hidden')sbPush();}}
// Minutos de estudio: solo cuenta mientras hay actividad (hasta 5 minutos seguidos sin tocar, por los videos y los audios).
function lbTiempo(){if(!lb||!lb.ult)return;var n=Date.now();if(document.visibilityState!=='hidden')lb.seg+=Math.min(300,(n-lb.ult)/1000);lb.ult=n;}
document.addEventListener('visibilitychange',function(){if(!lb)return;if(document.visibilityState==='hidden'){lb.seg+=lb.ult?Math.min(300,(Date.now()-lb.ult)/1000):0;lb.ult=0;lbSube();}else lb.ult=Date.now();});

// ── abrir y cerrar ──
function lbAbrir(id,ir){if(lb)return;enCallar();lb={id:id,ir:ir||null,txt:JSON.stringify(lbTodo()[id]||{}),urls:[],seg:0,ult:0,foco:document.activeElement};
  var o=plCapa('lb-capa');o.setAttribute('aria-label','Tu libro de inglés');o.innerHTML='<div class="lb-esp" role="status"><p>Abriendo tu libro…</p><button class="pl-link" onclick="lbCerrar()">Volver</button></div><iframe title="Tu libro de inglés" src="libro.html" allow="microphone; fullscreen; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  o.classList.add('on');document.documentElement.classList.add('lb-on');lb.f=o.querySelector('iframe');}
function lbFalla(){var o=document.getElementById('lb-capa');if(!lb||!o)return;var e=o.querySelector('.lb-esp');o.querySelector('iframe').remove();e.innerHTML='<h2>No pude abrir tu libro</h2><p>Tus respuestas están guardadas. Revisá la conexión y probá de nuevo.</p><button class="pl-btn" onclick="var i=lb.id;lbCerrar();lbAbrir(i)">Probar de nuevo</button><button class="pl-link" onclick="lbCerrar()">Volver</button>';}
function lbCerrar(){if(!lb)return;var w=lb.f&&lb.f.contentWindow;try{w.document.activeElement.blur();}catch(e){}lbSube();var x=lb;lb=null;clearTimeout(x.tm);
  var o=document.getElementById('lb-capa');o.classList.remove('on');o.innerHTML='';document.documentElement.classList.remove('lb-on');x.urls.forEach(function(u){URL.revokeObjectURL(u);});if(aSection==='ingles')rIngles();else if(aSection==='midia')rMiDia();try{x.foco.focus({preventScroll:true});}catch(e){}}
// Lo llama libro.html (js/libro-abrir.js) para recibir el libro.
function lbDatos(){var yo=lb;if(!yo)return new Promise(function(){});
  return lbDBx('l','readonly',function(t){return t.objectStore('l').get(yo.id);}).then(function(x){if(!x||!x.j)throw new Error('sin libro');var j=x.j,b=x.b,ix={},ya={};j.partes.forEach(function(p){ix[p[0]]=p;});
    var url=function(n){if(ya[n])return ya[n];var p=ix[n];if(!p||lb!==yo)return '';var u=URL.createObjectURL(new Blob([new Uint8Array(b,j.base+p[1],p[2])],{type:/^(audio\/mp4|image\/jpeg|application\/pdf)$/.test(p[3])?p[3]:'application/octet-stream'}));yo.urls.push(u);return ya[n]=u;};
    j.clases.forEach(function(c){Object.keys(c.foto||{}).forEach(function(k){c.foto[k]=url(c.foto[k]);});});
    return {lib:j.lib,clases:j.clases,arma:j.arma,revisa:j.revisa,tapa:url('tapa'),audio:function(t){return url('a:'+t);},pdf:function(n){return url('pdf'+n);},lee:function(){return JSON.parse(yo.txt);},guarda:function(S){if(lb===yo)lbGuarda(S);},ir:yo.ir,volver:lbCerrar,falla:lbFalla,
      lista:function(){if(lb!==yo)return;var o=document.getElementById('lb-capa');o.querySelector('.lb-esp').remove();yo.f.classList.add('ya');yo.f.focus();yo.ult=Date.now();['pointerdown','keydown','wheel','touchmove'].forEach(function(e){yo.f.contentWindow.addEventListener(e,function(){if(lb===yo&&Date.now()-yo.ult>5000)lbTiempo();},{passive:true});});}};
  }).catch(function(e){console.warn('Libro:',e&&e.message);if(lb===yo)lbFalla();return new Promise(function(){});});}

// ── en Inicio ──
// Con un libro cargado, la tarjeta grande es el libro; las clases del curso siguen en la solapa Curso.
function lbTarjeta(){if(!lbInfo||!lbInfo.length)return '';var t=lbTodo(),i=lbInfo.slice().sort(function(a,b){return b.f-a.f;})[0],s=t[i.id]||{},v=s.v,emp=lbEmp(s),p=v&&v.n?Math.round(v.h/v.n*100):0;
  return '<div class="en-hoy lb-hoy">'+(i.u?'<img class="en-tapa" src="'+i.u+'" alt="">':'')+'<div class="d"><small>Tu libro · Unidad '+enE(i.n)+'</small><h2 lang="en">'+enE(i.t[0])+'</h2><p>'+(emp?'Quedaste en '+(v.c?'la clase '+(+v.c)+': ':'')+'<span lang="en">'+enE(v.c?v.s[0]:v.t[0])+'</span>':enE(i.t[1]))+'</p><div class="en-meta"><span>'+(emp?'Hoja '+(+v.i)+' de '+(+s.w):i.k+' clases')+'</span>'+(emp&&v.h?'<span>'+(+v.h)+' de '+(+v.n)+' actividades completas</span>':'')+'</div>'+(emp&&v.h?'<span class="pl-barra" role="img" aria-label="'+p+'% completo"><i style="width:'+p+'%"></i></span>':'')+
    enBtnA(emp?'Seguir donde quedaste':'Abrir el libro',"lbAbrir('"+enE(i.id)+"')")+'</div></div>';}
function lbAtajo(){return lbInfo&&!lbInfo.length?'<label class="lb-car">'+(Object.keys(lbTodo()).length?'Cargar mi libro en este dispositivo':'Cargar mi libro')+'<input type="file" multiple onchange="lbVarios(this.files);this.value=\'\'"></label>':'';}
