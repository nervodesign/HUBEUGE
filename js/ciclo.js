// ═══ MI CICLO (dentro de Salud) ═══
// hub_ciclo: { 'AAAA-MM-DD': { f: 1 leve | 2 media | 3 abundante, s: [síntomas] } }. Es información íntima: solo en los datos privados.
if(SB_SYNC_KEYS.indexOf('hub_ciclo')<0)SB_SYNC_KEYS.push('hub_ciclo');
var ci_dia='',ci_mes='';
var CI_SIN=['Cólicos','Dolor de cabeza','Hinchazón','Cansancio','Dolor de pechos','Cambios de ánimo','Antojos','Granitos'];
function ciL(){try{return JSON.parse(localStorage.getItem('hub_ciclo')||'{}')||{};}catch(e){return {};}}
function ciGuardar(l){localStorage.setItem('hub_ciclo',JSON.stringify(l));markUpdated('hub_ciclo');sbSchedulePush();}
// Junta los días marcados en períodos (un día salteado en el medio no los separa).
function ciPeriodos(){var o=[],l=ciL();Object.keys(l).filter(function(k){return l[k].f;}).sort().forEach(function(k){var u=o[o.length-1];if(u&&plDif(u.f,k)<=2)u.f=k;else o.push({i:k,f:k});});
  o.forEach(function(p,n){p.dias=plDif(p.i,p.f)+1;p.largo=o[n+1]?plDif(p.i,o[n+1].i):0;});return o;}
// Estimación simple: promedio de los últimos 6 ciclos (o 28 días si todavía no hay dos cargados).
function ciDatos(){var ps=ciPeriodos(),u=ps[ps.length-1];if(!u)return null;
  var pr=function(a){return Math.round(a.reduce(function(x,y){return x+y;},0)/a.length);},ls=ps.map(function(p){return p.largo;}).filter(function(n){return n>=15&&n<=60;}).slice(-6),h=plHoy();
  var cerr=ps.filter(function(p){return plDif(p.f,h)>1;}).slice(-6),la=ls.length?pr(ls):28;
  return {ps:ps,u:u,la:la,real:ls.length,du:cerr.length?pr(cerr.map(function(p){return p.dias;})):0,dia:plDif(u.i,h)+1,prox:plMas(u.i,la)};}
function ciTexto(d){if(!d)return ['Mi ciclo','Tocá para cargar tu última menstruación'];
  var f=plDif(plHoy(),d.prox),x=calParse(d.prox),fe=x.getDate()+' de '+CAL_MESES[x.getMonth()].toLowerCase();
  return ['Día '+d.dia+' del ciclo',f>1?'Próxima estimada: '+fe+', en '+f+' días':f===1?'Próxima estimada: mañana':f===0?'Próxima estimada: hoy':'Se estimaba para el '+fe];}
function ciFila(){var t=ciTexto(ciDatos());return '<div class="pl-card" style="margin:8px 0 24px">'+plFila(t[0],t[1],'ciAbrir()','abajo')+'</div>';}
function ciAbrir(){ci_dia=plHoy();ci_mes=ci_dia.slice(0,7);ciPinta();}
function ciMes(n){var d=calParse(ci_mes+'-01');ci_mes=calISO(new Date(d.getFullYear(),d.getMonth()+n,1)).slice(0,7);ciPinta();}
function ciElegir(iso){ci_dia=iso;ciPinta();}
function ciMarcar(){var l=ciL(),x=l[ci_dia]||(l[ci_dia]={});if(x.f)delete x.f;else x.f=2;ciFin(l);}
function ciFlujo(v){var l=ciL();l[ci_dia].f=+v;ciFin(l);}
function ciSintoma(i){var l=ciL(),x=l[ci_dia]||(l[ci_dia]={}),s=x.s||[],n=CI_SIN[i],k=s.indexOf(n);if(k<0)s.push(n);else s.splice(k,1);if(s.length)x.s=s;else delete x.s;ciFin(l);}
function ciFin(l){if(l[ci_dia]&&!Object.keys(l[ci_dia]).length)delete l[ci_dia];ciGuardar(l);ciPinta();if(aSection==='objetivo')rObjetivo();}
function ciPinta(){
  var l=ciL(),d=ciDatos(),t=ciTexto(d),h=plHoy(),m=calParse(ci_mes+'-01'),ini=(m.getDay()+6)%7,n=new Date(m.getFullYear(),m.getMonth()+1,0).getDate(),c='',x=l[ci_dia]||{};
  for(var i=0;i<ini;i++)c+='<span></span>';
  for(i=1;i<=n;i++){var f=ci_mes+'-'+String(i).padStart(2,'0'),r=l[f]||{},q=d&&f>h&&plDif(d.prox,f)>=0&&plDif(d.prox,f)<(d.du||5),fut=f>h;
    c+='<button class="'+(r.f?'si ':'')+(q?'est ':'')+(f===ci_dia?'on ':'')+(f===h?'hoy':'')+'" '+(fut?'disabled ':'')+'aria-pressed="'+(f===ci_dia)+'" aria-label="'+plFecha(f)+(r.f?', con menstruación':q?', fecha estimada':'')+'" onclick="ciElegir(\''+f+'\')"><b>'+i+'</b>'+(r.s?'<i></i>':'')+'</button>';}
  plAbrir('<h2 class="g">Mi ciclo</h2><p class="pl-p"><b>'+(d?t[0]:'Marcá el primer día de tu última menstruación')+'</b>'+(d?'<br>'+t[1]:'')+'</p>'+
    '<div class="pl-sem"><button aria-label="Mes anterior" onclick="ciMes(-1)">'+plIc('chev',18)+'</button><span>'+CAL_MESES[m.getMonth()]+' '+m.getFullYear()+'</span><button aria-label="Mes siguiente" onclick="ciMes(1)">'+plIc('chev',18)+'</button></div>'+
    '<div class="ci-mes">'+['L','M','M','J','V','S','D'].map(function(k){return '<small>'+k+'</small>';}).join('')+c+'</div>'+
    '<div class="ci-ref"><span><i class="si"></i>Menstruación</span><span><i class="est"></i>Estimada</span><span><i class="pt"></i>Síntomas</span></div>'+
    '<div class="pl-lt" style="margin-top:24px"><span>'+plFecha(ci_dia)+(ci_dia===h?' · hoy':'')+'</span></div>'+
    (x.f?plSegm([['1','Leve'],['2','Media'],['3','Abundante']],String(x.f),'ciFlujo'):'')+
    '<div class="ci-sin">'+CI_SIN.map(function(k,j){var on=(x.s||[]).indexOf(k)>=0;return '<button class="'+(on?'on':'')+'" aria-pressed="'+on+'" onclick="ciSintoma('+j+')">'+k+'</button>';}).join('')+'</div>'+
    (d?'<div class="pl-lt" style="margin-top:32px"><span>Tus ciclos</span></div><div class="pl-card">'+d.ps.slice(-6).reverse().map(function(p){return '<div class="ci-h"><b>'+plFecha(p.i)+'</b><small>'+p.dias+(p.dias===1?' día':' días')+' de menstruación'+(p.largo?' · ciclo de '+p.largo+' días':' · ciclo en curso')+'</small></div>';}).join('')+'</div>'+
      '<p class="ci-nota">'+(d.real?'La fecha se estima con el promedio de tus ciclos: '+d.la+' días.':'Todavía no hay dos ciclos cargados: la fecha se estima con 28 días.')+' Es orientativa: no sirve como método anticonceptivo ni reemplaza una consulta.</p>':''),
    '<button class="pl-btn'+(x.f?' g':'')+'" onclick="ciMarcar()">'+(x.f?'Quitar este día':ci_dia===h?'Me vino hoy':'Marcar menstruación')+'</button>');
  pl_ult=['ciAbrir'];}
