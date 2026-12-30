// ═══ PARQUE FUTURA · dentro de la carpeta de cada depto: alquiler base y aumentos, garantes y documentos ═══
// Los archivos van al espacio privado de la nube (casa-docs), nunca a uno público. En los datos queda solo el nombre y dónde está.
var pqv={f:'',t:'mes',ed:-1,sube:'',i:'',ren:''};
var PQ_ORD=['Primer','Segundo','Tercer','Cuarto','Quinto','Sexto','Séptimo','Octavo','Noveno','Décimo'];
function pqAumN(j){return j?(PQ_ORD[j-1]?PQ_ORD[j-1]+' aumento':'Aumento '+j):'Alquiler base inicial';}
function pqTab(t){pqv.t=t;pq.al=false;pqv.ed=-1;rParque();var f=document.querySelector('.pq-fi');if(f)f.scrollTop=0;}
function pqMesTx(k){return CAL_MESES[+k.slice(5,7)-1].toLowerCase()+' '+k.slice(0,4);}

// ── los aumentos, en orden ──
// Si todavía no se anotaron, se arman con lo que se cobró cada mes. Devuelve [{m,f,fr}], el primero es el alquiler base.
function pqAumLista(d,i){
  var a=(i.aum||[]).filter(function(x){return x&&x.m;});if(a.length)return a.map(function(x){return Object.assign({},x);});
  var L=[];Object.keys(d.meses).sort().forEach(function(k){var l=(d.meses[k].lin||{})[i.u];if(!l||l.vacio||!l.alq||!(l.inq===i.id||(!l.inq&&l.n===i.n)))return;if(!L.length||l.alq>L[L.length-1].m)L.push({m:l.alq,f:k+'-01'});});
  if(!i.alq)return L;if(!L.length)return [{m:i.alq,f:i.ini||''}];
  var z=L[L.length-1];if(z.m!==i.alq){if(i.ultAj&&i.ultAj.slice(0,7)>z.f.slice(0,7))L.push({m:i.alq,f:i.ultAj});else z.m=i.alq;}
  return L;}
// Cada cuánto fue: lo que se eligió al cargarlo o, si no, los meses que pasaron desde el anterior.
function pqAumFr(L,j,i){if(L[j].fr)return L[j].fr;var a=L[j-1]&&L[j-1].f,b=L[j].f,n=a&&b?(+b.slice(0,4)-a.slice(0,4))*12+(+b.slice(5,7)-a.slice(5,7)):0,r='';Object.keys(PF_FREC).forEach(function(k){if(PF_FREC[k]===n)r=k;});return r||i.frec||'';}
function pqAumEn(L,k){var r=L[0];L.forEach(function(x,j){if(j&&x.f&&x.f.slice(0,7)<=k)r=x;});return r?r.m:0;}
// Guarda la lista nueva. Los meses abiertos que tenían el monto de la lista pasan al nuevo; los cerrados y los cambiados a mano quedan.
function pqAumGuardar(d,i,L0,L){
  var p=L.slice(0,1),r=L.slice(1).sort(function(x,y){return (x.f||'9999')<(y.f||'9999')?-1:1;});L=p.concat(r);i.aum=L;
  var z=L[L.length-1];i.alq=z.m;if(L.length>1&&z.f)i.ultAj=z.f;else if(L0.length>1&&L.length===1)i.ultAj=z.f||i.ini||i.ultAj;
  Object.keys(d.meses).forEach(function(k){var me=d.meses[k],l=me.lin&&me.lin[i.u];if(me.cerrado||!l||l.vacio||!l.alq||!(l.inq===i.id||(!l.inq&&l.n===i.n)))return;var a=pqAumEn(L0,k),b=pqAumEn(L,k);if(a!==b&&l.alq===a)l.alq=b;});}
function pqAumProx(i,L){var pa=pfProxAjuste(i);if(pa)return pa.slice(0,7);var u=L[L.length-1],n=PF_FREC[i.frec];return u&&u.f&&n?pfMesMov(u.f.slice(0,7),n):'';}
function pqInqId(d,id){return d.inquilinos.find(function(x){return x.id===id;});}
function pqAumHTML(d,i){
  var L=pqAumLista(d,i),H=pfMesKey(),n=L.length,vig=0,h='<h3>Alquiler y aumentos</h3><ol class="pqa">';
  L.forEach(function(x,j){if(!j||(x.f&&x.f.slice(0,7)<=H))vig=j;});
  L.forEach(function(x,j){
    if(pqv.ed===j){h+='<li class="fo">'+pqAumForm(d,i,L,j)+'</li>';return;}
    var fr=j?pqAumFr(L,j,i):'',ant=j?L[j-1].m:0,pc=ant?Math.round((x.m/ant-1)*1000)/10:0,fu=x.f&&x.f.slice(0,7)>H;
    h+='<li class="'+(j===vig?'vi':fu?'fu':'')+'"><button '+(i.activo?'onclick="pqAumVer('+j+')" aria-label="Corregir '+pqAumN(j).toLowerCase()+'"':'disabled')+'><span><b>'+pqAumN(j)+(fr?' <i>'+fr.toLowerCase()+'</i>':'')+'</b><small>'+(x.f?(fu?'Empieza en ':'Desde ')+pqMesTx(x.f):'Sin fecha')+(j===vig&&n>1?' · es el que rige hoy':'')+'</small></span><span class="mo"><b>'+$m(x.m)+'</b>'+(pc?'<small>'+(pc>0?'+':'')+pfIn(pc)+'%</small>':'')+'</span></button></li>';});
  if(i.activo&&n){
    if(pq.al)h+='<li class="fo">'+pqAumForm(d,i,L,n)+'</li>';
    var pm=pqAumProx(i,L),paso=PF_FREC[i.frec]||0;
    for(var j=n+(pq.al?1:0);j<Math.max(5,n+1);j++){var k=pm&&pfMesMov(pm,paso*(j-n));h+='<li class="va'+(j===n&&k&&k<=H?' ya':'')+'"><span><b>'+pqAumN(j)+(i.frec?' <i>'+i.frec.toLowerCase()+'</i>':'')+'</b><small>'+(k?(j===n&&k<=H?'Ya le toca, desde ':'Le toca en ')+pqMesTx(k):'Sin fecha todavía')+'</small></span></li>';}
    h+='</ol>'+(pq.al?'':'<button class="pq-sua" onclick="pqv.ed=-1;pqFicha(\''+i.u+'\',1)">Cargar '+pqAumN(n).toLowerCase()+'</button>');
  }else h+='</ol>';
  if(!(i.aum||[]).some(function(x){return x&&x.m;})&&n&&L[0].f&&i.ini&&L[0].f.slice(0,7)>i.ini.slice(0,7))h+='<p class="pq-not">Lo armé con los meses que ya tenés cargados. Si el alquiler base era otro, tocalo y corregilo.</p>';
  return h;}
function pqAumForm(d,i,L,j){
  var nue=j===L.length,x=L[j]||{},H=pfMesKey(),pm=nue?pqAumProx(i,L):'',def=nue?(pm||H):(x.f||i.ini||H).slice(0,7),ant=j?L[j-1].m:0,fr=nue?i.frec:j?pqAumFr(L,j,i):'';
  if(nue&&L[j-1].f&&def<=L[j-1].f.slice(0,7))def=pfMesMov(L[j-1].f.slice(0,7),1);
  return '<div class="pq-alq"><b>'+pqAumN(j)+'</b>'+(j?'<small>Antes pagaba '+$m(ant)+'</small>':'')+
    '<label>Monto<input id="pq-al-m" inputmode="decimal" placeholder="$0" value="'+(x.m?$m(x.m):'')+'" oninput="pqAumPc(this.value,'+ant+')"></label>'+
    '<label>Rige desde<input id="pq-al-k" type="month" value="'+def+'"></label>'+
    (j?'<label>Aumento<select id="pq-al-f">'+['Trimestral','Cuatrimestral','Mensual','Bimestral','Semestral','Anual'].map(function(o){return '<option'+(o===fr?' selected':'')+'>'+o+'</option>';}).join('')+(fr?'':'<option selected value="">Elegí</option>')+'</select></label>':'')+
    '<p>Aparece solo desde ese mes. Los anteriores quedan como estaban. <b id="pq-al-p"></b></p><div class="pq-en"><button onclick="pqv.ed=-1;pqFicha(\''+i.u+'\')">Cancelar</button><button class="pqsi" onclick="pqAumOk(\''+i.id+'\','+j+')">Guardar</button></div>'+(!nue&&j?'<button class="cj-l pq-edi" onclick="pqAumBorrar(\''+i.id+'\','+j+')">Borrar este aumento</button>':'')+'</div>';}
function pqAumPc(v,a){v=pfNum(v);var p=v&&a?Math.round((v/a-1)*1000)/10:0;document.getElementById('pq-al-p').textContent=p?(p>0?'+':'')+pfIn(p)+'%':'';}
function pqAumVer(j){pq.al=false;pqv.ed=j;rParque();var e=document.getElementById('pq-al-m');if(e)e.focus();}
function pqAumOk(id,j){
  var eM=document.getElementById('pq-al-m'),eK=document.getElementById('pq-al-k'),eF=document.getElementById('pq-al-f'),m=pfNum(eM.value),k=eK.value,fr=eF?eF.value:'';
  if(!m){eM.focus();showToast('Poné el monto');return;}if(!/^\d{4}-\d{2}$/.test(k)){eK.focus();showToast('Poné desde qué mes rige');return;}
  var d0=pfLoad(),i0=pqInqId(d0,id),L=pqAumLista(d0,i0),nue=j===L.length;
  var choca=L.some(function(x,q){return q!==j&&x.f&&x.f.slice(0,7)===k;}),mal=j?L[0].f&&k<L[0].f.slice(0,7):L[1]&&L[1].f&&k>=L[1].f.slice(0,7);
  if(choca||mal){eK.focus();showToast(choca?'En ese mes ya hay otro monto cargado':j?'Ese mes es anterior al alquiler base':'El alquiler base va antes del primer aumento');return;}
  pq.al=false;pqv.ed=-1;
  pqMod(function(d){var i=pqInqId(d,id),A=pqAumLista(d,i),f=!nue&&A[j].f&&A[j].f.slice(0,7)===k?A[j].f:k+'-01',B=A.map(function(x){return Object.assign({},x);}),x=nue?{}:B[j];
    x.m=m;x.f=f;if(fr)x.fr=fr;if(nue)B.push(x);
    // los que ya estaban conservan su nombre aunque después cambie cada cuánto se ajusta
    B.forEach(function(y,q){if(q&&!y.fr){var z=pqAumFr(B,q,i);if(z)y.fr=z;}});
    if(fr&&j>=A.length-1)i.frec=fr;pqAumGuardar(d,i,A,B);},pqAumN(j)+' guardado desde '+pqMesTx(k));}
function pqAumBorrar(id,j){pqv.ed=-1;pqMod(function(d){var i=pqInqId(d,id),A=pqAumLista(d,i);if(!j||!A[j])return;var B=A.filter(function(x,q){return q!==j;});pqAumGuardar(d,i,A,B);},'Aumento borrado');}

// ── datos del inquilino y garantes ──
function pqDa(a){return a.filter(function(q){return q[1];}).map(function(q){var v=calEsc(String(q[1])),t=String(q[1]).replace(/[^\d+]/g,'');return '<div class="da"><span>'+q[0]+'</span><b>'+(q[0]==='Teléfono'&&t?'<a href="tel:'+t+'">'+v+'</a>':q[0]==='Correo'&&/^[^\s@"'<>]+@[^\s@"'<>]+$/.test(q[1])?'<a href="mailto:'+v+'">'+v+'</a>':v)+'</b></div>';}).join('');}
function pqPers(x){return [['Domicilio',x.dom],['DNI',x.dni],['Teléfono',x.tel],['Correo',x.mail]];}
function pqDatosFicha(d,i){
  var pa=pfProxAjuste(i),io=i.ingreso||{},ct=(i.docs||[]).some(function(x){return x.de==='contrato';}),ed=function(t,f){return '<button class="cj-l" onclick="pfInqAbrir(\''+i.id+'\',\''+f+'\')">'+t+'</button>';},falta=function(x){var f=pqPers(x).filter(function(q){return !q[1];}).map(function(q){return q[0]==='DNI'?q[0]:q[0].toLowerCase();});return f.length?'<p class="fal">Falta '+f.join(', ').replace(/, ([^,]*)$/,' y $1')+'</p>':'';};
  var g=(i.gar||[]).map(function(x,j){return '<div class="pqg"><strong>'+calEsc(x.n||'Garante sin nombre')+'</strong>'+pqDa(pqPers(x).concat([['Notas',x.obs]]))+falta(x)+(x.id?pqDocs(i,x.id):'')+pqSube(i,x.id||'g:'+j,'Sumar un documento suyo')+'</div>';}).join('');
  return '<section><h3>Inquilino'+ed('Editar','')+'</h3>'+pqDa(pqPers(i))+falta(i)+pqDa([['Contrato',i.ini||i.fin?pfFecha(i.ini)+' al '+pfFecha(pfVence(i)):''],['Aumento',i.frec?i.frec+(pa?', próximo '+pfFecha(pa):''):''],['Depósito',io.dep?$m(io.dep):''],['Llaves',io.llaves],['Notas',i.notas]])+
    '<h3 class="s">Otros documentos</h3>'+(pqDocs(i,'')+pqDocsCasa(d,i)||'<p class="fal">DNI, recibos, inventario, fotos: todo lo que tengas.</p>')+pqSube(i,'','Subir documentos')+
    '<div class="pq-en"><button onclick="pfFichaPDF(\''+i.id+'\')">Ficha en PDF</button>'+(i.activo?'<button onclick="pfInqAbrir(\''+i.id+'\',\'salida\')">Registrar salida</button>':'')+'</div></section>'+
    '<section>'+pqContrato(d,i)+'<h3>'+(i.activo?'Contrato vigente':'Contrato')+'</h3>'+(pqDocs(i,'contrato')||'<p class="fal">Subí el contrato en PDF y lo tenés siempre a mano.</p>')+pqSube(i,'contrato',ct?'Subir uno nuevo':'Subir contrato',!ct)+
    '<h3 class="s">Garantes'+ed(g?'Editar':'Sumar garante','garantes')+'</h3>'+(g||'<p class="fal">Todavía no cargaste ninguno.</p>')+pqAntes(d,i)+'</section>';}

// ── documentos ──
function pqTam(n){return !n?'':n>1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';}
function pqDocFila(x,on,bo,vie){var k=/pdf/.test(x.t)?'PDF':/^image\//.test(x.t)?'Foto':'Doc';return '<div class="pqd"><button class="ab" onclick="'+on+'"><i>'+k+'</i><span><b>'+calEsc(x.nom||'Archivo')+'</b><small>'+[vie,x.f?pfFecha(x.f):'',pqTam(x.s)].filter(Boolean).join(' · ')+'</small></span></button>'+(bo?'<button class="bo" aria-label="Borrar '+calEsc(x.nom||'archivo')+'" onclick="'+bo+'">'+plIc('x',16)+'</button>':'')+'</div>';}
// de: 'contrato', el id de un garante o '' (el resto, incluidos los de un garante que ya no está)
function pqDocs(i,de){var ids=(i.gar||[]).map(function(g){return g.id;}).filter(Boolean),pri=1;
  return (i.docs||[]).slice().reverse().filter(function(x){return de?x.de===de:x.de!=='contrato'&&ids.indexOf(x.de)<0;}).map(function(x){var v=de==='contrato'&&!pri?'Contrato anterior':'';pri=0;return pqDocFila(x,"pqDocVer('"+i.id+"','"+x.id+"')","pqDocBorrar('"+i.id+"','"+x.id+"')",v);}).join('');}
// Los que ya se habían subido desde Gastos casa para este depto: se ven, pero se administran allá.
function pqCasaDocs(uid){try{return ((JSON.parse(localStorage.getItem('hub_casa')||'{}').pf||{})['dp_'+uid]||{}).docs||[];}catch(e){return [];}}
function pqDocsCasa(d,i){return i.activo?pqCasaDocs(i.u).map(function(x,j){return pqDocFila(x,"pqDocCasa('"+i.u+"',"+j+")",'','De Gastos casa');}).join(''):'';}
function pqSube(i,de,t,pr){var ya=pqv.sube===i.id+'|'+de;return '<label class="pqs'+(pr?' pr':'')+(ya?' ya':'')+'">'+(ya?'Subiendo…':t)+'<input type="file" '+(de==='contrato'?'accept="application/pdf,image/*"':'multiple accept="application/pdf,image/*,.doc,.docx,.xls,.xlsx"')+(ya?' disabled':'')+' onchange="pqSubir(this,\''+i.id+'\',\''+de+'\')"></label>';}
var PQ_TIPOS={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',heic:'image/heic',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'};
async function pqSubir(inp,id,de){
  var fs=[].slice.call(inp.files||[]),ok=0,mal='';inp.value='';if(!fs.length||pqv.sube)return;var i0=pqInqId(pfLoad(),id);if(!i0)return;
  pqv.sube=id+'|'+de;rParque();
  for(var n=0;n<fs.length;n++){var f=fs[n],ex=(f.name.split('.').pop()||'').toLowerCase(),t=PQ_TIPOS[ex];
    if(!t){mal='“'+f.name+'” no se puede subir. Probá con PDF, foto, Word o Excel.';continue;}if(f.size>25*1048576){mal='“'+f.name+'” pesa más de 25 MB';continue;}
    try{var g=await ntComprimir(f);if(g!==f)t='image/jpeg';
      var p='dp_'+i0.u+'/'+id+'-'+Date.now().toString(36)+n+'-'+(g.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.-]+/g,'_').slice(-60)||'archivo');
      var r=await fetch(SB_URL+'/storage/v1/object/casa-docs/'+p,{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':t,'x-upsert':'false'},body:g});if(!r.ok)throw new Error(r.status);
      var d=pfLoad(),i=pqInqId(d,id);if(!i)throw new Error('sin ficha');
      if(de.slice(0,2)==='g:'){var g0=(i.gar||[])[+de.slice(2)];if(g0&&!g0.id)g0.id='g'+Date.now().toString(36);de=g0?g0.id:'';}
      (i.docs=i.docs||[]).push({id:'d'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+n,p:p,nom:f.name,t:t,s:g.size,f:calISO(new Date()),de:de});pfStore(d);ok++;
    }catch(e){console.warn('documento',e);mal='No se pudo subir “'+f.name+'”. Revisá la conexión y probá de nuevo.';}}
  pqv.sube='';if(aSection==='parque')rParque();showToast(mal||(ok>1?ok+' documentos guardados':de==='contrato'?'Contrato guardado':'Documento guardado'));}
function pqDocVer(id,x){var i=pqInqId(pfLoad(),id),f=i&&(i.docs||[]).find(function(y){return y.id===x;});return f?pqVisor(f):Promise.resolve();}
function pqDocCasa(uid,j){var f=pqCasaDocs(uid)[j];if(f)pqVisor(f);}
async function pqVisor(f){
  var o=document.createElement('div');o.className='pqvi';o.setAttribute('role','dialog');o.setAttribute('aria-label',f.nom||'Documento');o.innerHTML='<header><b>'+calEsc(f.nom||'Documento')+'</b><a hidden>Descargar</a><button aria-label="Cerrar">'+plIc('x',20)+'</button></header><div class="ve"><p>Abriendo…</p></div>';
  var u='',foco=document.activeElement,cer=function(){document.removeEventListener('keydown',te,true);o.remove();if(u)setTimeout(function(){URL.revokeObjectURL(u);},60000);try{foco.focus({preventScroll:true});}catch(e){}},te=function(e){if(e.key==='Escape'){e.stopPropagation();cer();}};
  document.addEventListener('keydown',te,true);o.querySelector('button').onclick=cer;document.body.appendChild(o);o.querySelector('button').focus();var c=o.querySelector('.ve');
  try{var r=await fetch(SB_URL+'/storage/v1/object/authenticated/casa-docs/'+f.p,{headers:{'apikey':SB_KEY}});if(!r.ok)throw new Error(r.status);
    var im=/^image\/(jpe?g|png|webp|heic)$/.test(f.t),pdf=f.t==='application/pdf';u=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:im||pdf?f.t:'application/octet-stream'}));if(!o.isConnected)return;
    var a=o.querySelector('a');a.href=u;a.download=f.nom||'documento';a.hidden=false;
    c.innerHTML=im?'<img alt="">':pdf?'<iframe title="Documento"></iframe>':'<p>Este archivo se abre afuera. Tocá Descargar.</p>';var e=c.querySelector('img,iframe');if(e)e.src=u;
  }catch(e){console.warn('documento',e);c.innerHTML='<p>No se pudo abrir. Revisá la conexión y probá de nuevo.</p>';}}
async function pqDocSacar(p){var r=await fetch(SB_URL+'/storage/v1/object/casa-docs/'+p,{method:'DELETE',headers:{'apikey':SB_KEY}});if(!r.ok&&r.status!==404&&r.status!==400)throw new Error(r.status);}
async function pqDocBorrar(id,x){var i=pqInqId(pfLoad(),id),f=i&&(i.docs||[]).find(function(y){return y.id===x;});if(!f||!confirm('¿Borrar “'+f.nom+'”? No se puede recuperar.'))return;
  try{await pqDocSacar(f.p);}catch(e){showToast('No se pudo borrar. Probá de nuevo.');return;}
  var d=pfLoad();i=pqInqId(d,id);if(!i)return;i.docs=(i.docs||[]).filter(function(y){return y.id!==x;});pfStore(d);rParque();showToast('Documento borrado');}
