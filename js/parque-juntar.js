// ═══ PARQUE FUTURA · dos personas escriben a la vez ═══
// Lo usan Mi agenda y parque.html. La fila `parque_futura` es la versión de los dos. Cada dispositivo recuerda
// lo último que vio (la base): así sabe qué cambió cada uno y junta las dos partes sin pisar.
function pfIgual(a,b){
  if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
  var x=Object.keys(a).filter(function(k){return a[k]!==undefined;}),y=Object.keys(b).filter(function(k){return b[k]!==undefined;});
  return x.length===y.length&&x.every(function(k){return pfIgual(a[k],b[k]);});}
function pfObj(x){return !!x&&typeof x==='object'&&!Array.isArray(x);}
// b: base, l: este dispositivo, r: la nube. Si los dos cambiaron el mismo dato, queda el que se está guardando ahora (l).
function pfJuntar(b,l,r){
  if(pfIgual(l,r)||pfIgual(r,b))return l;if(pfIgual(l,b))return r;
  if(pfObj(l)&&pfObj(r)){var o={},B=pfObj(b)?b:{};Object.keys(r).concat(Object.keys(l)).forEach(function(k){if(k in o)return;var v=pfJuntar(B[k],l[k],r[k]);if(v!==undefined)o[k]=v;});return o;}
  if(Array.isArray(l)&&Array.isArray(r))return pfListas(Array.isArray(b)?b:[],l,r);
  return l===undefined?r:l;} // uno lo borró y el otro lo cambió: se conserva
function pfListas(b,l,r){
  var id=function(x){return pfObj(x)&&x.id;},todos=b.concat(l,r);
  if(todos.every(id)){
    var en=function(a,k){return a.find(function(x){return x.id===k;});},ks=[];r.concat(l).forEach(function(x){if(ks.indexOf(x.id)<0)ks.push(x.id);});
    return ks.map(function(k){return pfJuntar(en(b,k),en(l,k),en(r,k));}).filter(function(x){return x!==undefined;});}
  // Pagos, cargos y aumentos no tienen id. Mismo largo: cada uno corrigió algo en su lugar.
  if(b.length&&b.length===l.length&&b.length===r.length)return b.map(function(x,i){return pfJuntar(x,l[i],r[i]);});
  // Si no, queda lo que ninguno sacó y lo que sumó cada uno. Lo mismo anotado por los dos cuenta una vez.
  var resto=function(a,q){var z=a.slice();q.forEach(function(x){var i=z.findIndex(function(y){return pfIgual(x,y);});if(i>=0)z.splice(i,1);});return z;};
  var fuera=resto(b,l).concat(resto(resto(b,r),resto(b,l))),ml=resto(l,b),mr=resto(r,b),z=resto(b,fuera).concat(mr,resto(ml,mr));
  return z.length>1&&z.slice(1).every(function(x){return pfObj(x)&&x.f&&'m' in x&&'fr' in x;})?z.slice(0,1).concat(z.slice(1).sort(function(p,q){return p.f<q.f?-1:1;})):z;}

// io: leer() y poner(texto) lo de este dispositivo, base() y anotar(base,versión), ocupado(), nueva (puede crear la fila), t() fecha del último cambio propio.
// Devuelve 'igual', 'listo', 'espera' (alguien está escribiendo) o 'nada' (no hay fila). Si falla la conexión, tira error.
async function pfSincro(io){
  var U=SB_URL+'/rest/v1/hub_data',P=function(x){return Object.assign({},SB_H,{'Prefer':x});},J=JSON.stringify;
  for(var n=0;n<5;n++){
    var L=io.leer(),b=io.base(),r=await fetch(U+'?id=eq.parque_futura&select='+(b?'updated_at':'data,updated_at'),{headers:SB_H,cache:'no-store'});if(!r.ok)throw new Error(r.status);
    var f=(await r.json())[0],R=null;
    if(f&&b&&f.updated_at===b.v)R=b.d;
    else if(f&&b){r=await fetch(U+'?id=eq.parque_futura&select=data,updated_at',{headers:SB_H,cache:'no-store'});if(!r.ok)throw new Error(r.status);f=(await r.json())[0];}
    if(!R)R=f&&f.data&&f.data.pf||null;
    if(!R){
      if(!io.nueva||!L)return 'nada';
      r=await fetch(U,{method:'POST',headers:P('resolution=ignore-duplicates,return=minimal'),body:J({id:'parque_futura',data:{t:Date.now(),pf:JSON.parse(L)},updated_at:new Date().toISOString()})});if(!r.ok)throw new Error(r.status);
      continue;}
    var l=L?JSON.parse(L):null,M=!l?R:b?pfJuntar(b.d,l,R):io.t()<=(f.data.t||0)?R:pfJuntar(undefined,l,R),v=f.updated_at,mio=pfIgual(M,l),suyo=pfIgual(M,R);
    if(!mio&&io.ocupado())return 'espera';
    if(!suyo){
      r=await fetch(U+'?id=eq.parque_futura&select=updated_at&updated_at=eq.'+encodeURIComponent(v),{method:'PATCH',headers:P('return=representation'),body:J({data:{t:Date.now(),pf:M},updated_at:new Date().toISOString()})});if(!r.ok)throw new Error(r.status);
      var z=await r.json();if(!z.length)continue;v=z[0].updated_at;} // alguien guardó justo antes: se vuelve a leer
    var A=io.leer();
    if(A!==L){io.poner(J(pfJuntar(l,JSON.parse(A),M)));io.anotar(M,v);continue;} // cambió mientras subía
    if(!mio)io.poner(J(M));io.anotar(M,v);return mio&&suyo?'igual':'listo';}
  throw new Error('ocupada');}
