// ═══ Finanzas · categorías: nombre, fija o variable, y cuáles se ofrecen ═══
// Rige desde enero de 2027: los años anteriores se siguen viendo como estaban. Nunca toca un movimiento.
// Queda en hub_fin_plan (n: nombre, g: grupo, oc: fuera de la lista, de: año desde el que existe).
function fkAnio(){return typeof cg==='object'&&cg&&cg.f&&document.getElementById('cg')?cg.f.getFullYear():anioVer;}
function fkOc(c,y){var p=fnPlan();y=y||fkAnio();return !!((p.de||{})[c]>y||y>=2027&&(p.oc||{})[c]);}
function fkNom(r){var n=fnPlan().n||{};Object.keys(n).forEach(function(k){if(r[k])r[k]={l:n[k],c:r[k].c};});return r;}
var _allCFk=allC;allC=function(){var r=_allCFk();return fkAnio()>=2027?fkNom(r):r;};
function fkC(){return fkNom(_allCFk());}
// Lo que se sacó de la lista no se ofrece para cargar, pero sigue estando donde ya se usó.
var _cgMasFk=cgMas;cgMas=function(q,t,n,def,ve){if(q!=='cat')return _cgMasFk(q,t,n,def,ve);return _cgMasFk(q,t,9999,def,ve).filter(function(k){return !fkOc(k);}).slice(0,n);};
var _f7SFk=f7Servicios;f7Servicios=function(y,m){var n=y>=2027?fnPlan().n||{}:{},l=_f7SFk(y,m).filter(function(s){return s.pago||!fkOc(s.cat,y);});l.forEach(function(s){if(n[s.cat]&&l.filter(function(x){return x.cat===s.cat;}).length===1)s.d=n[s.cat];});return l;};
// Si en el chat se escribe el nombre nuevo de una categoría, también se entiende.
var _fvPFk=fvParse;fvParse=function(t){var r=_fvPFk(t),n=fkAnio()>=2027?fnPlan().n||{}:{},q=' '+fvNorm(t||'')+' ';if(r&&(!r.cat||r.cat==='otros'||r.cat==='otros_ing'))Object.keys(n).some(function(k){var x=fvNorm(n[k]).trim();if(x.length<3||q.indexOf(' '+x+' ')<0||fkOc(k)||cgTipo(k)!==(r.tipo==='ing'?'ing':'gasto'))return false;r.cat=k;return true;});return r;};

function fkUsos(){var u={};todosAnios().forEach(function(a){a[1].forEach(function(M){(M.txns||[]).forEach(function(t){u[t.cat]=(u[t.cat]||0)+1;});});});return u;}
function fnCats(){var g=fnDe(2027),u=fkUsos(),C=fkC(),K=Object.keys(C).sort(function(a,b){return (u[b]||0)-(u[a]||0)||C[a].l.localeCompare(C[b].l);}),fu=K.filter(function(c){return fkOc(c,2027);}),
    caja=function(k,ti,ex,nu){var l=K.filter(function(c){return g(c)===k&&!fkOc(c,2027);});return '<section class="bl"><div class="cab"><h2>'+ti+'</h2>'+(nu?'<button class="ver" onclick="fkFicha(\'\',\''+k+'\')">+ Nueva</button>':'')+'</div><p class="exp">'+ex+'</p><div class="fks">'+l.map(function(c){return '<button class="lf fk" onclick="fkFicha(\''+calEsc(c)+'\')"><i>'+f7Ic(c,16)+'</i><span>'+calEsc(C[c].l)+'</span>'+v3Ic('chev',14)+'</button>';}).join('')+'</div></section>';};
  return '<p class="exp"><b>Rige desde enero de 2027.</b> Tocá una para cambiarle el nombre, pasarla de fija a variable o sacarla. 2026 queda como está.</p><div class="tres fkt"><div>'+caja('f','Fijas','Lo que pagás todos los meses',1)+'</div><div>'+caja('v','Variables','Lo que cambia mes a mes',1)+'</div><div>'+caja('ing','Ingresos','De dónde te entra plata')+
    (fu.length?'<section class="bl"><div class="cab"><h2>Fuera de la lista</h2></div><p class="exp">No aparecen para cargar. Tocá una para volver a ponerla</p><div class="chs">'+fu.map(function(c){return '<button class="chp" onclick="fkSaca(\''+calEsc(c)+'\',0)">'+calEsc(C[c].l)+'</button>';}).join('')+'</div></section>':'')+'</div></div>';}

var fk=null;
function fkFicha(c,g0){var g=c?fnDe(2027)(c):g0,no=c?fkC()[c].l:'',u=c?fkUsos()[c]||0:0;fk={c:c,g:g,g0:g};
  fnHoja('fnk',c?no:'Nueva categoría','<label class="fn-c"><span>Nombre</span><input id="fnk-n" autocomplete="off" maxlength="28" placeholder="Por ejemplo, peluquería" value="'+calEsc(no)+'"></label><div id="fnk-g"></div>'+(u?'<p class="fk-u">Tiene '+(u===1?'1 movimiento':u+' movimientos')+'. No se borra ni cambia ninguno.</p>':''),
    '<button type="button" class="cg-ok" onclick="fkGuarda()">Guardar</button>'+(c?'<div class="fn-pie"><button type="button" onclick="fnFuera(\'fnk\');fkSaca(\''+calEsc(c)+'\',1)">Sacar de la lista</button></div>':''));fkPinta();if(!c)ctEl('fnk-n').focus();}
function fkPinta(){ctEl('fnk-g').innerHTML=fk.g==='f'||fk.g==='v'?'<h3>¿Es fija o variable?</h3><div class="cg-fv">'+cgChip(fk.g==='f','Fija',"fk.g='f';fkPinta()")+cgChip(fk.g==='v','Variable',"fk.g='v';fkPinta()")+'</div>':'';}
function fkGrupo(p,c,g){p.g=p.g||{};p.g[c]=g;}
function fkGuarda(){var no=ctEl('fnk-n').value.trim(),c=fk.c,f=fnFoto(),C=fkC(),p;if(!no){ctEl('fnk-n').focus();showToast('Escribí el nombre');return;}
  if(Object.keys(C).some(function(k){return k!==c&&fvNorm(C[k].l).trim()===fvNorm(no).trim();})){showToast('Ya hay una categoría con ese nombre');return;}
  if(!c){c=cgCrea(no,fk.g==='f',0);p=fnPlan();fkGrupo(p,c,fk.g);p.de=p.de||{};p.de[c]=2027;if(p.oc)delete p.oc[c];fnPlanStore(p);}
  else{p=fnPlan();if(no!==C[c].l){p.n=p.n||{};p.n[c]=no;}if(fk.g!==fk.g0)fkGrupo(p,c,fk.g);fnPlanStore(p);}
  if(fk.g==='f'){var L=fxLista(aM);if(!L.some(function(x){return x.cat===c;})){L.push({id:'fx'+Date.now().toString(36),desc:no,cat:c,mp:(fnUlt(c)||{}).b||'',manual:true});fxStore(L);}}
  AC=allC();fnFuera('fnk');fnListo(f,fk.c?'Guardado: '+no:'Sumaste '+no);}
function fkSaca(c,x){var f=fnFoto(),p=fnPlan(),no=fkC()[c].l;p.oc=p.oc||{};if(x)p.oc[c]=1;else delete p.oc[c];fnPlanStore(p);fnListo(f,x?'Sacaste '+no+' de la lista':no+' volvió a la lista');}
