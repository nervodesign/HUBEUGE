// ══ Diseño de Gastos casa (compartido por index.html y casa.html) ══
// Solo acomoda y pinta lo que js/casa.js ya dibujó: mueve los mismos botones y nunca guarda ni cambia datos.
(function(){
var MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
var IC={cam:'<path d="M4 8h4l1.5-2.500h5L16 8h4v11H4z"/><circle cx="12" cy="13" r="3.200"/>',mas:'<path d="M12 5v14M5 12h14"/>',menu:'<path d="M5 8h14M5 16h9"/>',de:'<path d="M9 5l7 7-7 7"/>',cal:'<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',sale:'<path d="M14 4h5v16h-5M4 12h10M10.500 8.500L14 12l-3.500 3.500"/>'};
function ic(n,s){return '<svg class="cm-ic" viewBox="0 0 24 24" width="'+(s||22)+'" height="'+(s||22)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';}
function q(s,e){return (e||document).querySelector(s);}
function qq(s,e){return Array.from((e||document).querySelectorAll(s));}
function nuevo(cl,html,tag){var x=document.createElement(tag||'div');x.className=cl;x.innerHTML=html||'';return x;}
function cuentas(m){try{return csCuentas(m);}catch(e){return null;}}
function escT(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
// "¿QUIÉN PAGÓ?" → "¿Quién pagó?"
function titulos(el){qq('.cs-k,.aj-h',el).forEach(function(k){k.childNodes.forEach(function(n){if(n.nodeType!==3)return;var t=n.nodeValue;if(t.length<4||t.replace(/\(.*\)/,'')!==t.replace(/\(.*\)/,'').toUpperCase()||!/[A-ZÁÉÍÓÚÑ]{3}/.test(t))return;
  t=t.toLowerCase().replace(/[a-záéíóúñ]/,function(c){return c.toUpperCase();}).replace(/\b(euge|gon|dni|finanzas)\b/g,function(w){return w==='dni'?'DNI':w[0].toUpperCase()+w.slice(1);});if(t!==n.nodeValue)n.nodeValue=t;});});}
function barras(c){var L=c.cat.slice(0,4),mx=L.length?L[0][1]:1;return L.length?'<h2>En qué gastaron</h2><p>'+MES[+c.mes.slice(5,7)-1]+'</p>'+L.map(function(x){return '<div class="cm-ba"><div><span>'+escT(x[0])+'</span><b>'+c.$(x[1])+'</b></div><i><u style="width:'+Math.max(2,x[1]/mx*100)+'%"></u></i></div>';}).join(''):'';}
// ── pantalla Gastos ──
function gastos(root){var he=q('.cs-hero',root),ba=q('.cs-bal',root);if(!he||!ba||q('.cm-izq',root))return;
  var c=cuentas(),iz=nuevo('cm-izq'),de=nuevo('cm-der');
  Array.from(root.childNodes).forEach(function(n){(n===he||n===ba?iz:de).appendChild(n);});root.appendChild(iz);root.appendChild(de);
  var ft=q('.ft',he);if(ft&&he.classList.contains('nf')){ft.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/^\s*📷\s*/,'');});ft.insertAdjacentHTML('afterbegin',ic('cam',20));}
  if(ft&&!he.classList.contains('nf')){ft.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue='';});ft.insertAdjacentHTML('afterbegin',ic('cam',20));ft.setAttribute('aria-label','Cambiar foto');ft.title='Cambiar foto';}
  var v=q('.v',ba);if(v&&!q('span',v))v.classList.add('cm-mano');
  ba.insertBefore(nuevo('cm-dos','<span class="av e">E</span><span class="av g">G</span>'),ba.children[1]);
  if(c)ba.insertBefore(nuevo('cm-puso','<span><i class="cm-pt e"></i>'+(c.yo==='euge'?'Pusiste ':'Euge ')+c.$(c.euge)+'</span><span><i class="cm-pt g"></i>'+(c.yo==='gon'?'Pusiste ':'Gon ')+c.$(c.gon)+'</span><small>en '+MES[+c.mes.slice(5,7)-1].toLowerCase()+'</small>'),ba.children[2]);
  if(c&&c.cat.length)iz.appendChild(nuevo('cm-que',barras(c)));
  qq('.gc-it',de).forEach(function(r){var s=q('.c small',r),m=q('.m',r);if(!s||!m)return;
    var t=s.textContent.match(/^(\d+\/\d+) · (Pagaste|(\S+) pagó) (\$ [\d.,-]+)( · .*)?$/);
    if(t){var e=t[2]==='Pagaste'?c&&c.yo==='euge':t[3]==='Euge';s.innerHTML='<i class="cm-pt '+(e?'e':'g')+'"></i>'+(t[2]==='Pagaste'?'Pagaste vos':'Pagó '+t[3])+' · '+t[1]+escT((t[5]||'').replace('mitad y mitad','mitad'));
      var sm=q('small',m),b=q('b',m),x=b&&sm.textContent!=='histórico'?sm.textContent+' '+b.textContent:sm.textContent;m.innerHTML='<b>'+t[4]+'</b><small>'+escT(x)+'</small>';}
    r.tabIndex=0;r.setAttribute('role','button');});
  if(c)qq('.cs-k',de).forEach(function(k){var t=k.textContent.trim().split(' '),i=MES.map(function(x){return x.toUpperCase();}).indexOf(t[0].toUpperCase());if(i<0||!t[1])return;var tot=c.meses[t[1]+'-'+String(i+1).padStart(2,'0')];
    k.className='cs-k cm-mes';k.innerHTML='<h2>'+MES[i]+(t[1]===c.mes.slice(0,4)?'':' '+t[1])+'</h2>'+(tot?'<span>'+c.$(tot)+'</span>':'');});
  qq('.cs-card>b',de).forEach(function(b){if(b.textContent==='+'&&b.nextSibling)b.nextSibling.nodeValue=b.nextSibling.nodeValue.replace(' azul','');});}
function pinta(){var r=q('#cs-root');if(!r)return;document.body.classList.toggle('cm-sola',!q('#sidebar'));gastos(r);titulos(r);}
// ── ventanas ──
function hoja(ov){var sh=q('.cs-sh',ov);if(!sh)return;titulos(sh);if(sh.dataset.cm)return;sh.dataset.cm=1;var x=q('h3 button',sh);if(x)x.setAttribute('aria-label','Cerrar');
  var bl=function(s){var e=q(s,sh);while(e&&e.parentNode!==sh)e=e.parentNode;return e;};
  if(q('#cs-monto',sh)){sh.classList.add('cm-gasto');var h=q('h3',sh),nt=h.nextElementSibling&&h.nextElementSibling.classList.contains('cs-note')?h.nextElementSibling:h;
    var orden=['#cs-monto','#cs-desc','#cs-pago','#cs-parte','#cs-fecha','#cs-nc'].map(bl);var ant=nt;
    orden.forEach(function(e){if(!e)return;ant.after(e);ant=e;});bl('#cs-monto').classList.add('cm-monto');
    qq('.cs-seg',sh).forEach(function(s){if(s.children.length===4)s.classList.add('cm-4');});
    qq('#cs-pago button',sh).forEach(function(b,i){b.insertAdjacentHTML('afterbegin','<span class="av '+(i?'g':'e')+'">'+(i?'G':'E')+'</span>');});
    var cal=q('.gf-cal',sh);if(cal){cal.childNodes.forEach(function(n){if(n.nodeType===3)n.nodeValue='';});cal.insertAdjacentHTML('afterbegin',ic('cal',20));}
    var ca=q('#cs-calc',sh),gu=ca.nextElementSibling,pie=nuevo('cm-pie');gu.after(pie);pie.appendChild(ca);pie.appendChild(gu);}
  var pm=q('#cs-pm',sh);if(pm){sh.classList.add('cm-saldar');var c=cuentas(),seg=q('.cs-seg',sh);
    var ca2=nuevo('cm-quien');var dib=function(){var e=seg.children[0].classList.contains('on');var A='<span class="av e">E</span>',B='<span class="av g">G</span>';ca2.innerHTML=(e?A:B)+ic('de',24)+(e?B:A);};dib();seg.addEventListener('click',dib);
    seg.parentNode.before(ca2);var esNuevo=!qq('button',sh).some(function(b){return b.textContent==='Borrar pago';});
    if(c&&esNuevo&&c.origen.length){var sum=0,s=c.yo==='euge'?1:-1,f=function(n){return (n<0?'− ':'+ ')+c.$(Math.abs(n));};
      var L=c.origen.slice(0,4).map(function(o){sum+=o.v;return '<div><span><i class="cm-pt '+(o.pago==='euge'?'e':'g')+'"></i>'+escT(o.desc)+'</span><b>'+f(o.v*s)+'</b></div>';}).join(''),re=c.saldo-sum;
      if(Math.abs(re)>=1)L+='<div><span>Lo anterior</span><b>'+f(re*s)+'</b></div>';q('#cs-pf',sh).after(nuevo('cm-orig','<div class="cs-k">De dónde sale</div>'+L));}}}
// ── barra ──
function mas(ver){var m=q('#cm-mas');if(!m){m=nuevo('cm-mas');m.id='cm-mas';document.body.appendChild(m);}
  if(!ver){m.classList.remove('on');return barra();}
  var c=cuentas(),f=function(t,n,s){var b=q('#gbar [onclick*="csTabIr(\''+t+'\')"] svg');return '<button onclick="csTabIr(\''+t+'\');window.scrollTo(0,0)"><i>'+(b?b.outerHTML:'')+'</i><span>'+n+'<small>'+s+'</small></span>'+ic('de',18)+'</button>';};
  m.innerHTML='<div class="cm-cab"><h2>Más</h2><span class="cm-dos"><span class="av e">E</span><span class="av g">G</span></span></div><div class="cm-cu">'+(c?'<div class="cm-que">'+barras(c)+'</div>':'')+'<nav>'+f('resumen','Resumen','Por mes y por año')+f('obj','Objetivos','Cumplidos y deseos')+f('pf','Parque Futura','Departamentos, cobros y contratos')+f('cfg','Ajustes','Avisos, categorías y horarios')+(q('.gon-top button')?'<button class="cm-salir"><i>'+ic('sale',20)+'</i><span>Cerrar sesión</span></button>':'')+'</nav></div>';
  var s=q('.cm-salir',m);if(s)s.onclick=function(){q('.gon-top button').click();};m.classList.add('on');barra();}
function barra(){var b=q('#gbar');if(!b)return;var m=q('#cm-mas.on');
  if(!q('.cm-mas-b',b)){var n=nuevo('cm-nuevo',ic('mas',26)+'<span>Nuevo gasto</span>','button');n.setAttribute('aria-label','Agregar gasto');n.onclick=function(){csGastoAbrir();};b.appendChild(n);
    var k=nuevo('cm-mas-b',ic('menu',22)+'<span>Más</span>','button');k.onclick=function(){mas(!q('#cm-mas.on'));};b.appendChild(k);
    if(q('.gon-top button')){var s=nuevo('cm-sal-b',ic('sale',20)+'<span>Cerrar sesión</span>','button');s.onclick=function(){q('.gon-top button').click();};b.appendChild(s);}
    qq('button[onclick]',b).forEach(function(x){var t=x.getAttribute('onclick').match(/csTabIr\('(\w+)'/);if(!t)return;x.classList.add('cm-t-'+t[1]);if(t[1]==='pf')q('span:last-child',x).textContent='Parque Futura';});}
  var on=q('button.on',b);q('.cm-mas-b',b).classList.toggle('cm-on',!!m||!!(on&&/cm-t-(resumen|obj|pf|cfg)/.test(on.className)));b.classList.toggle('cm-ab',!!m);}
// Parque Futura es una sola: en Mi agenda abre su sección y en la app de Gon, su página. Con ya=1 (o casa.html#pf) se ve lo que se anotaba acá.
var ir=window.csTabIr;window.csTabIr=function(t,ya){if(t!=='pf'||ya)return ir(t);if(q('#sidebar'))goSection('parque');else location.href='parque.html';};
if(location.hash==='#pf'&&!q('#sidebar')){try{history.replaceState(null,'',location.pathname);}catch(e){}setTimeout(function(){window.csTabIr('pf',1);},0);}
window.addEventListener('cstab',function(){mas(false);});
document.addEventListener('keydown',function(e){if(!document.body.classList.contains('s-casa'))return;if(e.key==='Enter'&&e.target.matches&&e.target.matches('.gc-it[role=button]'))e.target.click();});
function mirar(el,op,fn){if(!el)return;new MutationObserver(fn).observe(el,op);fn();}
mirar(q('#cs-root'),{childList:true},pinta);
mirar(q('#cs-ov'),{childList:true,subtree:true},function(){hoja(q('#cs-ov'));});
mirar(document.body,{childList:true},function(){var b=q('#gbar');if(b&&!b._cm){b._cm=1;mirar(b,{childList:true},barra);}});
})();
