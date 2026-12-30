// ═══ PARQUE FUTURA · el plazo de cada contrato y su renovación ═══
// Un contrato dura 2 años desde el inicio, salvo que se haya puesto otra fecha de fin.
// Renovar arma una ficha nueva para el mismo depto (i.ant = la anterior) y deja la vieja entera, con sus aumentos y documentos (i.sig = la nueva).
// Los meses anteriores al inicio nuevo y los cerrados no cambian.
var PF_PLAZO=24;
function pfFinDe(ini){if(!/^\d{4}-\d{2}-\d{2}$/.test(ini||''))return '';var p=ini.split('-').map(Number),f=new Date(p[0],p[1]-1+PF_PLAZO,1),u=new Date(f.getFullYear(),f.getMonth()+1,0).getDate();f.setDate(Math.min(p[2],u+1)-1);return calISO(f);}
function pfVence(i){return i.fin||pfFinDe(i.ini);}
function pfVencido(i){var v=pfVence(i);return !!(i.activo&&i.n&&v&&pfDias(v)<0);}
// Quién ocupa el depto en un mes: si el contrato renovado todavía no empezó, sigue el anterior.
function pqInqEn(d,uid,k){var i=pqInq(d,uid),n=0;while(i&&i.ant&&i.ini&&k<i.ini.slice(0,7)&&n++<30){var a=pqInqId(d,i.ant);if(!a)break;i=a;}return i;}
function pqPrevios(d,i){var L=[],n=0;while(i&&i.ant&&n++<30){i=pqInqId(d,i.ant);if(i)L.push(i);}return L;}
function pqContrato(d,i){
  if(!i.activo){var s=i.sig&&pqInqId(d,i.sig);return s?'<div class="pqc"><b>Este contrato ya se renovó</b><p>El nuevo, a nombre de '+calEsc(s.n)+', rige desde '+(s.ini?pfFecha(s.ini):'ahora')+'.</p><button class="pq-sua" onclick="pqVerInq(\''+s.id+'\')">Ver el contrato nuevo</button></div>':'';}
  if(pqv.ren===i.id)return pqRenForm(i);
  var v=pfVence(i),dv=v?pfDias(v):null,ve=pfVencido(i),ce=!ve&&dv!=null&&dv<=90;
  return '<div class="pqc'+(ve?' ve':ce?' ce':'')+'"><b>'+(ve?'Contrato vencido':ce?(dv?'El contrato vence en '+dv+(dv===1?' día':' días'):'El contrato vence hoy'):'Contrato vigente')+'</b><p>'+(v?(ve?'Venció el ':'Hasta el ')+pfFecha(v):'Poné la fecha de inicio en Datos y te aviso cuando venza.')+'</p><button class="'+(ve||ce?'pqsi':'cj-l')+'" onclick="pqRenovar(\''+i.id+'\')">Renovar contrato</button></div>';}
function pqRenForm(i){
  var v=pfVence(i),ini=calISO(new Date());if(v){var z=calParse(v);z.setDate(z.getDate()+1);ini=calISO(z);}
  return '<div class="pq-alq pqr"><b>Contrato nuevo</b><small>El anterior queda guardado con sus aumentos y documentos.</small>'+
    '<label>A nombre de<input id="pq-r-n" value="'+calEsc(i.n)+'" data-a="'+calEsc(i.n)+'" oninput="pqRenNom(this)"></label><label>DNI<input id="pq-r-d" inputmode="numeric" value="'+calEsc(i.dni||'')+'"></label>'+
    '<label>Empieza<input id="pq-r-i" type="date" value="'+ini+'" onchange="document.getElementById(\'pq-r-f\').value=pfFinDe(this.value)"></label><label>Vence<input id="pq-r-f" type="date" value="'+pfFinDe(ini)+'"></label>'+
    '<label>Alquiler<input id="pq-r-m" inputmode="decimal" placeholder="Hoy paga '+$m(i.alq)+'"></label><label>Aumento<select id="pq-r-a">'+['Trimestral','Cuatrimestral','Mensual','Bimestral','Semestral','Anual'].map(function(o){return '<option'+(o===i.frec?' selected':'')+'>'+o+'</option>';}).join('')+'</select></label>'+
    '<p>Teléfono, correo y garantes pasan al nuevo y después los podés cambiar.</p><div class="pq-en"><button onclick="pqv.ren=\'\';rParque()">Cancelar</button><button class="pqsi" onclick="pqRenOk(\''+i.id+'\')">Guardar</button></div></div>';}
// Si cambia el nombre, el DNI que estaba era de otra persona: se vacía una vez.
function pqRenNom(e){var d=document.getElementById('pq-r-d');if(!e._v&&e.value.trim()!==e.getAttribute('data-a')){e._v=1;d.value='';}}
function pqRenovar(id){var i=pqInqId(pfLoad(),id);if(!i)return;pqv.ren=id;pqv.ed=-1;pq.al=false;if(pq.f!==i.u){pqv.t='mes';pqv.f=i.u;pqv.i='';pq.f=i.u;}if(!pfLoad().meses[pf_mes]||pq.v!=='mes'){pq.v='mes';if(!pfLoad().meses[pf_mes])pf_mes=Object.keys(pfLoad().meses).sort().pop();}rParque();var e=document.querySelector('.pqr');if(e)e.scrollIntoView({block:'center'});}
function pqVerInq(id){var i=pqInqId(pfLoad(),id);if(!i)return;pqv.i=id;pqv.f=i.u;pq.f=i.u;pqv.ren='';pqv.ed=-1;rParque();}
function pqRenOk(id){
  var g=function(x){return document.getElementById('pq-r-'+x);},n=g('n').value.trim(),ini=g('i').value,fin=g('f').value,m=pfNum(g('m').value),dni=g('d').value.trim(),fr=g('a').value,i0=pqInqId(pfLoad(),id);
  var mal=!n?['n','Poné a nombre de quién queda']:!ini?['i','Poné cuándo empieza']:i0.ini&&ini<=i0.ini?['i','Tiene que empezar después del contrato anterior']:!fin||fin<=ini?['f','Revisá la fecha de vencimiento']:m<=0?['m','Poné el alquiler nuevo']:null;
  if(mal){g(mal[0]).focus();showToast(mal[1]);return;}
  var nid='i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),k0=ini.slice(0,7);pqv.ren='';pqv.t='datos';pqv.i=nid;
  pqMod(function(d){var v=pqInqId(d,id),io=Object.assign({},v.ingreso||{});
    // el monto y los aumentos del anterior quedan escritos, así no dependen de los meses
    v.aum=pqAumLista(d,v);if(!v.fin)v.fin=pfVence(v);v.activo=false;v.sig=nid;
    d.inquilinos.push({id:nid,u:v.u,ant:id,n:n,dni:dni,dom:v.dom||'',tel:v.tel||'',mail:v.mail||'',notas:v.notas||'',gar:JSON.parse(JSON.stringify(v.gar||[])),alq:m,aum:[{m:m,f:ini}],ini:ini,fin:fin,frec:fr,ultAj:ini,activo:true,ingreso:io,salida:{},docs:[]});
    Object.keys(d.meses).forEach(function(k){var me=d.meses[k],l=me.lin&&me.lin[v.u];if(k<k0||me.cerrado||!l||l.vacio||!(l.inq===id||(!l.inq&&l.n===v.n)))return;l.inq=nid;l.n=n;l.alq=m;});
  },'Contrato renovado. Ya podés subir el PDF');}
// Los contratos que tuvo antes, con lo que pagaba y sus documentos.
function pqAntes(d,i){var L=pqPrevios(d,i);return L.length?'<h3 class="s">Contratos anteriores</h3>'+L.map(function(a){var A=pqAumLista(d,a);return '<details class="pqh"><summary><b>'+calEsc(a.n||'Sin nombre')+'</b><small>'+(a.ini?pfFecha(a.ini):'')+(pfVence(a)?' al '+pfFecha(pfVence(a)):'')+'</small></summary>'+A.map(function(x,j){return '<div class="da"><span>'+pqAumN(j)+(x.f?', '+pqMesTx(x.f):'')+'</span><b>'+$m(x.m)+'</b></div>';}).join('')+pqDocs(a,'contrato')+(a.gar||[]).map(function(g){return g.id?pqDocs(a,g.id):'';}).join('')+pqDocs(a,'')+'<button class="cj-l pq-edi" onclick="pfFichaPDF(\''+a.id+'\')">Ficha en PDF</button></details>';}).join(''):'';}
// Borrar un contrato renovado devuelve el lugar al anterior.
function pqRenVolver(d,id){var a=d.inquilinos.find(function(x){return x.sig===id;}),n=pqInqId(d,id);if(!a||!n)return;delete a.sig;if(!n.activo)return;a.activo=true;
  Object.keys(d.meses).forEach(function(k){var me=d.meses[k],l=me.lin&&me.lin[a.u];if(me.cerrado||!l||l.inq!==id)return;l.inq=a.id;l.n=a.n;l.alq=pqAlqDe(a,k);});}
