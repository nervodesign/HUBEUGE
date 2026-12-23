
// ═══════════════════════════════════════════════════════
//  ESTADO GLOBAL
// ═══════════════════════════════════════════════════════
const MESES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const MS=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const DIAS_S=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];

// ── VISTA ACTIVA ──
let aSection='dashboard'; // dashboard|gym|habits|gratitud|fin
let aV='month';           // para finanzas: month|anual|inv|limits
let aM=new Date().getMonth();
// Finanzas arranca siempre en el mes corriente
const DC={};

// ═══════════════════════════════════════════════════════
//  GYM DATA
// ═══════════════════════════════════════════════════════

const DEF_RUTINAS=[
  {dia:'Lunes',nombre:'Piernas — Énfasis Glúteos',kcal:320,grupos:'Glúteos · Isquiotibiales · Cuádriceps · Gemelos',
   foco:'Glúteo mayor y medio · Fuerza + tonificación',
   duracion:'60–75 min',descanso:'60–90 seg entre series',
   progresion:'Aumentá peso o reps cada semana',
   clave:'La técnica > el peso. Enfocate en sentir el músculo que trabajás.',
   ejercicios:[
    {nombre:'Hip Thrust',series:4,reps:'8-10',
     musculo:'Glúteo mayor · Isquiotibiales',
     consejo:'Apoyá la parte alta de la espalda en el banco. Pies a la anchura de las caderas. Empujá con los talones y subí la cadera contrayendo el glúteo. Pausá 1 seg arriba. No hiperextiendas la zona lumbar.',
     peso_ref:'Peso desafiante'},
    {nombre:'Patada de glúteo en polea',series:3,reps:'10-12 c/lado',
     musculo:'Glúteo mayor (aislamiento)',
     consejo:'Colocá la tobillera y agarrate para estabilidad. Llevá la pierna hacia atrás y ligeramente hacia arriba. Contraé el glúteo al final del movimiento. Volvé lento a la posición inicial. Controlado, sin impulso.',
     peso_ref:'Moderado, controlado'},
    {nombre:'Peso muerto rumano',series:3,reps:'10',
     musculo:'Isquiotibiales · Glúteo mayor',
     consejo:'Pies a la anchura de las caderas. Bajá la cadera hacia atrás manteniendo la espalda recta. Descendé hasta sentir el estiramiento en los femorales. Volvé empujando la cadera hacia adelante. No flexiones mucho las rodillas.',
     peso_ref:'Sentí el estiramiento atrás'},
    {nombre:'Sentadilla / Prensa de piernas',series:3,reps:'10-12',
     musculo:'Cuádriceps · Glúteo mayor',
     consejo:'Sentadilla: bajá hasta 90° manteniendo la espalda recta. Prensa: empujá la plataforma sin bloquear las rodillas. Rodillas alineadas con los pies. Elegí la opción según tu energía y objetivo.',
     peso_ref:'Elegí según energía'},
    {nombre:'Abducción de cadera (máquina)',series:3,reps:'15-20',
     musculo:'Glúteo medio (forma lateral)',
     consejo:'Ajustá la máquina a tu medida. Abrí las piernas empujando con las rodillas hacia afuera. Mantené el core activo y la espalda apoyada. Volvé lento a la posición inicial. Movimiento lento, sin impulso.',
     peso_ref:'Lento, sin rebote'},
    {nombre:'Elevación de talones (pantorrillas)',series:3,reps:'15-20',
     musculo:'Gemelos · Sóleo',
     consejo:'Apoyá la punta de los pies en un escalón o máquina. Elevá los talones contrayendo las pantorrillas. Pausá arriba 1 segundo y bajá lento. No rebotes.',
     peso_ref:'Pausá arriba 1 seg'},
    {nombre:'Cinta inclinada (opcional)',series:1,reps:'10-15 min',
     musculo:'Glúteos · Piernas · Cardio',
     consejo:'Velocidad 4.5–6 km/h, inclinación 6–8%. Quema grasa sin perder músculo. Mejora la resistencia y activa glúteos y piernas. Bajo impacto, ideal para definir.',
     peso_ref:'Cardio final'}
  ]},
  {dia:'Martes',nombre:'Tren Superior — Brazos + Hombros + Pecho',kcal:240,grupos:'Espalda · Hombros · Bíceps · Tríceps · Pecho',
   foco:'Tonificar, definir y dar forma al tren superior',
   duracion:'45–60 min',descanso:'45–90 seg entre series',
   progresion:'Regla de oro: si completás el rango de reps con buena técnica y te sobran 1–2, subí el peso la próxima sesión.',
   clave:'Calentá 5–10 min antes. Usá pesos que te desafíen en las últimas reps. Hidratate y descansá bien.',
   ejercicios:[
    {nombre:'Jalón al pecho (polea)',series:4,reps:'10',
     musculo:'Espalda · Dorsales',
     consejo:'Llevá la barra al pecho, no al cuello. Codos hacia abajo y atrás. Apretá los dorsales al bajar. No balancees el cuerpo. Postura erguida y abdomen firme.',
     peso_ref:'Semana 1: base · +2,5kg c/semana'},
    {nombre:'Elevaciones laterales',series:3,reps:'12-15',
     musculo:'Hombros · Deltoides',
     consejo:'Subí los brazos hasta la altura de los hombros. Codos ligeramente flexionados. No uses impulso, movimiento controlado. Sentí la contracción en el deltoides.',
     peso_ref:'Cuando llegues a 15 reps, subí 0,5–1kg'},
    {nombre:'Press de hombros (mancuernas)',series:3,reps:'10',
     musculo:'Hombros · Deltoides · Tríceps',
     consejo:'Empujá las mancuernas hacia arriba sin bloquear completamente los codos. Bajá controlado hasta la altura de los hombros. Mantené la espalda recta y el core firme.',
     peso_ref:'Semana 1: base · +1–2kg c/semana'},
    {nombre:'Curl en polea (barra)',series:3,reps:'10-12',
     musculo:'Bíceps',
     consejo:'Codos pegados al cuerpo. Subí la barra contrayendo el bíceps. Bajá lento y controlado. No uses el cuerpo para ayudar.',
     peso_ref:'Subí 0,5–1kg cuando completes las 3 series al máximo'},
    {nombre:'Curl martillo (mancuernas)',series:3,reps:'12',
     musculo:'Bíceps · Braquial',
     consejo:'Agarre neutro (palmas enfrentadas). Codos pegados al cuerpo. Subí hasta donde sentís la contracción. Bajá controlado.',
     peso_ref:'Incrementá 0,5–1kg por mancuerna cuando completes 3×12 limpias'},
    {nombre:'Tríceps en polea (cuerda)',series:3,reps:'12',
     musculo:'Tríceps',
     consejo:'Empujá la cuerda hacia abajo separando las puntas. Codos pegados al cuerpo. Extendé completamente sin bloquear. Sentí la contracción en el tríceps.',
     peso_ref:'Subí 0,5–1kg cuando completes 3×12 con buena técnica'},
    {nombre:'Fondos en banco',series:3,reps:'10',
     musculo:'Tríceps · Pecho · Hombros',
     consejo:'Manos en el borde del banco. Bajá controlado flexionando los codos. No dejes caer el cuerpo rápido. Subí hasta extender los brazos.',
     peso_ref:'Cuando completes 3×10, añadí peso en las piernas o una mochila'},
    {nombre:'Press de pecho (banco o máquina)',series:3,reps:'10',
     musculo:'Pecho · Tríceps · Hombros',
     consejo:'Bajá las mancuernas hasta la altura del pecho. Codos a 45° aprox. Empujá hacia arriba contrayendo el pecho. No arquees la espalda.',
     peso_ref:'Semana 1: base · +2,5kg c/semana'},
    {nombre:'Jumping jacks + Caminata (opcional)',series:3,reps:'20 reps / 10 min',
     musculo:'Cardio · Abdomen · Glúteos',
     consejo:'Mantené ritmo constante. Activa abdomen y glúteos. Usá esta parte para acelerar tu definición. Aumentá 5–10 reps por semana o 2–3 min de caminata.',
     peso_ref:'Cardio final — opcional'}
  ]},
  {dia:'Miércoles',nombre:'Caminata activa',kcal:280,grupos:'Cardio · Recuperación activa',
   foco:'Movimiento suave · Recuperación · Quema de grasa',
   duracion:'45–60 min',descanso:'—',
   progresion:'Aumentá el tiempo o la inclinación cada semana',
   clave:'Mantené un ritmo cómodo donde puedas hablar. Hidratate bien antes y después.',
   ejercicios:[
    {nombre:'Caminata al aire libre o cinta',series:1,reps:'45–60 min',
     musculo:'Piernas · Glúteos · Cardio',
     consejo:'Ritmo moderado, podés ir con música o podcast. Si usás cinta: velocidad 5–6 km/h, inclinación 4–6% para activar más glúteos. Ideal para recuperarse del día anterior.',
     peso_ref:'Ritmo cómodo'},
    {nombre:'Stretching post-caminata',series:1,reps:'10–15 min',
     musculo:'Isquios · Cuádriceps · Gemelos · Cadera',
     consejo:'Estirá cuádriceps, isquiotibiales, gemelos y cadera. Mantené cada posición 30–45 segundos sin rebotar. Respirá profundo y soltá la tensión progresivamente.',
     peso_ref:'Sin apuro, respirá'}
  ]},
  {dia:'Jueves',nombre:'Piernas — Énfasis Cuádriceps / Glúteo',kcal:340,grupos:'Cuádriceps · Glúteo mayor · Glúteo medio · Isquiotibiales · Gemelos',
   foco:'Fuerza + volumen + definición — Primero lo más exigente para mejor rendimiento',
   duracion:'60–75 min',descanso:'60–90 seg entre series',
   progresion:'Aumentá el peso cuando completes todas las reps con buena técnica. Subí 1–2 reps por semana o 2,5–5% de carga.',
   clave:'Técnica > peso. Alimentación: déficit calórico moderado y proteína suficiente. Hidratate y dormí 7–8 hs.',
   ejercicios:[
    {nombre:'Sentadilla profunda (barra o mancuernas)',series:4,reps:'8-12',
     musculo:'Cuádriceps · Glúteo mayor · Isquiotibiales · Core',
     consejo:'Pies a la anchura de los hombros. Bajá controlando hasta 90° o más. Rodillas alineadas con los pies. Mantené el core firme y la espalda recta. Empujá el suelo para volver a subir.',
     peso_ref:'Peso desafiante pero controlado'},
    {nombre:'Prensa de piernas',series:4,reps:'10-12',
     musculo:'Cuádriceps · Glúteo mayor · Isquiotibiales',
     consejo:'Colocá los pies al ancho de los hombros. Bajá hasta formar 90° sin despegar la espalda. Empujá la plataforma sin bloquear las rodillas. Controlá el movimiento en todo momento. Enfocate en la conexión muscular.',
     peso_ref:'Enfocate en la conexión muscular'},
    {nombre:'Bulgarian split squat (mancuernas)',series:3,reps:'10-12 c/pierna',
     musculo:'Cuádriceps · Glúteo mayor · Glúteo medio · Isquiotibiales',
     consejo:'Apoyá el empeine en el banco. Pie delantero firme y estable. Bajá la cadera en línea recta. Mantené el torso recto y el core firme. No dejes que la rodilla pase la punta del pie.',
     peso_ref:'Controlá la bajada y la estabilidad'},
    {nombre:'Extensión de piernas (máquina)',series:3,reps:'12-15',
     musculo:'Cuádriceps (énfasis)',
     consejo:'Ajustá la máquina a tu medida. Levantá los pies extendiendo las piernas completamente. Apretá los cuádriceps arriba 1 segundo. Bajá lento y controlado. No uses impulso.',
     peso_ref:'Apretá fuerte en la contracción'},
    {nombre:'Hip thrust a una pierna (opcional)',series:3,reps:'10-12 c/pierna',
     musculo:'Glúteo mayor · Isquiotibiales',
     consejo:'Apoyá la parte alta de la espalda en el banco. Una pierna extendida, la otra empuja. Elevá la cadera y apretá el glúteo arriba. No hiperextiendas la zona lumbar. Bajá controlado.',
     peso_ref:'Sentí la contracción del glúteo'},
    {nombre:'Elevación de pantorrillas sentado',series:4,reps:'15-20',
     musculo:'Gemelos · Sóleo',
     consejo:'Apoyá las puntas de los pies en el borde. Elevá los talones todo lo posible. Contraé fuerte los gemelos arriba 1 segundo. Bajá lento y controlado. No rebotes.',
     peso_ref:'Pausá arriba 1 segundo'},
    {nombre:'Abducción de cadera (máquina o banda)',series:3,reps:'15-20',
     musculo:'Glúteo medio (forma lateral)',
     consejo:'Abrí las piernas empujando con las rodillas. Mantené el torso recto y la espalda apoyada. No uses impulso. Volvé lento a la posición inicial. Ajustá la carga adecuada.',
     peso_ref:'Movimiento lento y controlado'},
    {nombre:'Cinta inclinada (opcional)',series:1,reps:'10-15 min',
     musculo:'Glúteos · Piernas · Cardio',
     consejo:'Velocidad 4.5–6 km/h, inclinación 6–8%. Quema grasa sin perder músculo. Mejora la resistencia y activa glúteos y piernas. Bajo impacto, ideal para definir.',
     peso_ref:'Cardio final — opcional'}
  ]},
  {dia:'Viernes',nombre:'Full Body',kcal:300,grupos:'Espalda · Pecho · Core · Glúteos',ejercicios:[
    {nombre:'Dominadas / jalón al pecho',series:4,reps:'8-10'},
    {nombre:'Press de pecho con mancuerna',series:3,reps:'12'},
    {nombre:'Remo con barra',series:4,reps:'10'},
    {nombre:'Aperturas en banco',series:3,reps:'15'},
    {nombre:'Face pull',series:3,reps:'15'},
    {nombre:'Peso muerto convencional',series:3,reps:'8'},
    {nombre:'Plancha lateral',series:3,reps:'30 seg c/lado'}
  ]}
];

// DB Gym
const GYM_RUTINAS_VERSION = 3; // incrementar cuando cambien las rutinas por defecto
function gLoad(k,def){try{const v=localStorage.getItem('hub_gym_'+k);return v?JSON.parse(v):def;}catch(e){return def;}}
function gSave(k,v){try{const s=JSON.stringify(v);localStorage.setItem('hub_gym_'+k,s);markUpdated('hub_gym_'+k);sbSchedulePush();}catch(e){}}

// Si la versión de rutinas cambió, resetear solo las rutinas (no los logs ni pesos)
const savedVersion = parseInt(localStorage.getItem('hub_gym_rutinas_version')||'0');
if(savedVersion < GYM_RUTINAS_VERSION){
  localStorage.removeItem('hub_gym_rutinas');
  localStorage.setItem('hub_gym_rutinas_version', GYM_RUTINAS_VERSION);
}
let GYM_RUTINAS=gLoad('rutinas',DEF_RUTINAS);
let GYM_LOG=gLoad('log',{});       // {YYYY-MM-DD: {tipo:'gym'|'walk'|'stretch'|'active', ejercicios:[{nombre,series:[{peso,reps}]}], nota}}
let GYM_WEIGHTS=gLoad('weights',{}); // {ejercicio: [{fecha,peso,reps,series}]}

function saveGym(){gSave('rutinas',GYM_RUTINAS);gSave('log',GYM_LOG);gSave('weights',GYM_WEIGHTS);}

// ═══════════════════════════════════════════════════════
//  HABITS DATA
// ═══════════════════════════════════════════════════════
const DEF_HABITS=[
  {id:'h1',nombre:'Tomar agua 2L',emoji:'💧'},
  {id:'h2',nombre:'Leer 20 min',emoji:'📚'},
  {id:'h3',nombre:'Sin redes antes de mediodía',emoji:'📵'},
  {id:'h4',nombre:'Stretching / movilidad',emoji:'🧘'},
  {id:'h5',nombre:'Comer ordenado',emoji:'🥗'},
  {id:'h6',nombre:'Dormir antes de las 12',emoji:'🌙'},
];
function hLoad(k,def){try{const v=localStorage.getItem('hub_hab_'+k);return v?JSON.parse(v):def;}catch(e){return def;}}
function hSave(k,v){try{const s=JSON.stringify(v);localStorage.setItem('hub_hab_'+k,s);markUpdated('hub_hab_'+k);sbSchedulePush();}catch(e){}}

let HAB_LIST=hLoad('list',DEF_HABITS);
let HAB_LOG=hLoad('log',{}); // {YYYY-MM-DD: {h1:true, h2:false...}}

function saveHab(){hSave('list',HAB_LIST);hSave('log',HAB_LOG);}

// ═══════════════════════════════════════════════════════
//  GRATITUD DATA
// ═══════════════════════════════════════════════════════
function gratLoad(){try{return JSON.parse(localStorage.getItem('hub_grat')||'[]');}catch(e){return[];}}
function gratSave(d){try{localStorage.setItem('hub_grat',JSON.stringify(d));markUpdated('hub_grat');sbSchedulePush();}catch(e){}}
let GRAT_LOG=gratLoad(); // [{fecha:'YYYY-MM-DD', texto:'...'}]

// ═══════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════
function todayStr(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function fmt(n){return'$'+Math.round(n).toLocaleString('es-AR');}
function fmtU(n){return'U$D '+Math.round(n).toLocaleString('es-AR');}
function pct(a,b){return b>0?Math.round(a/b*100):0;}
function dateLabel(s){
  if(!s)return'';
  const[y,m,d]=s.split('-');
  return `${parseInt(d)}/${MESES[parseInt(m)-1].slice(0,3)}`;
}

// ═══════════════════════════════════════════════════════
//  NAVEGACIÓN PRINCIPAL
// ═══════════════════════════════════════════════════════
function buildMainNav(){
  setTimeout(function(){window.__prevSec=aSection;},0);
  try{tabbarActualizar();grpActualizar();navBadges();}catch(e){}
  document.querySelectorAll('#main-nav a[data-grp]').forEach(function(a){a.classList.remove('active');});
  // Sidebar is static HTML; just update active class on data-section links
  document.querySelectorAll('#main-nav a[data-section]').forEach(a=>{
    const sec=a.getAttribute('data-section');
    if(sec===aSection){a.classList.add('active');}else{a.classList.remove('active');}
  });
  // For desktop fin sub-nav, inject after sidebar or in content area
  const existing=document.getElementById('fin-subnav');
  if(aSection==='fin'){
    if(!existing){
      const sn=document.createElement('div');
      sn.id='fin-subnav';
      sn.style.cssText='display:flex;overflow-x:auto;gap:6px;padding:10px 16px 0;scrollbar-width:none;border-bottom:1px solid var(--border)';
      sn.innerHTML=buildFinSubNav();
      const contentArea=document.getElementById('content-area');
      if(contentArea)contentArea.prepend(sn);
      else document.querySelector('.main').before(sn);
    } else {
      existing.innerHTML=buildFinSubNav();
    }
  } else {
    if(existing)existing.remove();
  }
}

function finMonthSwitchHTML(cls){
  const curDone=S.meses[aM]&&S.meses[aM].cerrado;
  const grid=MESES.map((m,i)=>{
    const done=S.meses[i]&&S.meses[i].cerrado;
    return`<button class="fin-month-opt ${aM===i?'on':''}" onclick="event.stopPropagation();goFin('month',${i});closeFinMonthPopover()">${MS[i]}${done?' ✓':''}</button>`;
  }).join('')+`<div style="grid-column:1/-1;display:flex;gap:4px;margin-top:4px;border-top:1px solid var(--border2);padding-top:6px">`+aniosDisp().map(y=>`<button class="fin-month-opt ${y===anioVer?'on':''}" style="flex:1" onclick="event.stopPropagation();closeFinMonthPopover();finAnio(${y})">${y}${finCerrado(y)?' ✓':''}</button>`).join('')+`</div>`;
  return`<button class="${cls}" onclick="finMonthStep(-1)" aria-label="Mes anterior" style="flex-shrink:0">‹</button>`
    +`<span class="fin-month-wrap">`
      +`<button class="${cls} ${aV==='month'?'on':''}" id="fin-month-chip" onclick="toggleFinMonthPopover(event)" style="flex-shrink:0">${MS[aM]}${anioVer!==new Date().getFullYear()?' '+anioVer:''}${curDone?' ✓':''} <span style="font-size:9px;opacity:.7">▾</span></button>`
      +`<div id="fin-month-popover" class="fin-month-popover">${grid}</div>`
    +`</span>`
    +`<button class="${cls}" onclick="finMonthStep(1)" aria-label="Mes siguiente" style="flex-shrink:0">›</button>`
    +`<span style="display:inline-flex;gap:4px;margin-left:6px;padding-left:8px;border-left:1px solid var(--border2);flex-shrink:0">`+aniosDisp().map(y=>`<button class="${cls} ${y===anioVer?'on':''}" style="flex-shrink:0;font-weight:${y===anioVer?600:400}" onclick="finAnio(${y})">${y}${finCerrado(y)?' · cerrado':''}</button>`).join('')+(finPuedeCerrar()?`<button class="${cls}" style="flex-shrink:0" onclick="finCerrarAnio(${anioVer})">Cerrar ${anioVer}</button>`:'')+`</span>`;
}
function finMonthStep(delta){
  let m=aM+delta;
  if(m<0){if(aniosDisp().indexOf(anioVer-1)>=0){finAnio(anioVer-1,11);return;}m=0;}
  if(m>11){if(aniosDisp().indexOf(anioVer+1)>=0){finAnio(anioVer+1,0);return;}m=11;}
  goFin('month',m);
}
function toggleFinMonthPopover(ev){
  ev.stopPropagation();
  const pop=document.getElementById('fin-month-popover');
  if(!pop)return;
  const willOpen=!pop.classList.contains('open');
  if(willOpen){
    const r=ev.currentTarget.getBoundingClientRect();
    pop.style.top=(r.bottom+6)+'px';
    pop.style.left=r.left+'px';
  }
  pop.classList.toggle('open',willOpen);
}
function closeFinMonthPopover(){
  document.getElementById('fin-month-popover')?.classList.remove('open');
}
document.addEventListener('click',(e)=>{
  const pop=document.getElementById('fin-month-popover');
  if(pop&&pop.classList.contains('open')&&!pop.contains(e.target)&&e.target.id!=='fin-month-chip'){
    pop.classList.remove('open');
  }
});

function buildFinSubNav(){
  return finMonthSwitchHTML('stab')
    +`<button class="stab ${aSection==='fin'&&aV==='anual'?'on':''}" onclick="goFin('anual')" style="flex-shrink:0">Anual</button>`
    +`<button class="stab ${aSection==='fin'&&aV==='ahorros'?'on':''}" onclick="goFin('ahorros')" style="flex-shrink:0">Ahorros</button>`
    +`<button class="stab ${aSection==='fin'&&aV==='inv'?'on':''}" onclick="goFin('inv')" style="flex-shrink:0">Inversiones</button>`
    +`<button class="stab ${aSection==='fin'&&aV==='limits'?'on':''}" onclick="goFin('limits')" style="flex-shrink:0">Alertas</button>`
    +`<button class="stab ${aSection==='fin'&&aV==='search'?'on':''}" onclick="goFin('search')" style="flex-shrink:0">🔎 Buscar</button>`;
}

function buildFinNav(){
  return`<button class="ntab ${aSection==='fin'?'on':''}" onclick="goSection('fin')" style="font-weight:700;color:var(--accent)">💰</button>`
    +finMonthSwitchHTML('ntab')
    +`<button class="ntab ${aSection==='fin'&&aV==='anual'?'on':''}" onclick="goFin('anual')">Anual</button>`
    +`<button class="ntab ${aSection==='fin'&&aV==='ahorros'?'on':''}" onclick="goFin('ahorros')">Ahorros</button>`
    +`<button class="ntab ${aSection==='fin'&&aV==='inv'?'on':''}" onclick="goFin('inv')">Inversiones</button>`
    +`<button class="ntab ${aSection==='fin'&&aV==='limits'?'on':''}" onclick="goFin('limits')">Alertas</button>`
    +`<button class="ntab ${aSection==='fin'&&aV==='search'?'on':''}" onclick="goFin('search')">🔎 Buscar</button>`;
}

// Re-build nav cuando cambia el tamaño de ventana (ej: rotar cel)
window.addEventListener('resize',()=>buildMainNav());

function goSection(s){
  withViewTransition(()=>{
    aSection=s;
    if(s==='fin'){aV='month';}
    renderAll();
  });
}
function goFin(v,m){
  withViewTransition(()=>{
    aSection='fin';aV=v;
    if(m!==undefined)aM=m;
    renderAll();
  });
}

function renderAll(){
  // Aplicar clase de tema al body (preservando theme-dark si está activo)
  const isDark=document.body.classList.contains('theme-dark');
  document.body.className='s-'+aSection+(isDark?' theme-dark':'');

  // Mostrar/ocultar vistas
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('on'));
  document.getElementById('btn-pdf-top').style.display=(aSection==='fin'&&aV==='month')?'flex':'none';

  if(aSection==='parque'){document.getElementById('view-parque').classList.add('on');rParque();buildMainNav();return;}
  if(aSection==='objetivo'){document.getElementById('view-objetivo').classList.add('on');rObjetivo();buildMainNav();return;}
  if(aSection==='tareas'){document.getElementById('view-tareas').classList.add('on');rTareas();buildMainNav();return;}
  if(aSection==='notas'){document.getElementById('view-notas').classList.add('on');rNotas();buildMainNav();return;}
  if(aSection==='calendario'){document.getElementById('view-calendario').classList.add('on');rCalendario();buildMainNav();return;}
  if(aSection==='dashboard'){document.getElementById('view-dashboard').classList.add('on');rDash();}
  else if(aSection==='gym'){document.getElementById('view-gym').classList.add('on');rGym();}
  else if(aSection==='habits'){document.getElementById('view-habits').classList.add('on');rHabits();}
  else if(aSection==='gratitud'){document.getElementById('view-gratitud').classList.add('on');rGrat();}
  else if(aSection==='nutricion'){document.getElementById('view-nutricion').classList.add('on');rNutricion();}
  else if(aSection==='metas'){document.getElementById('view-metas').classList.add('on');rMetas();}
  else if(aSection==='fin'){
    if(aV==='anual'){document.getElementById('view-anual').classList.add('on');rAnual();}
    else if(aV==='ahorros'){document.getElementById('view-ahorros').classList.add('on');rAhorros();}
    else if(aV==='inv'){document.getElementById('view-inv').classList.add('on');rInv();}
    else if(aV==='limits'){document.getElementById('view-limits').classList.add('on');rLimits();}
    else if(aV==='search'){document.getElementById('view-search').classList.add('on');rSearch();}
    else{const v=document.getElementById('view-m'+aM);if(v)v.classList.add('on');rMonth(aM);}
  }
  buildMainNav();
}

// ═══════════════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════════════
function rDash(){
  const now=new Date();
  const dias=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const greeting=now.getHours()<12?'Buenos días':now.getHours()<19?'Buenas tardes':'Buenas noches';
  const frase=getPhrase();
  const today=todayStr();

  document.getElementById('dash-greeting').innerHTML=`
    <div class="hero-top"><div>
      <div class="hero-date">${dias[now.getDay()]} ${now.getDate()} de ${MESES[now.getMonth()].toLowerCase()}</div>
      <h1 class="hero-h">${greeting}, Euge <span class="hero-emo">${now.getHours()>=6&&now.getHours()<19?'☀️':'🌙'}</span></h1>
      <div class="hero-frase">“${frase}”</div></div>
      <div class="hero-btns"><button class="nt-ib" onclick="exportarPDF()">📄 PDF</button><button class="nt-ib" onclick="exportarExcel()">📊 Excel</button></div>
    </div>
`;

  rDashAfirmaciones();

  // ── Calcular datos de la semana (7 días) ──
  const semana=[];
  for(let i=6;i>=0;i--){
    const d=new Date(now);d.setDate(d.getDate()-i);
    const s=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const habLog=HAB_LOG[s]||{};
    const nutD=nutLoad()[s]||[];
    semana.push({
      s,d,
      label:['D','L','M','M','J','V','S'][d.getDay()],
      isToday:s===today,
      gym:!!GYM_LOG[s],
      habDone:HAB_LIST.filter(h=>habLog[h.id]).length,
      habTotal:HAB_LIST.length,
      kcal:Math.round(nutD.reduce((a,b)=>a+b.cal*b.qty,0)),
      grat:GRAT_LOG.some(g=>g.fecha===s),
    });
  }

  // ── Stats del mes actual (siempre el mes calendario real, no el que estés navegando en Finanzas) ──
  const mesActualIdx=new Date().getMonth();
  const finM=calcM(mesActualIdx);
  const finPct=pct(finM.aho,finM.ing);
  const metasTodas=(metasLoad().metasActivas||[]).filter(m=>m.texto);
  const metasLog=metasTodas.filter(m=>m.cumplida).length;
  const metasActivasCount=metasTodas.length-metasLog;
  const nutHoy=nutLoad()[today]||[];
  const calHoy=Math.round(nutHoy.reduce((a,b)=>a+b.cal*b.qty,0));
  const protHoy=Math.round(nutHoy.reduce((a,b)=>a+b.prot*b.qty,0));
  const gymHoy=GYM_LOG[today];
  const habHoy=HAB_LOG[today]||{};
  const habDoneHoy=HAB_LIST.filter(h=>habHoy[h.id]).length;
  const gymSemCount=semana.filter(d=>d.gym).length;
  const habPctSem=HAB_LIST.length>0?Math.round(semana.reduce((a,d)=>a+d.habDone,0)/(7*HAB_LIST.length)*100):0;

  // Racha gym
  let gymStreak=0;
  for(let i=0;i<60;i++){
    const d=new Date(now);d.setDate(d.getDate()-i);
    const s=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if(GYM_LOG[s])gymStreak++;else if(i>0)break;
  }
  let habStreak=0;
  for(let i=0;i<60;i++){
    const d=new Date(now);d.setDate(d.getDate()-i);
    const s=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if(HAB_LOG[s]&&HAB_LIST.some(h=>HAB_LOG[s][h.id]))habStreak++;else if(i>0)break;
  }

  // ── Insights automáticos ──
  const insightsEl=document.getElementById('dash-insights');
  if(insightsEl){
    const insights=[];
    if(aM>0){
      const ctNow=cT(aM),ctPrev=cT(aM-1);
      let maxKey=null,maxDiff=0;
      Object.keys(ctNow).forEach(k=>{
        const prevV=ctPrev[k]||0,curV=ctNow[k];
        if(prevV>5000&&curV>prevV){const diff=Math.round((curV-prevV)/prevV*100);if(diff>maxDiff){maxDiff=diff;maxKey=k;}}
      });
      if(maxKey&&maxDiff>=20){const cv=AC[maxKey]||{l:maxKey};insights.push({icon:'📈',text:`Gastaste <strong>${maxDiff}% más</strong> en <strong>${cv.l}</strong> que el mes pasado.`});}
    }
    if(gymStreak>=3)insights.push({icon:'🔥',text:`Llevás <strong>${gymStreak} días</strong> seguidos de actividad en Gym.`});
    if(habPctSem>=80)insights.push({icon:'✅',text:`Cumpliste el <strong>${habPctSem}%</strong> de tus hábitos esta semana — tu mejor ritmo.`});
    if(finM.ing>0&&finPct>=S.meta)insights.push({icon:'💰',text:`Vas ahorrando el <strong>${finPct}%</strong> de tus ingresos este mes — superás tu meta del ${S.meta}%.`});
    if(!insights.length&&gymStreak===0&&habPctSem<50)insights.push({icon:'✨',text:`Un movimiento hoy ya suma — probá registrar algo en Gym o Hábitos.`});
    if(insights.length){
      const pick=insights[0];
      insightsEl.innerHTML=`<div class="insight-card"><span class="insight-icon">${pick.icon}</span><span>${pick.text}</span></div>`;
    }else{insightsEl.innerHTML='';}
  }

  hoyRender();
  animateCount(document.getElementById('stat-gym'),gymSemCount,{fmt:v=>Math.round(v)});
  animateCount(document.getElementById('stat-hab'),habPctSem,{fmt:v=>Math.round(v)});
  animateCount(document.getElementById('stat-nut'),semana.filter(d=>d.kcal>0).length,{fmt:v=>Math.round(v)});

  document.getElementById('dash-modules').innerHTML=``;;

  document.getElementById('dash-bottom').innerHTML='';
}

function rDashboard(){ rDash(); }

function exportarExcel(){
  const csvSafe=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const filas=[['Mes','Fecha','Categoría','Descripción','Medio de pago','Monto']];
  S.meses.forEach((m,i)=>{
    (m.txns||[]).forEach(t=>{
      const catLabel=(AC[t.cat]&&AC[t.cat].l)||t.cat;
      filas.push([MS[i],t.fecha||'',catLabel,t.desc||'',t.mpLabel||'',t.monto]);
    });
  });
  const csv='﻿'+filas.map(r=>r.map(csvSafe).join(';')).join('\r\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download='HubEuge_Finanzas_'+todayStr().replace(/\//g,'-')+'.csv';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}

function exportarPDF(){
  const now=new Date();
  const mes=MESES[now.getMonth()];
  const anio=now.getFullYear();
  const finM=calcM(now.getMonth());
  const finPct=pct(finM.aho,finM.ing);
  const habLog=HAB_LOG[todayStr()]||{};
  const habDoneHoy=HAB_LIST.filter(h=>habLog[h.id]).length;
  const metasTodas=(metasLoad().metasActivas||[]).filter(m=>m.texto);
  const metasLog=metasTodas.filter(m=>m.cumplida).length;
  const nutData=nutLoad();
  const diasConNut=Object.entries(nutData).filter(([k])=>k.startsWith(`${anio}-${String(now.getMonth()+1).padStart(2,'0')}`)).length;
  const promCal=diasConNut>0?Math.round(Object.entries(nutData).filter(([k])=>k.startsWith(`${anio}-${String(now.getMonth()+1).padStart(2,'0')}`)).reduce((a,[,v])=>a+v.reduce((s,i)=>s+i.cal*i.qty,0),0)/diasConNut):0;

  // Racha gym del mes
  let gymDiasMes=0;
  for(let d=1;d<=now.getDate();d++){
    const s=`${anio}-${String(now.getMonth()+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    if(GYM_LOG[s])gymDiasMes++;
  }

  // Historial gratitud del mes
  const gratMes=GRAT_LOG.filter(g=>g.fecha.startsWith(`${anio}-${String(now.getMonth()+1).padStart(2,'0')}`));

  // Cuotas activas
  const cuotasActivas=cuotasLoad().filter(c=>c.pagadas<c.n);
  const totalCuotasMes=cuotasActivas.reduce((a,c)=>a+c.monto,0);

  const html=`<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"/>
<style>
  body{font-family:'Helvetica Neue',Arial,sans-serif;color:#1A0F0A;margin:0;padding:0;background:#fff}
  .page{max-width:800px;margin:0 auto;padding:40px 40px 60px}
  h1{font-size:28px;color:#C9667A;margin-bottom:4px}
  .sub{font-size:14px;color:#8B6B5A;margin-bottom:32px}
  .section{margin-bottom:28px;break-inside:avoid}
  .section-title{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#8B6B5A;border-bottom:2px solid #F7DCE1;padding-bottom:6px;margin-bottom:14px}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:0}
  .kpi{background:#FAF8F2;border:1.5px solid rgba(201,102,122,0.12);border-radius:12px;padding:14px;text-align:center}
  .kpi .val{font-size:24px;font-weight:700;color:#C9667A;margin:4px 0}
  .kpi .lbl{font-size:10px;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em}
  .bar-wrap{background:#F2EDE8;border-radius:4px;height:6px;overflow:hidden;margin-top:8px}
  .bar{height:6px;border-radius:4px}
  .item{padding:8px 0;border-bottom:1px solid rgba(201,102,122,0.08);font-size:13px;display:flex;align-items:center;gap:8px}
  .tag{font-size:10px;padding:2px 8px;border-radius:20px;font-weight:700;background:#F7DCE1;color:#C9667A}
  .check{color:#3B6D11;font-weight:700}
  .pending{color:#B09890}
  @media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style>
</head><body><div class="page">
  <h1>Resumen mensual &mdash; ${mes} ${anio}</h1>
  <div class="sub">Hub personal de Euge &middot; Generado el ${now.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div>

  <!-- FINANZAS -->
  <div class="section">
    <div class="section-title">&#128176; Finanzas</div>
    <div class="grid">
      <div class="kpi"><div class="lbl">Ingresos</div><div class="val">${fmt(finM.ing)}</div></div>
      <div class="kpi"><div class="lbl">Gastos</div><div class="val">${fmt(finM.gas)}</div></div>
      <div class="kpi"><div class="lbl">Ahorro</div><div class="val" style="color:${finPct>=S.meta?'#3B6D11':'#c85830'}">${finPct}%</div><div class="lbl">meta ${S.meta}%</div><div class="bar-wrap"><div class="bar" style="width:${Math.min(100,finPct)}%;background:${finPct>=S.meta?'#3B6D11':'#C9667A'}"></div></div></div>
    </div>
    ${cuotasActivas.length>0?`<div style="margin-top:14px"><div style="font-size:12px;font-weight:700;color:#8B6B5A;margin-bottom:6px">Cuotas activas este mes: ${fmt(totalCuotasMes)}</div>${cuotasActivas.map(c=>'<div class="item"><span>'+c.desc+'</span><span class="tag">'+fmt(c.monto)+'/mes &middot; '+c.pagadas+'/'+c.n+'</span></div>').join('')}</div>`:''}
  </div>

  <!-- GYM & HABITOS -->
  <div class="section">
    <div class="section-title">&#127947; Gym &amp; H&aacute;bitos</div>
    <div class="grid">
      <div class="kpi"><div class="lbl">D&iacute;as gym</div><div class="val">${gymDiasMes}</div><div class="lbl">este mes</div></div>
      <div class="kpi"><div class="lbl">H&aacute;bitos hoy</div><div class="val">${habDoneHoy}/${HAB_LIST.length}</div></div>
      <div class="kpi"><div class="lbl">Registros nut.</div><div class="val">${diasConNut}</div><div class="lbl">d&iacute;as &middot; prom ${promCal} kcal</div></div>
    </div>
    ${HAB_LIST.length>0?`<div style="margin-top:14px">${HAB_LIST.map(h=>{
      let hechos=0;
      for(let d=1;d<=now.getDate();d++){const s=anio+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');if(HAB_LOG[s]&&HAB_LOG[s][h.id])hechos++;}
      const p=Math.round(hechos/now.getDate()*100);
      return'<div class="item">'+h.emoji+' <span style="flex:1">'+h.nombre+'</span><span class="tag">'+hechos+'/'+now.getDate()+'d &middot; '+p+'%</span><div class="bar-wrap" style="width:80px;margin-left:8px"><div class="bar" style="width:'+p+'%;background:'+(p>=80?'#3B6D11':'#C9667A')+'"></div></div></div>';
    }).join('')}</div>`:''}
  </div>

  <!-- METAS -->
  <div class="section">
    <div class="section-title">&#127919; Metas</div>
    <div class="grid" style="margin-bottom:14px">
      <div class="kpi"><div class="lbl">Cumplidas</div><div class="val" style="color:#3B6D11">${metasLog}</div></div>
      <div class="kpi"><div class="lbl">Activas</div><div class="val">${metasTodas.length-metasLog}</div></div>
      <div class="kpi"><div class="lbl">Avance</div><div class="val">${metasTodas.length>0?Math.round(metasLog/metasTodas.length*100):0}%</div></div>
    </div>
    ${metasTodas.map(m=>`<div class="item"><span style="color:${m.cumplida?'#3B6D11':'#B09890'}">${m.cumplida?'&#10003;':'&#9675;'}</span><span style="flex:1;text-decoration:${m.cumplida?'line-through':'none'};color:${m.cumplida?'#8B6B5A':'#1A0F0A'}">${m.texto}</span>${m.resultado?`<span style="font-size:11px;color:#3B6D11">${m.resultado}</span>`:''}</div>`).join('')}
  </div>

  <!-- ESCRITURA -->
  ${gratMes.length>0?`<div class="section">
    <div class="section-title">&#9997;&#65039; Escritura personal &mdash; ${gratMes.length} entradas</div>
    ${gratMes.slice(0,5).map(e=>{const cfg2=GRAT_CONFIG[e.tipo]||GRAT_CONFIG.gratitud;const preview=e.texto.replace(/\|\|\|/g,' | ').substring(0,120)+(e.texto.length>120?'...':'');return'<div class="item"><span>'+cfg2.emoji+'</span><span style="font-size:10px;color:#8B6B5A;min-width:60px">'+formatGratDate(e.fecha)+'</span><span style="flex:1;font-style:italic;color:#C9667A">'+preview+'</span></div>';}).join('')}
    ${gratMes.length>5?`<div style="font-size:11px;color:#B09890;margin-top:8px">...y ${gratMes.length-5} entradas m&aacute;s</div>`:''}
  </div>`:''}

  <div style="text-align:center;font-size:11px;color:#B09890;margin-top:40px;padding-top:16px;border-top:1px solid #F2EDE8">Mi agenda &middot; ${mes} ${anio}</div>
</div></body></html>`;

  const w=window.open('','_blank');
  if(w){w.document.write(html);w.document.close();setTimeout(()=>w.print(),500);}
  else{showToast('Activa popups para exportar PDF');}
}

function getPhrase(){
  const frases=[
    'El progreso, no la perfección, es lo que transforma.',
    'Cada día es una nueva oportunidad de elegirte.',
    'Disciplina es hacerlo aunque no tengas ganas.',
    'La constancia vence al talento cuando el talento no es constante.',
    'Una pequeña acción hoy vale más que un gran plan mañana.',
    'Cuídate como si fuera tu trabajo más importante.',
    'No necesitás motivación, necesitás un sistema.',
    'El cuerpo logra lo que la mente cree.',
  ];
  const d=new Date();
  return frases[(d.getDate()+d.getMonth())%frases.length];
}

// ═══════════════════════════════════════════════════════
//  GYM MODULE
// ═══════════════════════════════════════════════════════
let gymActiveDayIdx=new Date().getDay()-1; // 0=lun
if(gymActiveDayIdx<0||gymActiveDayIdx>4)gymActiveDayIdx=0;

function gymTab(tab,btn){
  document.querySelectorAll('#gym-stabs .stab').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('#view-gym .ssec').forEach(s=>s.classList.remove('on'));
  document.getElementById('gym-'+tab).classList.add('on');
  if(tab==='semana')rGymSemana();
  else if(tab==='registro')rGymRegistro();
  else if(tab==='calendario')rGymCalendario();
  else if(tab==='progresion')rGymProgresion();
  else if(tab==='medidas')rGymMedidas();
  else if(tab==='rutinas')rGymRutinas();
}

function rGym(){rGymSemana();}

function rGymSemana(){
  const today=new Date().getDay()-1; // 0=lun
  const sel=document.getElementById('gym-semana');
  const cards=GYM_RUTINAS.map((r,i)=>{
    const dayKeys=getDayKeysThisWeek(i);
    const done=dayKeys.some(k=>GYM_LOG[k]);
    const isToday=i===today;
    return`<div class="gym-day-card${isToday?' active':''}${done?' done':''}" onclick="selectGymDay(${i})">
      <div class="gym-done-dot"></div>
      <div class="gym-day-label">${r.dia}${isToday?' · Hoy':''}</div>
      <div class="gym-day-name">${r.nombre}</div>
      <div class="gym-day-sub">${r.grupos}</div>
      <div style="font-size:10px;color:var(--lino5);margin-top:6px">${r.ejercicios.length} ejercicios</div>
    </div>`;
  }).join('');

  // Mostrar rutina del día activo
  const rutina=GYM_RUTINAS[gymActiveDayIdx];
  const dayKey=getDayKeysThisWeek(gymActiveDayIdx)[0];
  const logEntry=GYM_LOG[dayKey]||{};
  // Info block — solo si tiene datos extra
  const infoBlock=rutina.foco?`
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:14px">
      ${rutina.foco?`<div style="background:#F7DCE1;border-radius:12px;padding:10px 14px"><div style="font-size:9px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.08em;margin-bottom:3px">Foco</div><div style="font-size:12px;color:#1A0F0A;font-weight:600">${rutina.foco}</div></div>`:''}
      ${rutina.duracion?`<div style="background:#FFFFFF;border:1.5px solid rgba(201,102,122,0.15);border-radius:12px;padding:10px 14px"><div style="font-size:9px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.08em;margin-bottom:3px">Duración</div><div style="font-size:12px;color:#1A0F0A;font-weight:600">${rutina.duracion}</div></div>`:''}
      ${rutina.descanso?`<div style="background:#FFFFFF;border:1.5px solid rgba(201,102,122,0.15);border-radius:12px;padding:10px 14px"><div style="font-size:9px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.08em;margin-bottom:3px">Descanso</div><div style="font-size:12px;color:#1A0F0A;font-weight:600">${rutina.descanso}</div></div>`:''}
      ${rutina.progresion?`<div style="background:#E8CFC3;border-radius:12px;padding:10px 14px"><div style="font-size:9px;font-weight:700;color:#6B3A30;text-transform:uppercase;letter-spacing:.08em;margin-bottom:3px">Progresión</div><div style="font-size:12px;color:#1A0F0A;font-weight:600">${rutina.progresion}</div></div>`:''}
      ${rutina.kcal?`<div style="background:#FFFFFF;border:1.5px solid rgba(201,102,122,0.15);border-radius:12px;padding:10px 14px"><div style="font-size:9px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.08em;margin-bottom:3px">🔥 Calorías est.</div><div style="font-size:18px;font-weight:700;color:#c85830">~${rutina.kcal}</div><div style="font-size:10px;color:#B09890">kcal quemadas</div></div>`:''}
    </div>
    ${rutina.clave?`<div style="background:#C9667A;border-radius:12px;padding:10px 16px;margin-bottom:14px;display:flex;align-items:center;gap:10px"><span style="font-size:16px">💡</span><span style="font-size:12px;color:#FAF7F5;font-weight:500">${rutina.clave}</span></div>`:''}
  `:'';

  // Barra de progreso de ejercicios completados
  const totalEx=rutina.ejercicios.length;
  const completados=rutina.ejercicios.filter((_,ei)=>{
    const p=parseFloat(document.getElementById('gw-'+gymActiveDayIdx+'-'+ei)?.value||logEntry.pesos?.[ei]||0);
    return p>0;
  }).length;
  const pctProgress=totalEx>0?Math.round(completados/totalEx*100):0;
  const progressBar=`<div style="margin-bottom:16px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
      <span style="font-size:11px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.07em">Progreso del entrenamiento</span>
      <span id="gym-progress-label" style="font-size:12px;font-weight:700;color:${pctProgress===100?'#3B6D11':'#C9667A'}">${completados}/${totalEx} ejercicios · ${pctProgress}%</span>
    </div>
    <div style="height:8px;background:#F2EDE8;border-radius:4px;overflow:hidden">
      <div id="gym-progress-fill" style="height:8px;background:${pctProgress===100?'#3B6D11':'#C9667A'};border-radius:4px;width:${pctProgress}%;transition:width .4s"></div>
    </div>
    <div id="gym-progress-msg" style="font-size:11px;color:#3B6D11;font-weight:600;margin-top:5px">${pctProgress===100?'✓ ¡Entrenamiento completo! '+(rutina.kcal?'Quemaste ~'+rutina.kcal+' kcal 🔥':''):''}</div>
  </div>`;
  const exList=rutina.ejercicios.map((ex,ei)=>{
    const prevEntry=getPrevWeight(ex.nombre);
    const prevStr=prevEntry
      ?`<span style="background:#F7DCE1;color:#C9667A;padding:2px 9px;border-radius:12px;font-size:10px;font-weight:700">${prevEntry.peso}kg</span><span style="color:#8B6B5A;font-size:10px"> × ${prevEntry.reps} · ${dateLabel(prevEntry.fecha)}</span>`
      :'<span style="color:#B09890;font-size:11px;font-style:italic">Primera vez 🎯</span>';
    const musculoTag=ex.musculo?`<span style="background:#E4D2DE;color:#5C3452;font-size:10px;font-weight:600;padding:2px 8px;border-radius:20px">${ex.musculo}</span>`:'';
    const pesoRefTag=ex.peso_ref?`<span style="background:#F2EDE8;color:#8B6B5A;font-size:10px;padding:2px 8px;border-radius:20px;font-style:italic">${ex.peso_ref}</span>`:'';
    const consejoBlock=ex.consejo?`<div style="background:#FAF7F5;border-left:3px solid #F7DCE1;border-radius:0 8px 8px 0;padding:8px 12px;margin-top:10px"><span style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em">Técnica clave</span><p style="font-size:12px;color:#C9667A;margin-top:4px;line-height:1.7">${ex.consejo}</p></div>`:'';
    return`<div class="gym-exrow" style="position:relative">
      <div style="position:absolute;top:0;left:0;width:3px;height:100%;background:#C9667A;border-radius:14px 0 0 14px;opacity:.7"></div>
      <div class="gym-exrow-top">
        <span class="gym-ex-name">${ex.nombre}</span>
        <span style="background:#E8CFC3;color:#6B3A30;font-size:10px;font-weight:600;padding:3px 10px;border-radius:20px;flex-shrink:0">${ex.series} × ${ex.reps}</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${musculoTag}${pesoRefTag}</div>
      <!-- Inputs en 2 columnas: PESO | REPS -->
      <div class="gym-inp-pair" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div class="gym-inp-group" style="display:flex;flex-direction:column;gap:5px">
          <span class="gym-inp-label" style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em">Peso kg</span>
          <input class="gym-set-inp" type="number" id="gw-${gymActiveDayIdx}-${ei}" placeholder="0" min="0" step="0.5" value="${logEntry.pesos&&logEntry.pesos[ei]?logEntry.pesos[ei]:''}" oninput="updateGymProgress()"/>
        </div>
        <div class="gym-inp-group" style="display:flex;flex-direction:column;gap:5px">
          <span class="gym-inp-label" style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em">Reps</span>
          <input class="gym-set-inp" type="number" id="gr-${gymActiveDayIdx}-${ei}" placeholder="0" min="0" value="${logEntry.repsLog&&logEntry.repsLog[ei]?logEntry.repsLog[ei]:''}"/>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--lino4)">↩ ${prevStr}</div>
      ${consejoBlock}
    </div>`;
  }).join('');

  sel.innerHTML=`
    <div class="gym-day-grid">${cards}</div>
    <div class="card">
      <p class="st">${rutina.dia} — ${rutina.nombre} <span class="stl"></span></p>
      <div class="gym-active-header" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
        <div style="font-size:12px;color:var(--lino4);line-height:1.5">${rutina.grupos}</div>
        <div class="gym-tipo-wrap" style="margin-left:auto;display:flex;gap:7px">
          <select class="fsel fi-sm" id="gym-tipo-sel" style="min-width:140px">
            <option value="gym">🏋️ Fui al gym</option>
            <option value="walk">🚶 Caminé</option>
            <option value="stretch">🧘 Stretching</option>
            <option value="active">💪 Actividad</option>
          </select>
          <button class="btn-p fi-sm" onclick="saveGymDay()" style="white-space:nowrap">Guardar día</button>
        </div>
      </div>
      ${progressBar}
      ${rutina.nombre.toLowerCase().includes('caminata')?'<div style="font-size:13px;color:#8B6B5A;padding:12px 0">Día de caminata — marcá cuando salgas 🚶</div>':'<div class="gym-exercise-list" id="gym-exlist-today">'+exList+'</div>'}
    </div>`;
}

function updateGymProgress(){
  const rutina=GYM_RUTINAS[gymActiveDayIdx];
  const total=rutina.ejercicios.length;
  const completados=rutina.ejercicios.filter((_,ei)=>{
    const v=parseFloat(document.getElementById('gw-'+gymActiveDayIdx+'-'+ei)?.value||0);
    return v>0;
  }).length;
  const pct=total>0?Math.round(completados/total*100):0;
  const bar=document.getElementById('gym-progress-fill');
  const label=document.getElementById('gym-progress-label');
  const msg=document.getElementById('gym-progress-msg');
  if(bar)bar.style.width=pct+'%';
  if(bar)bar.style.background=pct===100?'#3B6D11':'#C9667A';
  if(label)label.textContent=completados+'/'+total+' ejercicios · '+pct+'%';
  if(label)label.style.color=pct===100?'#3B6D11':'#C9667A';
  if(msg){
    if(pct===100){msg.textContent='✓ ¡Entrenamiento completo!'+(rutina.kcal?' Quemaste ~'+rutina.kcal+' kcal 🔥':'');msg.style.color='#3B6D11';}
    else msg.textContent='';
  }
}

function selectGymDay(i){
  gymActiveDayIdx=i;
  rGymSemana();
}

function getDayKeysThisWeek(dayIdx){
  // dayIdx 0=lun, ..., 4=vie
  const now=new Date();
  const dow=now.getDay(); // 0=dom
  const mondayOffset=dow===0?-6:1-dow;
  const monday=new Date(now);monday.setDate(now.getDate()+mondayOffset);
  const target=new Date(monday);target.setDate(monday.getDate()+dayIdx);
  const s=`${target.getFullYear()}-${String(target.getMonth()+1).padStart(2,'0')}-${String(target.getDate()).padStart(2,'0')}`;
  return[s];
}

function saveGymDay(){
  const rutina=GYM_RUTINAS[gymActiveDayIdx];
  const tipo=document.getElementById('gym-tipo-sel')?.value||'gym';
  const dayKey=getDayKeysThisWeek(gymActiveDayIdx)[0];
  const pesos=[],repsLog=[];
  rutina.ejercicios.forEach((ex,ei)=>{
    const p=parseFloat(document.getElementById(`gw-${gymActiveDayIdx}-${ei}`)?.value)||0;
    const r=parseFloat(document.getElementById(`gr-${gymActiveDayIdx}-${ei}`)?.value)||0;
    pesos.push(p);repsLog.push(r);
    if(p>0){
      if(!GYM_WEIGHTS[ex.nombre])GYM_WEIGHTS[ex.nombre]=[];
      GYM_WEIGHTS[ex.nombre].push({fecha:dayKey,peso:p,reps:r||ex.reps,series:ex.series});
    }
  });
  GYM_LOG[dayKey]={tipo,pesos,repsLog,rutina:gymActiveDayIdx};
  saveGym();
  rGymSemana();
  showToast('✓ Día guardado');
  checkGymStreakMilestone();
}

function getPrevWeight(exNombre){
  const arr=GYM_WEIGHTS[exNombre];
  if(!arr||!arr.length)return null;
  return arr[arr.length-1];
}

function rGymRegistro(){
  const today=todayStr();
  const log=GYM_LOG[today]||{};
  const tipos=[
    {v:'gym',l:'🏋️ Fui al gym'},
    {v:'walk',l:'🚶 Salí a caminar'},
    {v:'stretch',l:'🧘 Stretching / yoga'},
    {v:'active',l:'💪 Otra actividad'},
  ];
  const sel=document.getElementById('gym-registro');
  sel.innerHTML=`
    <div class="card">
      <p class="st">Registrar actividad de hoy <span class="stl"></span></p>
      <div style="font-size:12px;color:var(--lino4);margin-bottom:12px">${new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})}</div>
      <div style="display:flex;flex-direction:column;gap:0">
        ${tipos.map(t=>`
        <div class="check-row">
          <div class="check-box${log.tipo===t.v?' checked':''}" onclick="setActividadHoy('${t.v}',this)">${log.tipo===t.v?'✓':''}</div>
          <div class="check-label">${t.l}</div>
        </div>`).join('')}
      </div>
      <div style="margin-top:14px">
        <textarea class="fi" style="height:80px;width:100%;resize:vertical;padding:10px 12px;line-height:1.5" id="gym-nota-hoy" placeholder="Nota del día (opcional)…">${log.nota||''}</textarea>
      </div>
      <button class="btn-p" style="margin-top:8px" onclick="saveActividadHoy()">Guardar</button>
    </div>`;
}

function setActividadHoy(tipo,el){
  document.querySelectorAll('#gym-registro .check-box').forEach(b=>{b.classList.remove('checked');b.textContent='';});
  el.classList.add('checked');el.textContent='✓';
  el.dataset.tipo=tipo;
}

function saveActividadHoy(){
  const today=todayStr();
  const active=document.querySelector('#gym-registro .check-box.checked');
  const tipo=active?.dataset.tipo||'gym';
  const nota=document.getElementById('gym-nota-hoy')?.value||'';
  if(!GYM_LOG[today])GYM_LOG[today]={};
  GYM_LOG[today].tipo=tipo;
  GYM_LOG[today].nota=nota;
  saveGym();
  showToast('✓ Actividad guardada');
  rGymRegistro();
  checkGymStreakMilestone();
}

function rGymCalendario(){
  const now=new Date();
  const year=now.getFullYear();
  const month=now.getMonth();
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const offset=firstDay===0?6:firstDay-1;

  const legend=[
    {c:'c-gym',l:'Gym 🏋️'},
    {c:'c-walk',l:'Caminata 🚶'},
    {c:'c-stretch',l:'Stretching 🧘'},
    {c:'c-active',l:'Actividad 💪'},
  ];
  const legendHtml=legend.map(l=>`<div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--lino4)"><div class="cal-day ${l.c}" style="width:14px;height:14px;aspect-ratio:auto"></div>${l.l}</div>`).join('');

  let cells='';
  for(let i=0;i<offset;i++)cells+=`<div class="cal-day empty"></div>`;
  for(let d=1;d<=daysInMonth;d++){
    const s=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const entry=GYM_LOG[s];
    const isToday=d===now.getDate();
    let cls='cal-day';
    if(isToday)cls+=' today';
    if(entry){
      if(entry.tipo==='gym')cls+=' c-gym';
      else if(entry.tipo==='walk')cls+=' c-walk';
      else if(entry.tipo==='stretch')cls+=' c-stretch';
      else cls+=' c-active';
    }
    cells+=`<div class="${cls}" title="${entry?entry.tipo:''}">${d}</div>`;
  }

  // Stats del mes
  const gymDays=Object.keys(GYM_LOG).filter(k=>k.startsWith(`${year}-${String(month+1).padStart(2,'0')}`)).length;
  const gymOnlyDays=Object.entries(GYM_LOG).filter(([k,v])=>k.startsWith(`${year}-${String(month+1).padStart(2,'0')}`)&&v.tipo==='gym').length;
  const walkDays=Object.entries(GYM_LOG).filter(([k,v])=>k.startsWith(`${year}-${String(month+1).padStart(2,'0')}`)&&v.tipo==='walk').length;

  document.getElementById('gym-calendario').innerHTML=`
    <div class="g3" style="margin-bottom:14px">
      <div class="met gi"><div class="lbl">Días activos</div><div class="val">${gymDays}</div><div class="sub">este mes</div></div>
      <div class="met gg"><div class="lbl">Días de gym</div><div class="val">${gymOnlyDays}</div></div>
      <div class="met gb"><div class="lbl">Caminatas</div><div class="val">${walkDays}</div></div>
    </div>
    <div class="card">
      <p class="st">${MESES[month]} ${year} <span class="stl"></span></p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px">${legendHtml}</div>
      <div class="cal-header">${DIAS_S.map(d=>`<div class="cal-hd">${d}</div>`).join('')}</div>
      <div class="cal-grid">${cells}</div>
    </div>
    <div class="card">
      <p class="st">Actividad — últimos 6 meses <span class="stl"></span></p>
      <div class="heatmap" id="gym-heatmap"></div>
      <div class="heatmap-legend"><span>Menos</span><div class="heatmap-cell" style="background:var(--bg4)"></div><div class="heatmap-cell" style="background:color-mix(in srgb, var(--accent) 45%, var(--bg4))"></div><div class="heatmap-cell" style="background:var(--accent)"></div><span>Más</span></div>
    </div>`;
  renderHeatmap(document.getElementById('gym-heatmap'),s=>GYM_LOG[s]?(GYM_LOG[s].tipo==='gym'?3:2):0);
}

function rGymProgresion(){
  const exNames=Object.keys(GYM_WEIGHTS).filter(k=>GYM_WEIGHTS[k].length>0);
  const sel=document.getElementById('gym-progresion');
  if(!exNames.length){
    sel.innerHTML=`<div class="card"><p style="color:var(--lino4);font-size:13px">Aún no hay datos de progresión. Registrá entrenamientos con peso para ver tu evolución.</p></div>`;
    return;
  }
  const pills=exNames.map((n,i)=>`<button class="prog-pill${i===0?' on':''}" onclick="showProgChart('${n}',this)">${n}</button>`).join('');
  sel.innerHTML=`
    <div class="card">
      <p class="st">Progresión de carga <span class="stl"></span></p>
      <div class="prog-select">${pills}</div>
      <div style="position:relative;height:260px"><canvas id="prog-chart"></canvas></div>
      <div id="prog-stats" style="margin-top:10px"></div>
    </div>`;
  showProgChart(exNames[0],sel.querySelector('.prog-pill'));
}

function showProgChart(exNombre,btn){
  document.querySelectorAll('.prog-pill').forEach(p=>p.classList.remove('on'));
  if(btn)btn.classList.add('on');
  const data=(GYM_WEIGHTS[exNombre]||[]).slice(-20);
  if(DC.prog)DC.prog.destroy();
  const ctx=document.getElementById('prog-chart');
  if(!ctx)return;
  DC.prog=new Chart(ctx.getContext('2d'),{
    type:'line',
    data:{
      labels:data.map(d=>dateLabel(d.fecha)),
      datasets:[{
        label:'Peso (kg)',
        data:data.map(d=>d.peso),
        borderColor:'#c9a84c',
        backgroundColor:'rgba(201,168,76,0.08)',
        borderWidth:2,pointRadius:5,pointBackgroundColor:'#c9a84c',
        fill:true,tension:.35
      }]
    },
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{datalabels:{color:'#e8c96a',font:{size:10,weight:'bold'},anchor:'end',align:'top',formatter:v=>v+'kg'},
        legend:{display:false},
        tooltip:{backgroundColor:'#1a1814',borderColor:'#2c2820',borderWidth:1,titleColor:'#8a8070',bodyColor:'#e8e0cc',padding:10}},
      scales:{
        x:{grid:{display:false},ticks:{color:'#605848',font:{size:10}}},
        y:{grid:{color:'rgba(232,224,204,0.04)'},ticks:{color:'#605848',font:{size:10},callback:v=>v+'kg'}}
      }}
  });
  if(data.length>=2){
    const first=data[0].peso,last=data[data.length-1].peso,diff=last-first;
    document.getElementById('prog-stats').innerHTML=`
      <div style="display:flex;gap:14px;flex-wrap:wrap">
        <span style="font-size:12px;color:var(--lino4)">Inicial: <strong style="color:var(--lino)">${first}kg</strong></span>
        <span style="font-size:12px;color:var(--lino4)">Actual: <strong style="color:var(--accent)">${last}kg</strong></span>
        <span style="font-size:12px;color:var(--lino4)">Progreso: <strong style="color:${diff>=0?'var(--green2)':'var(--red2)'}">${diff>=0?'+':''}${diff.toFixed(1)}kg</strong></span>
        <span style="font-size:12px;color:var(--lino4)">Registros: <strong style="color:var(--lino)">${data.length}</strong></span>
      </div>`;
  }
}

function rGymRutinas(){
  const sel=document.getElementById('gym-rutinas');
  sel.innerHTML=GYM_RUTINAS.map((r,ri)=>`
    <div class="card" style="margin-bottom:12px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap">
        <p class="st" style="margin:0;flex:1">${r.dia} — <input class="fi" style="width:160px;height:28px;font-size:12px;display:inline-block" value="${r.nombre}" onchange="GYM_RUTINAS[${ri}].nombre=this.value;saveGym()"/></p>
        <input class="fi" style="flex:1;min-width:180px;height:28px;font-size:12px" placeholder="Grupos musculares" value="${r.grupos}" onchange="GYM_RUTINAS[${ri}].grupos=this.value;saveGym()"/>
      </div>
      <div id="rut-exlist-${ri}">
        ${r.ejercicios.map((ex,ei)=>`
        <div class="rut-exercise-row">
          <input class="fi fg" style="height:28px;font-size:12px" value="${ex.nombre}" onchange="GYM_RUTINAS[${ri}].ejercicios[${ei}].nombre=this.value;saveGym()"/>
          <input class="fi" style="width:50px;height:28px;font-size:12px" type="number" value="${ex.series}" min="1" onchange="GYM_RUTINAS[${ri}].ejercicios[${ei}].series=parseInt(this.value)||1;saveGym()"/>
          <span style="font-size:11px;color:var(--lino5)">series ×</span>
          <input class="fi" style="width:70px;height:28px;font-size:12px" value="${ex.reps}" onchange="GYM_RUTINAS[${ri}].ejercicios[${ei}].reps=this.value;saveGym()"/>
          <span style="font-size:11px;color:var(--lino5)">reps</span>
          <button class="btn-del" onclick="delEjercicio(${ri},${ei})">✕</button>
        </div>`).join('')}
      </div>
      <button class="btn-gh" style="margin-top:10px" onclick="addEjercicio(${ri})">+ Agregar ejercicio</button>
    </div>`).join('');
}

function addEjercicio(ri){
  GYM_RUTINAS[ri].ejercicios.push({nombre:'Nuevo ejercicio',series:3,reps:'12'});
  saveGym();rGymRutinas();
}
function delEjercicio(ri,ei){
  GYM_RUTINAS[ri].ejercicios.splice(ei,1);
  saveGym();rGymRutinas();
}

// ═══════════════════════════════════════════════════════
//  HABITS MODULE
// ═══════════════════════════════════════════════════════
function habitTab(tab,btn){
  document.querySelectorAll('#view-habits .stab').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('#view-habits .ssec').forEach(s=>s.classList.remove('on'));
  document.getElementById('hab-'+tab).classList.add('on');
  if(tab==='hoy')rHabHoy();
  else if(tab==='semana')rHabSemana();
  else if(tab==='mes')rHabMes();
  else if(tab==='config')rHabConfig();
}

// ═══════════════════════════════════════════════════════
//  HÁBITOS — Habit Tracker Visual
// ═══════════════════════════════════════════════════════
let habView='tracker'; // tracker | config
let habMesOffset=0; // 0 = mes actual, -1 = mes anterior, etc.

function habGetFecha(offset){
  const d=new Date();
  d.setDate(1);
  d.setMonth(d.getMonth()+offset);
  return{year:d.getFullYear(),month:d.getMonth(),diasEnMes:new Date(d.getFullYear(),d.getMonth()+1,0).getDate()};
}

function rHabits(){
  const root=document.getElementById('hab-root');
  if(!root)return;
  if(habView==='config'){rHabConfig2();return;}

  const{year,month,diasEnMes}=habGetFecha(habMesOffset);
  const hoy=todayStr();
  const esMesActual=habMesOffset===0;
  const mesLabel=`${MESES[month]} ${year}`;

  // Stats hoy (solo si es mes actual)
  const logHoy=HAB_LOG[hoy]||{};
  const doneHoy=HAB_LIST.filter(h=>logHoy[h.id]).length;

  root.innerHTML=`
    <!-- Header con navegación de mes -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <button onclick="habMesOffset--;rHabits()" style="background:none;border:none;font-size:24px;color:#C9667A;cursor:pointer;padding:4px 10px;line-height:1">‹</button>
      <div style="text-align:center">
        <div style="font-size:17px;font-weight:700;color:#1A0F0A">${mesLabel}</div>
        ${esMesActual
          ?`<div style="font-size:11px;color:#8B6B5A">Hoy: <strong style="color:#C9667A">${doneHoy}/${HAB_LIST.length}</strong> completados</div>`
          :`<button onclick="habMesOffset=0;rHabits()" style="font-size:10px;color:#8B6B5A;background:#FAF7F5;border:1px solid rgba(201,102,122,0.2);border-radius:20px;padding:2px 10px;cursor:pointer;margin-top:2px">Volver a hoy</button>`
        }
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <button onclick="habMesOffset++;rHabits()" style="background:none;border:none;font-size:24px;color:${esMesActual?'#D4C9B8':'#C9667A'};cursor:pointer;padding:4px 10px;line-height:1" ${esMesActual?'disabled':''}>›</button>
        <button onclick="habView='config';rHabits()" style="background:none;border:1.5px solid rgba(201,102,122,0.2);border-radius:10px;font-size:14px;cursor:pointer;padding:4px 8px;color:#8B6B5A">⚙️</button>
      </div>
    </div>

    ${HAB_LIST.length===0?`<div class="card" style="text-align:center;padding:32px 16px;color:#B09890">
      <div style="font-size:36px;margin-bottom:10px">✅</div>
      <div style="font-size:14px;font-weight:700;color:#1A0F0A;margin-bottom:6px">Sin hábitos configurados</div>
      <div style="font-size:12px;margin-bottom:16px">Agregá tus hábitos para empezar a trackearlos</div>
      <button class="btn-p" onclick="habView='config';rHabits()">+ Agregar hábitos</button>
    </div>`:''}

    ${HAB_LIST.map(h=>{
      let hechos=0;
      const diasPasados=esMesActual?new Date().getDate():diasEnMes;
      for(let d=1;d<=diasPasados;d++){
        const ds=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        if(HAB_LOG[ds]&&HAB_LOG[ds][h.id])hechos++;
      }
      const pct=diasPasados>0?Math.round(hechos/diasPasados*100):0;
      const streak=getHabStreak(h.id);

      const primerDow=new Date(year,month,1).getDay();
      const offsetLun=(primerDow+6)%7;

      let circles='';
      for(let v=0;v<offsetLun;v++)circles+=`<div style="width:30px;height:30px"></div>`;
      for(let d=1;d<=diasEnMes;d++){
        const ds=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        const done=HAB_LOG[ds]&&HAB_LOG[ds][h.id];
        const isToday=ds===hoy;
        const isFuture=ds>hoy;
        circles+=`<div
          onclick="${isFuture?'':` habToggle('${h.id}','${ds}')`}"
          style="width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;cursor:${isFuture?'default':'pointer'};transition:all .15s;
          background:${done?'#C9667A':isToday?'rgba(201,102,122,0.08)':'transparent'};
          color:${done?'#FAF8F2':isToday?'#C9667A':'#C8B898'};
          border:${isToday&&!done?'2px solid #C9667A':done?'none':'1.5px solid rgba(201,102,122,0.18)'};
          opacity:${isFuture?0.2:1}">${done?'✓':d}</div>`;
      }

      // Resumen del mes anterior para comparar
      const{year:py,month:pm,diasEnMes:pdias}=habGetFecha(habMesOffset-1);
      let hechosPrev=0;
      for(let d=1;d<=pdias;d++){
        const ds=`${py}-${String(pm+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        if(HAB_LOG[ds]&&HAB_LOG[ds][h.id])hechosPrev++;
      }
      const pctPrev=Math.round(hechosPrev/pdias*100);

      return`<div class="card" style="margin-bottom:12px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <span style="font-size:22px">${h.emoji}</span>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:700;color:#1A0F0A">${h.nombre}</div>
            ${h.meta?`<div style="font-size:11px;color:#8B6B5A">Meta: ${h.meta}</div>`:''}
          </div>
          <div style="text-align:right">
            ${esMesActual&&streak>0?`<div style="font-size:12px;font-weight:700;color:#C9667A">🔥 ${streak}d</div>`:''}
            <div style="font-size:12px;font-weight:700;color:${pct>=80?'#3B6D11':pct>=50?'#854F0B':'#B09890'}">${hechos}/${diasPasados}d · ${pct}%</div>
            ${!esMesActual?`<div style="font-size:10px;color:#B09890">vs ${pctPrev}% mes ant.</div>`:''}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,30px);gap:3px;margin-bottom:4px;padding:0 1px">
          ${['L','M','M','J','V','S','D'].map(d=>`<div style="font-size:9px;font-weight:700;color:#B09890;text-align:center;height:16px;display:flex;align-items:center;justify-content:center">${d}</div>`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,30px);gap:3px;padding:0 1px">${circles}</div>
        <div style="margin-top:10px;height:3px;background:rgba(201,102,122,0.1);border-radius:2px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:${pct>=80?'#3B6D11':'#C9667A'};border-radius:2px;transition:width .4s"></div>
        </div>
        <div class="heatmap" id="heat-${h.id}" style="margin-top:10px"></div>
      </div>`;
    }).join('')}`;
  HAB_LIST.forEach(h=>renderHeatmap(document.getElementById('heat-'+h.id),s=>HAB_LOG[s]&&HAB_LOG[s][h.id]?3:0,120));
}

function habToggle(habId,dateStr){
  if(!HAB_LOG[dateStr])HAB_LOG[dateStr]={};
  HAB_LOG[dateStr][habId]=!HAB_LOG[dateStr][habId];
  saveHab();rHabits();
  if(dateStr===todayStr()&&HAB_LIST.length>0&&HAB_LIST.every(h=>HAB_LOG[dateStr][h.id])){
    fireConfetti();showToast('✨ Todos los hábitos de hoy, completos');
  }
}

function rHabConfig2(){
  const root=document.getElementById('hab-root');
  if(!root)return;
  root.innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
      <button onclick="habView='tracker';rHabits()" style="background:none;border:none;font-size:22px;color:#C9667A;cursor:pointer">‹</button>
      <div style="font-size:17px;font-weight:700;color:#1A0F0A">Mis hábitos</div>
    </div>
    <div class="card">
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
        ${HAB_LIST.map((h,i)=>`
          <div style="background:#FAF7F5;border-radius:14px;padding:12px 14px">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
              <input class="fi fi-fixed" style="height:36px;font-size:20px;text-align:center;padding:0" value="${h.emoji}"
                onchange="HAB_LIST[${i}].emoji=this.value;saveHab()"/>
              <input class="fi" style="flex:1;min-width:0;height:36px;font-weight:700;font-size:13px" value="${h.nombre}"
                onchange="HAB_LIST[${i}].nombre=this.value;saveHab()"/>
              <button class="btn-del" onclick="delHabit(${i});rHabConfig2()">✕</button>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
              <span style="font-size:11px;color:#8B6B5A;white-space:nowrap">Meta:</span>
              <input class="fi" style="flex:1;min-width:0;height:32px;font-size:12px" placeholder="Ej: 4 veces por semana" value="${h.meta||''}"
                onchange="HAB_LIST[${i}].meta=this.value;saveHab()"/>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:11px;color:#8B6B5A;white-space:nowrap">Recordatorio:</span>
              <input type="time" class="fi fi-fixed" style="height:32px;font-size:12px;--fi-fixed-w:100px" value="${h.hora||''}"
                onchange="HAB_LIST[${i}].hora=this.value;saveHab()"/>
              <button class="btn-gh" style="font-size:11px;padding:0 10px;height:32px;flex-shrink:0" onclick="descargarRecordatorio(HAB_LIST[${i}].emoji+' '+HAB_LIST[${i}].nombre,HAB_LIST[${i}].hora)">📅 Agregar</button>
            </div>
          </div>`).join('')}
      </div>
      <div style="background:#FFFFFF;border:1.5px dashed rgba(201,102,122,0.25);border-radius:14px;padding:14px">
        <div style="font-size:12px;font-weight:700;color:#8B6B5A;margin-bottom:10px">Nuevo hábito</div>
        <div style="display:flex;gap:8px;margin-bottom:8px">
          <input class="fi fi-fixed" id="new-hab-emoji" style="height:40px;font-size:20px;text-align:center;padding:0;--fi-fixed-w:44px" placeholder="💧"/>
          <input class="fi" id="new-hab-name" style="flex:1;min-width:0;height:40px" placeholder="Nombre del hábito"/>
        </div>
        <input class="fi" id="new-hab-meta" style="width:100%;height:36px;font-size:12px;margin-bottom:10px" placeholder="Meta (ej: 5 veces por semana, 30 min al día...)"/>
        <button class="btn-p" onclick="addHabit2()" style="width:100%;height:44px">+ Agregar hábito</button>
      </div>
    </div>`;
}

function addHabit2(){
  const emoji=document.getElementById('new-hab-emoji')?.value.trim()||'⭐';
  const nombre=document.getElementById('new-hab-name')?.value.trim();
  const meta=document.getElementById('new-hab-meta')?.value.trim()||'';
  if(!nombre)return;
  HAB_LIST.push({id:'h'+Date.now(),nombre,emoji,meta});
  saveHab();rHabConfig2();
}

// Mantener compatibilidad
function habitTab(tab,btn){
  if(tab==='config'){habView='config';}else{habView='tracker';}
  rHabits();
}
function toggleHabDia(habId,dateStr){habToggle(habId,dateStr);}
function rHabHoy(){rHabits();}
function rHabSemana(){rHabits();}
function rHabMes(){rHabits();}
function rHabConfig(){rHabConfig2();}

function rHabHoy(){
  const today=todayStr();
  const log=HAB_LOG[today]||{};
  const done=HAB_LIST.filter(h=>log[h.id]).length;
  const pctDone=pct(done,HAB_LIST.length);

  document.getElementById('hab-hoy').innerHTML=`
    <div class="g3" style="margin-bottom:14px">
      <div class="met gi"><div class="lbl">Completados hoy</div><div class="val">${done}/${HAB_LIST.length}</div></div>
      <div class="met gg"><div class="lbl">Porcentaje</div><div class="val">${pctDone}%</div></div>
      <div class="met gp"><div class="lbl">Entradas totales</div><div class="val">${Object.keys(HAB_LOG).length} días</div></div>
    </div>
    <div class="card">
      <p class="st">${new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})} <span class="stl"></span></p>
      <div class="habit-list">
        ${HAB_LIST.map(h=>`
        <div class="habit-item${log[h.id]?' is-done':''}">
          <div class="habit-check${log[h.id]?' done':''}" onclick="toggleHabit('${h.id}',this)">${log[h.id]?'✓':''}</div>
          <div class="habit-info">
            <div class="habit-name${log[h.id]?' habit-done-label':''}">${h.emoji} ${h.nombre}</div>
            <div class="habit-streak">${getHabStreak(h.id)>0?`<span class="habit-streak-fire">🔥</span> ${getHabStreak(h.id)} días`:'Sin racha aún'}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>`;
}

function toggleHabit(id,el){
  const today=todayStr();
  if(!HAB_LOG[today])HAB_LOG[today]={};
  HAB_LOG[today][id]=!HAB_LOG[today][id];
  saveHab();rHabHoy();
}

function getHabStreak(id){
  let streak=0;
  const now=new Date();
  for(let i=0;i<365;i++){
    const d=new Date(now);d.setDate(d.getDate()-i);
    const s=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if(HAB_LOG[s]&&HAB_LOG[s][id])streak++;
    else if(i>0)break;
  }
  return streak;
}

function rHabSemana(){
  const now=new Date();
  const dow=now.getDay();
  const mondayOffset=dow===0?-6:1-dow;
  const days=[];
  for(let i=0;i<7;i++){
    const d=new Date(now);d.setDate(now.getDate()+mondayOffset+i);
    const s=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    days.push({s,label:DIAS_S[i===6?0:i+1]||DIAS_S[i],d});
  }

  const rows=HAB_LIST.map(h=>{
    const cells=days.map(day=>{
      const done=HAB_LOG[day.s]&&HAB_LOG[day.s][h.id];
      const isToday=day.s===todayStr();
      return`<div style="text-align:center;font-size:11px;padding:4px 2px">
        <div style="width:22px;height:22px;border-radius:50%;margin:0 auto;background:${done?'var(--green)':'var(--bg4)'};border:${isToday?'1px solid var(--accent)':'none'};display:flex;align-items:center;justify-content:center;font-size:11px">${done?'✓':''}</div>
      </div>`;
    }).join('');
    const streak=getHabStreak(h.id);
    return`<tr style="border-bottom:1px solid var(--border)">
      <td style="padding:6px 8px;font-size:12px;color:var(--lino3);white-space:nowrap">${h.emoji} ${h.nombre}</td>
      ${cells}
      <td style="padding:6px 8px;font-size:11px;color:${streak>2?'var(--green2)':'var(--lino4)'};white-space:nowrap">${streak>0?'🔥 '+streak+'d':'-'}</td>
    </tr>`;
  }).join('');

  document.getElementById('hab-semana').innerHTML=`
    <div class="card">
      <p class="st">Esta semana <span class="stl"></span></p>
      <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse">
        <thead><tr style="border-bottom:1px solid var(--border)">
          <th style="padding:6px 8px;font-size:9px;color:var(--lino5);text-align:left;font-weight:600;text-transform:uppercase">Hábito</th>
          ${days.map(d=>`<th style="padding:6px 4px;font-size:9px;color:${d.s===todayStr()?'var(--accent)':'var(--lino5)'};text-align:center;font-weight:600;text-transform:uppercase">${d.label}<br>${d.d.getDate()}</th>`).join('')}
          <th style="padding:6px 8px;font-size:9px;color:var(--lino5);text-align:center;font-weight:600;text-transform:uppercase">Racha</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      </div>
    </div>`;
}

// Genera un .ics diario para un recordatorio (hábito, gasto, etc.) y lo dispara para
// que el sistema (Calendario/Recordatorios) lo agregue con notificación a esa hora.
function generarICS(titulo,hora){
  const[hh,mm]=hora.split(':');
  const now=new Date();
  const y=now.getFullYear(),mo=String(now.getMonth()+1).padStart(2,'0'),d=String(now.getDate()).padStart(2,'0');
  const dtstart=`${y}${mo}${d}T${hh}${mm}00`;
  const uid=Date.now()+'@hubeuge';
  return[
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//HubEuge//Recordatorios//ES',
    'BEGIN:VEVENT',`UID:${uid}`,`DTSTART:${dtstart}`,'RRULE:FREQ=DAILY',
    `SUMMARY:${titulo}`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${titulo}`,'TRIGGER:PT0M','END:VALARM',
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
}
function descargarRecordatorio(titulo,hora){
  if(!hora){showToast('Elegí un horario primero');return;}
  const blob=new Blob([generarICS(titulo,hora)],{type:'text/calendar'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download=titulo.replace(/[^a-z0-9]+/gi,'_')+'.ics';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}

function addHabit(){
  const emoji=document.getElementById('new-hab-emoji')?.value.trim()||'⭐';
  const nombre=document.getElementById('new-hab-name')?.value.trim();
  if(!nombre)return;
  HAB_LIST.push({id:'h'+Date.now(),nombre,emoji});
  saveHab();rHabConfig();
}
function delHabit(i){HAB_LIST.splice(i,1);saveHab();rHabConfig();}

// ═══════════════════════════════════════════════════════
//  GRATITUD MODULE
// ═══════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════
//  ESCRITURA PERSONAL — Gratitud · Diario · Inspiraciones
// ═══════════════════════════════════════════════════════
let gratTipo='gratitud';  // gratitud | diario | inspiracion
let gratCalOffset=0;       // meses atrás/adelante en el calendario de gratitud
let gratSelectedDate=null; // día seleccionado en el calendario (default: hoy)
let gratDiarioOffset=0;    // días atrás/adelante en el diario

const GRAT_CONFIG={
  gratitud:{
    emoji:'🌿',
    label:'Gratitud',
    color:'#3B6D11',
    bg:'rgba(59,109,17,0.06)',
    border:'rgba(59,109,17,0.2)',
    placeholder:'¿Qué agradecés este día?',
  },
  diario:{
    emoji:'📓',
    label:'Diario',
    color:'#C9667A',
    bg:'rgba(201,102,122,0.05)',
    border:'rgba(201,102,122,0.18)',
    placeholder:'Este es tu espacio. Escribí sin filtros...',
  },
  inspiracion:{
    emoji:'✨',
    label:'Inspiraciones',
    color:'#854F0B',
    bg:'rgba(133,79,11,0.05)',
    border:'rgba(133,79,11,0.2)',
    placeholder:'Ideas, frases, visiones, cosas que no querés olvidar...',
  },
};

function gratLoad(){try{return JSON.parse(localStorage.getItem('hub_grat')||'[]');}catch(e){return[];}}
function gratSave(d){try{localStorage.setItem('hub_grat',JSON.stringify(d));markUpdated('hub_grat');sbSchedulePush();}catch(e){}}

function rGrat(){
  const root=document.getElementById('grat-root');
  if(!root)return;
  root.innerHTML=`
    <div style="display:flex;gap:8px;margin-bottom:16px">
      ${Object.entries(GRAT_CONFIG).map(([k,v])=>`
        <button onclick="gratTipo='${k}';rGrat()"
          style="flex:1;height:44px;border-radius:14px;border:2px solid ${gratTipo===k?v.color:'rgba(201,102,122,0.15)'};
          background:${gratTipo===k?v.bg:'transparent'};
          color:${gratTipo===k?v.color:'#8B6B5A'};font-size:13px;font-weight:700;cursor:pointer;transition:all .2s">
          ${v.emoji} ${v.label}
        </button>`).join('')}
    </div>
    <div id="grat-sub"></div>`;
  if(gratTipo==='gratitud')rGratCalendar();
  else if(gratTipo==='diario')rGratDiario();
  else rGratNotas();
}

// ── GRATITUD — calendario: tocás un día y escribís ──
function gratCalFecha(offset){
  const now=new Date();
  const d=new Date(now.getFullYear(),now.getMonth()+offset,1);
  return{year:d.getFullYear(),month:d.getMonth()};
}
function rGratCalendar(){
  const el=document.getElementById('grat-sub');
  if(!el)return;
  if(!gratSelectedDate)gratSelectedDate=todayStr();
  const cfg=GRAT_CONFIG.gratitud;
  const{year,month}=gratCalFecha(gratCalOffset);
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const offset=firstDay===0?6:firstDay-1;
  const hoy=todayStr();
  const porFecha={};
  GRAT_LOG.filter(g=>g.tipo==='gratitud').forEach(g=>{porFecha[g.fecha]=g;});

  let cells='';
  for(let i=0;i<offset;i++)cells+=`<div class="cal-day empty"></div>`;
  for(let d=1;d<=daysInMonth;d++){
    const s=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const has=!!porFecha[s];
    const isToday=s===hoy;
    const isFuture=s>hoy;
    const isSel=s===gratSelectedDate;
    cells+=`<div class="cal-day${has?' c-grat':''}${isToday?' today':''}" style="cursor:${isFuture?'default':'pointer'};opacity:${isFuture?0.25:1};${isSel?'box-shadow:0 0 0 2px #3B6D11;':''}" ${isFuture?'':`onclick="gratSelectedDate='${s}';rGratCalendar()"`}>${d}</div>`;
  }

  let racha=0;const d0=new Date();
  while(true){
    const s=`${d0.getFullYear()}-${String(d0.getMonth()+1).padStart(2,'0')}-${String(d0.getDate()).padStart(2,'0')}`;
    if(porFecha[s])racha++;else break;
    d0.setDate(d0.getDate()-1);
    if(racha>365)break;
  }
  const MESES_L=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const selEntry=porFecha[gratSelectedDate];

  el.innerHTML=`
    <div style="display:flex;gap:10px;margin-bottom:14px">
      <div style="flex:1;background:${cfg.bg};border:1.5px solid ${cfg.border};border-radius:14px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:700;color:${cfg.color}">${racha>0?racha+'🔥':'-'}</div>
        <div style="font-size:10px;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;font-weight:700;margin-top:2px">Racha</div>
      </div>
      <div style="flex:1;background:#FAF8F2;border:1.5px solid rgba(201,102,122,0.12);border-radius:14px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:700;color:#C9667A">${GRAT_LOG.filter(g=>g.tipo==='gratitud').length}</div>
        <div style="font-size:10px;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;font-weight:700;margin-top:2px">Entradas</div>
      </div>
    </div>
    <div class="card" style="margin-bottom:14px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
        <button onclick="gratCalOffset--;rGratCalendar()" style="background:none;border:none;font-size:20px;color:#C9667A;cursor:pointer;padding:2px 8px">‹</button>
        <p class="st" style="margin:0">${MESES_L[month]} ${year}</p>
        <button onclick="gratCalOffset++;rGratCalendar()" style="background:none;border:none;font-size:20px;color:${gratCalOffset>=0?'#D4C9B8':'#C9667A'};cursor:pointer;padding:2px 8px" ${gratCalOffset>=0?'disabled':''}>›</button>
      </div>
      <div class="cal-header">${DIAS_S.map(d=>`<div class="cal-hd">${d}</div>`).join('')}</div>
      <div class="cal-grid">${cells}</div>
    </div>
    <div style="background:${cfg.bg};border:2px solid ${cfg.border};border-radius:20px;padding:20px">
      <div style="font-size:13px;font-weight:700;color:#1A0F0A;margin-bottom:2px">🌿 ${formatGratDate(gratSelectedDate)}</div>
      <div style="font-size:11px;color:#8B6B5A;margin-bottom:12px">${cfg.placeholder}</div>
      <textarea id="grat-cal-input" style="width:100%;min-height:100px;background:#FFFFFF;border:1.5px solid ${cfg.border};border-radius:14px;padding:14px 16px;font-size:14px;color:#1A0F0A;font-family:'Playfair Display',serif;line-height:1.8;resize:vertical;outline:none;box-sizing:border-box" placeholder="Escribí acá...">${selEntry?selEntry.texto:''}</textarea>
      <div style="display:flex;justify-content:flex-end;margin-top:10px">
        <button onclick="saveGratCal()" class="btn-p" style="height:40px;padding:0 20px;background:${cfg.color}">${selEntry?'Actualizar':'Guardar ✓'}</button>
      </div>
    </div>`;
}
function saveGratCal(){
  const texto=document.getElementById('grat-cal-input')?.value.trim();
  if(!texto)return;
  const idx=GRAT_LOG.findIndex(g=>g.fecha===gratSelectedDate&&g.tipo==='gratitud');
  const entry={fecha:gratSelectedDate,tipo:'gratitud',texto};
  if(idx>=0)GRAT_LOG[idx]=entry;else GRAT_LOG.unshift(entry);
  gratSave(GRAT_LOG);
  showToast('✨ Guardado');
  rGratCalendar();
}

// ── DIARIO — hoja de escritura libre, sin prompts, autoguardado ──
function gratDiarioFecha(offset){
  const d=new Date();d.setDate(d.getDate()+offset);
  return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function rGratDiario(){
  const el=document.getElementById('grat-sub');
  if(!el)return;
  const fecha=gratDiarioFecha(gratDiarioOffset);
  const existing=GRAT_LOG.find(g=>g.fecha===fecha&&g.tipo==='diario');
  el.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
      <button onclick="gratDiarioOffset--;rGratDiario()" style="background:none;border:none;font-size:20px;color:#C9667A;cursor:pointer;padding:2px 8px">‹</button>
      <div style="text-align:center">
        <div style="font-family:'Playfair Display',serif;font-size:17px;color:#1A0F0A">${formatGratDate(fecha)}</div>
        <span id="grat-diario-status" style="font-size:10px;color:#B09890">${gratDiarioOffset===0?'Hoy':''}</span>
      </div>
      <button onclick="gratDiarioOffset++;rGratDiario()" style="background:none;border:none;font-size:20px;color:${gratDiarioOffset>=0?'#D4C9B8':'#C9667A'};cursor:pointer;padding:2px 8px" ${gratDiarioOffset>=0?'disabled':''}>›</button>
    </div>
    <textarea id="grat-diario-input" oninput="gratDiarioAutosave()" style="width:100%;min-height:min(52vh,440px);background:transparent;border:none;border-top:1px solid rgba(201,102,122,0.15);padding:18px 2px 0;font-size:16px;color:#1A0F0A;font-family:'Playfair Display',serif;line-height:2;resize:vertical;outline:none;box-sizing:border-box" placeholder="Este es tu espacio. Escribí sin filtros...">${existing?existing.texto:''}</textarea>`;
}
let gratDiarioTimer=null;
function gratDiarioAutosave(){
  clearTimeout(gratDiarioTimer);
  const st=document.getElementById('grat-diario-status');
  if(st){st.textContent='Escribiendo…';st.style.color='#B09890';}
  gratDiarioTimer=setTimeout(()=>{
    const fecha=gratDiarioFecha(gratDiarioOffset);
    const texto=document.getElementById('grat-diario-input')?.value||'';
    const idx=GRAT_LOG.findIndex(g=>g.fecha===fecha&&g.tipo==='diario');
    if(!texto.trim()){
      if(idx>=0){GRAT_LOG.splice(idx,1);gratSave(GRAT_LOG);}
      return;
    }
    const entry={fecha,tipo:'diario',texto};
    if(idx>=0)GRAT_LOG[idx]=entry;else GRAT_LOG.unshift(entry);
    gratSave(GRAT_LOG);
    const st2=document.getElementById('grat-diario-status');
    if(st2){st2.textContent='Guardado ✓';st2.style.color='#3B6D11';}
  },700);
}

// ── INSPIRACIONES — notas rápidas, varias por día, sin fricción ──
function rGratNotas(){
  const el=document.getElementById('grat-sub');
  if(!el)return;
  const cfg=GRAT_CONFIG.inspiracion;
  const notas=[...GRAT_LOG].map((g,i)=>({...g,_idx:i})).filter(g=>g.tipo==='inspiracion').sort((a,b)=>(b._ts||0)-(a._ts||0));

  el.innerHTML=`
    <div class="card" style="margin-bottom:14px;background:${cfg.bg};border:2px solid ${cfg.border}">
      <textarea id="grat-nota-input" style="width:100%;min-height:70px;background:#FFFFFF;border:1.5px solid ${cfg.border};border-radius:14px;padding:12px 14px;font-size:14px;color:#1A0F0A;font-family:'DM Sans',sans-serif;line-height:1.6;resize:vertical;outline:none;box-sizing:border-box" placeholder="${cfg.placeholder}"></textarea>
      <div style="display:flex;justify-content:flex-end;margin-top:8px">
        <button onclick="addGratNota()" class="btn-p" style="height:38px;padding:0 18px;background:${cfg.color}">+ Agregar</button>
      </div>
    </div>
    <div id="grat-notas-list"></div>
    ${notas.length===0?`<div style="text-align:center;padding:24px;color:#B09890;font-size:13px">Todavía no anotaste nada ✨</div>`:''}`;

  const listEl=document.getElementById('grat-notas-list');
  listEl.innerHTML=notas.map(n=>`
    <div class="tx-swipe-wrap" data-idx="${n._idx}">
      <div class="tx-swipe-bg">🗑</div>
      <div class="txrow" style="align-items:flex-start;padding:12px 0">
        <span style="font-size:11px;color:#B09890;min-width:60px">${formatGratDate(n.fecha)}</span>
        <span style="flex:1;color:#1A0F0A;white-space:pre-wrap;font-size:13px;line-height:1.6">${n.texto}</span>
        <button class="btn-del" onclick="delGratNota(${n._idx})">✕</button>
      </div>
    </div>`).join('');
  initSwipeToDelete(listEl,(wrap)=>delGratNota(parseInt(wrap.dataset.idx)));
}
function addGratNota(){
  const texto=document.getElementById('grat-nota-input')?.value.trim();
  if(!texto)return;
  GRAT_LOG.unshift({fecha:todayStr(),tipo:'inspiracion',texto,_ts:Date.now()});
  gratSave(GRAT_LOG);
  showToast('✨ Nota guardada');
  rGratNotas();
}
function delGratNota(idx){
  const removed=GRAT_LOG[idx];
  GRAT_LOG.splice(idx,1);
  gratSave(GRAT_LOG);
  rGratNotas();
  showUndoToast('Nota eliminada',()=>{
    GRAT_LOG.splice(idx,0,removed);
    gratSave(GRAT_LOG);
    rGratNotas();
  });
}

function formatGratDate(s){
  if(!s)return'';
  const[y,m,d]=s.split('-');
  const date=new Date(parseInt(y),parseInt(m)-1,parseInt(d));
  const dias=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const meses=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return`${dias[date.getDay()]} ${d} ${meses[parseInt(m)-1]}`;
}

// ═══════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════
function showToast(msg){
  let t=document.getElementById('hub-toast');
  if(!t){t=document.createElement('div');t.id='hub-toast';document.body.appendChild(t);}
  t.className='';
  t.style.cssText='position:fixed;bottom:24px;right:24px;background:var(--bg3);border:1px solid var(--accent-border);color:var(--accent);padding:10px 18px;border-radius:10px;font-size:13px;font-weight:500;z-index:9998;transition:opacity .3s';
  if(window.innerWidth<=768){t.style.bottom='calc(84px + env(safe-area-inset-bottom))';t.style.right='16px';t.style.left='16px';t.style.textAlign='center';}
  t.textContent=msg;t.style.opacity='1';
  clearTimeout(t._t);t._t=setTimeout(()=>{t.style.opacity='0';},2000);
}

// Toast con acción "Deshacer" — reemplaza confirm() en los borrados de mayor frecuencia
function showUndoToast(msg,onUndo){
  let t=document.getElementById('hub-toast');
  if(!t){t=document.createElement('div');t.id='hub-toast';document.body.appendChild(t);}
  t.className='toast-undo';
  t.style.cssText='position:fixed;bottom:24px;right:24px;background:var(--bg3);border:1px solid var(--accent-border);color:var(--lino3);padding:10px 16px;border-radius:10px;font-size:13px;font-weight:500;z-index:9998;transition:opacity .3s';
  t.innerHTML=`<span>${msg}</span><button>Deshacer</button>`;
  t.style.opacity='1';
  clearTimeout(t._t);
  t.querySelector('button').onclick=()=>{clearTimeout(t._t);t.style.opacity='0';onUndo&&onUndo();};
  t._t=setTimeout(()=>{t.style.opacity='0';},4000);
}

// ═══════════ MODAL — reemplaza confirm()/alert() nativos ═══════════
function showConfirm(msg,onConfirm,opts){
  opts=opts||{};
  document.getElementById('hub-modal')?.remove();
  const overlay=document.createElement('div');
  overlay.className='modal-overlay';
  overlay.id='hub-modal';
  overlay.innerHTML=`<div class="modal-card">
    <p class="modal-msg">${msg}</p>
    <div class="modal-actions">
      <button class="btn-gh" id="hub-modal-cancel">Cancelar</button>
      <button class="btn-p" id="hub-modal-ok" style="background:${opts.danger===false?'#8C4A5C':'#c85830'}">${opts.okLabel||'Eliminar'}</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(()=>overlay.classList.add('on'));
  const close=()=>{overlay.classList.remove('on');setTimeout(()=>overlay.remove(),250);};
  overlay.querySelector('#hub-modal-cancel').onclick=close;
  overlay.querySelector('#hub-modal-ok').onclick=()=>{close();onConfirm&&onConfirm();};
  overlay.onclick=(e)=>{if(e.target===overlay)close();};
}

// ═══════════ Paleta de categorías generada por hash — reemplaza hex hardcodeados ═══════════
const CAT_PALETTE=['#C9667A','#D4845A','#C49A55','#6BA882','#5E96B5','#9B72B0','#B0677C','#8C4A5C','#E0899A','#A8956B','#7A9B7E','#6B8CAE','#A886B8','#D19B7C','#5C8A8F','#9C7A9E'];
function hashStr(s){let h=0;for(let i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))|0;}return Math.abs(h);}
function catColor(key){return CAT_PALETTE[hashStr(key)%CAT_PALETTE.length];}

// ═══════════ Contador animado (count-up) para valores grandes ═══════════
function animateCount(el,target,opts){
  if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches){if(el)el.textContent=(opts&&opts.fmt)?opts.fmt(target):target;return;}
  opts=opts||{};
  const dur=opts.duration||650;
  const fmtFn=opts.fmt||(v=>Math.round(v));
  const start=0;
  const t0=performance.now();
  function tick(now){
    const p=Math.min(1,(now-t0)/dur);
    const eased=1-Math.pow(1-p,3);
    el.textContent=fmtFn(start+(target-start)*eased);
    if(p<1)requestAnimationFrame(tick);else el.textContent=fmtFn(target);
  }
  requestAnimationFrame(tick);
}

// ═══════════ Racha de gym + celebración en hitos ═══════════
function gymStreakCount(){
  const now=new Date();let streak=0;
  for(let i=0;i<60;i++){
    const d=new Date(now);d.setDate(d.getDate()-i);
    const s=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if(GYM_LOG[s])streak++;else if(i>0)break;
  }
  return streak;
}
function checkGymStreakMilestone(){
  const s=gymStreakCount();
  if([7,14,30,60,100].includes(s)){fireConfetti();showToast(`🔥 Racha de ${s} días en Gym`);}
}

// ═══════════ Heatmap tipo GitHub — reutilizable para Gym/Hábitos ═══════════
function renderHeatmap(el,intensityFn,days){
  if(!el)return;
  days=days||182;
  const now=new Date();
  let cells='';
  for(let i=days-1;i>=0;i--){
    const d=new Date(now);d.setDate(d.getDate()-i);
    const s=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const lvl=Math.max(0,Math.min(3,intensityFn(s)||0));
    const pct=[0,35,65,100][lvl];
    const bg=lvl>0?`color-mix(in srgb, var(--accent) ${pct}%, var(--bg4))`:'var(--bg4)';
    cells+=`<div class="heatmap-cell" title="${s}" style="background:${bg}"></div>`;
  }
  el.innerHTML=cells;
}

// ═══════════ Confetti liviano (canvas), sin librerías ═══════════
function fireConfetti(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let c=document.getElementById('confetti-canvas');
  if(!c){c=document.createElement('canvas');c.id='confetti-canvas';document.body.appendChild(c);}
  c.width=innerWidth;c.height=innerHeight;
  const ctx=c.getContext('2d');
  const colors=['#C9667A','#E0899A','#D4845A','#C49A55','#6BA882','#9B72B0'];
  const N=70;
  const parts=Array.from({length:N},()=>({
    x:innerWidth/2+(Math.random()-.5)*80,y:innerHeight*0.3+(Math.random()-.5)*40,
    vx:(Math.random()-.5)*9,vy:-Math.random()*9-4,
    size:4+Math.random()*5,color:colors[Math.floor(Math.random()*colors.length)],
    rot:Math.random()*360,vr:(Math.random()-.5)*14
  }));
  let frame=0;
  function draw(){
    frame++;
    ctx.clearRect(0,0,c.width,c.height);
    let alive=false;
    parts.forEach(p=>{
      p.vy+=0.28;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;
      if(p.y<c.height+20)alive=true;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle=p.color;ctx.globalAlpha=Math.max(0,1-frame/90);
      ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.6);
      ctx.restore();
    });
    if(alive&&frame<90)requestAnimationFrame(draw);else ctx.clearRect(0,0,c.width,c.height);
  }
  requestAnimationFrame(draw);
}

// ═══════════ Swipe to delete — gesto nativo en filas de listas ═══════════
function initSwipeToDelete(container,onDelete){
  if(!container)return;
  container.querySelectorAll('.tx-swipe-wrap').forEach(wrap=>{
    const row=wrap.querySelector('.txrow');
    if(!row||row._swipeInit)return;
    row._swipeInit=true;
    let startX=0,startY=0,dx=0,dragging=false,locked=null;
    row.addEventListener('pointerdown',e=>{
      startX=e.clientX;startY=e.clientY;dx=0;dragging=true;locked=null;
      row.style.transition='none';
    });
    row.addEventListener('pointermove',e=>{
      if(!dragging)return;
      const ddx=e.clientX-startX,ddy=e.clientY-startY;
      if(locked===null){if(Math.abs(ddx)<4&&Math.abs(ddy)<4)return;locked=Math.abs(ddx)>Math.abs(ddy)?'x':'y';}
      if(locked!=='x')return;
      dx=Math.min(0,ddx);
      row.style.transform=`translateX(${dx}px)`;
    });
    const end=()=>{
      if(!dragging)return;dragging=false;
      row.style.transition='transform .2s';
      if(locked==='x'&&dx<-80){
        row.style.transform='translateX(-101%)';
        setTimeout(()=>onDelete(wrap),160);
      }else{
        row.style.transform='translateX(0)';
      }
    };
    row.addEventListener('pointerup',end);
    row.addEventListener('pointercancel',end);
  });
}

// ═══════════ View Transitions — navegación con sensación nativa ═══════════
function withViewTransition(fn){
  if(document.startViewTransition&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.startViewTransition(()=>fn());
  }else{fn();}
}

// ═══════════ Modo oscuro ═══════════
// ═══════════ Lock screen con PIN (opcional) ═══════════
let lockPinBuffer='',lockMode='verify',lockSetupFirst='';
async function sha256Hex(str){
  const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}
function buildLockKeypad(){
  const el=document.getElementById('lock-keypad');
  if(!el)return;
  const keys=['1','2','3','4','5','6','7','8','9','','0','del'];
  el.innerHTML=keys.map(k=>{
    if(k==='')return'<div></div>';
    if(k==='del')return'<button class="lock-key lock-del" onclick="lockKeyPress(\'del\')">⌫</button>';
    return`<button class="lock-key" onclick="lockKeyPress('${k}')">${k}</button>`;
  }).join('');
}
function updateLockDots(err){
  document.querySelectorAll('#lock-dots .lock-dot').forEach((d,i)=>{
    d.classList.toggle('filled',i<lockPinBuffer.length&&!err);
    d.classList.toggle('shake-err',!!err);
  });
}
async function lockKeyPress(k){
  if(k==='del'){lockPinBuffer=lockPinBuffer.slice(0,-1);updateLockDots();return;}
  if(lockPinBuffer.length>=4)return;
  lockPinBuffer+=k;updateLockDots();
  if(lockPinBuffer.length<4)return;
  if(lockMode==='verify'){
    const hash=await sha256Hex(lockPinBuffer);
    if(hash===localStorage.getItem('hub_pin')){
      closeLockScreen();bootApp();
    }else{
      const dotsEl=document.getElementById('lock-dots');
      dotsEl.classList.add('shake');updateLockDots(true);
      setTimeout(()=>{dotsEl.classList.remove('shake');lockPinBuffer='';updateLockDots();},450);
    }
  }else if(lockMode==='setup1'){
    lockSetupFirst=lockPinBuffer;lockPinBuffer='';lockMode='setup2';
    const m=document.getElementById('lock-setup-msg');if(m)m.textContent='Repetí el código';
    updateLockDots();
  }else if(lockMode==='setup2'){
    if(lockPinBuffer===lockSetupFirst){
      localStorage.setItem('hub_pin',await sha256Hex(lockPinBuffer));
      closeLockScreen();showToast('🔒 Código activado');
    }else{
      lockMode='setup1';lockPinBuffer='';lockSetupFirst='';
      const m=document.getElementById('lock-setup-msg');if(m)m.textContent='No coincide — probá de nuevo';
      updateLockDots();
    }
  }
}
function closeLockScreen(){
  const ls=document.getElementById('lock-screen');
  ls.classList.add('hide');
  setTimeout(()=>{ls.style.display='none';},300);
}
function showLockScreen(mode){
  lockMode=mode;lockPinBuffer='';lockSetupFirst='';
  const ls=document.getElementById('lock-screen');
  ls.style.display='flex';ls.classList.remove('hide');
  buildLockKeypad();updateLockDots();
  const m=document.getElementById('lock-setup-msg');
  if(m)m.textContent=mode==='setup1'?'Elegí un código de 4 dígitos':'';
}
function enableLock(){showLockScreen('setup1');}
function disableLock(){
  showConfirm('¿Desactivar el código de acceso?',()=>{
    localStorage.removeItem('hub_pin');
    showToast('Código desactivado');
    rLimits();
  },{okLabel:'Desactivar',danger:false});
}

function themeUpdateIcon(dark){
  const btn=document.querySelector('.theme-toggle');
  if(btn)btn.textContent=dark?'☀️':'🌙';
}
function themeInit(){
  const saved=localStorage.getItem('hub_theme');
  const dark=saved==='dark'; // siempre claro salvo que elijas oscuro en Tema
  document.body.classList.toggle('theme-dark',dark);
  themeUpdateIcon(dark);
}
function themeToggle(){
  const dark=!document.body.classList.contains('theme-dark');
  document.body.classList.toggle('theme-dark',dark);
  localStorage.setItem('hub_theme',dark?'dark':'light');
  themeUpdateIcon(dark);
}
themeInit(); // aplicar el tema apenas se pueda, antes del primer render, para evitar flash

// ═══════════════════════════════════════════════════════
//  FINANZAS — datos y lógica (de tu app original)
// ═══════════════════════════════════════════════════════
const GRUPOS={
  ingresos:{label:'Ingresos',cats:{
    sueldo_nervo:{l:'Sueldo Nervo',c:'#5cb88a'},parque_futura:{l:'Parque Futura',c:'#3a8a62'},
    rendimientos:{l:'Rendimiento inversión',c:'#7dd4a8'},otros_ing:{l:'Otros ingresos',c:'#a8e6c6'}
  }},
  ahorros:{label:'Ahorros',cats:{
    ahorro_ars:{l:'Ahorro ARS',c:'#5a9fd4'},
    dolar_efectivo:{l:'Dólares efectivo',c:'#6a9fd4'},dolar_uala:{l:'Dólares Uala PF',c:'#4a7fb5'},
    regalo_usd:{l:'Regalo USD',c:'#3a8a62'},gasto_usd:{l:'Gasto en USD',c:'#c85830'}
  }},
  fijos:{label:'Gastos Fijos',cats:{
    epec:{l:'EPEC',c:'#c9a84c'},ecogas:{l:'Ecogas',c:'#b89040'},
    internet:{l:'Internet',c:'#d4b870'},expensas:{l:'Expensas',c:'#e8c96a'},
    caja_jub:{l:'Caja Jubilaciones',c:'#a07830'},celular:{l:'Celular',c:'#c4b080'},
    psicologa:{l:'Psicóloga',c:'#d0c090'},mariana:{l:'Mariana',c:'#b0a060'},
    ingles:{l:'Inglés',c:'#988050'},gimnasio:{l:'Gimnasio',c:'#806840'},
    seguro_auto:{l:'Seguro Auto',c:'#708050'},obra_social:{l:'Obra Social',c:'#609060'},
    muni_auto:{l:'Municipalidad Auto',c:'#605030'},rentas_auto:{l:'Rentas Auto',c:'#808070'},
    verduleria:{l:'Verdulería',c:'#88a870'},carniceria:{l:'Carnicería',c:'#9888a8'},
    polleria:{l:'Pollería',c:'#786890'},diesel:{l:'Diesel Auto',c:'#787060'},
    super_casa:{l:'Super Casa',c:'#6890a0'},super_propio:{l:'Super Propio',c:'#507888'}
  }},
  variables:{label:'Gastos Variables',cats:{
    farmacia:{l:'Farmacia',c:'#c47880'},arreglos_dpto:{l:'Arreglos Dpto',c:'#a86068'},
    incorp_dpto:{l:'Incorporaciones Dpto',c:'#d8a0a8'},suscripciones:{l:'Suscripciones',c:'#904858'},
    imp_sellos:{l:'Impuesto Sellos TC',c:'#908878'},imp_iva:{l:'Impuesto IVA',c:'#706860'},
    dietetica:{l:'Dietética',c:'#90b060'},
    ropa:{l:'Ropa',c:'#c8a0d0'},salidas:{l:'Salidas',c:'#8098d0'},
    vacaciones:{l:'Vacaciones',c:'#d4b060'},regalos:{l:'Regalos',c:'#c8907a'},
    personales:{l:'Personales',c:'#b0a0c8'},cafe:{l:'Café / Barcitos',c:'#c09050'},
    delivery:{l:'Delivery',c:'#d09858'},otros:{l:'Otros',c:'#807870'}
  }}
};
// Recolorear gastos fijos/variables con la paleta sistemática (ingresos/ahorros mantienen su verde/azul semántico)
['fijos','variables'].forEach(gk=>{
  Object.entries(GRUPOS[gk].cats).forEach(([k,v])=>{v.c=catColor(k);});
});
const IS_ING=new Set(['sueldo_nervo','parque_futura','rendimientos','otros_ing']);
const IS_AHO=new Set(['ahorro_ars','dolar_efectivo','dolar_uala']);
// Movimientos en USD puro: no tocan el balance en ARS (no son gasto ni ahorro de pesos),
// solo suman/restan del pozo total de dólares.
const IS_USD_MOV=new Set(['regalo_usd','gasto_usd']);
const USD_COMPRA_CATS=new Set(['ahorro_ars','dolar_efectivo','dolar_uala']);

// ── Medios de pago / cuentas ──
const MP_GROUPS={
  tarjetas:{label:'Tarjetas',items:{
    visa:{l:'Visa Galicia',c:'#5C3452',bg:'#E4D2DE'},
    master:{l:'Mastercard Galicia',c:'#7A2010',bg:'#F7DCE1'}
  }},
  billeteras:{label:'Billeteras',items:{
    uala:{l:'Ualá',c:'#2A4A8A',bg:'#E4D2DE'},
    mercadopago:{l:'Mercado Pago',c:'#006EBD',bg:'#E4D2DE'},
    celesol:{l:'Celesol',c:'#1A5A3A',bg:'#EAF3DE'},
    personalpay:{l:'Personal Pay',c:'#0B5FA5',bg:'#DCE9F5'},
    billetera:{l:'Otra billetera',c:'#4A3878',bg:'#E8CFC3'}
  }},
  cuentas:{label:'Cuentas',items:{
    usd_app:{l:'USD App',c:'#854F0B',bg:'#FAEEDA'},
    galicia:{l:'Galicia',c:'#A32D2D',bg:'#FCEBEB'},
    bancocordoba_debito:{l:'Banco de Córdoba Débito',c:'#2D6A4F',bg:'#DCEEE4'},
    bancocordoba_credito:{l:'Banco de Córdoba Crédito',c:'#1B4332',bg:'#D0E8DC'},
    transferencia:{l:'Transf.',c:'#C9667A',bg:'#F2EDE8'}
  }},
  otros:{label:'Otros',items:{
    efectivo:{l:'Efectivo',c:'#3B6D11',bg:'#EAF3DE'}
  }}
};
function loadCustomMps(){try{return JSON.parse(localStorage.getItem('hub_custom_mps')||'[]');}catch(e){return[];}}
function saveCustomMps(d){localStorage.setItem('hub_custom_mps',JSON.stringify(d));markUpdated('hub_custom_mps');sbSchedulePush();}
function mpAll(){
  const r={};
  Object.values(MP_GROUPS).forEach(g=>Object.entries(g.items).forEach(([k,v])=>r[k]=v));
  loadCustomMps().forEach(c=>{r[c.key]={l:c.label,c:c.color||'#707070',bg:'#F2EDE8'};});
  return r;
}
let MP=mpAll();
function mpOpts(){
  const base=Object.values(MP_GROUPS).map(g=>`<optgroup label="${g.label}">${Object.entries(g.items).map(([k,v])=>`<option value="${k}">${v.l}</option>`).join('')}</optgroup>`).join('');
  const custom=loadCustomMps();
  const customHtml=custom.length?`<optgroup label="Personalizadas">${custom.map(c=>`<option value="${c.key}">${c.label}</option>`).join('')}</optgroup>`:'';
  return `<option value="">Medio de pago</option>${base}${customHtml}`;
}
const IS_FIJO=new Set(Object.keys(GRUPOS.fijos.cats));
const IS_VAR=new Set(Object.keys(GRUPOS.variables.cats));
const IS_PERS=new Set(); // ya no existe grupo personales separado
function loadCustomCats(){
  try{return JSON.parse(localStorage.getItem('hub_custom_cats')||'[]');}catch(e){return[];}
}
function saveCustomCats(d){
  localStorage.setItem('hub_custom_cats',JSON.stringify(d));
  markUpdated('hub_custom_cats');
  sbSchedulePush();
}
loadCustomCats().forEach(c=>IS_VAR.add(c.key));
function allC(){
  const r={};
  Object.values(GRUPOS).forEach(g=>Object.entries(g.cats).forEach(([k,v])=>r[k]=v));
  loadCustomCats().forEach(c=>{r[c.key]={l:c.label,c:c.color};});
  return r;
}
let AC=allC(); // let en lugar de const para poder reasignar al agregar/quitar categorías custom
// Inversiones — tipos y plataformas
const INV_TIPOS={
  // Renta Fija
  on:{l:'Obligación Negociable (ON)',grupo:'renta_fija',c:'#185FA5'},
  bono:{l:'Bono',grupo:'renta_fija',c:'#0C447C'},
  plazo_fijo:{l:'Plazo Fijo',grupo:'renta_fija',c:'#378ADD'},
  // Renta Variable
  accion:{l:'Acción',grupo:'renta_variable',c:'#3B6D11'},
  cedear:{l:'CEDEAR',grupo:'renta_variable',c:'#639922'},
  fci:{l:'Fondo Común de Inversión',grupo:'renta_variable',c:'#97C459'},
  // Cripto
  cripto:{l:'Cripto',grupo:'cripto',c:'#854F0B'},
  // Otros
  efectivo_usd:{l:'Efectivo USD',grupo:'otros',c:'#5cb88a'},
  efectivo_ars:{l:'Efectivo ARS',grupo:'otros',c:'#7dd4a8'},
  inmueble:{l:'Inmueble',grupo:'otros',c:'#c47a5a'},
  otro:{l:'Otro',grupo:'otros',c:'#909080'},
};
const INV_GRUPOS={renta_fija:{l:'Renta Fija',c:'#185FA5'},renta_variable:{l:'Renta Variable',c:'#3B6D11'},cripto:{l:'Cripto',c:'#854F0B'},otros:{l:'Otros',c:'#909080'}};
const INV_PLATAFORMAS_DEFAULT=['Balanz','Celesol','Galicia','Uala','Mercado Pago','Otro'];
// backward compat
const TL=Object.fromEntries(Object.entries(INV_TIPOS).map(([k,v])=>[k,v.l]));
const TC2=Object.fromEntries(Object.entries(INV_TIPOS).map(([k,v])=>[k,v.c]));

const DB={
  meta:20,limits:{},inversiones:[],prestamos:[],plataformas:['Balanz','Celesol','Uala','Mercado Pago','Otro'],
  patrimonio:[],
  meses:[
    {idx:0,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:1,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:2,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:3,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:4,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:5,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:6,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:7,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:8,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:9,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:10,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]},
    {idx:11,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]}
  ]
};

let S;
var ANIO_BASE=2026;var anioVer=Math.max(ANIO_BASE,new Date().getFullYear());var M26=null;
function mesesVacios(){var r=[];for(var i=0;i<12;i++)r.push({idx:i,usd_mfa:0,tc:0,usd_fecha:'',nota:'',cerrado:false,txns:[]});return r;}
function anioAplicar(){M26=S.meses;if(!S.anios||typeof S.anios!=='object')S.anios={};if(anioVer!==ANIO_BASE){if(!S.anios[anioVer])S.anios[anioVer]=mesesVacios();S.meses=S.anios[anioVer];}}
function finParaGuardar(){if(anioVer===ANIO_BASE||!M26)return S;var o=Object.assign({},S);o.meses=M26;return o;}
function mesesDe(y){y=+y;if(y<ANIO_BASE)return null;if(y===anioVer)return S.meses;if(y===ANIO_BASE)return M26;if(!S.anios[y])S.anios[y]=mesesVacios();return S.anios[y];}
function todosAnios(){var r=[[ANIO_BASE,M26||S.meses]];Object.keys(S.anios||{}).forEach(function(k){if(+k!==ANIO_BASE)r.push([+k,S.anios[k]]);});return r;}
function aniosDisp(){var a={};a[ANIO_BASE]=1;a[new Date().getFullYear()+1]=1;a[new Date().getFullYear()]=1;Object.keys(S.anios||{}).forEach(function(k){a[k]=1;});return Object.keys(a).map(Number).filter(function(y){return y>=ANIO_BASE;}).sort();}
function finAnio(y,m){y=+y;if(y===anioVer)return;S.meses=M26;anioVer=y;anioAplicar();if(typeof m==='number')aM=m;try{goFin(aV||'month',aM);}catch(e){try{renderAll();}catch(e2){}}}
function finCerrado(y){return !!(S&&S.cerrados&&S.cerrados[+y]);}
function finAvisoCerrado(){try{showToast('El '+anioVer+' está cerrado: solo para mirar');}catch(e){}}
function finPuedeCerrar(){var a=aniosDisp();return !finCerrado(anioVer)&&a.indexOf(anioVer+1)>=0;}
function finCerrarAnio(y){y=+y;if(!confirm('¿Cerrar el '+y+'?\n\nVas a poder ver todo exactamente igual que hoy, pero sin cargar ni borrar movimientos de ese año. No se borra nada y lo podés reabrir cuando quieras.\n\nDespués seguís cargando en el '+(y+1)+'.'))return;
  if(!S.cerrados||typeof S.cerrados!=='object')S.cerrados={};S.cerrados[y]=true;save();try{showToast('✓ '+y+' cerrado · ahora cargás en '+(y+1));}catch(e){}finAnio(y+1,0);finRO();}
function finReabrir(y){y=+y;if(!confirm('¿Reabrir el '+y+' para poder cargar o borrar movimientos?'))return;if(S.cerrados)delete S.cerrados[y];save();try{goFin(aV||'month',aM);}catch(e){}finRO();}
function finRO(){try{var fv=document.getElementById('fin-views');if(!fv)return;var ro=finCerrado(anioVer);fv.setAttribute('data-ro',ro?'1':'0');
  var b=document.getElementById('fin-ro-banner');if(!b){b=document.createElement('div');b.id='fin-ro-banner';fv.parentNode.insertBefore(b,fv);}
  if(ro){var sig=anioVer+1;b.style.display='flex';b.innerHTML='<div class="fin-ro-txt"><b>'+anioVer+' cerrado</b> · podés ver todo igual que siempre, pero no se carga ni se borra nada.</div><div class="fin-ro-acts">'+(aniosDisp().indexOf(sig)>=0?'<button class="btn-p" onclick="finAnio('+sig+',0);finRO()">Ir a '+sig+'</button>':'')+'<button class="btn-gh" onclick="finReabrir('+anioVer+')">Reabrir '+anioVer+'</button></div>';}
  else b.style.display='none';}catch(e){}}
function finLoad(){
  try{const v=localStorage.getItem('hub_fin');if(v){const p=JSON.parse(v);
    S={...DB,...p,meses:DB.meses.map((dm,i)=>{const pm=p.meses&&p.meses[i];return pm?{...dm,...pm,txns:pm.txns||dm.txns}:dm;})};
  }else S=JSON.parse(JSON.stringify(DB));}
  catch(e){S=JSON.parse(JSON.stringify(DB));}
  try{if(S.cerrados&&S.cerrados[anioVer]){var _ny=anioVer;while(S.cerrados[_ny])_ny++;anioVer=_ny;}}catch(e){}
  anioAplicar();
}
function save(auto){
  try{
    const v=JSON.stringify(finParaGuardar());
    localStorage.setItem('hub_fin',v);
    markUpdated('hub_fin',auto===true);
    sbSchedulePush();
  }catch(e){}
}
finLoad();

function calcM(i){
  const t=S.meses[i].txns;
  let ing=0,gas=0,aho=0,fijo=0,vari=0,pers=0,usdComprado=0,usdRegalo=0,usdGastado=0;
  t.forEach(tx=>{
    if(IS_USD_MOV.has(tx.cat)){
      // Movimiento en USD puro: no toca el balance en pesos.
      if(tx.cat==='regalo_usd')usdRegalo+=tx.monto;
      else if(tx.cat==='gasto_usd')usdGastado+=tx.monto;
      return;
    }
    if(IS_ING.has(tx.cat))ing+=tx.monto;
    else if(IS_AHO.has(tx.cat)){
      aho+=tx.monto;
      if(USD_COMPRA_CATS.has(tx.cat))usdComprado+=(tx.montoUsd||0);
    }
    else if(IS_FIJO.has(tx.cat)){gas+=tx.monto;fijo+=tx.monto;}
    else if(IS_VAR.has(tx.cat)){gas+=tx.monto;vari+=tx.monto;
      // track personal/ocio subcats for display
      const persKeys=new Set(['ropa','salidas','vacaciones','regalos','personales','cafe','delivery','otros']);
      if(persKeys.has(tx.cat))pers+=tx.monto;
    }
  });
  const usd=S.meses[i].usd_mfa||0;
  const tc=S.meses[i].tc||0;
  const usdEnARS=usd>0&&tc>0?usd*tc:0;
  return{ing,gas,aho,neto:ing-gas-aho,fijo,vari,pers,usd,usdEnARS,tc,usdComprado,usdRegalo,usdGastado};
}
// Aporte neto de USD de un mes puntual (sueldo MFA + comprado con pesos + regalos - gastado en USD).
function usdContribM(i){
  const m=S.meses[i];
  let total=m.usd_mfa||0;
  m.txns.forEach(t=>{
    if(USD_COMPRA_CATS.has(t.cat))total+=(t.montoUsd||0);
    else if(t.cat==='regalo_usd')total+=t.monto;
    else if(t.cat==='gasto_usd')total-=t.monto;
  });
  return total;
}
// Pozo total de USD (sueldo MFA + comprado con pesos + regalos - gastado en USD), acumulado en todo el año.
function totalUSDPool(){
  let total=0;
  S.meses.forEach((m,i)=>total+=usdContribM(i));
  return total;
}
// Total histórico ganado en USD MFA (sueldo), sin mezclar con lo comprado/regalado.
function totalUSDMFA(){return S.meses.reduce((a,m)=>a+(m.usd_mfa||0),0);}
function cT(i){const r={};S.meses[i].txns.forEach(t=>{r[t.cat]=(r[t.cat]||0)+t.monto;});return r;}
function catGrp(i,gk){if(!GRUPOS[gk])return 0;return Object.keys(GRUPOS[gk].cats).reduce((a,ck)=>{const t=cT(i);return a+(t[ck]||0);},0);}
function catOpts(){
  const base=Object.entries(GRUPOS).map(([gk,gv])=>`<optgroup label="${gv.label}">${Object.entries(gv.cats).map(([ck,cv])=>`<option value="${ck}">${cv.l}</option>`).join('')}</optgroup>`).join('');
  const custom=loadCustomCats();
  const customHtml=custom.length?`<optgroup label="Personalizadas">${custom.map(c=>`<option value="${c.key}">${c.label}</option>`).join('')}</optgroup>`:'';
  return base+customHtml;
}

function buildFinViews(){
  // Opciones de días y meses para selects de fecha
  const daysOpts=Array.from({length:31},(_,k)=>{const d=String(k+1).padStart(2,'0');return`<option value="${d}">${d}</option>`;}).join('');
  const msOpts=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
    .map((ml,k)=>{const mv=String(k+1).padStart(2,'0');return`<option value="${mv}">${ml}</option>`;}).join('');
  const curDay=String(new Date().getDate()).padStart(2,'0');
  const curMon=String(new Date().getMonth()+1).padStart(2,'0');
  const curYr=new Date().getFullYear();

  const c=document.getElementById('fin-views');
  c.innerHTML=MESES.map((m,i)=>`<div class="view" id="view-m${i}">
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;gap:8px">
        <p class="st" style="margin-bottom:0;flex:1">Agregar movimiento <span class="stl"></span></p>
        <button class="btn-gh" onclick="toggleFijosRapidos(${i})" style="white-space:nowrap;font-size:11px">Mis fijos del mes</button>
      </div>
      <div id="fijos-rapidos-${i}" style="display:none;margin-bottom:16px"></div>

      <!-- F1: Descripción full width -->
      <div style="margin-bottom:8px">
        <input type="text" class="fi" id="dc-${i}" placeholder="Descripción" style="width:100%"/>
      </div>

      <!-- F2: Monto + Categoría -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
        <input type="number" class="fi" id="mn-${i}" placeholder="Monto $" min="0" style="width:100%"/>
        <select class="fsel" id="ct-${i}" style="width:100%" onchange="onCatChange(${i})">${catOpts()}</select>
      </div>
      <!-- F2b: Cantidad USD, solo aparece al comprar dólares con pesos -->
      <div id="usdq-wrap-${i}" style="display:none;margin-bottom:8px">
        <input type="number" class="fi" id="usdq-${i}" placeholder="Cantidad de USD comprados" min="0" step="0.01" style="width:100%"/>
      </div>

      <!-- F3: Fecha (día + mes nativos, sin date picker iOS) + Medio de pago -->
      <div style="display:grid;grid-template-columns:auto auto 1fr;gap:6px;margin-bottom:8px;align-items:center">
        <select class="fsel" id="fd-${i}" style="width:68px;padding:0 6px;text-align:center">
          ${daysOpts}
        </select>
        <select class="fsel" id="fm-${i}" style="width:76px;padding:0 6px;text-align:center">
          ${msOpts}
        </select>
        <select class="fsel" id="mp-${i}" style="width:100%;min-width:0">${mpOpts()}</select>
      </div>

      <!-- F4: Tipo pago + cuotas + botón Agregar -->
      <div style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:start">
        <div>
          <select class="fsel" id="tp-${i}" style="width:100%;margin-bottom:6px" onchange="toggleCuotas(${i})">
            <option value="unico">Pago único</option>
            <option value="cuota">En cuotas</option>
          </select>
          <div id="cuotas-wrap-${i}" style="display:none;gap:6px;align-items:center">
            <input type="number" class="fi" id="cc-${i}" placeholder="Cuota N°" min="1" style="width:90px"/>
            <span style="font-size:12px;color:#8B6B5A">/</span>
            <input type="number" class="fi" id="ct2-${i}" placeholder="Total" min="1" style="width:80px"/>
          </div>
        </div>
        <button class="btn-p" onclick="addT(${i})" style="height:44px;padding:0 20px;align-self:flex-start;width:auto">+ Agregar</button>
      </div>
    </div>
    <div id="mt-${i}" class="g4"></div>
    <div id="al-${i}"></div>
    <div id="usd-${i}"></div>
    <div id="proy-${i}"></div>
    <div class="g2" id="t5-${i}"></div>
    <div id="kpi-${i}"></div>
    <div class="card">
      <p class="st">Nota del mes <span class="stl"></span></p>
      <textarea class="fi" style="width:100%;height:72px;resize:vertical;line-height:1.5;padding:10px 12px" id="nota-${i}" placeholder="Contexto del mes…">${S.meses[i].nota||''}</textarea>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;flex-wrap:wrap;gap:8px">
        <div style="display:flex;gap:8px;align-items:center">
          <span style="font-size:11px;color:var(--lino4)">Meta ahorro</span>
          <input type="number" class="fi" id="me-${i}" value="${S.meta}" min="1" max="80" style="width:55px;height:30px;font-size:12px"/>
          <span style="font-size:11px;color:var(--lino4)">%</span>
          <button class="btn-gh" onclick="sMeta(${i})">Ok</button>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn-gh" onclick="saveNota(${i})">Guardar nota</button>
          <button class="btn-gh" onclick="cerrar(${i})" style="${S.meses[i].cerrado?'border-color:#3B6D11;color:#3B6D11':''}">${S.meses[i].cerrado?'✓ Cerrado':'Cerrar mes'}</button>
        </div>
      </div>
    </div>
    <div class="card">
      <p class="st">Movimientos <span class="stl"></span></p>
      <div class="txlist" id="tx-${i}"></div>
    </div>
  </div>`).join('');
}



function mkDonut(id,dd,dl,dc,key){
  if(DC[key])DC[key].destroy();
  const el=document.getElementById(id);if(!el)return;
  DC[key]=new Chart(el.getContext('2d'),{type:'doughnut',data:{labels:dl.length?dl:['Sin datos'],datasets:[{data:dd.length?dd:[1],backgroundColor:dc.length?dc:['#F2EDE8'],borderWidth:0,borderRadius:3}]},options:{responsive:true,maintainAspectRatio:false,cutout:'58%',plugins:{datalabels:{color:'#fff',font:{size:9,weight:'bold'},formatter:(v,ctx)=>{const t=ctx.dataset.data.reduce((a,b)=>a+b,0);const p=Math.round(v/t*100);return p>=6?p+'%':'';},anchor:'center',align:'center'},legend:{display:false},tooltip:{backgroundColor:'#fff',borderColor:'rgba(201,102,122,0.2)',borderWidth:1,titleColor:'#C9667A',bodyColor:'#8B6B5A',padding:10,callbacks:{label:ctx=>{const t=ctx.dataset.data.reduce((a,b)=>a+b,0);return' '+ctx.label+': '+fmt(ctx.raw)+' ('+Math.round(ctx.raw/t*100)+'%)';}}}}}}); 
}

function rMonth(i){
  const{ing,gas,aho,neto,fijo,vari,pers,usd,usdEnARS,tc}=calcM(i);
  const meta=S.meta,pA=pct(aho,ing);
  const prev=i>0?calcM(i-1):null;
  const ct=cT(i);
  function dH(cur,prv,inv=false){if(!prv||prv===0)return'';const d=cur-prv,p=Math.round(Math.abs(d)/prv*100);const good=inv?(d<0):(d>0);return`<div class="delta ${good?'dd':'du'}">${d>0?'↑':'↓'} ${p}% vs mes ant.</div>`;}
  const md=document.getElementById('mt-'+i);
  if(md){md.innerHTML=`
  <div class="met gi"><div class="lbl">Ingresos ARS</div><div class="val" id="val-ing-${i}" style="color:#3B6D11"></div>${prev?dH(ing,prev.ing,false):''}<div class="sub">sin USD MFA</div><div class="met-bar"></div></div>
  <div class="met gr"><div class="lbl">Gastos totales</div><div class="val" id="val-gas-${i}" style="color:#c85830"></div>${prev?dH(gas,prev.gas,true):''}<div class="sub">${pct(gas,ing)}% del ingreso</div><div class="met-bar"></div></div>
  <div class="met gb"><div class="lbl">Ahorro ARS</div><div class="val" id="val-aho-${i}" style="color:#185FA5"></div><div class="sub">${pA}% del ingreso</div><div class="met-bar"></div></div>
  <div class="met gg"><div class="lbl">Balance ARS</div><div class="val" id="val-neto-${i}" style="color:${neto>=0?'#3B6D11':'#c85830'}"></div><div class="sub">${neto>=0?'a favor':'déficit'}</div><div class="met-bar"></div></div>
  ${usd>0?`<div class="met gp" style="grid-column:1/-1"><div class="lbl">💵 Ahorro USD MFA (no sale del balance ARS)</div><div style="display:flex;align-items:baseline;gap:16px;flex-wrap:wrap"><div class="val" style="color:#854F0B">${fmtU(usd)}</div>${usdEnARS>0?`<div style="font-size:14px;font-weight:600;color:#3B6D11">≈ ${fmt(usdEnARS)} ARS referencial · TC $${tc.toLocaleString('es-AR')}</div>`:'<div style="font-size:12px;color:#B09890">Cargá TC para ver equivalente en ARS</div>'}</div><div class="met-bar"></div></div>`:''}
  `;
  animateCount(document.getElementById('val-ing-'+i),ing,{fmt});
  animateCount(document.getElementById('val-gas-'+i),gas,{fmt});
  animateCount(document.getElementById('val-aho-'+i),aho,{fmt});
  animateCount(document.getElementById('val-neto-'+i),neto,{fmt});
  }
  const al=document.getElementById('al-'+i);
  if(al){let h='';
    if(ing>0){
      if(neto>=0&&pA>=meta)h+=`<div class="alert a-ok"><span>✓</span>Ahorrás el ${pA}% en ARS — meta: ${meta}%. ¡Vas muy bien!</div>`;
      else if(neto<0)h+=`<div class="alert a-bad"><span>⚠</span>Gastos superan ingresos en ${fmt(Math.abs(neto))}.</div>`;
      else h+=`<div class="alert a-warn"><span>◆</span>Ahorro ARS: ${pA}%. Meta: ${meta}%. Faltan ${fmt(meta/100*ing-aho)}.</div>`;
      if(usd>0&&usdEnARS>0)h+=`<div class="alert a-ok"><span>💵</span>Ahorro USD: ${fmtU(usd)} · referencial ${fmt(usdEnARS)} ARS (no modifica el balance en pesos)</div>`;
      else if(usd>0)h+=`<div class="alert a-warn"><span>💵</span>${fmtU(usd)} en USD registrados — cargá TC para ver el equivalente referencial en ARS.</div>`;
    }
    Object.entries(S.limits).forEach(([cat,lim])=>{if(lim>0&&ct[cat]&&ct[cat]>lim){const cv=AC[cat];h+=`<div class="alert a-bad"><span>🔔</span><strong>${cv?.l||cat}</strong>: ${fmt(ct[cat])} supera límite de ${fmt(lim)}.</div>`;}});
    al.innerHTML=h;
  }
  const usdD=document.getElementById('usd-'+i);
  if(usdD){
    const usdARS=S.meses[i].usd_mfa&&S.meses[i].tc?S.meses[i].usd_mfa*S.meses[i].tc:0;
    usdD.innerHTML=`<div class="usd-row">
      <span class="usd-tag">USD MFA · Ahorro</span>
      ${S.meses[i].usd_mfa?`<div>
        <span class="usd-main">${fmtU(S.meses[i].usd_mfa)}</span>
        ${usdARS?`<div style="font-size:11px;color:#3B6D11;font-weight:600;margin-top:2px">≈ ${fmt(usdARS)} ARS · incluido en ahorro</div>`:'<div style="font-size:11px;color:#854F0B">Cargá TC para incluir en % ahorro</div>'}
      </div>`:'<span style="color:var(--lino4);font-size:12px">Sin registrar este mes</span>'}
      <div class="usd-fields">
        <input type="number" class="fi fn" id="uu-${i}" placeholder="Monto USD" value="${S.meses[i].usd_mfa||''}" style="height:30px;font-size:12px"/>
        <input type="number" class="fi fn" id="ut-${i}" placeholder="TC $" value="${S.meses[i].tc||''}" style="height:30px;font-size:12px"/>
        <input type="text" class="fi fdt" id="uf-${i}" placeholder="Fecha" value="${S.meses[i].usd_fecha||''}" style="height:30px;font-size:12px"/>
        <button class="btn-g" onclick="sUSD(${i})" style="height:30px;font-size:12px">Guardar</button>
      </div>
    </div>`;
  }
  const pr=document.getElementById('proy-'+i);
  if(pr){if(ing>0&&!S.meses[i].cerrado){const hoy=new Date().getDate(),dm=new Date(new Date().getFullYear(),i+1,0).getDate(),ritmo=gas>0?Math.round(gas/hoy*dm):0,col=ritmo>ing?'var(--red2)':ritmo>ing*.8?'var(--accent2)':'var(--green2)';pr.innerHTML=`<div class="card" style="margin-bottom:14px"><p class="st">Proyección <span class="stl"></span></p><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px"><span style="color:var(--lino3)">Al ritmo actual cerrarías en</span><span style="font-weight:600;color:${col}">${fmt(ritmo)}</span></div><div class="proy-bar"><div class="proy-fill" style="width:${Math.min(pct(ritmo,ing),100)}%;background:${col}"></div></div><div style="display:flex;justify-content:space-between;font-size:10px;color:var(--lino4)"><span>Día ${hoy} de ${dm}</span><span>Ingreso: ${fmt(ing)}</span></div></div>`;}else pr.innerHTML='';}
  const t5d=document.getElementById('t5-'+i);
  if(t5d){const top5=S.meses[i].txns.filter(t=>!IS_ING.has(t.cat)&&!IS_AHO.has(t.cat)).sort((a,b)=>b.monto-a.monto).slice(0,5);const t5html=top5.map((t,idx)=>{const cv=AC[t.cat]||{l:t.cat,c:'#707070'};return`<div class="t5"><span class="t5-rank">${idx+1}</span><div class="t5-info"><div class="t5-desc">${t.desc||cv.l}</div><div class="t5-cat">${cv.l}${t.fecha?' · '+t.fecha:''}</div></div><span class="t5-amt">${fmt(t.monto)}</span></div>`;}).join('');const pd=[],pl=[],pc2=[];const persKeys=['ropa','salidas','vacaciones','regalos','personales','cafe','delivery','otros'];persKeys.forEach(ck=>{const cv=GRUPOS.variables.cats[ck];const v=ct[ck]||0;if(v>0&&cv){pd.push(v);pl.push(cv.l);pc2.push(cv.c);}});t5d.innerHTML=`<div class="card" style="margin-bottom:0"><p class="st">Top 5 gastos <span class="stl"></span></p>${t5html||'<p style="color:var(--lino4);font-size:12px">Sin gastos.</p>'}</div><div class="card" style="margin-bottom:0"><p class="st">Personal / Ocio <span class="stl"></span></p><div style="display:flex;justify-content:space-between;margin-bottom:8px"><span style="font-size:11px;color:var(--lino4)">Total</span><span style="font-size:14px;font-weight:600">${fmt(pers)}</span></div><div style="position:relative;height:175px"><canvas id="ch-pers-${i}"></canvas></div></div>`;setTimeout(()=>mkDonut('ch-pers-'+i,pd,pl,pc2,'cp'+i),50);}
  const kpiD=document.getElementById('kpi-'+i);
  if(kpiD){function buildKPI(gk,total,label){const items=Object.entries(GRUPOS[gk].cats).map(([ck,cv])=>({ck,cv,v:ct[ck]||0})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);const maxV=items.length?items[0].v:1;const prevTotal=i>0?catGrp(i-1,gk):0;const diff=prevTotal?total-prevTotal:0;const kpis=items.slice(0,4).map(({cv,v})=>`<div class="kpi-kcard"><div class="kc-lbl">${cv.l}</div><div class="kc-val">${fmt(v)}</div><div class="kc-pct">${pct(v,total)}%</div><div class="kc-bar"><div class="kc-fill" style="width:${pct(v,maxV)}%;background:${cv.c}"></div></div></div>`).join('');const rows=items.map(({ck,cv,v})=>{const pv=i>0?(cT(i-1)[ck]||0):0;const d=pv?v-pv:0;const dStr=pv&&Math.abs(d)>0?`<span style="color:${d>0?'var(--red2)':'var(--green2)'};font-size:10px">${d>0?'↑':'↓'}${fmt(Math.abs(d))}</span>`:'';return`<div class="kpi-row"><span class="kpi-dot" style="background:${cv.c}"></span><span class="kpi-name">${cv.l}</span><span class="kpi-val">${fmt(v)}</span><span class="kpi-pct">${pct(v,total)}%</span><span class="kpi-delta">${dStr}</span></div>`;}).join('');const dd=[],dl=[],dc=[];items.forEach(({cv,v})=>{dd.push(v);dl.push(cv.l);dc.push(cv.c);});const cid='ch-'+gk+'-'+i;return`<div class="kpi-panel"><div class="kpi-hdr"><div><div class="kpi-hdr-title">${label}</div><div style="font-size:10px;color:var(--lino4);margin-top:2px">${pct(total,ing)}% del ingreso</div></div><div class="kpi-hdr-right"><div class="kpi-hdr-total">${fmt(total)}</div>${prevTotal?`<div class="kpi-hdr-delta" style="color:${diff>0?'var(--red2)':'var(--green2)'}">${diff>0?'↑':'↓'} ${fmt(Math.abs(diff))} vs mes ant.</div>`:''}</div></div><div class="kpi-kpis">${kpis}</div><div class="kpi-body"><div class="kpi-chart-wrap"><div style="position:relative;width:140px;height:140px"><canvas id="${cid}"></canvas></div></div><div class="kpi-rows">${rows||'<p style="color:var(--lino4);font-size:11px;padding:8px 0">Sin gastos.</p>'}</div></div></div>`;}
  kpiD.innerHTML=buildKPI('fijos',fijo,'Gastos Fijos')+buildKPI('variables',vari,'Gastos Variables · Personales');setTimeout(()=>{['fijos','variables'].forEach(gk=>{const items=Object.entries(GRUPOS[gk].cats).map(([ck,cv])=>({cv,v:ct[ck]||0})).filter(x=>x.v>0);mkDonut('ch-'+gk+'-'+i,items.map(x=>x.v),items.map(x=>x.cv.l),items.map(x=>x.cv.c),'ck'+gk+i);});},70);}
  const txDiv=document.getElementById('tx-'+i);
  if(txDiv){if(!S.meses[i].txns.length){txDiv.innerHTML='<p style="color:var(--lino4);font-size:12px;padding:8px 0">Sin movimientos.</p>';}else{
    txDiv.innerHTML=[...S.meses[i].txns].reverse().map((t,ri)=>{const idx=S.meses[i].txns.length-1-ri;const cv=AC[t.cat]||{l:t.cat,c:'#707070'};const isIng=IS_ING.has(t.cat)||t.cat==='regalo_usd';const isUsdMov=IS_USD_MOV.has(t.cat);const usdqBadge=t.montoUsd?`<span style="background:#EAF3DE;color:#3B6D11;font-size:9px;font-weight:700;padding:1px 6px;border-radius:20px;white-space:nowrap">≈ ${fmtU(t.montoUsd)}</span>`:'';const mpv=MP[t.mp]||{};const mpBadge=t.mpLabel?`<span style="background:${mpv.bg||'#F2EDE8'};color:${mpv.c||'#C9667A'};font-size:9px;font-weight:700;padding:1px 6px;border-radius:20px;white-space:nowrap">${t.mpLabel}</span>`:'';const amt=isUsdMov?fmtU(t.monto):fmt(t.monto);return`<div class="tx-swipe-wrap" data-i="${i}" data-idx="${idx}"><div class="tx-swipe-bg">🗑</div><div class="txrow"><span class="txdate">${t.fecha||'—'}</span><span class="badge" style="background:${cv.c}28;color:${cv.c};border:1px solid ${cv.c}40">${cv.l}</span>${mpBadge}${usdqBadge}<span class="txdesc">${t.desc||''}</span><span class="txamt${isIng?' ing':''}">${isIng?'+':''}${amt}</span><button class="btn-del" onclick="delT(${i},${idx})">✕</button></div></div>`;}).join('');
    initSwipeToDelete(txDiv,(wrap)=>delT(parseInt(wrap.dataset.i),parseInt(wrap.dataset.idx)));
  }}
}

function rAnual(){
  const Ing=[],G=[],Aho=[],Neto=[],PctAho=[];
  MESES.forEach((_,i)=>{
    const{ing,gas,aho,neto}=calcM(i);
    Ing.push(ing);G.push(gas);Aho.push(aho);Neto.push(neto);
    PctAho.push(ing>0?Math.round(aho/ing*100):0);
  });
  const tIng=Ing.reduce((a,b)=>a+b,0);
  const tG=G.reduce((a,b)=>a+b,0);
  const tAho=Aho.reduce((a,b)=>a+b,0);
  const tUSD=S.meses.reduce((a,m)=>a+m.usd_mfa,0);
  const tUSDenARS=S.meses.reduce((a,m)=>a+(m.usd_mfa&&m.tc?m.usd_mfa*m.tc:0),0);
  const mesesConDatos=MESES.map((_,i)=>i).filter(i=>Ing[i]>0);
  const n=mesesConDatos.length||1;

  document.getElementById('an-ing').textContent=fmt(tIng);
  document.getElementById('an-gas').textContent=fmt(tG);
  document.getElementById('an-bal').textContent=fmt(tIng-tG-tAho);
  const usdEl=document.getElementById('an-usd');
  if(usdEl)usdEl.innerHTML=fmtU(tUSD)+(tUSDenARS>0?`<div style="font-size:11px;color:#3B6D11;margin-top:3px;font-weight:600">≈ ${fmt(tUSDenARS)} ARS</div>`:'');

  // ── Gráfico 1: Ingresos / Gastos / Ahorros (mejorado con línea de ahorro) ──
  if(DC.anual)DC.anual.destroy();
  const ch1=document.getElementById('ch-anual');
  if(ch1){
    DC.anual=new Chart(ch1.getContext('2d'),{
      type:'bar',
      data:{
        labels:MS,
        datasets:[
          {label:'Ingresos',data:Ing,backgroundColor:'rgba(59,109,17,.55)',borderRadius:5,borderWidth:0,order:2},
          {label:'Gastos',data:G,backgroundColor:'rgba(200,88,48,.5)',borderRadius:5,borderWidth:0,order:2},
          {label:'Ahorro',data:Aho,backgroundColor:'rgba(92,52,82,.4)',borderRadius:5,borderWidth:0,order:2},
          {label:'% Ahorro',data:PctAho,type:'line',yAxisID:'y2',borderColor:'#854F0B',borderWidth:2,
           pointBackgroundColor:'#854F0B',pointRadius:4,tension:.35,fill:false,order:1,
           datalabels:{display:false}}
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,
        plugins:{
          datalabels:{display:false},
          legend:{display:true,labels:{color:'#C9667A',font:{size:10},boxWidth:10,padding:10}},
          tooltip:{backgroundColor:'#fff',borderColor:'rgba(201,102,122,0.2)',borderWidth:1,
            titleColor:'#C9667A',bodyColor:'#8B6B5A',padding:10,
            callbacks:{label:ctx=>ctx.datasetIndex===3?' % Ahorro: '+ctx.raw+'%':' '+ctx.dataset.label+': '+fmt(ctx.raw)}}
        },
        scales:{
          x:{grid:{display:false},ticks:{color:'#8B6B5A',font:{size:10}}},
          y:{grid:{color:'rgba(201,102,122,0.06)'},ticks:{color:'#8B6B5A',font:{size:10},callback:v=>'$'+Math.round(v/1000)+'k'}},
          y2:{position:'right',grid:{display:false},ticks:{color:'#854F0B',font:{size:10},callback:v=>v+'%'},min:0,max:100}
        }
      }
    });
  }

  // ── ANÁLISIS 1: Tasa de ahorro real ──
  const mejorMes=mesesConDatos.length?mesesConDatos.reduce((a,b)=>PctAho[a]>PctAho[b]?a:b):0;
  const promAho=Math.round(mesesConDatos.reduce((a,i)=>a+PctAho[i],0)/n);
  const mesesSobreMeta=mesesConDatos.filter(i=>PctAho[i]>=S.meta).length;

  const ahoBarras=MS.map((m,i)=>{
    const p=PctAho[i];const over=p>=S.meta;const has=Ing[i]>0;
    return`<div class="arow">
      <span class="albl" style="color:${has?(over?'#3B6D11':'#C9667A'):'#B09890'}">${m}</span>
      <div class="abg">
        <div class="afill" style="width:${Math.min(p,100)}%;background:${over?'#3B6D11':'#c85830'}"></div>
        <div style="position:absolute;top:0;left:${Math.min(S.meta,100)}%;width:2px;height:100%;background:#C9667A;opacity:.5"></div>
      </div>
      <span class="aval" style="color:${has?(over?'#3B6D11':'#c85830'):'#B09890'};font-weight:700">${has?p+'%':'—'}</span>
      <span class="adelta" style="color:${Neto[i]>=0?'#3B6D11':'#c85830'};font-size:10px">${has?fmt(Neto[i]):''}</span>
    </div>`;
  }).join('');

  document.getElementById('an-bars').innerHTML=`
    <div style="display:flex;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:6px">
      <div style="font-size:11px;color:#8B6B5A">Línea gris = meta ${S.meta}%</div>
      <div style="display:flex;gap:12px">
        <span style="font-size:11px;color:#3B6D11;font-weight:600">✓ ${mesesSobreMeta} meses sobre meta</span>
        <span style="font-size:11px;color:#C9667A;font-weight:600">Promedio: ${promAho}%</span>
      </div>
    </div>
    <div style="position:relative">${ahoBarras}</div>`;

  // ── ANÁLISIS 2: Estructura de gastos ──
  const catTotales={};
  mesesConDatos.forEach(i=>{
    const ct=cT(i);
    Object.keys(AC).forEach(ck=>{if(!IS_ING.has(ck)&&!IS_AHO.has(ck)){catTotales[ck]=(catTotales[ck]||0)+(ct[ck]||0);}});
  });
  const persKeys2=['ropa','salidas','vacaciones','regalos','personales','cafe','delivery','otros'];
  const grpTotales={
    fijo:Object.keys(GRUPOS.fijos.cats).reduce((a,k)=>a+(catTotales[k]||0),0),
    variable:Object.keys(GRUPOS.variables.cats).filter(k=>!persKeys2.includes(k)).reduce((a,k)=>a+(catTotales[k]||0),0),
    personal:persKeys2.reduce((a,k)=>a+(catTotales[k]||0),0),
  };
  const tGastoReal=grpTotales.fijo+grpTotales.variable+grpTotales.personal;
  const top5cats=Object.entries(catTotales).filter(([,v])=>v>0).sort(([,a],[,b])=>b-a).slice(0,5);

  // Destroy existing estructura chart
  if(DC.estructura)DC.estructura.destroy();
  const chEst=document.getElementById('ch-estructura');

  // Semestre comparison
  const s1=mesesConDatos.filter(i=>i<6);const s2=mesesConDatos.filter(i=>i>=6);
  const gasS1=s1.reduce((a,i)=>a+G[i],0);const gasS2=s2.reduce((a,i)=>a+G[i],0);
  const ingS1=s1.reduce((a,i)=>a+Ing[i],0);const ingS2=s2.reduce((a,i)=>a+Ing[i],0);

  // ── ANÁLISIS 3: Velocidad de gasto por método de pago ──
  const mpTotales={};
  mesesConDatos.forEach(i=>{
    S.meses[i].txns.filter(t=>!IS_ING.has(t.cat)&&!IS_AHO.has(t.cat)).forEach(t=>{
      const mp=t.mp||'otro';
      mpTotales[mp]=(mpTotales[mp]||0)+t.monto;
    });
  });
  const mpNames=Object.fromEntries(Object.entries(MP).map(([k,v])=>[k,v.l]));
  mpNames.otro='Sin método';
  const mpColors2=Object.fromEntries(Object.entries(MP).map(([k,v])=>[k,v.c]));
  mpColors2.otro='#B09890';
  const mpEntries=Object.entries(mpTotales).sort(([,a],[,b])=>b-a);
  const tMpGas=mpEntries.reduce((a,[,v])=>a+v,0);

  // ── ANÁLISIS 4: Proyección cierre de año ──
  const avgIng=n>0?tIng/n:0;
  const avgGas=n>0?tG/n:0;
  const avgAho=n>0?tAho/n:0;
  const mesesRestantes=12-n;
  const ingProy=tIng+avgIng*mesesRestantes;
  const gasProy=tG+avgGas*mesesRestantes;
  const ahoProy=tAho+avgAho*mesesRestantes;
  const netoProy=ingProy-gasProy-ahoProy;
  const pctAhoProy=ingProy>0?Math.round(ahoProy/ingProy*100):0;
  // Simulador -10% gastos
  const gasSimul=gasProy*0.9;
  const netoSimul=ingProy-gasSimul-ahoProy;
  const extraSimul=netoSimul-netoProy;

  // ── ANÁLISIS 5: Score de salud financiera ──
  function calcScore(i){
    if(Ing[i]===0)return null;
    let score=0;
    // 1. Meta de ahorro (0-30 pts)
    const pa=PctAho[i];
    score+=pa>=S.meta?30:pa>=(S.meta*0.5)?15:pa>0?5:0;
    // 2. Gastos fijos < 50% ingreso (0-25 pts)
    const{fijo}=calcM(i);
    const pFijo=pct(fijo,Ing[i]);
    score+=pFijo<40?25:pFijo<50?15:pFijo<60?5:0;
    // 3. Balance positivo (0-25 pts)
    score+=Neto[i]>0?25:0;
    // 4. USD ahorrado (0-20 pts)
    score+=S.meses[i].usd_mfa>0?20:0;
    return Math.min(score,100);
  }
  const scores=MESES.map((_,i)=>calcScore(i));
  const validScores=scores.filter(s=>s!==null);
  const avgScore=validScores.length?Math.round(validScores.reduce((a,b)=>a+b,0)/validScores.length):0;
  const mejorScore=validScores.length?Math.max(...validScores):0;
  const mejorScoreMes=scores.indexOf(mejorScore);

  function scoreColor(s){return s>=80?'#3B6D11':s>=60?'#854F0B':s>=40?'#c85830':'#A32D2D';}
  function scoreLabel(s){return s>=80?'Excelente 🌟':s>=60?'Buena 👍':s>=40?'Regular ⚠️':'A mejorar 📈';}

  // Now render the annual grid section
  document.getElementById('an-grid').innerHTML=MS.map((m,i)=>{
    const s=calcM(i).neto,has=Ing[i]>0,sc=scores[i];
    return`<div class="bal-cell" style="position:relative">
      <div style="font-size:9px;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:5px">${m}</div>
      <div style="font-family:'Playfair Display',serif;font-size:15px;color:${has?(s>=0?'#3B6D11':'#c85830'):'#B09890'}">${has?fmt(s):'—'}</div>
      ${has?`<div style="font-size:9px;color:#8B6B5A;margin-top:2px">${PctAho[i]}% ahorro</div>`:''}
      ${sc!==null?`<div style="font-size:10px;font-weight:700;color:${scoreColor(sc)};margin-top:4px">Score: ${sc}</div>`:''}
    </div>`;
  }).join('');

  // ── RENDER NUEVAS SECCIONES ──
  const newSections=document.getElementById('an-new-sections');
  if(!newSections)return;

  newSections.innerHTML=`
    <!-- ESTRUCTURA DE GASTOS -->
    <div class="g2" style="margin-bottom:14px">
      <div class="card" style="margin-bottom:0">
        <p class="st">Estructura de gastos anuales <span class="stl"></span></p>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:14px">
          ${[{l:'Gastos fijos',v:grpTotales.fijo,c:'#C9667A'},{l:'Gastos variables',v:grpTotales.variable,c:'#c85830'},{l:'Personal / Ocio',v:grpTotales.personal,c:'#854F0B'}].map(g=>`
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
              <span style="color:#1A0F0A;font-weight:600">${g.l}</span>
              <span style="color:${g.c};font-weight:700">${fmt(g.v)} · ${tGastoReal>0?Math.round(g.v/tGastoReal*100):0}%</span>
            </div>
            <div style="height:7px;background:#F2EDE8;border-radius:4px;overflow:hidden">
              <div style="height:7px;background:${g.c};border-radius:4px;width:${tGastoReal>0?Math.round(g.v/tGastoReal*100):0}%;transition:width .5s"></div>
            </div>
          </div>`).join('')}
        </div>
        <p class="st" style="margin-top:8px">Top 5 categorías del año <span class="stl"></span></p>
        ${top5cats.map(([ck,v],idx)=>{const cv=AC[ck]||{l:ck,c:'#707070'};return`
          <div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
            <span style="font-family:'Playfair Display',serif;font-size:18px;color:#C8B898;width:20px">${idx+1}</span>
            <span style="width:8px;height:8px;border-radius:50%;background:${cv.c};flex-shrink:0"></span>
            <span style="flex:1;font-size:12px;color:#1A0F0A;font-weight:600">${cv.l}</span>
            <span style="font-size:12px;font-weight:700;color:#C9667A">${fmt(v)}</span>
            <span style="font-size:10px;color:#8B6B5A;width:36px;text-align:right">${tGastoReal>0?Math.round(v/tGastoReal*100):0}%</span>
          </div>`;}).join('')}
      </div>

      <div class="card" style="margin-bottom:0">
        <p class="st">Por método de pago <span class="stl"></span></p>
        ${mpEntries.length?mpEntries.map(([mp,v])=>`
          <div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
            <span style="font-size:12px;font-weight:600;color:#1A0F0A;flex:1">${mpNames[mp]||mp}</span>
            <div style="flex:2;height:6px;background:#F2EDE8;border-radius:3px;overflow:hidden">
              <div style="height:6px;background:${mpColors2[mp]||'#B09890'};border-radius:3px;width:${tMpGas>0?Math.round(v/tMpGas*100):0}%"></div>
            </div>
            <span style="font-size:11px;font-weight:700;color:#C9667A;width:80px;text-align:right">${fmt(v)}</span>
            <span style="font-size:10px;color:#8B6B5A;width:30px;text-align:right">${tMpGas>0?Math.round(v/tMpGas*100):0}%</span>
          </div>`).join(''):'<p style="font-size:12px;color:#B09890">Sin datos de métodos de pago aún</p>'}
        <div style="margin-top:12px;background:#F2EDE8;border-radius:10px;padding:10px 12px">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px">
            <span style="font-size:11px;color:#8B6B5A;font-weight:600">1er semestre</span>
            <span style="font-size:11px;color:#8B6B5A;font-weight:600">2do semestre</span>
          </div>
          <div style="display:flex;justify-content:space-between">
            <span style="font-size:14px;font-weight:700;color:#c85830">${fmt(gasS1)}</span>
            <span style="font-size:14px;font-weight:700;color:${gasS2<gasS1?'#3B6D11':'#c85830'}">${fmt(gasS2)}</span>
          </div>
          <div style="font-size:10px;color:#8B6B5A;margin-top:4px;text-align:center">${gasS2<gasS1?'↓ Bajaste los gastos en el 2do semestre':'↑ Subieron los gastos en el 2do semestre'}</div>
        </div>
      </div>
    </div>

    <!-- PROYECCIÓN + SCORE -->
    <div class="g2" style="margin-bottom:14px">
      <div class="card" style="margin-bottom:0">
        <p class="st">Proyección de cierre de año <span class="stl"></span></p>
        <div style="font-size:11px;color:#8B6B5A;margin-bottom:12px">Basado en ${n} ${n===1?'mes':'meses'} de datos · ritmo promedio mensual</div>
        ${[
          {l:'Ingreso proyectado',v:ingProy,c:'#3B6D11'},
          {l:'Gasto proyectado',v:gasProy,c:'#c85830'},
          {l:'Ahorro proyectado',v:ahoProy,c:'#185FA5'},
          {l:'Balance proyectado',v:netoProy,c:netoProy>=0?'#3B6D11':'#c85830'},
        ].map(r=>`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
            <span style="font-size:12px;color:#8B6B5A">${r.l}</span>
            <span style="font-size:14px;font-weight:700;color:${r.c}">${fmt(r.v)}</span>
          </div>`).join('')}
        <div style="background:#F7DCE1;border-radius:12px;padding:12px 14px;margin-top:14px">
          <div style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px">Simulador — si bajás gastos 10%</div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:12px;color:#C9667A">Extra ahorrado en el año</span>
            <span style="font-size:16px;font-weight:700;color:#3B6D11">+${fmt(extraSimul)}</span>
          </div>
          <div style="font-size:11px;color:#8B6B5A;margin-top:4px">Ahorro pasaría de ${pctAhoProy}% → ${ingProy>0?Math.round(ahoProy/ingProy*100+10):0}% estimado</div>
        </div>
      </div>

      <div class="card" style="margin-bottom:0">
        <p class="st">Score de salud financiera <span class="stl"></span></p>
        <div style="text-align:center;padding:14px 0 10px">
          <div style="font-family:'Playfair Display',serif;font-size:56px;color:${scoreColor(avgScore)};line-height:1">${avgScore}</div>
          <div style="font-size:13px;font-weight:600;color:${scoreColor(avgScore)};margin-top:4px">${scoreLabel(avgScore)}</div>
          <div style="font-size:11px;color:#8B6B5A;margin-top:2px">promedio del año · mejor mes: ${mejorScoreMes>=0?MS[mejorScoreMes]:'—'} (${mejorScore} pts)</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:10px">
          ${MS.map((m,i)=>scores[i]!==null?`
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:10px;color:#8B6B5A;width:28px">${m}</span>
              <div style="flex:1;height:6px;background:#F2EDE8;border-radius:3px;overflow:hidden">
                <div style="height:6px;background:${scoreColor(scores[i])};border-radius:3px;width:${scores[i]}%"></div>
              </div>
              <span style="font-size:11px;font-weight:700;color:${scoreColor(scores[i])};width:28px;text-align:right">${scores[i]}</span>
            </div>`:'').join('')}
        </div>
        <div style="background:#F2EDE8;border-radius:10px;padding:10px 12px">
          <div style="font-size:10px;font-weight:700;color:#C9667A;margin-bottom:6px">Cómo se calcula</div>
          ${[['Meta de ahorro',30],['Gastos fijos < 50%',25],['Balance positivo',25],['USD ahorrado',20]].map(([l,p])=>`
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#8B6B5A;padding:2px 0">${l}<span style="font-weight:600;color:#C9667A">${p} pts</span></div>`).join('')}
        </div>
      </div>
    </div>`;
}

function getPlataformas(){
  try{return JSON.parse(localStorage.getItem('hub_plataformas')||'null')||[...INV_PLATAFORMAS_DEFAULT];}catch(e){return[...INV_PLATAFORMAS_DEFAULT];}
}
function savePlataformas(p){try{localStorage.setItem('hub_plataformas',JSON.stringify(p));markUpdated('hub_plataformas');sbSchedulePush();}catch(e){}}

function addPlataformaInline(){
  const wrap=document.getElementById('inv-nueva-plat-wrap');
  if(wrap){wrap.style.display=wrap.style.display==='none'?'block':'none';
    if(wrap.style.display==='block')document.getElementById('inv-nueva-plat')?.focus();}
}
function confirmarNuevaPlataforma(){
  const inp=document.getElementById('inv-nueva-plat');
  const n=inp?.value.trim();
  if(!n){showToast('Escribí el nombre');return;}
  const p=getPlataformas();
  if(!p.includes(n))p.push(n);
  savePlataformas(p);
  updatePlataformaSelect();
  // Seleccionar la nueva plataforma
  const sel=document.getElementById('inv-plataforma');
  if(sel)sel.value=n;
  inp.value='';
  document.getElementById('inv-nueva-plat-wrap').style.display='none';
  showToast('Plataforma "'+n+'" agregada ✓');
}
// Mantener addPlataforma por compatibilidad
function addPlataforma(){addPlataformaInline();}

function updateInvTipos(){
  const grupo=document.getElementById('inv-grupo')?.value||'renta_fija';
  const sel=document.getElementById('inv-tipo');
  if(!sel)return;
  sel.innerHTML=Object.entries(INV_TIPOS).filter(([,v])=>v.grupo===grupo)
    .map(([k,v])=>`<option value="${k}">${v.l}</option>`).join('');
  updateInvCampos();
}

function updateInvCampos(){
  const tipo=document.getElementById('inv-tipo')?.value||'';
  const esPF=tipo==='plazo_fijo';
  const wrapPrecio=document.getElementById('inv-wrap-precio');
  if(wrapPrecio)wrapPrecio.style.display=esPF?'none':'';
  const extra=document.getElementById('inv-fila-extra');
  if(extra)extra.style.display=esPF?'none':'block';
  const qtyLabel=document.getElementById('inv-lbl-qty');
  if(qtyLabel)qtyLabel.textContent=esPF?'Capital invertido':'Nominales comprados';
  calcInvTotales();
}

function calcInvTotales(){
  const tipo=document.getElementById('inv-tipo')?.value||'';
  const esPF=tipo==='plazo_fijo';
  if(esPF)return;
  const qty=parseFloat(document.getElementById('inv-qty')?.value)||0;
  const precio=parseFloat(document.getElementById('inv-precio')?.value)||0;
  const tc=parseFloat(document.getElementById('inv-tc')?.value)||0;
  const totalARS=qty*precio;
  const totalUSD=tc>0?totalARS/tc:0;
  const elARS=document.getElementById('inv-calc-ars');
  const elUSD=document.getElementById('inv-calc-usd');
  if(elARS)elARS.textContent=totalARS>0?fmt(totalARS):'—';
  if(elUSD)elUSD.textContent=(tc>0&&totalARS>0)?fmtU(totalUSD):'ingresá TC';
}

function updatePlataformaSelect(){
  const sel=document.getElementById('inv-plataforma');
  if(!sel)return;
  const plats=getPlataformas();
  sel.innerHTML=plats.map(p=>`<option value="${p}">${p}</option>`).join('');
}

function addPatrimonio(){
  const labelEl=document.getElementById('pat-label');
  const montoEl=document.getElementById('pat-monto');
  const monedaEl=document.getElementById('pat-moneda');
  const label=labelEl?.value.trim();
  const monto=parseFloat(montoEl?.value);
  const moneda=monedaEl?.value||'ARS';
  if(!label||isNaN(monto)||monto<=0)return;
  if(!S.patrimonio)S.patrimonio=[];
  S.patrimonio.push({label,monto,moneda});
  if(labelEl)labelEl.value='';
  if(montoEl)montoEl.value='';
  save();rAhorros();
}
function delPatrimonio(idx){
  const removed=S.patrimonio[idx];
  S.patrimonio.splice(idx,1);save();rAhorros();
  showUndoToast('Eliminado de tu patrimonio',()=>{S.patrimonio.splice(idx,0,removed);save();rAhorros();});
}
function rAhorros(){
  const el=document.getElementById('ahorros-content');
  if(!el)return;
  const poolUSD=totalUSDPool();
  const mfaTotal=totalUSDMFA();
  let comprado=0,regalado=0,gastado=0;
  S.meses.forEach(m=>m.txns.forEach(t=>{
    if(USD_COMPRA_CATS.has(t.cat))comprado+=(t.montoUsd||0);
    else if(t.cat==='regalo_usd')regalado+=t.monto;
    else if(t.cat==='gasto_usd')gastado+=t.monto;
  }));
  const pat=S.patrimonio||[];
  const totalARS=pat.filter(p=>p.moneda==='ARS'&&!p.aparte).reduce((a,p)=>a+p.monto,0);
  const totalUSDPat=pat.filter(p=>p.moneda==='USD'&&!p.aparte).reduce((a,p)=>a+p.monto,0);
  el.innerHTML=`
    <div class="card">
      <p class="st">Total acumulado en USD <span class="stl"></span></p>
      <div style="font-family:'Playfair Display',serif;font-size:32px;font-weight:700;color:#3B6D11;margin:8px 0">${fmtU(poolUSD)}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:12px">
        <div class="met"><div class="lbl">Sueldo MFA (histórico)</div><div class="val" style="font-size:16px">${fmtU(mfaTotal)}</div></div>
        <div class="met"><div class="lbl">Comprado con pesos</div><div class="val" style="font-size:16px">${fmtU(comprado)}</div></div>
        <div class="met"><div class="lbl">Regalos en USD</div><div class="val" style="font-size:16px;color:#3B6D11">+${fmtU(regalado)}</div></div>
        <div class="met"><div class="lbl">Gastado en USD</div><div class="val" style="font-size:16px;color:#c85830">-${fmtU(gastado)}</div></div>
      </div>
    </div>
    <div class="card">
      <p class="st">Mi patrimonio actual <span class="stl"></span></p>
      <p style="font-size:12px;color:var(--lino4);margin-bottom:12px">Cargá a mano lo que tenés en efectivo, cajas de ahorro, etc. — es una foto de tu situación, independiente de los movimientos mensuales.</p>
      <div style="display:grid;grid-template-columns:1fr auto auto;gap:8px;margin-bottom:12px">
        <input type="text" class="fi" id="pat-label" placeholder="Ej: Caja ahorro Galicia"/>
        <input type="number" class="fi" id="pat-monto" placeholder="Monto" min="0" style="width:110px"/>
        <select class="fsel" id="pat-moneda" style="width:80px">
          <option value="ARS">ARS</option>
          <option value="USD">USD</option>
        </select>
      </div>
      <button class="btn-p" onclick="addPatrimonio()" style="margin-bottom:16px">+ Agregar</button>
      ${pat.length?pat.map((p,idx)=>`<div class="txrow"${p.aparte?' style="opacity:.55"':''}><span class="txdesc">${p.label}${p.aparte?' <small style="font-size:11px;background:#F7F1EA;border-radius:99px;padding:1px 8px">aparte · no suma</small>':''}</span><span class="txamt">${p.moneda==='USD'?fmtU(p.monto):fmt(p.monto)}</span><button class="btn-del" onclick="delPatrimonio(${idx})">✕</button></div>`).join(''):'<p style="color:var(--lino4);font-size:12px">Todavía no cargaste nada.</p>'}
      ${pat.length?`<div style="display:flex;gap:20px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border)">
        <div><span style="font-size:11px;color:var(--lino4)">Total ARS</span><div style="font-weight:700">${fmt(totalARS)}</div></div>
        <div><span style="font-size:11px;color:var(--lino4)">Total USD</span><div style="font-weight:700">${fmtU(totalUSDPat)}</div></div>
      </div>`:''}
    </div>
  `;
}

function rInv(){
  const invs=S.inversiones||[];
  // Separar activos (no vendidos, o ventas parciales) de historial (vendidos no parciales)
  const activos=invs.filter((inv,i)=>!inv.vendido||inv.venta_parcial).map((inv,_)=>({inv,idx:invs.indexOf(inv)}));
  const historial=invs.filter(inv=>inv.vendido&&!inv.venta_parcial).map((inv,_)=>({inv,idx:invs.indexOf(inv)}));

  const tARS=activos.filter(({inv})=>inv.moneda==='ARS').reduce((a,{inv})=>a+(inv.total_ars||inv.qty*inv.precio),0);
  const tUSD=activos.filter(({inv})=>inv.moneda==='USD').reduce((a,{inv})=>a+(inv.total_usd||inv.qty*inv.precio),0);
  const tIntereses=activos.reduce((a,{inv})=>a+(inv.moneda==='ARS'?(inv.intereses||[]).reduce((s,r)=>s+r.monto,0):0),0);
  const tInteresesUSD=activos.reduce((a,{inv})=>a+(inv.moneda==='USD'?(inv.intereses||[]).reduce((s,r)=>s+r.monto,0):0),0);

  document.getElementById('inv-met').innerHTML=`
    <div class="met gb"><div class="lbl">Portfolio ARS</div><div class="val" style="color:#185FA5">${fmt(tARS)}</div><div class="sub">${activos.filter(({inv})=>inv.moneda==='ARS').length} posiciones activas</div><div class="met-bar"></div></div>
    <div class="met gi"><div class="lbl">Portfolio USD</div><div class="val" style="color:#3B6D11">${fmtU(tUSD)}</div><div class="sub">${activos.filter(({inv})=>inv.moneda==='USD').length} posiciones activas</div><div class="met-bar"></div></div>
    <div class="met gg"><div class="lbl">Intereses acumulados</div><div class="val" style="color:#854F0B">${fmt(tIntereses)}</div><div class="sub">${tInteresesUSD>0?fmtU(tInteresesUSD)+' en USD':historial.length+' desarmes en historial'}</div><div class="met-bar"></div></div>`;

  // Charts resumen por tipo y plataforma (solo activos)
  const grpData={};const platData={};
  activos.forEach(({inv})=>{
    const t=INV_TIPOS[inv.tipo];const grp=t?.grupo||'otros';
    if(!grpData[grp])grpData[grp]={ars:0,usd:0};
    if(inv.moneda==='ARS')grpData[grp].ars+=(inv.total_ars||inv.qty*inv.precio);
    else grpData[grp].usd+=(inv.total_usd||inv.qty*inv.precio);
    const p=inv.plataforma||'Otro';
    if(!platData[p])platData[p]=0;platData[p]++;
  });
  document.getElementById('inv-charts-row').innerHTML=activos.length?`
    <div class="g2nb">
      <div class="card" style="margin-bottom:0">
        <p class="st">Por tipo de inversión <span class="stl"></span></p>
        ${Object.entries(INV_GRUPOS).map(([gk,gv])=>{
          const v=grpData[gk]||{ars:0,usd:0};
          if(v.ars===0&&v.usd===0)return '';
          return `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
            <span style="width:10px;height:10px;border-radius:50%;background:${gv.c};flex-shrink:0"></span>
            <span style="flex:1;font-size:12px;font-weight:600;color:#1A0F0A">${gv.l}</span>
            ${v.ars>0?`<span style="font-size:12px;font-weight:700;color:#185FA5">${fmt(v.ars)}</span>`:''}
            ${v.usd>0?`<span style="font-size:12px;font-weight:700;color:#3B6D11">${fmtU(v.usd)}</span>`:''}
          </div>`;
        }).join('')}
      </div>
      <div class="card" style="margin-bottom:0">
        <p class="st">Por plataforma <span class="stl"></span></p>
        ${Object.entries(platData).sort(([,a],[,b])=>b-a).map(([p,cnt])=>`
          <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
            <span style="flex:1;font-size:12px;font-weight:600;color:#1A0F0A">${p}</span>
            <span style="background:#F7DCE1;color:#C9667A;font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px">${cnt} posic.</span>
          </div>`).join('')}
      </div>
    </div>`:'';

  // ── PORTFOLIO ACTIVOS agrupado por tipo ──
  const grps={};
  activos.forEach(({inv,idx})=>{
    const g=INV_TIPOS[inv.tipo]?.grupo||'otros';
    if(!grps[g])grps[g]=[];
    grps[g].push({inv,idx});
  });

  // Helper: renderizar una fila de inversión
  function renderInvRow({inv,idx}){
    const esPF=inv.tipo==='plazo_fijo';
    const tot=inv.total_ars||inv.qty*inv.precio;
    const totUSD=inv.total_usd||0;
    const tInt=(inv.intereses||[]).reduce((a,r)=>a+r.monto,0);
    const c=INV_TIPOS[inv.tipo]?.c||'#707070';
    const fv=v=>inv.moneda==='USD'?fmtU(v):fmt(v);
    const esVendidoParcial=inv.vendido&&inv.venta_parcial;
    const rowBg=esVendidoParcial?'background:rgba(247,220,225,0.3)':'';
    return `<tr style="${rowBg}">
      <td style="font-weight:700;color:#1A0F0A">${inv.desc}${esVendidoParcial?'<br><span style="font-size:9px;color:#854F0B;font-weight:600">VENTA PARCIAL</span>':''}</td>
      <td><span class="badge" style="background:${c}20;color:${c};border:1px solid ${c}40;font-size:10px">${INV_TIPOS[inv.tipo]?.l||inv.tipo}</span></td>
      <td style="font-size:11px;color:#8B6B5A">${inv.plataforma||'—'}</td>
      <td style="font-size:11px;color:#8B6B5A">${inv.moneda}</td>
      <td style="color:#C9667A">${esPF?'—':Number(inv.qty).toLocaleString('es-AR',{maximumFractionDigits:4})}</td>
      ${esPF?'<td style="color:#8B6B5A">—</td>':'<td style="color:#8B6B5A">'+fv(inv.precio)+'</td>'}
      <td style="font-weight:700;color:${inv.moneda==='USD'?'#3B6D11':'#185FA5'}">${fv(tot)}</td>
      ${esPF?'<td style="color:#8B6B5A">—</td><td style="color:#8B6B5A">—</td>':
        `<td style="font-size:11px;color:#8B6B5A">${inv.tc_compra>0?'$'+Number(inv.tc_compra).toLocaleString('es-AR',{maximumFractionDigits:0}):'—'}</td>
         <td style="font-weight:600;color:#3B6D11">${totUSD>0?fmtU(totUSD):'—'}</td>`}
      <td style="font-weight:600;color:#854F0B">${tInt>0?fv(tInt):'—'}</td>
      <td style="font-size:11px;color:#8B6B5A">${inv.fecha||'—'}</td>
      <td style="font-size:11px;color:#8B6B5A;max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${inv.nota||''}</td>
      <td style="white-space:nowrap">
        ${!inv.vendido||inv.venta_parcial?`<button class="btn-gh" onclick="ventaInv(${idx})" style="font-size:10px;height:26px;padding:0 8px;color:#854F0B;border-color:rgba(133,79,11,.3)">${esPF?'Desarmar':'Vender'}</button>`:''}
        <button class="btn-del" onclick="delInv(${idx})" title="Eliminar definitivamente">✕</button>
      </td>
    </tr>`;
  }

  document.getElementById('inv-activos').innerHTML=activos.length?
    Object.entries(INV_GRUPOS).filter(([gk])=>grps[gk]?.length).map(([gk,gv])=>`
      <div class="card">
        <p class="st"><span style="color:${gv.c}">${gv.l}</span> <span class="stl"></span></p>
        <div style="overflow-x:auto">
          <table class="itbl">
            <thead><tr>
              <th>Nombre</th><th>Tipo</th><th>Plataforma</th><th>Mon.</th>
              <th>Nominales</th><th>Precio compra</th><th>Total $</th>
              <th>TC compra</th><th>Total U$D</th>
              <th>Intereses</th><th>Fecha compra</th><th>Nota</th><th></th>
            </tr></thead>
            <tbody>${grps[gk].map(renderInvRow).join('')}</tbody>
          </table>
        </div>
      </div>`).join('')
    :`<div class="card"><p style="color:#B09890;font-size:13px;text-align:center;padding:20px 0">Sin inversiones activas — usá "+ Agregar inversión" para empezar.</p></div>`;

  // ── HISTORIAL (vendidos / desarmados no parciales) ──
  const histEl=document.getElementById('inv-activos');
  if(historial.length){
    histEl.innerHTML+= `<div class="card" style="border-color:rgba(201,102,122,0.12)">
      <p class="st" style="color:#8B6B5A">🗂 Historial — vendidos / desarmados <span class="stl"></span></p>
      <div style="overflow-x:auto">
        <table class="itbl">
          <thead><tr>
            <th>Nombre</th><th>Tipo</th><th>Plataforma</th><th>Mon.</th>
            <th>Nominales</th><th>Precio compra</th><th>Total $</th>
            <th>TC compra</th><th>Total U$D</th>
            <th>Fecha compra</th><th>Fecha venta/desarme</th><th>Nota venta</th><th></th>
          </tr></thead>
          <tbody>${historial.map(({inv,idx})=>{
            const esPF=inv.tipo==='plazo_fijo';
            const tot=inv.total_ars||inv.qty*inv.precio;
            const totUSD=inv.total_usd||0;
            const c=INV_TIPOS[inv.tipo]?.c||'#707070';
            return `<tr style="opacity:.75">
              <td style="font-weight:700;color:#1A0F0A">${inv.desc}</td>
              <td><span class="badge" style="background:${c}20;color:${c};border:1px solid ${c}40;font-size:10px">${INV_TIPOS[inv.tipo]?.l||inv.tipo}</span></td>
              <td style="font-size:11px;color:#8B6B5A">${inv.plataforma||'—'}</td>
              <td style="font-size:11px;color:#8B6B5A">${inv.moneda}</td>
              <td style="color:#8B6B5A">${esPF?'—':Number(inv.qty).toLocaleString('es-AR',{maximumFractionDigits:4})}</td>
              <td style="color:#8B6B5A">${esPF?'—':(inv.moneda==='USD'?fmtU(inv.precio):fmt(inv.precio))}</td>
              <td style="font-weight:700;color:#8B6B5A">${inv.moneda==='USD'?fmtU(tot):fmt(tot)}</td>
              <td style="font-size:11px;color:#8B6B5A">${inv.tc_compra>0?'$'+Number(inv.tc_compra).toLocaleString('es-AR',{maximumFractionDigits:0}):'—'}</td>
              <td style="color:#8B6B5A">${totUSD>0?fmtU(totUSD):'—'}</td>
              <td style="font-size:11px;color:#8B6B5A">${inv.fecha||'—'}</td>
              <td style="font-size:11px;color:#3B6D11;font-weight:600">${inv.fecha_venta||'—'}</td>
              <td style="font-size:11px;color:#8B6B5A">${inv.nota_venta||''}</td>
              <td style="white-space:nowrap">
                <button class="btn-gh" onclick="reactivarInv(${idx})" style="font-size:10px;height:26px;padding:0 8px">Reactivar</button>
                <button class="btn-del" onclick="delInv(${idx})" title="Eliminar definitivamente">✕</button>
              </td>
            </tr>`;
          }).join('')}</tbody>
        </table>
      </div>
    </div>`;
  }

  // Progreso / intereses (solo activos)
  document.getElementById('inv-progreso').innerHTML=activos.length?`
    <div class="card">
      <p class="st">Cargar interés / rendimiento mensual <span class="stl"></span></p>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${activos.map(({inv,idx})=>`
          <div style="display:flex;align-items:center;gap:10px;padding:10px 14px;background:#FFFFFF;border:1.5px solid rgba(201,102,122,0.12);border-radius:12px;flex-wrap:wrap">
            <div style="flex:1;min-width:160px">
              <div style="font-size:13px;font-weight:700;color:#1A0F0A">${inv.desc}</div>
              <div style="font-size:10px;color:#8B6B5A">${inv.plataforma||''} · ${inv.moneda} · ${INV_TIPOS[inv.tipo]?.l||inv.tipo}</div>
              <div style="font-size:11px;color:#854F0B;font-weight:600;margin-top:2px">
                Acum: ${(inv.intereses||[]).length>0?(inv.moneda==='USD'?fmtU((inv.intereses||[]).reduce((a,r)=>a+r.monto,0)):fmt((inv.intereses||[]).reduce((a,r)=>a+r.monto,0))):'sin intereses aún'}
              </div>
            </div>
            <input type="number" class="fi" id="int-monto-${idx}" placeholder="Monto ${inv.moneda}" step="any" min="0" style="width:130px;height:32px;font-size:12px"/>
            <select class="fsel" id="int-fd-${idx}" style="width:58px;height:32px;font-size:11px;padding:0 4px"></select>
            <select class="fsel" id="int-fm-${idx}" style="width:64px;height:32px;font-size:11px;padding:0 4px"></select>
            <input type="text" class="fi" id="int-nota-${idx}" placeholder="Nota opcional" style="width:140px;height:32px;font-size:12px"/>
            <button class="btn-gh" onclick="addInteres(${idx})">+ Cargar</button>
          </div>`).join('')}
      </div>
    </div>
    ${invs.some(inv=>(inv.intereses||[]).length>0)?`
    <div class="card">
      <p class="st">Historial de rendimientos <span class="stl"></span></p>
      ${invs.filter(inv=>(inv.intereses||[]).length>0).map((inv,_)=>{const idx=invs.indexOf(inv);return`
        <div style="margin-bottom:16px">
          <div style="font-size:13px;font-weight:700;color:#1A0F0A;margin-bottom:8px">${inv.desc} <span style="font-size:11px;font-weight:400;color:#8B6B5A">· ${inv.plataforma||''} · ${inv.moneda}</span></div>
          ${[...(inv.intereses||[])].reverse().map((r,ri)=>`
            <div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid rgba(201,102,122,0.07);font-size:12px">
              <span style="color:#8B6B5A;min-width:80px">${r.fecha||'—'}</span>
              <span style="font-weight:700;color:#854F0B">${inv.moneda==='USD'?fmtU(r.monto):fmt(r.monto)}</span>
              <span style="color:#B09890;flex:1">${r.nota||''}</span>
              <button class="btn-del" onclick="delInteres(${idx},${(inv.intereses||[]).length-1-ri})">✕</button>
            </div>`).join('')}
          <div style="text-align:right;font-size:11px;color:#854F0B;font-weight:700;margin-top:5px">
            Total: ${inv.moneda==='USD'?fmtU((inv.intereses||[]).reduce((a,r)=>a+r.monto,0)):fmt((inv.intereses||[]).reduce((a,r)=>a+r.monto,0))}
          </div>
        </div>`;}).join('')}
    </div>`:''}`
    :`<div class="card"><p style="color:#B09890;font-size:13px;text-align:center;padding:20px 0">Primero agregá inversiones para registrar rendimientos.</p></div>`;

  // Prestamos
  if(!S.prestamos.length){
    const pd=document.getElementById('prest-list');
    if(pd)pd.innerHTML='<p style="color:#B09890;font-size:12px">Sin préstamos.</p>';
  } else {
    const pd=document.getElementById('prest-list');
    if(pd)pd.innerHTML=S.prestamos.map((p,i)=>{const pc2=p.monto>0?Math.min(Math.round(p.recuperado/p.monto*100),100):0;const falta=Math.max(0,p.monto-p.recuperado);const st=p.recuperado===0?'Pendiente':falta===0?'Recuperado':'Parcial';const sc=p.recuperado===0?'sp':falta===0?'sok':'sparc';const fV=v=>p.moneda==='USD'?fmtU(v):fmt(v);
      const cobRow=falta>0?`<div class="cobrow">
        <input type="number" class="fi fn" id="ab-${i}" placeholder="Monto cobrado" min="0" style="height:30px;font-size:12px"/>
        <select class="fsel" id="abf-d-${i}" style="width:58px;height:30px;font-size:11px;padding:0 4px"></select>
        <select class="fsel" id="abf-m-${i}" style="width:64px;height:30px;font-size:11px;padding:0 4px"></select>
        <button class="btn-gh" onclick="abono(${i})">+ Cobro</button>
        <button class="btn-gh" onclick="delP(${i})" style="color:var(--red2);border-color:rgba(212,104,90,.3)">Eliminar</button>
      </div>`:`<div style="margin-top:5px"><button class="btn-gh" onclick="delP(${i})" style="color:var(--red2);font-size:11px">Eliminar</button></div>`;
      return`<div class="pitem"><div class="ptop"><span class="pname">${p.nombre}</span><span class="pdate">${p.fecha||''}</span>${p.nota?`<span style="font-size:10px;color:var(--lino4)">${p.nota}</span>`:''}<span class="stt ${sc}">${st}</span></div><div class="pbarw"><div class="pbarf" style="width:${pc2}%"></div></div><div class="pnums"><span>Prestado: <strong>${fV(p.monto)}</strong></span><span style="color:var(--green2)">Recuperado: ${fV(p.recuperado)} (${pc2}%)</span><span style="color:var(--red2)">Falta: ${fV(falta)}</span></div>${cobRow}</div>`;
    }).join('');
    // Poblar selects de fecha en préstamos
    S.prestamos.forEach((_,i)=>{
      fillDateSelects('abf-d-'+i,'abf-m-'+i);
    });
  }

  updateInvTipos();
  updatePlataformaSelect();
  // Poblar selects de fecha de inv-fecha y pr-fecha
  fillDateSelects('inv-fecha-d','inv-fecha-m');
  fillDateSelects('pr-fecha-d','pr-fecha-m');
}

// ── HELPERS FECHA (reemplaza type=date para evitar picker iOS) ──
const _DIAS_OPTS=Array.from({length:31},(_,k)=>{const d=String(k+1).padStart(2,'0');return`<option value="${d}">${d}</option>`;}).join('');
const _MESES_OPTS=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
  .map((l,k)=>{const v=String(k+1).padStart(2,'0');return`<option value="${v}">${l}</option>`;}).join('');

function fillDateSelects(idD,idM,defaultD,defaultM){
  const selD=document.getElementById(idD);
  const selM=document.getElementById(idM);
  if(selD){selD.innerHTML=_DIAS_OPTS;selD.value=defaultD||String(new Date().getDate()).padStart(2,'0');}
  if(selM){selM.innerHTML=_MESES_OPTS;selM.value=defaultM||String(new Date().getMonth()+1).padStart(2,'0');}
}

function readDateSelects(idD,idM){
  const d=document.getElementById(idD)?.value||String(new Date().getDate()).padStart(2,'0');
  const m=document.getElementById(idM)?.value||String(new Date().getMonth()+1).padStart(2,'0');
  return`${d}/${m}`;// formato DD/MM
}

function addInteres(idx){
  const monto=parseFloat(document.getElementById('int-monto-'+idx)?.value);
  if(isNaN(monto)||monto<=0)return;
  const fecha=readDateSelects('int-fd-'+idx,'int-fm-'+idx);
  const nota=document.getElementById('int-nota-'+idx)?.value||'';
  if(!S.inversiones[idx].intereses)S.inversiones[idx].intereses=[];
  S.inversiones[idx].intereses.push({monto,fecha,nota});
  save();showToast('Rendimiento cargado');rInv();
}

function delInteres(invIdx,intIdx){
  S.inversiones[invIdx].intereses.splice(intIdx,1);
  save();rInv();
}

function addInv(){
  const desc=document.getElementById('inv-desc')?.value.trim();
  if(!desc){showToast('Completá el nombre');return;}
  const tipo=document.getElementById('inv-tipo')?.value||'otro';
  const esPF=tipo==='plazo_fijo';
  const qty=parseFloat(document.getElementById('inv-qty')?.value)||0;
  const precio=esPF?1:parseFloat(document.getElementById('inv-precio')?.value)||0;
  if(qty<=0){showToast('Ingresá '+(esPF?'el capital':'la cantidad'));return;}
  if(!esPF&&precio<=0){showToast('Ingresá el precio de compra');return;}
  const fd=document.getElementById('inv-fecha-d')?.value||String(new Date().getDate()).padStart(2,'0');
  const fm=document.getElementById('inv-fecha-m')?.value||String(new Date().getMonth()+1).padStart(2,'0');
  const fecha=`${fd}/${fm}/${new Date().getFullYear()}`;
  const tc=parseFloat(document.getElementById('inv-tc')?.value)||0;
  const totalARS=esPF?qty:qty*precio;
  const totalUSD=(!esPF&&tc>0)?totalARS/tc:0;
  const inv={
    desc,qty,precio:esPF?qty:precio,
    moneda:document.getElementById('inv-moneda')?.value||'ARS',
    tipo,
    plataforma:document.getElementById('inv-plataforma')?.value||'',
    fecha,
    nota:document.getElementById('inv-nota')?.value.trim()||'',
    intereses:[],
    // campos extra compra
    tc_compra:tc||0,
    total_ars:totalARS,
    total_usd:totalUSD,
    // venta/desarme
    vendido:false,
    fecha_venta:'',
    nota_venta:'',
    venta_parcial:false,
  };
  if(!S.inversiones)S.inversiones=[];
  S.inversiones.push(inv);
  ['inv-desc','inv-qty','inv-precio','inv-nota','inv-tc'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
  document.getElementById('inv-calc-ars').textContent='—';
  document.getElementById('inv-calc-usd').textContent='—';
  save();showToast('Inversión agregada ✓');
  swInv('activos',document.querySelector('#inv-stabs .stab'));
  rInv();
}

// Registrar venta / desarme de una inversión — modal inline (sin prompt, funciona en Claude.ai)
// ── LÍMITES POR CATEGORÍA ──
function loadLimits(){try{return JSON.parse(localStorage.getItem('hub_limits')||'{}');}catch(e){return{};}}
function saveLimits(){
  const limits={};
  document.querySelectorAll('.lim-inp').forEach(inp=>{
    const v=parseFloat(inp.value);
    if(v>0)limits[inp.dataset.cat]=v;
  });
  localStorage.setItem('hub_limits',JSON.stringify(limits));
  markUpdated('hub_limits');sbSchedulePush();
  showToast('Límites guardados ✓');
}
function slugifyCat(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'');}
function addCustomCat(){
  const labelInp=document.getElementById('cc-label');
  const colorInp=document.getElementById('cc-color');
  const label=labelInp.value.trim();
  if(!label)return;
  const key='custom_'+slugifyCat(label);
  const cats=loadCustomCats();
  if(!key.replace('custom_','')||cats.some(c=>c.key===key)||allC()[key]){showToast('Ya existe una categoría con ese nombre');return;}
  cats.push({key,label,color:colorInp.value});
  saveCustomCats(cats);
  IS_VAR.add(key);
  AC=allC();
  labelInp.value='';
  rCustomCats();
  buildFinViews();
  showToast('Categoría agregada ✓');
}
function delCustomCat(key){
  showConfirm('¿Eliminar categoría? Los movimientos ya cargados con esta categoría no se modifican.',()=>{
    const cats=loadCustomCats().filter(c=>c.key!==key);
    saveCustomCats(cats);
    IS_VAR.delete(key);
    AC=allC();
    rCustomCats();
    buildFinViews();
    showToast('Categoría eliminada');
  });
}
function rCustomCats(){
  const el=document.getElementById('custom-cats-list');
  if(!el)return;
  const cats=loadCustomCats();
  el.innerHTML=cats.length?cats.map(c=>`
    <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
      <span style="width:8px;height:8px;border-radius:50%;background:${c.color};flex-shrink:0"></span>
      <span style="font-size:13px;color:var(--lino);flex:1">${c.label}</span>
      <button class="btn-del" onclick="delCustomCat('${c.key}')">&#10005;</button>
    </div>`).join(''):'<p style="font-size:12px;color:var(--lino4)">Todavía no creaste categorías propias.</p>';
}
function addCustomMp(){
  const labelInp=document.getElementById('cm-label');
  const groupInp=document.getElementById('cm-group');
  const colorInp=document.getElementById('cm-color');
  const label=labelInp.value.trim();
  if(!label)return;
  const key='custom_mp_'+slugifyCat(label);
  const mps=loadCustomMps();
  if(!key.replace('custom_mp_','')||mps.some(m=>m.key===key)||MP[key]){showToast('Ya existe una cuenta con ese nombre');return;}
  mps.push({key,label,group:groupInp.value,color:colorInp.value});
  saveCustomMps(mps);
  MP=mpAll();
  labelInp.value='';
  rCustomMps();
  buildFinViews();
  showToast('Cuenta agregada ✓');
}
function delCustomMp(key){
  showConfirm('¿Eliminar esta cuenta/medio de pago? Los movimientos ya cargados no se modifican.',()=>{
    const mps=loadCustomMps().filter(m=>m.key!==key);
    saveCustomMps(mps);
    MP=mpAll();
    rCustomMps();
    buildFinViews();
    showToast('Cuenta eliminada');
  });
}
function rCustomMps(){
  const el=document.getElementById('custom-mps-list');
  if(!el)return;
  const mps=loadCustomMps();
  el.innerHTML=mps.length?mps.map(m=>`
    <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
      <span style="width:8px;height:8px;border-radius:50%;background:${m.color};flex-shrink:0"></span>
      <span style="font-size:13px;color:var(--lino);flex:1">${m.label}</span>
      <span style="font-size:10px;color:var(--lino4);text-transform:uppercase">${MP_GROUPS[m.group]?.label||''}</span>
      <button class="btn-del" onclick="delCustomMp('${m.key}')">&#10005;</button>
    </div>`).join(''):'<p style="font-size:12px;color:var(--lino4)">Todavía no agregaste cuentas propias.</p>';
}
function rLockSettings(){
  const el=document.getElementById('lock-settings');
  if(!el)return;
  const hasPin=!!localStorage.getItem('hub_pin');
  el.innerHTML=hasPin
    ?`<p style="font-size:12px;color:var(--lino4);margin-bottom:13px">Código de acceso activado — se pide al abrir la app.</p><button class="btn-gh" onclick="disableLock()">🔓 Desactivar código</button>`
    :`<p style="font-size:12px;color:var(--lino4);margin-bottom:13px">Agregá un código de 4 dígitos para proteger tu información al abrir la app.</p><button class="btn-p" onclick="enableLock()">🔒 Activar código</button>`;
}
function rLimits(){
  rCustomCats();
  rCustomMps();
  rLockSettings();
  const limits=loadLimits();
  const AC=allC();
  const el=document.getElementById('limits-list');
  if(!el)return;
  el.innerHTML=Object.entries(GRUPOS).map(([gk,gv])=>`
    <div style="margin-bottom:14px">
      <div style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">${gv.label}</div>
      ${Object.entries(gv.cats).map(([ck,cv])=>`
        <div style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="width:8px;height:8px;border-radius:50%;background:${cv.c};flex-shrink:0"></span>
            <span style="font-size:13px;color:#1A0F0A">${cv.l}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <span style="font-size:12px;color:#8B6B5A">$</span>
            <input class="fi lim-inp" type="number" data-cat="${ck}" min="0" step="1000"
              value="${limits[ck]||''}" placeholder="Sin límite"
              style="width:120px;height:36px;font-size:13px;text-align:right"/>
          </div>
        </div>`).join('')}
    </div>`).join('');
}

function ventaInv(i){
  const inv=S.inversiones[i];
  if(!inv)return;
  const esPF=inv.tipo==='plazo_fijo';
  const today=todayStr();
  const[ty,tm,td]=today.split('-');
  const fmtV=v=>inv.moneda==='USD'?fmtU(v):fmt(v);
  const totalOrig=inv.total_ars||inv.qty*inv.precio;
  const qtyOrig=inv.qty;

  document.getElementById('venta-modal')?.remove();
  const modal=document.createElement('div');
  modal.id='venta-modal';
  modal.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:flex-end;justify-content:center';
  modal.innerHTML=`
    <div style="background:#FAF8F2;border-radius:20px 20px 0 0;padding:24px 20px 40px;width:100%;max-width:480px;box-shadow:0 -8px 40px rgba(0,0,0,.2);max-height:90vh;overflow-y:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
        <span style="font-size:15px;font-weight:700;color:#1A0F0A">${esPF?'Desarmar / vencimiento':'Registrar venta'}</span>
        <button onclick="document.getElementById('venta-modal').remove()" style="background:none;border:none;font-size:22px;color:#8B6B5A;cursor:pointer;padding:0 6px">✕</button>
      </div>
      <div style="font-size:12px;color:#8B6B5A;margin-bottom:16px"><strong>${inv.desc}</strong> · ${inv.moneda} · ${esPF?fmtV(totalOrig):Number(qtyOrig).toLocaleString('es-AR',{maximumFractionDigits:4})+' nominales'}</div>

      <!-- Fecha -->
      <div style="margin-bottom:12px">
        <label style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:5px">Fecha de ${esPF?'vencimiento':'venta'}</label>
        <div style="display:flex;gap:8px">
          <select class="fsel" id="vm-d" style="width:72px;padding:0 6px"></select>
          <select class="fsel" id="vm-m" style="width:80px;padding:0 6px"></select>
        </div>
      </div>

      ${!esPF?`
      <!-- Venta parcial toggle -->
      <div style="background:#FAF7F5;border-radius:14px;padding:14px;margin-bottom:12px">
        <label style="display:flex;align-items:center;gap:12px;cursor:pointer;margin-bottom:0" id="vm-parcial-label">
          <input type="checkbox" id="vm-parcial" style="width:22px;height:22px;accent-color:#C9667A;flex-shrink:0" onchange="vmToggleParcial(${i})"/>
          <div>
            <div style="font-size:13px;font-weight:700;color:#1A0F0A">Venta parcial</div>
            <div style="font-size:11px;color:#8B6B5A;margin-top:2px">Vendí solo una parte — la posición sigue activa con el remanente</div>
          </div>
        </label>
      </div>

      <!-- Campos venta parcial (ocultos por defecto) -->
      <div id="vm-parcial-fields" style="display:none;margin-bottom:12px">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
          <div>
            <label style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:5px">Nominales vendidos</label>
            <input class="fi" type="number" id="vm-qty-vendida" placeholder="Ej: 500" min="0" step="any" max="${qtyOrig}" style="width:100%" oninput="vmCalcParcial(${i})"/>
          </div>
          <div>
            <label style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:5px">Precio de venta</label>
            <input class="fi" type="number" id="vm-precio-venta" placeholder="Precio x nominal" min="0" step="any" style="width:100%" oninput="vmCalcParcial(${i})"/>
          </div>
        </div>
        <!-- Preview cálculo -->
        <div id="vm-calc-preview" style="background:#FFFFFF;border:1.5px solid rgba(201,102,122,0.12);border-radius:12px;padding:12px;font-size:12px;color:#8B6B5A;display:none">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center">
            <div>
              <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">Vendés</div>
              <div style="font-size:14px;font-weight:700;color:#c85830" id="vm-preview-vendido">—</div>
              <div style="font-size:10px;color:#B09890" id="vm-preview-qty-v">—</div>
            </div>
            <div style="border-left:1px solid rgba(201,102,122,0.1);border-right:1px solid rgba(201,102,122,0.1)">
              <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">Te quedás</div>
              <div style="font-size:14px;font-weight:700;color:#3B6D11" id="vm-preview-resto">—</div>
              <div style="font-size:10px;color:#B09890" id="vm-preview-qty-r">—</div>
            </div>
            <div>
              <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">Ganancia</div>
              <div style="font-size:14px;font-weight:700" id="vm-preview-gan">—</div>
            </div>
          </div>
        </div>
      </div>`:''}

      <!-- Nota -->
      <div style="margin-bottom:16px">
        <label style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:5px">Nota (opcional)</label>
        <input class="fi" type="text" id="vm-nota" placeholder="Ej: vendí a $1.200 cada una" style="width:100%"/>
      </div>

      <button class="btn-p" onclick="confirmarVentaInv(${i})" style="width:100%;height:50px;font-size:14px;border-radius:14px">${esPF?'Confirmar desarme':'Confirmar venta'}</button>
    </div>`;
  document.body.appendChild(modal);
  fillDateSelects('vm-d','vm-m',td,tm);
}

function vmToggleParcial(i){
  const checked=document.getElementById('vm-parcial')?.checked;
  const fields=document.getElementById('vm-parcial-fields');
  if(fields)fields.style.display=checked?'block':'none';
  if(!checked){
    document.getElementById('vm-calc-preview')?.style && (document.getElementById('vm-calc-preview').style.display='none');
  }
}

function vmCalcParcial(i){
  const inv=S.inversiones[i];
  if(!inv)return;
  const qtyV=parseFloat(document.getElementById('vm-qty-vendida')?.value)||0;
  const precioV=parseFloat(document.getElementById('vm-precio-venta')?.value)||0;
  const qtyOrig=inv.qty;
  const qtyResto=qtyOrig-qtyV;
  const fmtV=v=>inv.moneda==='USD'?fmtU(v):fmt(v);
  const prev=document.getElementById('vm-calc-preview');
  if(!prev)return;
  if(qtyV<=0||qtyV>qtyOrig){prev.style.display='none';return;}
  prev.style.display='block';
  const totalVendido=qtyV*precioV;
  const totalOrig=inv.total_ars||inv.qty*inv.precio;
  const costoVendido=(qtyV/qtyOrig)*totalOrig;
  const ganancia=precioV>0?totalVendido-costoVendido:0;
  const totalResto=qtyResto*inv.precio; // al precio original
  document.getElementById('vm-preview-vendido').textContent=precioV>0?fmtV(totalVendido):'—';
  document.getElementById('vm-preview-qty-v').textContent=Number(qtyV).toLocaleString('es-AR',{maximumFractionDigits:4})+' nom.';
  document.getElementById('vm-preview-resto').textContent=fmtV(qtyResto*inv.precio);
  document.getElementById('vm-preview-qty-r').textContent=Number(qtyResto).toLocaleString('es-AR',{maximumFractionDigits:4})+' nom.';
  const ganEl=document.getElementById('vm-preview-gan');
  if(precioV>0){
    ganEl.textContent=(ganancia>=0?'+':'')+fmtV(ganancia);
    ganEl.style.color=ganancia>=0?'#3B6D11':'#c85830';
  } else {
    ganEl.textContent='—';ganEl.style.color='#8B6B5A';
  }
}

function confirmarVentaInv(i){
  const inv=S.inversiones[i];
  if(!inv)return;
  const esPF=inv.tipo==='plazo_fijo';
  const d=document.getElementById('vm-d')?.value||String(new Date().getDate()).padStart(2,'0');
  const m=document.getElementById('vm-m')?.value||String(new Date().getMonth()+1).padStart(2,'0');
  const nota=document.getElementById('vm-nota')?.value||'';
  const fechaVenta=`${d}/${m}/${new Date().getFullYear()}`;
  const parcial=!esPF&&(document.getElementById('vm-parcial')?.checked||false);

  if(parcial){
    const qtyV=parseFloat(document.getElementById('vm-qty-vendida')?.value)||0;
    const precioV=parseFloat(document.getElementById('vm-precio-venta')?.value)||0;
    if(qtyV<=0||qtyV>=inv.qty){
      showToast('Ingresá una cantidad válida (menor al total)');return;
    }
    const qtyResto=inv.qty-qtyV;
    const totalOrig=inv.total_ars||inv.qty*inv.precio;
    const totalVendido=precioV>0?qtyV*precioV:(qtyV/inv.qty)*totalOrig;
    const totalResto=qtyResto*inv.precio;
    const tcOrig=inv.tc_compra||0;

    // Crear entrada en historial para la parte vendida
    const invVendida={
      ...inv,
      qty:qtyV,
      total_ars:totalVendido,
      total_usd:tcOrig>0?totalVendido/tcOrig:0,
      vendido:true,
      venta_parcial:false,
      fecha_venta:fechaVenta,
      nota_venta:`Venta parcial${nota?' — '+nota:''}. Precio venta: ${precioV>0?precioV:'-'}`,
      intereses:[],
      desc:inv.desc+' (vendido)',
    };
    S.inversiones.push(invVendida);

    // Actualizar la inversión original con el remanente
    inv.qty=qtyResto;
    inv.total_ars=totalResto;
    inv.total_usd=tcOrig>0?totalResto/tcOrig:0;
    inv.nota=(inv.nota?inv.nota+' | ':'')+`Venta parcial ${fechaVenta}: quedan ${Number(qtyResto).toLocaleString('es-AR',{maximumFractionDigits:4})} nominales`;
    inv.vendido=false;inv.venta_parcial=false;
  } else {
    inv.fecha_venta=fechaVenta;
    inv.nota_venta=nota;
    inv.venta_parcial=false;
    inv.vendido=true;
  }

  document.getElementById('venta-modal')?.remove();
  save();showToast(esPF?'Desarme registrado ✓':parcial?'Venta parcial registrada ✓':'Venta registrada ✓');rInv();
}

// Reactivar inversión vendida (deshacer venta)
function reactivarInv(i){
  const inv=S.inversiones[i];
  if(!inv)return;
  inv.vendido=false;inv.fecha_venta='';inv.nota_venta='';inv.venta_parcial=false;
  save();rInv();
}

function delInv(i){
  showConfirm('¿Eliminar esta inversión y su historial completo?',()=>{
    S.inversiones.splice(i,1);save();rInv();
  });
}

function addPrest(){
  const nombre=document.getElementById('pr-nombre')?.value.trim();
  const monto=parseFloat(document.getElementById('pr-monto')?.value);
  if(!nombre||isNaN(monto)||monto<=0)return;
  const fechaRaw=document.getElementById('pr-fecha')?.value||'';
  const[py,pm,pd2]=fechaRaw?fechaRaw.split('-'):['','',''];
  S.prestamos.push({nombre,monto,moneda:document.getElementById('pr-moneda')?.value,
    fecha:fechaRaw?`${pd2}/${pm}/${py}`:'',
    nota:document.getElementById('pr-nota')?.value.trim()||'',recuperado:0,cobros:[]});
  ['pr-nombre','pr-monto','pr-fecha','pr-nota'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
  save();rInv();
}

function abono(i){
  const v=parseFloat(document.getElementById('ab-'+i)?.value);
  if(isNaN(v)||v<=0)return;
  const f=readDateSelects('abf-d-'+i,'abf-m-'+i);
  S.prestamos[i].recuperado=Math.min(S.prestamos[i].recuperado+v,S.prestamos[i].monto);
  if(!S.prestamos[i].cobros)S.prestamos[i].cobros=[];
  S.prestamos[i].cobros.push({monto:v,fecha:f});
  save();rInv();
}
function delP(i){showConfirm('¿Eliminar este préstamo?',()=>{S.prestamos.splice(i,1);save();rInv();});}

function swInv(tab,btn){
  document.querySelectorAll('#view-inv .ssec').forEach(s=>s.classList.remove('on'));
  document.getElementById('inv-'+tab)?.classList.add('on');
  document.querySelectorAll('#inv-stabs .stab').forEach(b=>b.classList.remove('on'));
  if(btn)btn.classList.add('on');
  if(tab==='agregar'){
    setTimeout(()=>{
      updateInvTipos();updatePlataformaSelect();
      fillDateSelects('inv-fecha-d','inv-fecha-m');
      fillDateSelects('pr-fecha-d','pr-fecha-m');
      // Cerrar panel nueva plataforma si estaba abierto
      const w=document.getElementById('inv-nueva-plat-wrap');
      if(w)w.style.display='none';
    },50);
  }
  if(tab==='progreso'||tab==='activos'){
    setTimeout(()=>{
      // Poblar selects de intereses
      (S.inversiones||[]).filter((inv)=>!inv.vendido||inv.venta_parcial).forEach((inv,_)=>{
        const idx=S.inversiones.indexOf(inv);
        fillDateSelects('int-fd-'+idx,'int-fm-'+idx);
      });
      // Poblar selects de cobros de préstamos
      (S.prestamos||[]).forEach((_,i)=>fillDateSelects('abf-d-'+i,'abf-m-'+i));
    },80);
  }
}


// ── ACCIONES FINANZAS ──
function sUSD(i){if(finCerrado(anioVer)){finAvisoCerrado();return;}S.meses[i].usd_mfa=parseFloat(document.getElementById('uu-'+i)?.value)||0;S.meses[i].tc=parseFloat(document.getElementById('ut-'+i)?.value)||0;S.meses[i].usd_fecha=document.getElementById('uf-'+i)?.value||'';save();rMonth(i);}
function saveNota(i){if(finCerrado(anioVer)){finAvisoCerrado();return;}const v=document.getElementById('nota-'+i)?.value||'';S.meses[i].nota=v;save();const btn=event.target;btn.textContent='✓ Guardado';setTimeout(()=>btn.textContent='Guardar nota',1500);}
function toggleCuotas(i){
  const tp=document.getElementById('tp-'+i)?.value;
  const wrap=document.getElementById('cuotas-wrap-'+i);
  if(wrap)wrap.style.display=tp==='cuota'?'flex':'none';
}
function onCatChange(i){
  const cat=document.getElementById('ct-'+i)?.value;
  const usdqWrap=document.getElementById('usdq-wrap-'+i);
  if(usdqWrap)usdqWrap.style.display=USD_COMPRA_CATS.has(cat)?'block':'none';
  const mnEl=document.getElementById('mn-'+i);
  if(mnEl)mnEl.placeholder=IS_USD_MOV.has(cat)?'Monto USD':'Monto $';
}

function addT(i){if(finCerrado(anioVer)){finAvisoCerrado();return;}
  const cat=document.getElementById('ct-'+i)?.value;
  const monto=parseFloat(document.getElementById('mn-'+i)?.value);
  if(isNaN(monto)||monto<=0)return;
  const desc=document.getElementById('dc-'+i)?.value.trim()||'';
  const mp=document.getElementById('mp-'+i)?.value||'';
  const tp=document.getElementById('tp-'+i)?.value||'unico';
  // Fecha desde selects de día y mes
  const fd=document.getElementById('fd-'+i)?.value||String(new Date().getDate()).padStart(2,'0');
  const fm=document.getElementById('fm-'+i)?.value||String(new Date().getMonth()+1).padStart(2,'0');
  const fecha=`${fd}/${fm}`;
  // Cuotas
  let descFinal=desc;
  if(tp==='cuota'){
    const cc=document.getElementById('cc-'+i)?.value||'1';
    const ct2=document.getElementById('ct2-'+i)?.value||'?';
    descFinal=desc+(desc?' ':'')+'('+cc+'/'+ct2+')';
  }
  const txn={desc:descFinal,monto,cat,fecha,mp,mpLabel:MP[mp]?.l||''};
  if(USD_COMPRA_CATS.has(cat)){
    const usdq=parseFloat(document.getElementById('usdq-'+i)?.value);
    if(!isNaN(usdq)&&usdq>0)txn.montoUsd=usdq;
  }
  S.meses[i].txns.push(txn);
  ['dc-','mn-','cc-','ct2-','usdq-'].forEach(p=>{const e=document.getElementById(p+i);if(e)e.value='';});
  const mpEl=document.getElementById('mp-'+i);if(mpEl)mpEl.value='';
  const tpEl=document.getElementById('tp-'+i);if(tpEl)tpEl.value='unico';
  toggleCuotas(i);
  save();rMonth(i);
}
function delT(i,idx){if(finCerrado(anioVer)){finAvisoCerrado();return;}
  const removed=S.meses[i].txns[idx];
  S.meses[i].txns.splice(idx,1);save();rMonth(i);
  showUndoToast('Movimiento eliminado',()=>{
    S.meses[i].txns.splice(idx,0,removed);save();rMonth(i);
  });
}
function rSearch(){
  const el=document.getElementById('search-results');
  if(!el)return;
  const q=(document.getElementById('search-input')?.value||'').trim().toLowerCase();
  if(!q){el.innerHTML='<p style="font-size:12px;color:var(--lino4);padding:8px 0">Escribí para buscar en todos los meses del año.</p>';return;}
  const results=[];
  S.meses.forEach((mes,mi)=>{
    mes.txns.forEach((t,ti)=>{
      const cv=AC[t.cat]||{l:t.cat,c:'#707070'};
      const hay=(t.desc||'').toLowerCase().includes(q)||cv.l.toLowerCase().includes(q)||String(t.monto).includes(q)||(t.mpLabel||'').toLowerCase().includes(q);
      if(hay)results.push({mi,ti,t,cv});
    });
  });
  if(!results.length){el.innerHTML='<p style="font-size:12px;color:var(--lino4);padding:8px 0">Sin resultados.</p>';return;}
  el.innerHTML=results.map(({mi,ti,t,cv})=>{
    const isIng=IS_ING.has(t.cat)||t.cat==='regalo_usd';
    const amt=IS_USD_MOV.has(t.cat)?fmtU(t.monto):fmt(t.monto);
    return`<div class="txrow"><span class="txdate">${t.fecha||'—'} <span style="opacity:.6">${MS[mi]}</span></span><span class="badge" style="background:${cv.c}28;color:${cv.c};border:1px solid ${cv.c}40">${cv.l}</span><span class="txdesc">${t.desc||''}</span><span class="txamt${isIng?' ing':''}">${isIng?'+':''}${amt}</span><button class="btn-gh" style="font-size:10px;padding:0 10px;height:26px" onclick="goFin('month',${mi})">Ver</button></div>`;
  }).join('');
}
// Busca el último monto cargado en una categoría, mirando hacia atrás desde el mes "antesDe".
function ultimoMontoCat(cat,antesDe){
  for(let k=antesDe-1;k>=0;k--){
    const t=[...(S.meses[k].txns||[])].reverse().find(t=>t.cat===cat);
    if(t)return t.monto;
  }
  return 0;
}
function toggleFijosRapidos(i){
  const el=document.getElementById('fijos-rapidos-'+i);
  if(!el)return;
  if(el.style.display==='none'||!el.style.display){
    el.innerHTML=renderFijosRapidos(i);
    el.style.display='block';
  }else{
    el.style.display='none';
  }
}
// Panel de "fijos rápido": solo ofrece lo que realmente se repite —
// Caja Jubilaciones (débito automático) y cuotas activas — con monto editable,
// en vez de copiar a ciegas todos los gastos fijos del mes anterior (que varían).
function renderFijosRapidos(i){
  const cajaMonto=ultimoMontoCat('caja_jub',i);
  const cuotas=cuotasLoad().map((c,ci)=>({...c,ci})).filter(c=>c.pagadas<c.n);
  let h=`<div class="card" style="background:#FAF7F5;margin-bottom:0">
    <p class="st">Agregar fijos rápido <span class="stl"></span></p>
    <p style="font-size:11px;color:var(--lino4);margin-bottom:10px">Tildá lo que corresponda este mes y ajustá el monto si cambió.</p>
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;padding:8px;background:#fff;border-radius:10px">
      <input type="checkbox" id="fr-caja-${i}" ${cajaMonto?'checked':''}/>
      <span style="flex:1;font-size:13px">Caja Jubilaciones</span>
      <input type="number" class="fi fn" id="fr-caja-monto-${i}" value="${cajaMonto||''}" placeholder="Monto" style="width:110px;height:34px"/>
    </div>`;
  cuotas.forEach(c=>{
    h+=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;padding:8px;background:#fff;border-radius:10px">
      <input type="checkbox" class="fr-cuota" data-ci="${c.ci}" checked/>
      <span style="flex:1;font-size:13px">${c.desc} (${c.pagadas+1}/${c.n})</span>
      <input type="number" class="fi fn fr-cuota-monto" value="${c.monto}" style="width:110px;height:34px"/>
    </div>`;
  });
  if(!cajaMonto&&!cuotas.length){
    h+=`<p style="font-size:12px;color:var(--lino4)">No encontré Caja Jubilaciones en meses anteriores ni cuotas activas.</p>`;
  }
  h+=`<button class="btn-p" style="width:100%;margin-top:4px" onclick="agregarFijosRapidos(${i})">+ Agregar seleccionados</button>
  </div>`;
  return h;
}
function agregarFijosRapidos(i){if(finCerrado(anioVer)){finAvisoCerrado();return;}
  const cont=document.getElementById('fijos-rapidos-'+i);
  if(!cont)return;
  const mesNum=String(i+1).padStart(2,'0');
  const hoy=String(new Date().getDate()).padStart(2,'0');
  let n=0;
  const cajaChk=document.getElementById('fr-caja-'+i);
  if(cajaChk&&cajaChk.checked){
    const monto=parseFloat(document.getElementById('fr-caja-monto-'+i)?.value);
    if(!isNaN(monto)&&monto>0){
      S.meses[i].txns.push({fecha:`${hoy}/${mesNum}`,monto,cat:'caja_jub',desc:'Caja Jubilaciones'});
      n++;
    }
  }
  const cuotas=cuotasLoad();
  let cuotasChanged=false;
  cont.querySelectorAll('.fr-cuota').forEach(chk=>{
    if(!chk.checked)return;
    const ci=parseInt(chk.dataset.ci);
    const c=cuotas[ci];
    if(!c)return;
    const montoInp=chk.closest('div').querySelector('.fr-cuota-monto');
    const monto=parseFloat(montoInp?.value);
    if(isNaN(monto)||monto<=0)return;
    S.meses[i].txns.push({fecha:`${hoy}/${mesNum}`,monto,cat:'personales',desc:c.desc+' ('+(c.pagadas+1)+'/'+c.n+')'});
    c.pagadas=Math.min(c.pagadas+1,c.n);
    cuotasChanged=true;
    n++;
  });
  if(cuotasChanged)cuotasSave(cuotas);
  save();rMonth(i);
  cont.style.display='none';
  showToast(n?`✓ ${n} movimiento(s) agregado(s)`:'No se agregó nada');
}
function sMeta(i){const v=parseInt(document.getElementById('me-'+i)?.value);if(!isNaN(v)&&v>0&&v<100){S.meta=v;save();rMonth(i);}}
function cerrar(i){if(finCerrado(anioVer)){finAvisoCerrado();return;}S.meses[i].cerrado=!S.meses[i].cerrado;save();renderAll();}
// checkNuevaPlataf eliminada — ver addPlataformaInline()

function addPrest(){
  const nombre=document.getElementById('pr-nombre')?.value.trim();
  const monto=parseFloat(document.getElementById('pr-monto')?.value);
  if(!nombre||isNaN(monto)||monto<=0)return;
  const fecha=readDateSelects('pr-fecha-d','pr-fecha-m');
  S.prestamos.push({nombre,monto,moneda:document.getElementById('pr-moneda')?.value,
    fecha,nota:document.getElementById('pr-nota')?.value.trim()||'',recuperado:0,cobros:[]});
  ['pr-nombre','pr-monto','pr-nota'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
  save();rInv();
}
function delP(i){showConfirm('¿Eliminar este préstamo?',()=>{S.prestamos.splice(i,1);save();rInv();});}

// ── PDF ──
// Genera 2-4 frases de análisis automático del mes para el PDF de Finanzas.
function analisisFinanzasPDF(i){
  const m=calcM(i);
  const finPct=pct(m.aho,m.ing);
  const insights=[];
  if(i>0){
    const ctNow=cT(i),ctPrev=cT(i-1);
    let subKey=null,subDiff=0,bajKey=null,bajDiff=0;
    Object.keys({...ctNow,...ctPrev}).forEach(k=>{
      const prevV=ctPrev[k]||0,curV=ctNow[k]||0;
      if(prevV>5000&&curV>prevV){const d=Math.round((curV-prevV)/prevV*100);if(d>subDiff){subDiff=d;subKey=k;}}
      if(prevV>5000&&curV<prevV){const d=Math.round((prevV-curV)/prevV*100);if(d>bajDiff){bajDiff=d;bajKey=k;}}
    });
    if(subKey&&subDiff>=20){const cv=AC[subKey]||{l:subKey};insights.push(`📈 Gastaste <strong>${subDiff}% más</strong> en <strong>${cv.l}</strong> que en ${MESES[i-1]}.`);}
    if(bajKey&&bajDiff>=20){const cv=AC[bajKey]||{l:bajKey};insights.push(`📉 Gastaste <strong>${bajDiff}% menos</strong> en <strong>${cv.l}</strong> que en ${MESES[i-1]}.`);}
    const mPrev=calcM(i-1);
    if(mPrev.gas>0){
      const dGas=Math.round((m.gas-mPrev.gas)/mPrev.gas*100);
      if(Math.abs(dGas)>=10)insights.push(`${dGas>0?'⬆️':'⬇️'} El gasto total ${dGas>0?'subió':'bajó'} <strong>${Math.abs(dGas)}%</strong> respecto a ${MESES[i-1]}.`);
    }
  }
  if(m.ing>0){
    if(finPct>=S.meta)insights.push(`💰 Ahorraste el <strong>${finPct}%</strong> de tus ingresos — superás tu meta del ${S.meta}%.`);
    else insights.push(`⚠️ Ahorraste el <strong>${finPct}%</strong> de tus ingresos — por debajo de tu meta del ${S.meta}%.`);
  }
  if(m.usdComprado>0)insights.push(`💵 Compraste <strong>${fmtU(m.usdComprado)}</strong> este mes.`);
  if(!insights.length)insights.push('Sin datos suficientes todavía para un análisis comparativo este mes.');
  return insights.slice(0,4);
}
function exportPDF(){
  if(aSection!=='fin'||aV!=='month')return;
  const i=aM;
  const mes=MESES[i];
  const anio=new Date().getFullYear();
  const m=calcM(i);
  const finPct=pct(m.aho,m.ing);
  const ct=cT(i);
  const top5=S.meses[i].txns.filter(t=>!IS_ING.has(t.cat)&&!IS_AHO.has(t.cat)).sort((a,b)=>b.monto-a.monto).slice(0,8);
  const gruposHtml=Object.entries(GRUPOS).filter(([gk])=>gk!=='ingresos'&&gk!=='ahorros').map(([gk,gv])=>{
    const items=Object.entries(gv.cats).map(([ck,cv])=>({l:cv.l,v:ct[ck]||0})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
    if(!items.length)return'';
    const total=items.reduce((a,x)=>a+x.v,0);
    return`<div class="section"><div class="section-title">${gv.label}</div>${items.map(x=>`<div class="item"><span style="flex:1">${x.l}</span><span class="tag">${fmt(x.v)}</span><div class="bar-wrap" style="width:70px;margin-left:8px"><div class="bar" style="width:${pct(x.v,total)}%;background:#C9667A"></div></div></div>`).join('')}<div class="item" style="font-weight:700;border-bottom:none"><span style="flex:1">Total ${gv.label}</span><span>${fmt(total)}</span></div></div>`;
  }).join('');

  // Medios de pago del mes
  const mpTotales={};
  S.meses[i].txns.filter(t=>!IS_ING.has(t.cat)&&!IS_AHO.has(t.cat)).forEach(t=>{
    const mp=t.mp||'otro';
    mpTotales[mp]=(mpTotales[mp]||0)+t.monto;
  });
  const mpEntries=Object.entries(mpTotales).sort(([,a],[,b])=>b-a);
  const mpTotal=mpEntries.reduce((a,[,v])=>a+v,0);
  const mpHtml=mpEntries.length?`<div class="section"><div class="section-title">Medios de pago</div>${mpEntries.map(([mp,v])=>{const label=MP[mp]?.l||'Sin método';return`<div class="item"><span style="flex:1">${label}</span><span class="tag">${fmt(v)}</span><div class="bar-wrap" style="width:70px;margin-left:8px"><div class="bar" style="width:${mpTotal>0?Math.round(v/mpTotal*100):0}%;background:${MP[mp]?.c||'#B09890'}"></div></div></div>`;}).join('')}</div>`:'';

  // USD MFA (sueldo en dólares)
  const usdMfa=S.meses[i].usd_mfa||0;
  const tc=S.meses[i].tc||0;
  const usdHtml=usdMfa?`<div class="section"><div class="section-title">Sueldo USD MFA</div><div class="grid">
    <div class="kpi"><div class="lbl">Monto USD</div><div class="val">${fmtU(usdMfa)}</div></div>
    <div class="kpi"><div class="lbl">Tipo de cambio</div><div class="val">${tc?fmt(tc):'—'}</div></div>
    <div class="kpi"><div class="lbl">Equivalente ARS</div><div class="val">${tc?fmt(usdMfa*tc):'—'}</div></div>
  </div></div>`:'';

  // USD comprado en el mes (ahorro en dólares)
  const usdCompradoHtml=m.usdComprado>0?`<div class="section"><div class="section-title">Ahorro en USD</div><div class="grid"><div class="kpi"><div class="lbl">USD comprados este mes</div><div class="val">${fmtU(m.usdComprado)}</div></div></div></div>`:'';

  // Análisis automático
  const analisis=analisisFinanzasPDF(i);
  const analisisHtml=`<div class="section"><div class="section-title">Análisis del mes</div>${analisis.map(a=>`<div class="item" style="border-bottom:none">${a}</div>`).join('')}</div>`;

  // Comparación vs mes anterior
  const compHtml=i>0?(()=>{
    const mPrev=calcM(i-1);
    const dIng=mPrev.ing>0?Math.round((m.ing-mPrev.ing)/mPrev.ing*100):null;
    const dGas=mPrev.gas>0?Math.round((m.gas-mPrev.gas)/mPrev.gas*100):null;
    return`<div class="section"><div class="section-title">Vs. ${MESES[i-1]}</div><div class="grid">
      <div class="kpi"><div class="lbl">Ingresos</div><div class="val" style="color:${dIng===null?'#8B6B5A':dIng>=0?'#3B6D11':'#c85830'}">${dIng===null?'—':(dIng>0?'+':'')+dIng+'%'}</div></div>
      <div class="kpi"><div class="lbl">Gastos</div><div class="val" style="color:${dGas===null?'#8B6B5A':dGas<=0?'#3B6D11':'#c85830'}">${dGas===null?'—':(dGas>0?'+':'')+dGas+'%'}</div></div>
      <div class="kpi"><div class="lbl">Ahorro anterior</div><div class="val">${pct(mPrev.aho,mPrev.ing)}%</div></div>
    </div></div>`;
  })():'';

  const html=`<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"/>
<style>
  body{font-family:'Helvetica Neue',Arial,sans-serif;color:#1A0F0A;margin:0;padding:0;background:#fff}
  .page{max-width:800px;margin:0 auto;padding:40px 40px 60px}
  h1{font-size:28px;color:#C9667A;margin-bottom:4px}
  .sub{font-size:14px;color:#8B6B5A;margin-bottom:32px}
  .section{margin-bottom:24px;break-inside:avoid}
  .section-title{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#8B6B5A;border-bottom:2px solid #F7DCE1;padding-bottom:6px;margin-bottom:14px}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:0}
  .kpi{background:#FAF8F2;border:1.5px solid rgba(201,102,122,0.12);border-radius:12px;padding:14px;text-align:center}
  .kpi .val{font-size:24px;font-weight:700;color:#C9667A;margin:4px 0}
  .kpi .lbl{font-size:10px;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em}
  .item{padding:8px 0;border-bottom:1px solid rgba(201,102,122,0.08);font-size:13px;display:flex;align-items:center;gap:8px}
  .tag{font-size:10px;padding:2px 8px;border-radius:20px;font-weight:700;background:#F7DCE1;color:#C9667A}
  .bar-wrap{background:#F2EDE8;border-radius:4px;height:6px;overflow:hidden}
  .bar{height:6px;border-radius:4px}
  @media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style>
</head><body><div class="page">
  <h1>Finanzas &mdash; ${mes} ${anio}</h1>
  <div class="sub">Hub personal de Euge &middot; Generado el ${new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div>
  <div class="section">
    <div class="grid">
      <div class="kpi"><div class="lbl">Ingresos</div><div class="val">${fmt(m.ing)}</div></div>
      <div class="kpi"><div class="lbl">Gastos</div><div class="val">${fmt(m.gas)}</div></div>
      <div class="kpi"><div class="lbl">Ahorro</div><div class="val" style="color:${finPct>=S.meta?'#3B6D11':'#c85830'}">${finPct}%</div></div>
    </div>
  </div>
  ${analisisHtml}
  ${compHtml}
  <div class="section">
    <div class="section-title">Top gastos del mes</div>
    ${top5.map(t=>{const cv=AC[t.cat]||{l:t.cat};return`<div class="item"><span style="flex:1">${t.desc||cv.l}</span><span class="tag">${fmt(t.monto)}</span></div>`;}).join('')||'<p style="font-size:12px;color:#B09890">Sin gastos.</p>'}
  </div>
  ${gruposHtml}
  ${mpHtml}
  ${usdHtml}
  ${usdCompradoHtml}
  <div style="text-align:center;font-size:11px;color:#B09890;margin-top:40px;padding-top:16px;border-top:1px solid #F2EDE8">Mi agenda &middot; ${mes} ${anio}</div>
</div></body></html>`;

  const w=window.open('','_blank');
  if(w){w.document.write(html);w.document.close();setTimeout(()=>w.print(),500);}
  else showToast('Activá los popups para exportar el PDF');
}

// ═══════════════════════════════════════════════════════
//  MEDIDAS CORPORALES
// ═══════════════════════════════════════════════════════
function medLoad(){try{return JSON.parse(localStorage.getItem('hub_medidas')||'[]');}catch(e){return[];}}
function medSave(d){try{localStorage.setItem('hub_medidas',JSON.stringify(d));markUpdated('hub_medidas');sbSchedulePush();}catch(e){}}
// [{fecha:'YYYY-MM-DD', peso, cintura, cadera, muslo_i, muslo_d, brazo_i, brazo_d, nota}]

function rGymMedidas(){
  const medidas=medLoad();
  const last=medidas[medidas.length-1]||{};
  const first=medidas[0]||{};
  function diff(campo){
    if(!last[campo]||!first[campo]||medidas.length<2)return'';
    const d=(parseFloat(last[campo])-parseFloat(first[campo])).toFixed(1);
    const col=parseFloat(d)<0?'#3B6D11':'#c85830';
    return`<span style="color:${col};font-size:11px;font-weight:600">${parseFloat(d)>0?'+':''}${d}</span>`;
  }
  const campos=[
    {k:'peso',l:'Peso',u:'kg'},
    {k:'cintura',l:'Cintura',u:'cm'},
    {k:'cadera',l:'Cadera',u:'cm'},
    {k:'muslo',l:'Muslo',u:'cm'},
    {k:'brazo',l:'Brazo',u:'cm'},
  ];
  const histRows=medidas.slice().reverse().slice(0,12).map(m=>`
    <tr style="border-bottom:1px solid rgba(201,102,122,0.1)">
      <td style="padding:8px 10px;font-size:11px;color:#8B6B5A">${dateLabel(m.fecha)}</td>
      ${campos.map(c=>`<td style="padding:8px 10px;font-size:12px;font-weight:600;color:#1A0F0A;text-align:center">${m[c.k]||'—'}</td>`).join('')}
      <td style="padding:8px 10px;font-size:11px;color:#8B6B5A;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.nota||''}</td>
    </tr>`).join('');

  document.getElementById('gym-medidas').innerHTML=`
    ${medidas.length>=2?`<div class="g4" style="margin-bottom:16px">
      ${campos.map(c=>`<div class="met gg">
        <div class="lbl">${c.l}</div>
        <div class="val">${last[c.k]||'—'} <span style="font-size:13px;color:#B09890">${c.u}</span></div>
        <div class="sub">Desde inicio: ${diff(c.k)||'sin datos'}</div>
        <div class="met-bar"></div>
      </div>`).join('')}
    </div>`:''}
    <div class="card">
      <p class="st">Registrar medidas <span class="stl"></span></p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:12px">
        ${campos.map(c=>`<div>
          <div style="font-size:10px;color:#8B6B5A;font-weight:600;text-transform:uppercase;letter-spacing:.07em;margin-bottom:4px">${c.l} (${c.u})</div>
          <input class="fi" type="number" id="med-${c.k}" placeholder="${last[c.k]||'0'}" step="0.1" min="0" style="width:100%"/>
        </div>`).join('')}
      </div>
      <div style="margin-bottom:10px">
        <div style="font-size:10px;color:#8B6B5A;font-weight:600;text-transform:uppercase;letter-spacing:.07em;margin-bottom:4px">Nota (opcional)</div>
        <input class="fi" type="text" id="med-nota" placeholder="Cómo me siento, contexto..." style="width:100%"/>
      </div>
      <button class="btn-p" onclick="saveMedida()">Guardar medidas de hoy</button>
    </div>
    ${medidas.length>0?`<div class="card">
      <p class="st">Historial <span class="stl"></span></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:12px">
          <thead><tr style="border-bottom:1.5px solid rgba(201,102,122,0.2)">
            <th style="padding:6px 10px;text-align:left;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Fecha</th>
            ${campos.map(c=>`<th style="padding:6px 10px;text-align:center;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">${c.l}</th>`).join('')}
            <th style="padding:6px 10px;text-align:left;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Nota</th>
          </tr></thead>
          <tbody>${histRows}</tbody>
        </table>
      </div>
    </div>`:'<div class="card"><p style="font-size:13px;color:#B09890;text-align:center;padding:20px 0">Todavía no hay medidas registradas.<br><span style="font-size:12px">Empezá hoy para ver tu progreso 📏</span></p></div>'}`;
}

function saveMedida(){
  const campos=['peso','cintura','cadera','muslo','brazo'];
  const entry={fecha:todayStr()};
  campos.forEach(k=>{const v=document.getElementById('med-'+k)?.value;if(v)entry[k]=parseFloat(v);});
  entry.nota=document.getElementById('med-nota')?.value||'';
  if(!Object.keys(entry).some(k=>k!=='fecha'&&k!=='nota'))return;
  const medidas=medLoad();
  const hoyIdx=medidas.findIndex(m=>m.fecha===entry.fecha);
  if(hoyIdx>=0)medidas[hoyIdx]={...medidas[hoyIdx],...entry};
  else medidas.push(entry);
  medSave(medidas);
  showToast('📏 Medidas guardadas');
  rGymMedidas();
}

// ═══════════════════════════════════════════════════════
//  NUTRICIÓN
// ═══════════════════════════════════════════════════════
function nutLoad(){try{return JSON.parse(localStorage.getItem('hub_nut')||'{}');}catch(e){return{};}}
function nutSave(d){try{localStorage.setItem('hub_nut',JSON.stringify(d));markUpdated('hub_nut');sbSchedulePush();}catch(e){}}
// {YYYY-MM-DD: [{nombre, cal, prot, carbs, grasas, cantidad, emoji}]}

const ALIMENTOS_DB=[
  // ── PROTEÍNAS (por porción real de plato) ──
  {nombre:'Pechuga de pollo',emoji:'🍗',cal:248,prot:47,carbs:0,grasas:5.4,u:'1 pechuga mediana (150g)'},
  {nombre:'Pechuga de pollo chica',emoji:'🍗',cal:165,prot:31,carbs:0,grasas:3.6,u:'1 porción chica (100g)'},
  {nombre:'Huevo entero',emoji:'🥚',cal:78,prot:6,carbs:0.6,grasas:5,u:'1 unidad'},
  {nombre:'Atún en lata',emoji:'🐟',cal:116,prot:25,carbs:0,grasas:1,u:'1 lata entera (100g escurrido)'},
  {nombre:'Carne vacuna magra',emoji:'🥩',cal:300,prot:39,carbs:0,grasas:15,u:'1 bife mediano (150g)'},
  {nombre:'Queso cottage',emoji:'🧀',cal:98,prot:11,carbs:3,grasas:4,u:'1 pote / 4 cdas (100g)'},
  {nombre:'Yogur griego natural',emoji:'🥛',cal:118,prot:20,carbs:8,grasas:0.8,u:'1 pote (200g)'},
  {nombre:'Whey protein',emoji:'💪',cal:120,prot:24,carbs:3,grasas:1.5,u:'1 scoop (30g)'},
  {nombre:'Milanesa de pollo',emoji:'🍖',cal:345,prot:33,carbs:18,grasas:15,u:'1 milanesa mediana (150g)'},
  {nombre:'Empanada al horno',emoji:'🥟',cal:250,prot:9,carbs:28,grasas:11,u:'1 unidad (90g)'},

  // ── CARBOHIDRATOS (por porción servida) ──
  {nombre:'Arroz cocido',emoji:'🍚',cal:195,prot:4,carbs:42,grasas:0.5,u:'1 plato / taza (150g cocido)'},
  {nombre:'Avena cruda',emoji:'🌾',cal:148,prot:6.5,carbs:25,grasas:2.7,u:'4 cdas / ½ taza (38g)'},
  {nombre:'Papa cocida entera',emoji:'🥔',cal:87,prot:1.9,carbs:20,grasas:0.1,u:'1 mediana (130g)'},
  {nombre:'Batata cocida',emoji:'🍠',cal:90,prot:2,carbs:21,grasas:0.1,u:'1 mediana (130g)'},
  {nombre:'Pan integral',emoji:'🍞',cal:70,prot:3,carbs:12,grasas:1,u:'1 feta / rebanada (28g)'},
  {nombre:'Tostada pan integral',emoji:'🍞',cal:70,prot:3,carbs:12,grasas:1,u:'1 feta tostada'},
  {nombre:'Pasta cocida',emoji:'🍝',cal:262,prot:10,carbs:50,grasas:2,u:'1 plato (200g cocida)'},
  {nombre:'Granola sin azúcar',emoji:'🌾',cal:152,prot:4,carbs:23,grasas:5.6,u:'½ taza / 4 cdas (40g)'},

  // ── FRUTAS ──
  {nombre:'Banana',emoji:'🍌',cal:89,prot:1.1,carbs:23,grasas:0.3,u:'1 mediana (120g)'},
  {nombre:'Manzana',emoji:'🍎',cal:78,prot:0.4,carbs:21,grasas:0.3,u:'1 mediana (150g)'},
  {nombre:'Frutas variadas',emoji:'🍓',cal:60,prot:0.8,carbs:15,grasas:0.3,u:'1 taza / puñado (100g)'},

  // ── GRASAS (por cucharada / porción real) ──
  {nombre:'Aceite de oliva',emoji:'🫒',cal:119,prot:0,carbs:0,grasas:13.5,u:'1 cucharada (13ml)'},
  {nombre:'Aceite de girasol',emoji:'🌻',cal:119,prot:0,carbs:0,grasas:13.5,u:'1 cucharada (13ml)'},
  {nombre:'Manteca',emoji:'🧈',cal:102,prot:0.1,carbs:0,grasas:11.5,u:'1 cucharada (14g)'},
  {nombre:'Palta',emoji:'🥑',cal:160,prot:2,carbs:9,grasas:15,u:'½ palta mediana (100g)'},
  {nombre:'Almendras',emoji:'🥜',cal:164,prot:6,carbs:6,grasas:14,u:'1 puñado / 20 unidades (28g)'},
  {nombre:'Maní / crema de maní',emoji:'🥜',cal:94,prot:4,carbs:3,grasas:8,u:'1 cucharada colmada (16g)'},

  // ── VERDURAS (por porción de plato) ──
  {nombre:'Ensalada de hojas',emoji:'🥗',cal:15,prot:1,carbs:2,grasas:0.2,u:'1 plato grande (100g)'},
  {nombre:'Tomate',emoji:'🍅',cal:18,prot:0.9,carbs:3.9,grasas:0.2,u:'1 tomate mediano (100g)'},
  {nombre:'Tomate cherry',emoji:'🍅',cal:18,prot:0.9,carbs:3.9,grasas:0.2,u:'10 unidades (100g)'},
  {nombre:'Brócoli',emoji:'🥦',cal:51,prot:4.2,carbs:10.5,grasas:0.6,u:'1 taza / porción (150g)'},
  {nombre:'Zanahoria',emoji:'🥕',cal:41,prot:0.9,carbs:10,grasas:0.2,u:'1 zanahoria mediana (100g)'},
  {nombre:'Remolacha cocida',emoji:'🫒',cal:44,prot:1.7,carbs:10,grasas:0.2,u:'1 remolacha mediana (100g)'},
  {nombre:'Tarta de verdura',emoji:'🥧',cal:270,prot:10.5,carbs:27,grasas:13.5,u:'1 porción (150g)'},
  {nombre:'Sopa de verduras',emoji:'🍵',cal:45,prot:2,carbs:8,grasas:0.5,u:'1 plato (300ml)'},

  // ── LÁCTEOS (por porción real) ──
  {nombre:'Leche entera',emoji:'🥛',cal:122,prot:6.4,carbs:9.6,grasas:6.6,u:'1 vaso (200ml)'},
  {nombre:'Leche descremada',emoji:'🥛',cal:68,prot:6.8,carbs:9.8,grasas:0.4,u:'1 vaso (200ml)'},
  {nombre:'Queso port salut',emoji:'🧀',cal:90,prot:6.6,carbs:0,grasas:7.2,u:'1 feta (30g)'},
  {nombre:'Queso untable light La Serenísima',emoji:'🧀',cal:45,prot:4,carbs:1.5,grasas:2.5,u:'1 cucharada (15g)'},
  {nombre:'Queso descremado La Serenísima',emoji:'🧀',cal:58,prot:6.6,carbs:0.6,grasas:3.3,u:'1 feta (30g)'},
  {nombre:'Yogur La Serenísima sin endulzar',emoji:'🥛',cal:55,prot:5,carbs:7,grasas:0.2,u:'1 pote (200g)'},
  {nombre:'Queso cottage',emoji:'🧀',cal:98,prot:11,carbs:3,grasas:4,u:'4 cdas / ½ pote (100g)'},

  // ── PASTAS ──
  {nombre:'Pasta con salsa de tomate',emoji:'🍝',cal:310,prot:10,carbs:52,grasas:6,u:'1 plato (200g pasta + salsa)'},
  {nombre:'Pasta con fileto envasado',emoji:'🍝',cal:350,prot:12,carbs:60,grasas:7,u:'1 plato (200g pasta + 60g salsa)'},
  {nombre:'Salsa fileto / tomate (Ángel / Natura)',emoji:'🍅',cal:25,prot:1.2,carbs:4.8,grasas:0.3,u:'1 cucharada grande / 60g'},
  {nombre:'Salsa bolognesa casera',emoji:'🥩',cal:140,prot:10,carbs:8,grasas:8,u:'1 cucharón / 100g'},
  {nombre:'Salsa crema',emoji:'🥛',cal:90,prot:1.5,carbs:2,grasas:8.5,u:'2 cucharadas / 50g'},
  {nombre:'Queso rallado (parmesano / sardo)',emoji:'🧀',cal:110,prot:7,carbs:1,grasas:9,u:'2 cdas colmadas (30g)'},
  {nombre:'Queso mozzarella en hebras',emoji:'🧀',cal:80,prot:6,carbs:1,grasas:6,u:'1 puñado (30g)'},

  // ── PAPAS FRITAS ──
  {nombre:'Papas fritas caseras',emoji:'🍟',cal:312,prot:4,carbs:40,grasas:15,u:'1 porción mediana (150g)'},
  {nombre:'Papas fritas de bolsa (1 puñado)',emoji:'🍟',cal:188,prot:2.5,carbs:18.5,grasas:11.5,u:'1 puñado / 35g'},

  // ── BEBIDAS (por taza / vaso) ──
  {nombre:'Café negro solo',emoji:'☕',cal:2,prot:0.3,carbs:0,grasas:0,u:'1 taza (200ml)'},
  {nombre:'Café con leche descremada',emoji:'☕',cal:50,prot:3.5,carbs:5,grasas:0.5,u:'1 taza (200ml)'},
  {nombre:'Leche proteica + cacao amargo',emoji:'🥛',cal:180,prot:22,carbs:12,grasas:4,u:'1 vaso (300ml)'},
  {nombre:'Mate solo',emoji:'🧉',cal:4,prot:0.3,carbs:0.5,grasas:0,u:'1 cebada'},
  {nombre:'Cacao amargo en polvo',emoji:'🍫',cal:12,prot:0.8,carbs:1.5,grasas:0.5,u:'1 cucharada (5g)'},

  // ── SNACKS ──
  {nombre:'Chocolate amargo El Colonial (1 cuadradito)',emoji:'🍫',cal:43,prot:0.5,carbs:3,grasas:3.4,u:'1 cuadradito (8g)'},
  {nombre:'Chocolate amargo El Colonial (4 cuadrados)',emoji:'🍫',cal:173,prot:2,carbs:12,grasas:13.4,u:'4 cuadraditos (32g)'},
  {nombre:'Galletita Cerealitas',emoji:'🍪',cal:26,prot:0.7,carbs:5.4,grasas:0.9,u:'1 galletita (8g)'},
  {nombre:'Alfajor de maicena',emoji:'🍪',cal:280,prot:3,carbs:42,grasas:11,u:'1 unidad (70g)'},
  {nombre:'Alfajor triple chocolate',emoji:'🍫',cal:420,prot:5,carbs:58,grasas:19,u:'1 unidad (100g)'},
  {nombre:'Dulce de leche',emoji:'🍯',cal:62,prot:1.4,carbs:11,grasas:1.4,u:'1 cucharada (20g)'},
  {nombre:'Maní tostado salado',emoji:'🥜',cal:166,prot:7,carbs:6,grasas:14,u:'1 puñado (30g)'},

  // ── POSTRES Y TORTAS (por porción) ──
  {nombre:'Torta de chocolate',emoji:'🎂',cal:370,prot:5,carbs:52,grasas:17,u:'1 porción mediana (100g)'},
  {nombre:'Torta de vainilla',emoji:'🎂',cal:340,prot:5,carbs:50,grasas:14,u:'1 porción mediana (100g)'},
  {nombre:'Torta de zanahoria',emoji:'🎂',cal:380,prot:4,carbs:54,grasas:17,u:'1 porción mediana (100g)'},
  {nombre:'Cheesecake',emoji:'🍰',cal:320,prot:6,carbs:28,grasas:21,u:'1 porción (100g)'},
  {nombre:'Facturas / medialunas',emoji:'🥐',cal:320,prot:6,carbs:38,grasas:16,u:'1 unidad grande (80g)'},
  {nombre:'Budín / muffin casero',emoji:'🧁',cal:350,prot:5,carbs:50,grasas:15,u:'1 unidad (90g)'},
  {nombre:'Brownie casero',emoji:'🟫',cal:430,prot:5,carbs:55,grasas:22,u:'1 cuadrado (100g)'},
  {nombre:'Flan casero con dulce de leche',emoji:'🍮',cal:220,prot:6,carbs:34,grasas:7,u:'1 porción (150g)'},
  {nombre:'Flan casero solo',emoji:'🍮',cal:130,prot:6,carbs:18,grasas:4,u:'1 porción (150g)'},
  {nombre:'Arroz con leche',emoji:'🍚',cal:150,prot:4,carbs:26,grasas:3.5,u:'1 taza (200g)'},
  {nombre:'Helado crema',emoji:'🍦',cal:210,prot:3.5,carbs:26,grasas:11,u:'1 bocha / porción (100g)'},
  {nombre:'Helado agua / palito',emoji:'🍧',cal:80,prot:0,carbs:20,grasas:0,u:'1 unidad (80ml)'},
  {nombre:'Mousse de chocolate',emoji:'🍫',cal:250,prot:5,carbs:28,grasas:14,u:'1 porción (120g)'},
  {nombre:'Postre Serenísima / Danette',emoji:'🍮',cal:140,prot:4,carbs:22,grasas:4,u:'1 pote (100g)'},
  {nombre:'Fruta con crema / chantilly',emoji:'🍓',cal:170,prot:1,carbs:18,grasas:11,u:'1 porción (150g)'},

  // ── PACKS ──
  {nombre:'🌅 PACK Desayuno clásico',emoji:'🌅',cal:286,prot:21,carbs:17,grasas:14,u:'2 huevos + 1 tostada + 1 cda queso untable light',isPack:true},
  {nombre:'🥗 PACK Almuerzo proteico',emoji:'🥗',cal:310,prot:42,carbs:12,grasas:9,u:'150g pechuga + ensalada (tomate, remolacha, huevo)',isPack:true},
  {nombre:'🍠 PACK Almuerzo con batata',emoji:'🍠',cal:400,prot:43,carbs:33,grasas:9,u:'150g pechuga + ensalada + 130g batata',isPack:true},
  {nombre:'🥔 PACK Almuerzo con papa',emoji:'🥔',cal:397,prot:43,carbs:32,grasas:9,u:'150g pechuga + ensalada + 130g papa',isPack:true},
];

let nutBusqueda='';
let nutDiaActual=todayStr();

// ═══════════════════════════════════════════════════════
//  TURNOS MÉDICOS (dentro de Salud)
// ═══════════════════════════════════════════════════════
function turnosLoad(){try{return JSON.parse(localStorage.getItem('hub_turnos')||'[]');}catch(e){return[];}}
function turnosSave(d){try{localStorage.setItem('hub_turnos',JSON.stringify(d));markUpdated('hub_turnos');sbSchedulePush();}catch(e){}}
// Genera un .ics para un evento puntual (no recurrente) en una fecha y hora específicas.
function generarICSFecha(titulo,fechaISO,hora,notas){
  const[y,m,d]=fechaISO.split('-');
  const[hh,mm]=(hora||'09:00').split(':');
  const dtstart=`${y}${m}${d}T${hh}${mm}00`;
  const uid=Date.now()+'@hubeuge';
  return[
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//HubEuge//Turnos//ES',
    'BEGIN:VEVENT',`UID:${uid}`,`DTSTART:${dtstart}`,
    `SUMMARY:${titulo}`,notas?`DESCRIPTION:${notas.replace(/\n/g,'\\n')}`:'',
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Recordatorio','TRIGGER:-PT1H','END:VALARM',
    'END:VEVENT','END:VCALENDAR'
  ].filter(Boolean).join('\r\n');
}
function descargarICSFecha(titulo,fechaISO,hora,notas){
  if(!fechaISO){showToast('Elegí una fecha primero');return;}
  const blob=new Blob([generarICSFecha(titulo,fechaISO,hora,notas)],{type:'text/calendar'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download=titulo.replace(/[^a-z0-9]+/gi,'_')+'.ics';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function addTurno(){
  const fecha=document.getElementById('turno-fecha')?.value;
  const hora=document.getElementById('turno-hora')?.value;
  const especialista=document.getElementById('turno-especialista')?.value.trim();
  const lugar=document.getElementById('turno-lugar')?.value.trim();
  const nota=document.getElementById('turno-nota')?.value.trim();
  if(!fecha||!especialista)return;
  const turnos=turnosLoad();
  turnos.push({fecha,hora,especialista,lugar,nota});
  turnosSave(turnos);
  renderTurnosSection();
}
function delTurno(idx){
  const turnos=turnosLoad();
  const removed=turnos[idx];
  turnos.splice(idx,1);
  turnosSave(turnos);
  renderTurnosSection();
  showUndoToast('Turno eliminado',()=>{
    const t2=turnosLoad();
    t2.splice(idx,0,removed);
    turnosSave(t2);
    renderTurnosSection();
  });
}
function renderTurnos(){
  const turnos=turnosLoad()
    .map((t,i)=>({...t,_i:i}))
    .sort((a,b)=>(a.fecha+((a.hora)||'00:00')).localeCompare(b.fecha+(b.hora||'00:00')));
  const hoy=todayStr();
  const proximos=turnos.filter(t=>t.fecha>=hoy);
  const pasados=turnos.filter(t=>t.fecha<hoy);

  const card=t=>{
    const[y,m,d]=t.fecha.split('-');
    const label=`${d}/${m}/${y}`;
    return`<div class="card" style="margin-bottom:10px;padding:14px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
        <div>
          <div style="font-weight:700;font-size:14px;color:#1A0F0A">${t.especialista}</div>
          <div style="font-size:12px;color:#8B6B5A;margin-top:2px">📅 ${label}${t.hora?' · 🕐 '+t.hora:''}</div>
          ${t.lugar?`<div style="font-size:12px;color:#8B6B5A;margin-top:2px">📍 ${t.lugar}</div>`:''}
          ${t.nota?`<div style="font-size:12px;color:#B09890;margin-top:4px">${t.nota}</div>`:''}
        </div>
        <button class="btn-del" onclick="delTurno(${t._i})">✕</button>
      </div>
      <button class="btn-gh" style="margin-top:10px;font-size:11px;padding:0 12px;height:32px" onclick="descargarICSFecha('${(t.especialista+(t.lugar?' — '+t.lugar:'')).replace(/'/g,"\\'")}','${t.fecha}','${t.hora||'09:00'}','${(t.nota||'').replace(/'/g,"\\'")}')">📅 Agregar al Calendario</button>
    </div>`;
  };

  return`
    <div class="card" style="margin-bottom:14px">
      <p class="st">Nuevo turno <span class="stl"></span></p>
      <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-bottom:8px">
        <input type="date" class="fi" id="turno-fecha" style="width:100%;min-width:0"/>
        <input type="time" class="fi" id="turno-hora" style="width:100%;min-width:0"/>
      </div>
      <div style="margin-bottom:8px"><input type="text" class="fi" id="turno-especialista" placeholder="Especialista (ej: Dra. López — Ginecóloga)" style="width:100%"/></div>
      <div style="margin-bottom:8px"><input type="text" class="fi" id="turno-lugar" placeholder="Lugar / consultorio" style="width:100%"/></div>
      <div style="margin-bottom:12px"><input type="text" class="fi" id="turno-nota" placeholder="Nota (opcional)" style="width:100%"/></div>
      <button class="btn-p" onclick="addTurno()">+ Agregar turno</button>
    </div>
    ${proximos.length?proximos.map(card).join(''):'<div class="card" style="text-align:center;padding:24px;color:#B09890;font-size:13px">Sin turnos próximos.</div>'}
    ${pasados.length?`<p class="st" style="margin-top:18px">Pasados <span class="stl"></span></p>${pasados.map(card).join('')}`:''}
  `;
}
function renderTurnosSection(){
  const el=document.getElementById('nut-turnos-section');
  if(el)el.innerHTML=renderTurnos();
}


// ── PLAN DE COMIDAS MENSUAL (30 días) ──
const PLAN_COMIDAS=[
  {d:1,desayuno:['Tortilla de huevo con espinaca, tomate, queso, jamón, palta','Yogur griego con frutas, tostadas de arroz con palta, queso, frutos secos'],manana:['Yogur griego con frutos, cereales sin azúcar','Fruta y 5 medias nueces'],almuerzo:['Pollo plancha + arroz integral + oliva','Carne al horno + legumbres + arroz integral + oliva'],merienda:['Yogur descremado + oliva','Tostadas con queso, huevos + quínoa + vegetales + ½ fruta'],cena:['Pollo al horno con hortalizas A y B + oliva','Pescado (merluza/atún) + hortalizas A y B + oliva']},
  {d:2,desayuno:['Tostadas integrales con palta, tomate, queso','Yogur + avena + frutos rojos + queso'],manana:['Fruta','Fruta pequeña'],almuerzo:['Carne al horno + hortalizas + legumbres','Tacos de pollo con palta y hortalizas'],merienda:['Tostada integral + queso descremado + ½ fruta','Batido de proteína + ½ fruta'],cena:['Carne magra + hortalizas','Pescado al horno + hortalizas']},
  {d:3,desayuno:['Tostada integral con palta, queso, jamón, tomate','Tostadas de arroz + queso + mermelada + ½ fruta'],manana:['Fruta','Yogur descremado'],almuerzo:['Carne al horno con lechuga, tomate','Pollo con quínoa + oliva + hortalizas + frutos secos + queso'],merienda:['Frutos secos + ½ fruta','Huevo + hortalizas + cereal + frutos secos + queso'],cena:['Pescado + hortalizas + cereales','Pollo con quínoa + oliva + hortalizas']},
  {d:4,desayuno:['Yogur + fruta + almendras + huevos revueltos + nueces','Huevos revueltos + nueces'],manana:['Fruta','Fruta pequeña + Cereal + Nueces'],almuerzo:['Pollo al horno + hortalizas','Carne al horno + hortalizas'],merienda:['Omelette con queso, jamón y tomate','Tostada integral + mantequilla de maní + plátano'],cena:['Pescado al horno + arroz integral + hortalizas','Pechuga de pollo al horno + arroz integral + hortalizas']},
  {d:5,desayuno:['Tostadas con palta, queso, huevos revueltos','Panqueques (avena, huevo, vainilla, coco, plátano)'],manana:['Barrita de cereal + frutos secos','Batido de avena + yogur + fruta'],almuerzo:['Omelette con cereal + hortalizas + oliva','Tazón de cereal sin azúcar + queso descremado + frutos secos'],merienda:['Tostadas con queso firme + frutos secos','Tostadas con queso descremado + palta'],cena:['Lomo salteado con oliva + hortalizas','Wok de hortalizas + legumbres/cereales + huevo duro + oliva']},
  {d:6,desayuno:['Fruta + almendras','Avena + yogur + fruta + almendras'],manana:['Fruta + almendras','Fruta'],almuerzo:['Pescado + quínoa/arroz integral + hortalizas','Cereales sin azúcar + hortalizas + almendras'],merienda:['Fruta + nueces + queso','Huevo + fruta'],cena:['Milanesas de carne al horno + ensalada espinacas, tomate y champiñones','Pollo al horno + arroz integral + hortalizas']},
  {d:7,desayuno:['Tostadas integrales + queso descremado + tomate','Avena + yogur + frutos rojos + nueces'],manana:['Barrita de cereal','Yogur descremado'],almuerzo:['Omelette con cereal sin azúcar','Tazón de cereal + yogur firme + frutos secos'],merienda:['Panqueques (avena, huevo, vainilla, coco, plátano)','Pechuga de pollo con fruta'],cena:['Pescado al horno + ensalada espinacas, tomate y champiñones','Carne magra + hortalizas']},
  {d:8,desayuno:['Tostadas integrales con palta + tomate + huevos revueltos','Tostadas integrales con palta + queso descremado + 5 medias nueces'],manana:['Fruta','Fruta y 5 medias nueces'],almuerzo:['Pollo cuarto plato + hortalizas + ensalada de hortalizas A','Wok con hortalizas + carne o pollo'],merienda:['Tortilla de avena + fruta + frutos secos + nueces','Trozos de queso descremado + ½ fruta + almendras'],cena:['Lomo salteado con cebolla y tomate + hortalizas A y B','Pollo con oliva + hortalizas A y B']},
  {d:9,desayuno:['Tazón yogurt descremado + cereales sin azúcar + ½ fruta + huevo','Tazón yogurt descremado + cereales sin azúcar + ½ fruta + puñado de cereal'],manana:['Fruta','Fruta'],almuerzo:['Pechuga de pollo + hortalizas','Pescado al horno + oliva + hortalizas A y B'],merienda:['Omelette con queso descremado + jamón + tomate','Tostada de pan integral + queso descremado + mantequilla de maní en rodajas'],cena:['Pescado al horno + arroz integral + hortalizas A y B','Carne al horno + hortalizas A y B']},
  {d:10,desayuno:['Panqueques (avena, huevo, yogur descremado, vainilla, coco, plátano)','Tostadas de arroz + queso + mermelada light + fruta'],manana:['Fruta','Yogur descremado'],almuerzo:['Ensalada con pollo o huevo duro + zanahoria','Milanesa de pollo o carne magra + hortalizas'],merienda:['Yogur griego con cereales + ½ fruta','Tostadas con queso descremado + mermelada'],cena:['Pescado al horno + hortalizas A y B','Pechuga de pollo al horno + hortalizas A y B']},
  {d:11,desayuno:['Tostadas integrales con tomate y huevos revueltos + yogur descremado + avena','Yogur descremado + avena con cereales sin azúcar + frutos secos/almendras'],manana:['Fruta','Frutos y 5 medias nueces'],almuerzo:['Omelette con queso untable + jamón + arroz + hortalizas A y B','Pollo o carne + hortalizas A y B + papas'],merienda:['Tostada integral + queso untable + almendras + ½ fruta','Batido de proteína + fruta'],cena:['Carne magra + hortalizas A y B','Pescado al horno + hortalizas A y B']},
  {d:12,desayuno:['Omelette con queso descremado + jamón + tomate','Tostadas integrales con queso descremado'],manana:['Yogur descremado + fruta','Yogur descremado'],almuerzo:['Pechuga de pollo a la plancha + ensalada de lechuga, cebolla y tomate','Huevo + quínoa + legumbres + hortalizas A y B'],merienda:['Tostadas con queso untable + frutos secos + fruta','Tostadas integrales con queso descremado y palta'],cena:['Pechuga de pollo + hortalizas A y B asadas','Pescado con hortalizas A y B']},
  {d:13,desayuno:['Huevos revueltos + fruta + almendras','Avena + yogur + fruta + almendras + nueces'],manana:['Fruta','Fruta'],almuerzo:['Pescado + quínoa + arroz integral + hortalizas A y B','Cereal sin azúcar + hortalizas A y B'],merienda:['Fruta + queso + frutos secos','Huevo + fruta'],cena:['Milanesas de carne al horno + ensalada espinacas, tomate y champiñones','Omelette con queso y palta + hortalizas']},
  {d:14,desayuno:['Tostadas integrales + queso untable + tomate + palta','Barrita de cereal sin azúcar + tomate + palta'],manana:['Fruta','Fruta'],almuerzo:['Ensalada de arroz integral con lentejas, zanahoria, huevo duro y aderezo de limón y aceite de oliva','Pollo con verduras a elección y oliva'],merienda:['Yogur griego con frutos secos y plátano','Panqueques de avena, huevo, vainilla y plátano'],cena:['Milanesas de pollo al horno + ensalada espinacas, tomate y champiñones','Carne magra + hortalizas A y B']},
  {d:15,desayuno:['Tortilla de huevo con espinaca/tomate + queso firme + yogur griego con frutos y nueces','Tostadas de arroz + queso + mermelada + ½ fruta + aceite de oliva'],manana:['Yogur griego con frutos','Barrita de proteína + frutos secos'],almuerzo:['Pollo a la plancha + cuarto arroz integral + hortalizas','Pollo al horno con cuarto arroz integral + oliva'],merienda:['Frutos secos + ½ fruta + queso descremado','Tostadas con queso descremado + ½ fruta'],cena:['Pollo a la plancha + hortalizas','Pescado al horno + hortalizas']},
  {d:16,desayuno:['Tostadas integrales + tomate + palta + queso descremado','Yogur descremado + avena + tomate + palta'],manana:['Fruta','Porción de verduras'],almuerzo:['Carne al horno con cereales + quínoa','Tacos de pollo con hortalizas'],merienda:['Mermelada + almendras','Batido de proteínas + nueces'],cena:['Carne magra + hortalizas','Pescado al horno + hortalizas']},
  {d:17,desayuno:['Tostada integral con queso descremado + jamón natural + palta','Tostadas de arroz + queso + mermelada + ½ fruta'],manana:['Fruta','Yogur descremado'],almuerzo:['Carne al horno con ensalada + quínoa','Arroz integral + hortalizas'],merienda:['Frutos secos + ½ fruta + queso descremado','Fruta + nueces'],cena:['Pescado al horno con espárragos + ½ plato de batata o papa','Pollo con arroz integral + hortalizas']},
  {d:18,desayuno:['Fruta + almendras','Fruta + cereal + nueces'],manana:['Fruta','Nueces'],almuerzo:['Pollo al horno + hortalizas','Carne al horno + hortalizas'],merienda:['Omelette con queso, jamón y mantequilla de maní + banana','Tostadas de pan integral + queso descremado + mantequilla de maní'],cena:['Pescado al horno + arroz + hortalizas','Pollo al horno + arroz integral + hortalizas']},
  {d:19,desayuno:['Tostadas integrales + queso firme + frutos secos','Panqueques de avena + yogur con frutos secos'],manana:['Fruta + aceite de oliva','Yogur descremado'],almuerzo:['Tortilla de avena con queso + hortalizas A','Wok de hortalizas con huevo y frutos secos'],merienda:['Tostadas con queso firme, palta y huevo','Lomo salteado con cebolla y tomate'],cena:['Lomo salteado con oliva + wok de hortalizas con legumbres + huevo','Lomo salteado con cebolla + tomate + wok de hortalizas con legumbres + huevo']},
  {d:20,desayuno:['Fruta + almendras','Avena + yogur + fruta + nueces'],manana:['Fruta','Fruta y nueces'],almuerzo:['Quínoa/arroz integral + hortalizas','Cereal sin azúcar + hortalizas + almendras'],merienda:['Panqueques de avena, huevo, coco y plátano','Batido de harina + fruta + nueces'],cena:['Pescado al horno con ensalada de verduras salteadas','Carne al horno + hortalizas']},
  {d:21,desayuno:['Tostadas integrales + queso untable + tomate + palta','Avena con cereal sin azúcar + yogur firme + palta'],manana:['Omelette con queso + frutos + ½ fruta','Yogur descremado'],almuerzo:['Pechuga de pollo + fruta + hortalizas','Omelette con queso descremado + hortalizas A y B'],merienda:['Panqueques de avena, huevo, coco y plátano + fruta + nueces','Fruta + nueces'],cena:['Pescado al horno + ensalada de champiñones','Pollo al horno + arroz integral + hortalizas']},
  {d:22,desayuno:['Tostadas integrales con palta + tomate + huevos revueltos','Tostadas integrales con palta + queso descremado + 5 medias nueces'],manana:['Fruta','Fruta y 5 medias nueces'],almuerzo:['Cuarto plato de arroz integral + hortalizas con aceite de oliva','Wok con hortalizas A y B + carne o pollo al horno'],merienda:['Tortilla de avena + fruta + frutos secos + nueces','Trozos de queso descremado + ½ fruta + almendras'],cena:['Lomo salteado con cebolla y tomate + hortalizas A y B','Lomo salteado con cebolla y tomate + hortalizas A y B a la plancha o al horno']},
  {d:23,desayuno:['Tazón de yogurt descremado + cereales sin azúcar + ½ fruta + huevo revuelto','Revuelto de huevos + sandwich de pan integral con queso firme y jamón'],manana:['Fruta','Fruta pequeña + puñado de cereal'],almuerzo:['Pechuga de pollo con oliva','Pescado natural + ½ plato de hortalizas A y B con oliva'],merienda:['Omelette con queso untable + jamón + tomate','Tostadas de pan integral + mantequilla de maní + plátano en rodajas + huevo revuelto'],cena:['Pescado al horno + ½ plato arroz integral + hortalizas A y B','Carne al horno + cuarto plato de legumbres y hortalizas A y B']},
  {d:24,desayuno:['Panqueques (avena, huevo, yogur descremado, vainilla, coco, plátano)','Tostadas de arroz + queso + mermelada light + ½ fruta'],manana:['Fruta','Yogur descremado'],almuerzo:['Ensalada con pollo o huevo duro + lechuga, zanahoria','Milanesa de pollo o carne + ensalada de hortalizas A y B'],merienda:['Yogur griego descremado con queso + ½ fruta','Tostadas de pan integral + queso descremado + mermelada light'],cena:['Pescado al horno + ½ plato arroz integral + hortalizas A y B','Pechuga de pollo + ½ plato de hortalizas A y B con queso descremado + tomate']},
  {d:25,desayuno:['Tostadas integrales + palta + queso untable + huevos revueltos','Panqueques (avena, huevo, vainilla) + fruta + puñado de cereal sin azúcar + almendras'],manana:['Fruta y queso untable con cuarto plato de avena + almendras + frutos secos','Puñado de frutos secos y fruta'],almuerzo:['Omelette con queso + oliva + hortalizas A y B','Pechuga de pollo a la plancha + hortalizas A y B'],merienda:['Tostada de pan integral + queso untable + almendras + ½ fruta','Batido de proteína + palta'],cena:['Carne magra + hortalizas A y B','Pescado al horno + hortalizas A y B']},
  {d:26,desayuno:['Omelette con huevos + queso descremado + jamón + leche descremada','Tostadas integrales con queso descremado + palta + ½ fruta'],manana:['Yogur descremado + fruta','Fruta'],almuerzo:['Pechuga de pollo a la plancha + ensalada de lechuga, cebolla y tomate','Huevo + quínoa + hortalizas A y B + queso descremado + palta'],merienda:['Tostadas con queso descremado + frutos secos + fruta','Frutos secos + queso descremado + palta'],cena:['Pechuga de pollo + hortalizas A y B asadas','Pescado (merluza/atún) + hortalizas A y B mixtas']},
  {d:27,desayuno:['Fruta + almendras','Huevos revueltos + fruta + almendras'],manana:['Fruta','Fruta'],almuerzo:['Pescado a elección + cuarto plato de quínoa o arroz integral + hortalizas A y B','Cereales sin azúcar + hortalizas A y B + nueces'],merienda:['Fruta + frutos secos + queso descremado + tomate','Omelette con queso descremado + tomate'],cena:['Milanesas de carne al horno + ensalada espinacas, tomate y champiñones','Pollo al horno + ½ plato de hortalizas A y B con queso descremado + tomate']},
  {d:28,desayuno:['Tostadas integrales + queso untable + tomate + palta','Barrita de cereal sin azúcar + lentejas, queso duro y aderezo de limón y aceite de oliva'],manana:['Fruta','Yogur firme + almendras + frutos rojos'],almuerzo:['Ensalada de arroz integral con lentejas, queso duro y aderezo de limón y aceite de oliva','Pollo con verduras a elección y oliva'],merienda:['Panqueques de avena, huevo, vainilla y plátano','Milanesas de pollo al horno + ensalada espinacas, tomate y champiñones'],cena:['Milanesas de pollo al horno + ensalada espinacas, tomate y champiñones','Carne magra + hortalizas A y B']},
  {d:29,desayuno:['Tostadas integrales con palta + tomate + huevos revueltos','Tostadas integrales con palta + tomate + queso + 5 medias nueces + frutos rojos + almendras'],manana:['Fruta','Fruta'],almuerzo:['Cuarto plato de arroz integral + hortalizas A y B con aceite de oliva','Wok con hortalizas A y B + carne o pollo al horno'],merienda:['Tortilla de avena con fruta por encima y nueces','Trozos de queso descremado + ½ fruta + almendras'],cena:['Lomo salteado con cebolla y tomate + hortalizas A y B','Lomo salteado con cebolla y tomate + hortalizas A y B a la plancha o al horno']},
  {d:30,desayuno:['Tazón de yogurt descremado + cereales sin azúcar + ½ fruta','Revuelto de huevos + sandwich de pan integral con queso firme y jamón natural'],manana:['Fruta','Fruta pequeña + puñado de cereal'],almuerzo:['Pechuga de pollo con oliva + ½ plato de hortalizas A y B con oliva','Omelette con queso descremado + ½ plato hortalizas + mantequilla de maní + plátano en rodajas'],merienda:['Pescado al horno + cuarto plato arroz integral + hortalizas A y B','Tostadas de pan integral + mantequilla de maní + plátano en rodajas'],cena:['Pescado al horno + cuarto plato de arroz integral + hortalizas A y B','Carne al horno + cuarto plato de legumbres + ½ plato de hortalizas A y B']},
];

// ── FECHA DE INICIO DEL PLAN ──
function getPlanInicio(){
  return localStorage.getItem('hub_plan_inicio')||'';
}
function setPlanInicio(fecha){
  localStorage.setItem('hub_plan_inicio',fecha);
  markUpdated('hub_plan_inicio');sbSchedulePush();
}
function getPlanDiaActual(){
  const inicio=getPlanInicio();
  if(!inicio)return null;
  const[y,m,d]=inicio.split('-').map(Number);
  const inicioDate=new Date(y,m-1,d);
  inicioDate.setHours(0,0,0,0);
  const hoy=new Date();
  hoy.setHours(0,0,0,0);
  const diff=Math.floor((hoy-inicioDate)/(1000*60*60*24));
  if(diff<0)return null; // aún no empezó
  return Math.min(diff+1,30); // día 1 a 30
}
function nutConfigPlan(){
  const modal=document.createElement('div');
  modal.id='plan-config-modal';
  modal.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center';
  const inicio=getPlanInicio();
  const manana=new Date();manana.setDate(manana.getDate()+1);
  const mananaStr=manana.toISOString().split('T')[0];
  modal.innerHTML=`
    <div style="background:#FAF8F2;border-radius:20px 20px 0 0;padding:24px 20px 40px;width:100%;max-width:480px;box-shadow:0 -8px 40px rgba(0,0,0,.2)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <div style="font-size:15px;font-weight:700;color:#1A0F0A">📋 Configurar inicio del plan</div>
        <button onclick="document.getElementById('plan-config-modal').remove()" style="background:none;border:none;font-size:22px;color:#8B6B5A;cursor:pointer">✕</button>
      </div>
      <div style="font-size:13px;color:#8B6B5A;margin-bottom:16px;line-height:1.6">
        Elegí el día en que arrancás el Día 1 del plan. El hub va a calcular automáticamente en qué día estás cada vez que lo abrís.
      </div>
      <div style="margin-bottom:16px">
        <div style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Fecha de inicio</div>
        <div style="display:flex;gap:8px;align-items:center">
          <select class="fsel" id="plan-inicio-d" style="width:72px;padding:0 6px;text-align:center"></select>
          <select class="fsel" id="plan-inicio-m" style="width:80px;padding:0 6px;text-align:center"></select>
          <span style="font-size:13px;color:#8B6B5A;font-weight:600">${new Date().getFullYear()}</span>
        </div>
      </div>
      ${inicio?`<div style="background:#FAF7F5;border-radius:12px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:#8B6B5A">
        Plan iniciado el <strong style="color:#C9667A">${inicio.split('-').reverse().join('/')}</strong> · Hoy es el <strong style="color:#854F0B">día ${getPlanDiaActual()}</strong>
      </div>`:''}
      <button class="btn-p" onclick="guardarInicioplan()" style="width:100%;height:48px;font-size:14px;border-radius:14px">Guardar fecha de inicio</button>
    </div>`;
  document.body.appendChild(modal);
  // Poblar selects
  fillDateSelects('plan-inicio-d','plan-inicio-m');
  // Si hay fecha guardada, preseleccionarla
  if(inicio){
    const[,im,id]=inicio.split('-');
    const selD=document.getElementById('plan-inicio-d');
    const selM=document.getElementById('plan-inicio-m');
    if(selD)selD.value=id;
    if(selM)selM.value=im;
  } else {
    // Por defecto: mañana
    const selD=document.getElementById('plan-inicio-d');
    const selM=document.getElementById('plan-inicio-m');
    if(selD)selD.value=String(manana.getDate()).padStart(2,'0');
    if(selM)selM.value=String(manana.getMonth()+1).padStart(2,'0');
  }
}
function guardarInicioplan(){
  const d=document.getElementById('plan-inicio-d')?.value;
  const m=document.getElementById('plan-inicio-m')?.value;
  if(!d||!m)return;
  const year=new Date().getFullYear();
  const fechaStr=`${year}-${m}-${d}`;
  setPlanInicio(fechaStr);
  document.getElementById('plan-config-modal')?.remove();
  showToast('✓ Plan configurado — Día 1 el '+d+'/'+m);
  rNutricion();
}

function nutVerPlanCompleto(){
  const modal=document.createElement('div');
  modal.id='plan-modal';
  modal.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;overflow-y:auto;padding:20px 12px 80px';
  const comidas=[{label:'🌅 Desayuno',key:'desayuno'},{label:'🍎 Media mañana',key:'manana'},{label:'🍽 Almuerzo',key:'almuerzo'},{label:'☕ Merienda',key:'merienda'},{label:'🌙 Cena',key:'cena'}];
  const rows=PLAN_COMIDAS.map(p=>{
    const comidasHtml=comidas.map(c=>{
      const ops=p[c.key]||[];
      return '<div style="margin-bottom:5px"><div style="font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em">'+c.label+'</div>'+ops.map((op,i)=>'<div style="font-size:11px;color:#1A0F0A;padding:2px 0;line-height:1.5">• Op'+(i+1)+': '+op+'</div>').join('')+'</div>';
    }).join('');
    return '<div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1.5px solid rgba(201,102,122,0.1)"><div style="font-size:13px;font-weight:700;color:#C9667A;margin-bottom:8px;background:#F7DCE1;display:inline-block;padding:2px 10px;border-radius:20px">DÍA '+p.d+'</div>'+comidasHtml+'</div>';
  }).join('');
  modal.innerHTML='<div style="background:#FAF8F2;border-radius:20px;max-width:480px;margin:0 auto;padding:20px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><div style="font-size:17px;font-weight:700;color:#1A0F0A">Plan Mes 1 — 30 días</div><button onclick="document.getElementById(&quot;plan-modal&quot;).remove()" style="background:none;border:none;font-size:24px;color:#8B6B5A;cursor:pointer">✕</button></div>'+rows+'</div>';
  document.body.appendChild(modal);
}


function nutCambiarDia(delta){
  const d=new Date(nutDiaActual+'T12:00:00');
  d.setDate(d.getDate()+delta);
  // No permitir ir más allá de hoy
  const hoyStr=todayStr();
  const newStr=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  if(newStr>hoyStr)return;
  nutDiaActual=newStr;
  nutBusqueda='';
  rNutricion();
}

function nutLabel(str){
  const hoy=todayStr();
  const ayer=new Date();ayer.setDate(ayer.getDate()-1);
  const ayerStr=`${ayer.getFullYear()}-${String(ayer.getMonth()+1).padStart(2,'0')}-${String(ayer.getDate()).padStart(2,'0')}`;
  if(str===hoy)return'Hoy';
  if(str===ayerStr)return'Ayer';
  const[y,m,d]=str.split('-');
  const dias=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const fecha=new Date(str+'T12:00:00');
  return`${dias[fecha.getDay()]} ${d}/${m}`;
}

function rNutricion(){
  const data=nutLoad();
  const hoy=data[nutDiaActual]||[];
  const totCal=hoy.reduce((a,b)=>a+b.cal*b.qty,0);
  const totProt=hoy.reduce((a,b)=>a+b.prot*b.qty,0);
  const totCarbs=hoy.reduce((a,b)=>a+b.carbs*b.qty,0);
  const totGras=hoy.reduce((a,b)=>a+b.grasas*b.qty,0);

  // Historial mensual
  const now=new Date();
  const mesActual=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const diasMes=Object.entries(data).filter(([k])=>k.startsWith(mesActual));
  const promCal=diasMes.length?Math.round(diasMes.reduce((a,[,v])=>a+v.reduce((s,i)=>s+i.cal*i.qty,0),0)/diasMes.length):0;

  const filtered=nutBusqueda.length>1
    ?ALIMENTOS_DB.filter(a=>a.nombre.toLowerCase().includes(nutBusqueda.toLowerCase())||a.emoji.includes(nutBusqueda))
    :ALIMENTOS_DB;

  const esHoy=nutDiaActual===todayStr();

  document.getElementById('view-nutricion').innerHTML=`
    <div class="stabs">
      <button class="stab on" id="nut-tab-turnos">🩺 Turnos</button>
      <button class="stab" id="nut-tab-hoy">Registro</button>
      <button class="stab" id="nut-tab-mes" onclick="rNutMes()">Historial mensual</button>
    </div>
    <div id="nut-turnos-section">${renderTurnos()}</div>

    <div id="nut-hoy-section" style="display:none">
    <!-- Plan del día -->
    ${(()=>{
      const planInicio=getPlanInicio();
      const diaPlan=getPlanDiaActual();

      // Sin fecha configurada
      if(!planInicio){
        return'<div class="card" style="margin-bottom:14px;border-color:rgba(133,79,11,0.25);background:rgba(133,79,11,0.03);text-align:center;padding:20px"><div style="font-size:22px;margin-bottom:8px">📋</div><div style="font-size:14px;font-weight:700;color:#1A0F0A;margin-bottom:6px">Plan de comidas Mes 1</div><div style="font-size:12px;color:#8B6B5A;margin-bottom:14px">Configurá cuándo empieza tu Día 1 y el hub te muestra el plan correcto cada día automáticamente</div><button onclick="nutConfigPlan()" class="btn-p" style="width:auto;height:44px;padding:0 24px">📅 Configurar fecha de inicio</button></div>';
      }

      // Aún no empezó
      if(!diaPlan){
        const[y,m,d]=planInicio.split('-');
        return'<div class="card" style="margin-bottom:14px;border-color:rgba(133,79,11,0.25);background:rgba(133,79,11,0.03);text-align:center;padding:20px"><div style="font-size:22px;margin-bottom:8px">⏳</div><div style="font-size:14px;font-weight:700;color:#1A0F0A;margin-bottom:4px">El plan empieza el '+d+'/'+m+'</div><div style="font-size:12px;color:#8B6B5A;margin-bottom:12px">Mañana te muestra el Día 1</div><button onclick="nutConfigPlan()" style="font-size:11px;color:#8B6B5A;background:none;border:1px solid rgba(201,102,122,0.2);border-radius:20px;padding:5px 12px;cursor:pointer">Cambiar fecha</button></div>';
      }

      // Terminó el plan
      if(diaPlan>30){
        return'<div class="card" style="margin-bottom:14px;border-color:rgba(59,109,17,0.3);background:rgba(59,109,17,0.04);text-align:center;padding:20px"><div style="font-size:28px;margin-bottom:8px">🎉</div><div style="font-size:14px;font-weight:700;color:#3B6D11;margin-bottom-4px">¡Completaste el Mes 1!</div><div style="font-size:12px;color:#8B6B5A;margin-bottom:12px">30 días cumplidos</div><button onclick="nutConfigPlan()" class="btn-p" style="width:auto;height:40px;padding:0 20px;background:#3B6D11">Empezar Mes 2</button></div>';
      }

      const plan=PLAN_COMIDAS.find(p=>p.d===diaPlan);
      if(!plan)return'';
      const cKeys=[{label:'🌅 Desayuno',key:'desayuno'},{label:'🍎 Media mañana',key:'manana'},{label:'🍽 Almuerzo',key:'almuerzo'},{label:'☕ Merienda',key:'merienda'},{label:'🌙 Cena',key:'cena'}];
      const comidasHtml=cKeys.map(c=>{
        const ops=plan[c.key]||[];
        const opsHtml=ops.map((op,i)=>'<div style="background:'+(i===0?'#FFFFFF':'#FAF7F5')+';border:1.5px solid '+(i===0?'rgba(133,79,11,0.2)':'rgba(201,102,122,0.1)')+';border-radius:12px;padding:10px 12px"><div style="font-size:9px;font-weight:700;color:'+(i===0?'#854F0B':'#8B6B5A')+';text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px">OPCIÓN '+(i+1)+'</div><div style="font-size:13px;color:#1A0F0A;line-height:1.5">'+op+'</div></div>').join('');
        return '<div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid rgba(133,79,11,0.1)"><div style="font-size:10px;font-weight:700;color:#854F0B;text-transform:uppercase;letter-spacing:.06em;margin-bottom:7px">'+c.label+'</div><div style="display:flex;flex-direction:column;gap:6px">'+opsHtml+'</div></div>';
      }).join('');
      return '<div id="nut-plan-block" class="card" style="margin-bottom:14px;border-color:rgba(133,79,11,0.25);background:rgba(133,79,11,0.03)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px"><div><p class="st" style="margin:0;color:#854F0B">📋 Día '+diaPlan+' de 30 <span class="stl"></span></p><div style="font-size:11px;color:#8B6B5A;margin-top:3px">Mes 1 — elegí la opción que más te guste</div></div><div style="display:flex;gap:6px"><button onclick="nutConfigPlan()" style="font-size:11px;color:#8B6B5A;background:none;border:1px solid rgba(201,102,122,0.2);border-radius:20px;padding:4px 10px;cursor:pointer">⚙️</button><button onclick="nutVerPlanCompleto()" style="font-size:11px;color:#854F0B;background:#FEF8EC;border:1px solid rgba(133,79,11,0.25);border-radius:20px;padding:5px 12px;cursor:pointer;flex-shrink:0">Ver plan completo</button></div></div>'
        +'<div style="background:#F2EDE8;border-radius:10px;height:5px;margin-bottom:14px;overflow:hidden"><div style="height:5px;width:'+(Math.round(diaPlan/30*100))+'%;background:#854F0B;border-radius:10px;transition:width .4s"></div></div>'
        +comidasHtml+'</div>';
    })()}

    <!-- Navegador de días -->
    <div style="display:flex;align-items:center;justify-content:space-between;background:#FAF8F2;border:1.5px solid rgba(201,102,122,0.12);border-radius:16px;padding:10px 14px;margin-bottom:14px">
      <button onclick="nutCambiarDia(-1)" style="background:none;border:none;font-size:22px;color:#C9667A;cursor:pointer;padding:4px 10px;border-radius:10px;line-height:1">‹</button>
      <div style="text-align:center">
        <div style="font-size:16px;font-weight:700;color:#1A0F0A">${nutLabel(nutDiaActual)}</div>
        ${esHoy
          ? `<div style="font-size:10px;color:#B09890;margin-top:2px">${nutDiaActual}</div>`
          : `<button onclick="nutDiaActual=todayStr();nutBusqueda='';rNutricion()" style="font-size:10px;color:#8B6B5A;background:#FAF7F5;border:1px solid rgba(201,102,122,0.2);border-radius:20px;padding:2px 10px;cursor:pointer;margin-top:3px">← Volver a hoy</button>`
        }
      </div>
      <button onclick="nutCambiarDia(1)" style="background:none;border:none;font-size:22px;color:${esHoy?'#D4C9B8':'#C9667A'};cursor:pointer;padding:4px 10px;border-radius:10px;line-height:1" ${esHoy?'disabled':''}>›</button>
    </div>

      <div class="g4" style="margin-bottom:16px">
        <div class="met gg"><div class="lbl">Calorías</div><div class="val">${Math.round(totCal)}</div><div class="sub">kcal</div><div class="met-bar"></div></div>
        <div class="met gi"><div class="lbl">Proteína</div><div class="val">${Math.round(totProt)}g</div><div class="sub">${totCal>0?Math.round(totProt*4/totCal*100):0}%</div><div class="met-bar"></div></div>
        <div class="met gb"><div class="lbl">Carbos</div><div class="val">${Math.round(totCarbs)}g</div><div class="sub">${totCal>0?Math.round(totCarbs*4/totCal*100):0}%</div><div class="met-bar"></div></div>
        <div class="met gr"><div class="lbl">Grasas</div><div class="val">${Math.round(totGras)}g</div><div class="sub">${totCal>0?Math.round(totGras*9/totCal*100):0}%</div><div class="met-bar"></div></div>
      </div>

      ${hoy.length>0?`<div class="card" style="margin-bottom:16px">
        <p class="st">Lo que comí ${esHoy?'hoy':nutLabel(nutDiaActual)} <span class="stl"></span></p>
        ${hoy.map((item,i)=>`
          <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(201,102,122,0.08)">
            <span style="font-size:20px">${item.emoji}</span>
            <div style="flex:1;min-width:0">
              <div style="font-size:13px;font-weight:600;color:#1A0F0A">${item.nombre}</div>
              <div style="font-size:11px;color:#8B6B5A">${item.u} × ${item.qty} — ${Math.round(item.cal*item.qty)} kcal · P:${Math.round(item.prot*item.qty)}g C:${Math.round(item.carbs*item.qty)}g G:${Math.round(item.grasas*item.qty)}g</div>
            </div>
            <button class="btn-del" onclick="delNutItem('${nutDiaActual}',${i})">✕</button>
          </div>`).join('')}
      </div>`:''}

      <div class="card">
        <p class="st">Agregar alimento <span class="stl"></span></p>
        <div style="display:flex;gap:8px;margin-bottom:12px">
          <input class="fi" id="nut-search" placeholder="Buscar alimento..." style="flex:1" oninput="nutBusqueda=this.value;rNutricion()" value="${nutBusqueda}"/>
          ${nutBusqueda?`<button class="btn-gh" onclick="nutBusqueda='';rNutricion()">✕ Limpiar</button>`:''}
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;max-height:360px;overflow-y:auto;padding-right:4px">
          ${!nutBusqueda?`<div style="grid-column:1/-1;font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.08em;padding:4px 2px 2px">⚡ Packs rápidos</div>`:''}
          ${filtered.filter(a=>!nutBusqueda?a.isPack:true).map(a=>`
            <div style="background:${a.isPack?'#FEF8EC':'#FFFFFF'};border:1.5px solid ${a.isPack?'rgba(200,152,32,0.35)':'rgba(201,102,122,0.12)'};border-radius:12px;padding:10px 12px;cursor:pointer;transition:border-color .15s" onclick="nutAddByName('${a.nombre.replace(/'/g,"&#39;")}')">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                <span style="font-size:18px">${a.emoji}</span>
                <div style="font-size:12px;font-weight:${a.isPack?'700':'600'};color:#1A0F0A;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.nombre}</div>
              </div>
              <div style="font-size:10px;color:#8B6B5A;margin-bottom:4px">${a.u}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap">
                <span style="background:#F7DCE1;color:#C9667A;font-size:10px;font-weight:700;padding:2px 7px;border-radius:20px">${a.cal} kcal</span>
                <span style="background:#E4D2DE;color:#5C3452;font-size:10px;padding:2px 7px;border-radius:20px">P:${a.prot}g</span>
                <span style="background:#E8CFC3;color:#6B3A30;font-size:10px;padding:2px 7px;border-radius:20px">C:${a.carbs}g</span>
              </div>
            </div>`).join('')}
          ${!nutBusqueda?`<div style="grid-column:1/-1;font-size:10px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.08em;padding:8px 2px 2px">Todos los alimentos</div>
          ${filtered.filter(a=>!a.isPack).map(a=>`
            <div style="background:#FFFFFF;border:1.5px solid rgba(201,102,122,0.12);border-radius:12px;padding:10px 12px;cursor:pointer;transition:border-color .15s" onclick="nutAddByName('${a.nombre.replace(/'/g,"&#39;")}')">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                <span style="font-size:18px">${a.emoji}</span>
                <div style="font-size:12px;font-weight:600;color:#1A0F0A;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.nombre}</div>
              </div>
              <div style="font-size:10px;color:#8B6B5A;margin-bottom:4px">${a.u}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap">
                <span style="background:#F7DCE1;color:#C9667A;font-size:10px;font-weight:700;padding:2px 7px;border-radius:20px">${a.cal} kcal</span>
                <span style="background:#E4D2DE;color:#5C3452;font-size:10px;padding:2px 7px;border-radius:20px">P:${a.prot}g</span>
                <span style="background:#E8CFC3;color:#6B3A30;font-size:10px;padding:2px 7px;border-radius:20px">C:${a.carbs}g</span>
              </div>
            </div>`).join('')}`:''}
        </div>
      </div>
    </div>
    <div id="nut-mes-section" style="display:none"></div>`;

  document.getElementById('nut-tab-hoy')?.addEventListener('click',()=>{
    document.getElementById('nut-hoy-section').style.display='block';
    document.getElementById('nut-mes-section').style.display='none';
    document.getElementById('nut-turnos-section').style.display='none';
    document.getElementById('nut-tab-hoy').classList.add('on');
    document.getElementById('nut-tab-mes').classList.remove('on');
    document.getElementById('nut-tab-turnos').classList.remove('on');
  });
  document.getElementById('nut-tab-turnos')?.addEventListener('click',()=>{
    document.getElementById('nut-hoy-section').style.display='none';
    document.getElementById('nut-mes-section').style.display='none';
    document.getElementById('nut-turnos-section').style.display='block';
    document.getElementById('nut-tab-hoy').classList.remove('on');
    document.getElementById('nut-tab-mes').classList.remove('on');
    document.getElementById('nut-tab-turnos').classList.add('on');
  });

  if(nutBusqueda){setTimeout(()=>{const el=document.getElementById('nut-search');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}},50);}
}

function nutAddByName(nombre){
  const a=ALIMENTOS_DB.find(x=>x.nombre===nombre);
  if(!a)return;
  // Bottom sheet para elegir porciones — sin prompt()
  const existing=document.getElementById('nut-qty-modal');
  if(existing)existing.remove();

  const modal=document.createElement('div');
  modal.id='nut-qty-modal';
  modal.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:flex-end;justify-content:center';
  modal.innerHTML=`
    <div style="background:#FAF8F2;border-radius:20px 20px 0 0;padding:24px 20px 40px;width:100%;max-width:480px;box-shadow:0 -8px 40px rgba(0,0,0,.2)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <div>
          <div style="font-size:18px;margin-bottom:2px">${a.emoji} <span style="font-size:15px;font-weight:700;color:#1A0F0A">${a.nombre}</span></div>
          <div style="font-size:11px;color:#8B6B5A">1 porción = ${a.u} · ${a.cal} kcal · P:${a.prot}g C:${a.carbs}g G:${a.grasas}g</div>
        </div>
        <button onclick="document.getElementById('nut-qty-modal').remove()" style="background:none;border:none;font-size:22px;color:#8B6B5A;cursor:pointer;padding:0 4px;flex-shrink:0">✕</button>
      </div>
      <div style="margin-bottom:16px">
        <label style="font-size:11px;font-weight:700;color:#8B6B5A;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:8px">Porciones</label>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
          ${[0.5,1,1.5,2].map(v=>`<button onclick="document.getElementById('nut-qty-inp').value=${v}" style="height:48px;background:#FAF7F5;border:1.5px solid rgba(201,102,122,0.2);border-radius:12px;font-size:15px;font-weight:700;color:#C9667A;cursor:pointer">${v}</button>`).join('')}
        </div>
        <input class="fi" type="number" id="nut-qty-inp" value="1" min="0.5" step="0.5" style="width:100%;height:52px;font-size:20px;text-align:center;border-radius:14px"/>
      </div>
      <div style="background:#FAF7F5;border-radius:12px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:#C9667A" id="nut-qty-preview">
        <strong>1 porción:</strong> ${a.cal} kcal · P:${a.prot}g · C:${a.carbs}g · G:${a.grasas}g
      </div>
      <button class="btn-p" onclick="confirmarAddNut('${a.nombre.replace(/'/g,"&#39;")}')" style="width:100%;height:52px;font-size:15px;border-radius:14px">+ Agregar</button>
    </div>`;
  document.body.appendChild(modal);

  // Preview en tiempo real
  const inp=document.getElementById('nut-qty-inp');
  const prev=document.getElementById('nut-qty-preview');
  inp?.addEventListener('input',()=>{
    const q=parseFloat(inp.value)||1;
    prev.innerHTML=`<strong>${q} porción${q!==1?'es':''}:</strong> ${Math.round(a.cal*q)} kcal · P:${Math.round(a.prot*q)}g · C:${Math.round(a.carbs*q)}g · G:${Math.round(a.grasas*q)}g`;
  });
  inp?.focus();
}

function confirmarAddNut(nombre){
  const a=ALIMENTOS_DB.find(x=>x.nombre===nombre);
  if(!a)return;
  const qty=parseFloat(document.getElementById('nut-qty-inp')?.value)||1;
  if(qty<=0)return;
  const data=nutLoad();
  if(!data[nutDiaActual])data[nutDiaActual]=[];
  data[nutDiaActual].push({...a,qty});
  nutSave(data);
  document.getElementById('nut-qty-modal')?.remove();
  nutBusqueda='';
  rNutricion();
  showToast('✓ '+a.nombre+' agregado');
}

function addNutItem(a){
  nutAddByName(a.nombre);
}

function delNutItem(fecha,idx){
  const data=nutLoad();
  if(data[fecha])data[fecha].splice(idx,1);
  nutSave(data);
  rNutricion();
}

function rNutMes(){
  document.getElementById('nut-hoy-section').style.display='none';
  document.getElementById('nut-mes-section').style.display='block';
  document.getElementById('nut-turnos-section').style.display='none';
  document.getElementById('nut-tab-hoy').classList.remove('on');
  document.getElementById('nut-tab-mes').classList.add('on');
  document.getElementById('nut-tab-turnos').classList.remove('on');

  const data=nutLoad();
  const now=new Date();
  const mesActual=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const diasMes=Object.entries(data).filter(([k])=>k.startsWith(mesActual)).sort(([a],[b])=>a.localeCompare(b));

  const rows=diasMes.map(([fecha,items])=>{
    const cal=Math.round(items.reduce((a,b)=>a+b.cal*b.qty,0));
    const prot=Math.round(items.reduce((a,b)=>a+b.prot*b.qty,0));
    const carbs=Math.round(items.reduce((a,b)=>a+b.carbs*b.qty,0));
    const gras=Math.round(items.reduce((a,b)=>a+b.grasas*b.qty,0));
    return`<tr style="border-bottom:1px solid rgba(201,102,122,0.08)">
      <td style="padding:8px 10px;font-size:12px;color:#8B6B5A">${dateLabel(fecha)}</td>
      <td style="padding:8px 10px;text-align:center"><span style="background:#F7DCE1;color:#C9667A;font-size:11px;font-weight:700;padding:2px 8px;border-radius:20px">${cal} kcal</span></td>
      <td style="padding:8px 10px;font-size:12px;font-weight:600;color:#1A0F0A;text-align:center">${prot}g</td>
      <td style="padding:8px 10px;font-size:12px;font-weight:600;color:#1A0F0A;text-align:center">${carbs}g</td>
      <td style="padding:8px 10px;font-size:12px;font-weight:600;color:#1A0F0A;text-align:center">${gras}g</td>
      <td style="padding:8px 10px;font-size:11px;color:#8B6B5A">${items.map(i=>i.emoji).join('')}</td>
    </tr>`;
  }).join('');

  const promCal=diasMes.length?Math.round(diasMes.reduce((a,[,v])=>a+v.reduce((s,i)=>s+i.cal*i.qty,0),0)/diasMes.length):0;
  const promProt=diasMes.length?Math.round(diasMes.reduce((a,[,v])=>a+v.reduce((s,i)=>s+i.prot*i.qty,0),0)/diasMes.length):0;

  document.getElementById('nut-mes-section').innerHTML=`
    <div class="g2nb" style="margin-bottom:16px">
      <div class="met gg"><div class="lbl">Promedio diario</div><div class="val">${promCal} <span style="font-size:14px;color:#B09890">kcal</span></div><div class="sub">${diasMes.length} días registrados</div><div class="met-bar"></div></div>
      <div class="met gi"><div class="lbl">Proteína promedio</div><div class="val">${promProt}g</div><div class="sub">por día</div><div class="met-bar"></div></div>
    </div>
    ${diasMes.length>0?`<div class="card">
      <p class="st">Este mes <span class="stl"></span></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse">
          <thead><tr style="border-bottom:1.5px solid rgba(201,102,122,0.2)">
            <th style="padding:6px 10px;text-align:left;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Día</th>
            <th style="padding:6px 10px;text-align:center;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Calorías</th>
            <th style="padding:6px 10px;text-align:center;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Proteína</th>
            <th style="padding:6px 10px;text-align:center;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Carbos</th>
            <th style="padding:6px 10px;text-align:center;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Grasas</th>
            <th style="padding:6px 10px;text-align:left;font-size:9px;color:#8B6B5A;font-weight:700;text-transform:uppercase;letter-spacing:.08em">Alimentos</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`:`<div class="card"><p style="font-size:13px;color:#B09890;text-align:center;padding:20px 0">Todavía no hay registros este mes 🥗</p></div>`}`;
}

// ═══════════════════════════════════════════════════════
//  METAS Y AFIRMACIONES
// ═══════════════════════════════════════════════════════
function metasLoad(){try{return JSON.parse(localStorage.getItem('hub_metas')||'{}');}catch(e){return{};}}
function metasSave(d){try{localStorage.setItem('hub_metas',JSON.stringify(d));markUpdated('hub_metas');sbSchedulePush();}catch(e){}}
// {YYYY-MM: {metas:[{texto,categoria,lograda}], afirmaciones:[texto], cerrado:bool}}

// ═══════════════════════════════════════════════════════
//  METAS — Mensual + Anual con plan de acción y progreso
// ═══════════════════════════════════════════════════════
function metasLoad(){try{return JSON.parse(localStorage.getItem('hub_metas')||'{}');}catch(e){return{};}}
function metasSave(d){try{localStorage.setItem('hub_metas',JSON.stringify(d));markUpdated('hub_metas');sbSchedulePush();}catch(e){}}

let metasVista='activas'; // activas | anual | ahorro | historial

const META_AREAS={
  gym:     {l:'Gym',      emoji:'🏋️', bg:'#F6E1DC',tc:'#8C4F46'},
  salud:   {l:'Salud',   emoji:'💚', bg:'#E3ECDD',tc:'#56704B'},
  finanzas:{l:'Finanzas',emoji:'💰', bg:'#EDE2D8',tc:'#7A5A45'},
  mfa:     {l:'MFA',     emoji:'📋', bg:'#DCE8F7',tc:'#3F5A78'},
  nervo:   {l:'Nervo',   emoji:'🪵', bg:'#EEE6DD',tc:'#7A5A45'},
  personal:{l:'Personal',emoji:'🌿', bg:'#F3EDE7',tc:'#6E5A4D'},
  habito:  {l:'Hábito',  emoji:'✅', bg:'#D6E8EA',tc:'#3F6A70'},
};
const META_PRIO={alta:{l:'Alta',c:'#A8665C'},media:{l:'Media',c:'#8A6A4F'},baja:{l:'Baja',c:'#6E8B62'}};

function metaKey(tipo){
  const now=new Date();
  if(tipo==='mensual')return`M-${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  if(tipo==='anual')return`A-${now.getFullYear()}`;
  return`M-${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
}

function rMetas(){
  const el=document.getElementById('view-metas');
  if(!el)return;
  const data=metasLoad();
  const now=new Date();

  // ── Tabs ──
  const tabsHtml=`
    <div class="stabs" style="margin-bottom:16px">
      <button class="stab ${metasVista==='activas'?'on':''}" onclick="metasVista='activas';rMetas()">🎯 Activas</button>
      <button class="stab ${metasVista==='anual'?'on':''}" onclick="metasVista='anual';rMetas()">🗓 Anual</button>
      <button class="stab ${metasVista==='ahorro'?'on':''}" onclick="metasVista='ahorro';rMetas()">💰 Ahorro</button>
      <button class="stab ${metasVista==='historial'?'on':''}" onclick="metasVista='historial';rMetas()">📂 Historial</button>
    </div>`;

  if(metasVista==='historial'){
    el.innerHTML=tabsHtml+renderMetasHistorial(data,now);return;
  }
  if(metasVista==='anual'){
    el.innerHTML=tabsHtml+renderMetasAnual(data,now);return;
  }
  if(metasVista==='ahorro'){
    el.innerHTML=tabsHtml+renderMetasAhorro(data);return;
  }
  el.innerHTML=tabsHtml+renderMetasActivas(data);
}

// Meta de ahorro con objetivo en dinero (ARS o USD) y rango de meses, con progreso auto-calculado desde Finanzas.
function metaAhorroProgreso(m){
  let total=0;
  for(let i=m.mesInicio;i<=m.mesFin;i++)total+=(m.moneda==='USD'?usdContribM(i):calcM(i).aho);
  return total;
}
function renderMetasAhorro(data){
  const metas=data.ahorros||[];
  const cards=metas.map((m,idx)=>{
    const progreso=metaAhorroProgreso(m);
    const pct=m.monto>0?Math.min(100,Math.round(progreso/m.monto*100)):0;
    const fmtFn=m.moneda==='USD'?fmtU:fmt;
    const falta=Math.max(0,m.monto-progreso);
    const cumplida=!!m.cumplidaManual||progreso>=m.monto;
    return`<div class="card" style="margin-bottom:12px;background:${cumplida?'rgba(138,163,127,0.04)':'#FFFFFF'};border-color:${cumplida?'rgba(138,163,127,0.3)':''}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
        <div style="display:flex;align-items:flex-start;gap:10px;min-width:0">
          <div onclick="metaAhorroToggle(${idx})"
            style="width:26px;height:26px;border-radius:50%;border:1.5px solid ${cumplida?'#8AA37F':'rgba(201,138,128,0.3)'};background:${cumplida?'#8AA37F':'transparent'};display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;color:#fff;font-size:13px;transition:all .2s;margin-top:1px">
            ${cumplida?'✓':''}
          </div>
          <div>
            <div style="font-weight:400;font-size:15px;text-decoration:${cumplida?'line-through':'none'};color:${cumplida?'#A8968A':'#4A362B'}">${m.titulo}</div>
            <div style="font-size:11px;color:var(--lino4)">${MS[m.mesInicio]} — ${MS[m.mesFin]}</div>
          </div>
        </div>
        <button class="btn-del" onclick="delMetaAhorro(${idx})">✕</button>
      </div>
      <div style="display:flex;align-items:baseline;gap:8px;margin:10px 0 4px">
        <span style="font-family:'Playfair Display',serif;font-size:22px;font-weight:400;color:${cumplida?'#8AA37F':'#4A362B'}">${fmtFn(progreso)}</span>
        <span style="font-size:12px;color:var(--lino4)">de ${fmtFn(m.monto)}</span>
      </div>
      <div class="pbarw"><div class="pbarf" style="width:${pct}%${cumplida?';background:#8AA37F':''}"></div></div>
      <div style="font-size:11px;color:var(--lino4);margin-top:4px">${cumplida?'¡Meta cumplida! 🎉':`Faltan ${fmtFn(falta)} · ${pct}%`}</div>
    </div>`;
  }).join('');
  const curM=new Date().getMonth();
  const mesOpts=MESES.map((m,i)=>`<option value="${i}" ${i===curM?'selected':''}>${m}</option>`).join('');
  return`
    ${metas.length===0?'<div style="text-align:center;padding:20px;color:#B5A497;font-size:13px">Todavía no cargaste ninguna meta de ahorro.</div>':cards}
    <div class="card">
      <p class="st">Nueva meta de ahorro <span class="stl"></span></p>
      <div style="margin-bottom:8px"><input type="text" class="fi" id="ma-titulo" placeholder="Ej: Viaje a Bariloche" style="width:100%"/></div>
      <div style="display:grid;grid-template-columns:1fr auto;gap:8px;margin-bottom:8px">
        <input type="number" class="fi" id="ma-monto" placeholder="Monto objetivo" min="0" style="width:100%"/>
        <select class="fsel" id="ma-moneda" style="width:80px">
          <option value="ARS">ARS</option>
          <option value="USD">USD</option>
        </select>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">
        <select class="fsel" id="ma-inicio" style="width:100%">${mesOpts}</select>
        <select class="fsel" id="ma-fin" style="width:100%">${mesOpts}</select>
      </div>
      <button class="btn-p" onclick="addMetaAhorro()">+ Agregar meta</button>
    </div>`;
}
function addMetaAhorro(){
  const titulo=document.getElementById('ma-titulo')?.value.trim();
  const monto=parseFloat(document.getElementById('ma-monto')?.value);
  const moneda=document.getElementById('ma-moneda')?.value||'ARS';
  const mesInicio=parseInt(document.getElementById('ma-inicio')?.value);
  const mesFin=parseInt(document.getElementById('ma-fin')?.value);
  if(!titulo||isNaN(monto)||monto<=0||isNaN(mesInicio)||isNaN(mesFin)||mesFin<mesInicio)return;
  const data=metasLoad();
  if(!data.ahorros)data.ahorros=[];
  data.ahorros.push({titulo,monto,moneda,mesInicio,mesFin});
  metasSave(data);
  rMetas();
}
function metaAhorroToggle(idx){
  const data=metasLoad();
  const m=data.ahorros[idx];
  m.cumplidaManual=!m.cumplidaManual;
  metasSave(data);
  rMetas();
}
function delMetaAhorro(idx){
  const data=metasLoad();
  const removed=data.ahorros[idx];
  data.ahorros.splice(idx,1);
  metasSave(data);
  rMetas();
  showUndoToast('Meta de ahorro eliminada',()=>{
    const d2=metasLoad();
    if(!d2.ahorros)d2.ahorros=[];
    d2.ahorros.splice(idx,0,removed);
    metasSave(d2);rMetas();
  });
}

// Metas activas: viven mientras están en curso (sin importar el mes), y al marcarlas
// cumplidas pasan a Historial. Reemplaza el viejo sistema de "metas del mes".
function renderMetasActivas(data){
  const metas=data.metasActivas||[];
  const activas=metas.filter(m=>!m.cumplida);

  return`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
      <p class="st" style="margin:0">Metas activas <span class="stl"></span></p>
      <button class="btn-p" onclick="metaActivaAdd()" style="height:36px;padding:0 14px;font-size:12px;width:auto">+ Nueva meta</button>
    </div>

    ${activas.length===0?`<div class="card" style="text-align:center;padding:32px;color:#B5A497;font-size:13px">Tocá "+ Nueva meta" para empezar</div>`:''}

    <div style="display:flex;flex-direction:column;gap:10px">
      ${metas.map((m,i)=>m.cumplida?'':renderMetaActivaCard(m,i)).join('')}
    </div>`;
}
function renderMetaActivaCard(m,i){
  const area=META_AREAS[m.cat]||META_AREAS.personal;
  const prio=META_PRIO[m.prio||'media'];
  const subs=m.subs||[];
  const subDone=subs.filter(s=>s.done).length;
  const subPct=subs.length>0?Math.round(subDone/subs.length*100):0;

  return`<div class="card" style="padding:14px">
    <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px">
      <div style="flex:1;min-width:0">
        <input class="fi" style="width:100%;height:30px;font-size:14px;font-weight:400;color:#4A362B;background:transparent;border-color:transparent;padding:0 2px"
          value="${m.texto}" placeholder="Escribí tu meta..."
          onchange="metaActivaUpdate(${i},'texto',this.value)"/>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;align-items:center">
          <select style="background:${area.bg};color:${area.tc};border:none;border-radius:20px;padding:2px 8px;font-size:11px;font-weight:400;cursor:pointer;height:22px"
            onchange="metaActivaUpdate(${i},'cat',this.value)">
            ${Object.entries(META_AREAS).map(([k,v])=>`<option value="${k}" ${(m.cat||'personal')===k?'selected':''}>${v.emoji} ${v.l}</option>`).join('')}
          </select>
          <select style="background:${prio.c}20;color:${prio.c};border:none;border-radius:20px;padding:2px 8px;font-size:11px;font-weight:400;cursor:pointer;height:22px"
            onchange="metaActivaUpdate(${i},'prio',this.value)">
            ${Object.entries(META_PRIO).map(([k,v])=>`<option value="${k}" ${(m.prio||'media')===k?'selected':''}>${v.l}</option>`).join('')}
          </select>
        </div>
      </div>
      <button class="btn-del" onclick="metaActivaDel(${i})">✕</button>
    </div>

    <div style="border-top:1px solid rgba(201,138,128,0.08);padding-top:10px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
        <div>
          <div style="font-size:11px;font-weight:400;color:#A8968A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px">Inicio</div>
          <input class="fi" type="text" style="width:100%;height:32px;font-size:12px" placeholder="ej: 01/05"
            value="${m.fechaInicio||''}" onchange="metaActivaUpdate(${i},'fechaInicio',this.value)"/>
        </div>
        <div>
          <div style="font-size:11px;font-weight:400;color:#A8968A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px">Fin / Deadline</div>
          <input class="fi" type="text" style="width:100%;height:32px;font-size:12px" placeholder="ej: 31/07"
            value="${m.fechaFin||''}" onchange="metaActivaUpdate(${i},'fechaFin',this.value)"/>
        </div>
      </div>

      <div style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <div style="font-size:11px;font-weight:400;color:#A8968A;text-transform:uppercase;letter-spacing:.06em">Pasos / checklist ${subs.length>0?`(${subDone}/${subs.length})`:''}</div>
          <button onclick="metaActivaAddSub(${i})" style="font-size:11px;color:#C98A80;background:none;border:1px solid rgba(201,138,128,0.25);border-radius:20px;padding:2px 10px;cursor:pointer">+ Paso</button>
        </div>
        ${subs.length>0?`<div style="margin-bottom:8px">
          <div style="height:6px;background:rgba(201,138,128,0.1);border-radius:3px;overflow:hidden">
            <div style="height:100%;width:${subPct}%;background:${subPct>=100?'#8AA37F':'#C98A80'};border-radius:3px;transition:width .4s"></div>
          </div>
        </div>`:''}
        ${subs.map((s,si)=>`
          <div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid rgba(201,138,128,0.06)">
            <div onclick="metaActivaToggleSub(${i},${si})"
              style="width:18px;height:18px;border-radius:50%;border:1.5px solid ${s.done?'#8AA37F':'rgba(201,138,128,0.3)'};background:${s.done?'#8AA37F':'transparent'};cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:11px;color:#fff">${s.done?'✓':''}</div>
            <input style="flex:1;border:none;background:transparent;font-size:12px;color:${s.done?'#B5A497':'#4A362B'};text-decoration:${s.done?'line-through':'none'};outline:none;padding:0"
              value="${s.texto}" placeholder="Paso..."
              onchange="metaActivaUpdateSub(${i},${si},this.value)"/>
            <button onclick="metaActivaDelSub(${i},${si})" style="background:none;border:none;color:#C2B3A8;cursor:pointer;font-size:13px;padding:0 2px">✕</button>
          </div>`).join('')}
      </div>

      <button class="btn-p" onclick="metaActivaCumplir(${i})" style="width:100%;background:#8AA37F">✓ Cumplida</button>
    </div>
  </div>`;
}
function metaActivaAdd(){
  const data=metasLoad();
  if(!data.metasActivas)data.metasActivas=[];
  data.metasActivas.push({texto:'',cat:'personal',prio:'media',subs:[],fechaInicio:'',fechaFin:'',cumplida:false,fechaCumplida:'',resultado:''});
  metasSave(data);rMetas();
  setTimeout(()=>{
    const inputs=document.querySelectorAll('[placeholder="Escribí tu meta..."]');
    if(inputs.length)inputs[inputs.length-1].focus();
  },80);
}
function metaActivaUpdate(idx,campo,valor){
  const data=metasLoad();
  if(!data.metasActivas||!data.metasActivas[idx])return;
  data.metasActivas[idx][campo]=valor;
  metasSave(data);
}
function metaActivaDel(idx){
  const data=metasLoad();
  data.metasActivas.splice(idx,1);
  metasSave(data);rMetas();
}
function metaActivaCumplir(idx){
  const data=metasLoad();
  const m=data.metasActivas[idx];
  m.cumplida=true;
  m.fechaCumplida=todayStr();
  metasSave(data);rMetas();
  if(typeof fireConfetti==='function')fireConfetti();
}
function metaActivaAddSub(idx){
  const data=metasLoad();
  if(!data.metasActivas[idx].subs)data.metasActivas[idx].subs=[];
  data.metasActivas[idx].subs.push({texto:'',done:false});
  metasSave(data);rMetas();
}
function metaActivaUpdateSub(idx,subIdx,valor){
  const data=metasLoad();
  data.metasActivas[idx].subs[subIdx].texto=valor;
  metasSave(data);
}
function metaActivaDelSub(idx,subIdx){
  const data=metasLoad();
  data.metasActivas[idx].subs.splice(subIdx,1);
  metasSave(data);rMetas();
}
function metaActivaToggleSub(idx,subIdx){
  const data=metasLoad();
  data.metasActivas[idx].subs[subIdx].done=!data.metasActivas[idx].subs[subIdx].done;
  metasSave(data);rMetas();
}

function renderMetasAnual(data,now){
  const key=`A-${now.getFullYear()}`;
  const anio=data[key]||{metas:[]};
  const total=anio.metas.filter(m=>m.texto).length;
  const logradas=anio.metas.filter(m=>m.lograda).length;
  const pct=total>0?Math.round(logradas/total*100):0;

  return`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
      <div>
        <div style="font-size:18px;font-weight:400;color:#4A362B">Metas ${now.getFullYear()}</div>
        <div style="font-size:12px;color:#A8968A">${logradas} de ${total} logradas · ${pct}%</div>
      </div>
      <button class="btn-p" onclick="addMetaItem('${key}','anual')" style="height:36px;padding:0 14px;font-size:12px;width:auto">+ Nueva meta anual</button>
    </div>

    <!-- Barra de avance anual -->
    <div style="background:#FAF8F2;border:1.5px solid rgba(201,138,128,0.12);border-radius:16px;padding:14px;margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px">
        <span style="font-size:12px;font-weight:400;color:#4A362B">Progreso ${now.getFullYear()}</span>
        <span style="font-size:12px;font-weight:400;color:${pct>=80?'#8AA37F':'#C98A80'}">${pct}%</span>
      </div>
      <div style="height:10px;background:rgba(201,138,128,0.1);border-radius:50%;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:${pct>=80?'#8AA37F':'#C98A80'};border-radius:50%;transition:width .5s"></div>
      </div>
    </div>

    <div class="card">
      ${anio.metas.length===0?`<div style="text-align:center;padding:20px;color:#B5A497;font-size:13px">Sin metas anuales — tocá "+ Nueva meta anual"</div>`:''}
      <div style="display:flex;flex-direction:column;gap:10px">
        ${anio.metas.map((m,i)=>renderMetaCard(m,i,key)).join('')}
      </div>
    </div>`;
}

function renderMetasHistorial(data,now){
  const cumplidas=(data.metasActivas||[]).filter(m=>m.cumplida)
    .sort((a,b)=>(b.fechaCumplida||'').localeCompare(a.fechaCumplida||''));
  const cumplidasHtml=cumplidas.length?`<div class="card" style="margin-bottom:12px">
    <p class="st" style="margin-bottom:12px">Metas cumplidas <span class="stl"></span></p>
    ${cumplidas.map(x=>{
      const area=META_AREAS[x.cat]||META_AREAS.personal;
      return`<div style="display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid rgba(201,138,128,0.06)">
        <span style="font-size:16px;margin-top:1px">✅</span>
        <div style="flex:1">
          <div style="font-size:13px;color:#8AA37F;text-decoration:line-through">${x.texto}</div>
          ${x.fechaCumplida?`<div style="font-size:11px;color:#A8968A;margin-top:2px">${x.fechaCumplida}</div>`:''}
        </div>
        <span style="font-size:11px;background:${area.bg};color:${area.tc};padding:2px 7px;border-radius:20px;flex-shrink:0">${area.emoji}</span>
      </div>`;}).join('')}
  </div>`:'';

  const curMesKey=`M-${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const curAnioKey=`A-${now.getFullYear()}`;
  const entries=Object.entries(data)
    .filter(([k])=>k!==curMesKey&&k!==curAnioKey&&k!=='metasActivas'&&k!=='ahorros')
    .sort(([a],[b])=>b.localeCompare(a));
  if(entries.length===0&&!cumplidasHtml)return`<div class="card" style="text-align:center;padding:32px;color:#B5A497">Sin historial todavía</div>`;

  return cumplidasHtml+entries.map(([key,d])=>{
    const isMes=key.startsWith('M-');
    const [,y,m]=key.split('-');
    const label=isMes?`${MESES[parseInt(m)-1]} ${y}`:`Anual ${y}`;
    const metas=(d.metas||[]).filter(x=>x.texto);
    const lg=metas.filter(x=>x.lograda).length;
    const p=metas.length>0?Math.round(lg/metas.length*100):0;
    return`<div class="card" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span style="font-size:14px;font-weight:400;color:#4A362B">${isMes?'📅':'🗓'} ${label}</span>
        <span style="font-size:12px;font-weight:400;color:${p===100?'#8AA37F':'#A8968A'}">${lg}/${metas.length} · ${p}%</span>
      </div>
      <div style="height:4px;background:#F2EDE8;border-radius:2px;overflow:hidden;margin-bottom:12px">
        <div style="height:4px;width:${p}%;background:${p===100?'#8AA37F':'#C98A80'};border-radius:2px"></div>
      </div>
      ${metas.map(x=>{
        const area=META_AREAS[x.cat]||META_AREAS.personal;
        return`<div style="display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid rgba(201,138,128,0.06)">
          <span style="font-size:16px;margin-top:1px">${x.lograda?'✅':'○'}</span>
          <div style="flex:1">
            <div style="font-size:13px;color:${x.lograda?'#8AA37F':'#4A362B'};text-decoration:${x.lograda?'line-through':'none'}">${x.texto}</div>
            ${x.resultado?`<div style="font-size:11px;color:#A8968A;margin-top:2px">📊 ${x.resultado}</div>`:''}
          </div>
          <span style="font-size:11px;background:${area.bg};color:${area.tc};padding:2px 7px;border-radius:20px;flex-shrink:0">${area.emoji}</span>
        </div>`;}).join('')}
    </div>`;
  }).join('');
}

function renderMetaCard(m,i,key){
  const area=META_AREAS[m.cat]||META_AREAS.personal;
  const prio=META_PRIO[m.prio||'media'];
  const subs=m.subs||[];
  const subDone=subs.filter(s=>s.done).length;
  const subPct=subs.length>0?Math.round(subDone/subs.length*100):0;

  return`<div style="background:${m.lograda?'rgba(138,163,127,0.04)':'#FFFFFF'};border:1.5px solid ${m.lograda?'rgba(138,163,127,0.3)':'rgba(201,138,128,0.12)'};border-radius:16px;padding:14px">

    <!-- Fila principal -->
    <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px">
      <div onclick="metaToggle(${i},'${key}')"
        style="width:26px;height:26px;border-radius:50%;border:1.5px solid ${m.lograda?'#8AA37F':'rgba(201,138,128,0.3)'};background:${m.lograda?'#8AA37F':'transparent'};display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;color:#fff;font-size:13px;transition:all .2s">
        ${m.lograda?'✓':''}
      </div>
      <div style="flex:1;min-width:0">
        <input class="fi" style="width:100%;height:30px;font-size:14px;font-weight:${m.lograda?'400':'700'};color:${m.lograda?'#B5A497':'#4A362B'};text-decoration:${m.lograda?'line-through':'none'};background:transparent;border-color:transparent;padding:0 2px"
          value="${m.texto}" placeholder="Escribí tu meta..."
          onchange="metaUpdate(${i},'texto',this.value,'${key}')"/>
        <!-- Tags -->
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;align-items:center">
          <select style="background:${area.bg};color:${area.tc};border:none;border-radius:20px;padding:2px 8px;font-size:11px;font-weight:400;cursor:pointer;height:22px"
            onchange="metaUpdate(${i},'cat',this.value,'${key}')">
            ${Object.entries(META_AREAS).map(([k,v])=>`<option value="${k}" ${(m.cat||'personal')===k?'selected':''}>${v.emoji} ${v.l}</option>`).join('')}
          </select>
          <select style="background:${prio.c}20;color:${prio.c};border:none;border-radius:20px;padding:2px 8px;font-size:11px;font-weight:400;cursor:pointer;height:22px"
            onchange="metaUpdate(${i},'prio',this.value,'${key}')">
            ${Object.entries(META_PRIO).map(([k,v])=>`<option value="${k}" ${(m.prio||'media')===k?'selected':''}>${v.l}</option>`).join('')}
          </select>
          ${m.fechaInicio?`<span style="font-size:11px;color:#A8968A">📅 ${m.fechaInicio}${m.fechaFin?' → '+m.fechaFin:''}</span>`:''}
        </div>
      </div>
      <button class="btn-del" onclick="metaDel(${i},'${key}')">✕</button>
    </div>

    <!-- Expandible: plan + progreso + subtareas -->
    <div style="border-top:1px solid rgba(201,138,128,0.08);padding-top:10px">

      <!-- Fechas -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
        <div>
          <div style="font-size:11px;font-weight:400;color:#A8968A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px">Inicio</div>
          <input class="fi" type="text" style="width:100%;height:32px;font-size:12px" placeholder="ej: 01/05"
            value="${m.fechaInicio||''}" onchange="metaUpdate(${i},'fechaInicio',this.value,'${key}')"/>
        </div>
        <div>
          <div style="font-size:11px;font-weight:400;color:#A8968A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px">Fin / Deadline</div>
          <input class="fi" type="text" style="width:100%;height:32px;font-size:12px" placeholder="ej: 31/05"
            value="${m.fechaFin||''}" onchange="metaUpdate(${i},'fechaFin',this.value,'${key}')"/>
        </div>
      </div>

      <!-- Subtareas checklist -->
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <div style="font-size:11px;font-weight:400;color:#A8968A;text-transform:uppercase;letter-spacing:.06em">Pasos / checklist ${subs.length>0?`(${subDone}/${subs.length})`:''}</div>
          <button onclick="metaAddSub(${i},'${key}')" style="font-size:11px;color:#C98A80;background:none;border:1px solid rgba(201,138,128,0.25);border-radius:20px;padding:2px 10px;cursor:pointer">+ Paso</button>
        </div>
        ${subs.length>0?`<div style="margin-bottom:8px">
          <div style="height:6px;background:rgba(201,138,128,0.1);border-radius:3px;overflow:hidden">
            <div style="height:100%;width:${subPct}%;background:${subPct>=100?'#8AA37F':'#C98A80'};border-radius:3px;transition:width .4s"></div>
          </div>
        </div>`:''}
        ${subs.map((s,si)=>`
          <div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid rgba(201,138,128,0.06)">
            <div onclick="metaToggleSub(${i},${si},'${key}')"
              style="width:18px;height:18px;border-radius:50%;border:1.5px solid ${s.done?'#8AA37F':'rgba(201,138,128,0.3)'};background:${s.done?'#8AA37F':'transparent'};cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:11px;color:#fff">${s.done?'✓':''}</div>
            <input style="flex:1;border:none;background:transparent;font-size:12px;color:${s.done?'#B5A497':'#4A362B'};text-decoration:${s.done?'line-through':'none'};outline:none;padding:0"
              value="${s.texto}" placeholder="Paso..."
              onchange="metaUpdateSub(${i},${si},'texto',this.value,'${key}')"/>
            <button onclick="metaDelSub(${i},${si},'${key}')" style="background:none;border:none;color:#C2B3A8;cursor:pointer;font-size:13px;padding:0 2px">✕</button>
          </div>`).join('')}
      </div>

      <!-- Resultado final (al lograr) -->
      ${m.lograda?`<div style="margin-top:10px">
        <div style="font-size:11px;font-weight:400;color:#8AA37F;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">¿Qué lograste / qué número llegaste?</div>
        <input class="fi" type="text" style="width:100%;height:34px;font-size:13px;border-color:rgba(138,163,127,0.3)"
          placeholder="Ej: ahorré $450.000, bajé 3kg, fui al gym 18 veces..."
          value="${m.resultado||''}" onchange="metaUpdate(${i},'resultado',this.value,'${key}')"/>
      </div>`:''}
    </div>
  </div>`;
}

// Afirmaciones — checklist cozy en el Inicio (no en Metas): se leen y se tildan como recordatorio diario.
function rDashAfirmaciones(){
  const el=document.getElementById('dash-afirmaciones');
  if(!el)return;
  const key=metaKey('mensual');
  const data=metasLoad();
  const mes=data[key]||{metas:[],afirmaciones:['','','']};
  const afirmaciones=mes.afirmaciones&&mes.afirmaciones.length?mes.afirmaciones:['','',''];
  const done=mes.afirmacionesDone||[];
  el.innerHTML=`<div style="display:flex;flex-direction:column;gap:5px">
    ${afirmaciones.map((af,i)=>{
      const isDone=!!done[i];
      return`<div style="display:flex;align-items:center;gap:8px">
        <div onclick="toggleAfirmacionDone(${i})" style="width:14px;height:14px;border-radius:4px;border:1.5px solid ${isDone?'#C9667A':'rgba(201,102,122,.4)'};background:${isDone?'#C9667A':'transparent'};display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;font-size:8px;line-height:1;color:#fff;transition:all .2s">${isDone?'♥':''}</div>
        <input style="flex:1;min-width:0;border:none;background:transparent;font-size:13px;color:${isDone?'var(--lino5)':'var(--lino4)'};text-decoration:${isDone?'line-through':'none'};padding:1px 0;outline:none"
          placeholder="Soy capaz de..." value="${af}"
          onchange="metaAfirmacion(${i},this.value,'${key}');rDashAfirmaciones()"/>
      </div>`;
    }).join('')}
  </div>`;
}
function toggleAfirmacionDone(i){
  const key=metaKey('mensual');
  const data=metasLoad();
  if(!data[key])data[key]={metas:[],afirmaciones:['','','']};
  if(!data[key].afirmacionesDone)data[key].afirmacionesDone=[];
  data[key].afirmacionesDone[i]=!data[key].afirmacionesDone[i];
  metasSave(data);
  rDashAfirmaciones();
}

// ── Acciones de metas ──
function metaToggle(idx,key){
  const data=metasLoad();
  if(!data[key])return;
  data[key].metas[idx].lograda=!data[key].metas[idx].lograda;
  metasSave(data);rMetas();
}
function metaUpdate(idx,campo,valor,key){
  const data=metasLoad();
  if(!data[key]||!data[key].metas[idx])return;
  data[key].metas[idx][campo]=valor;
  metasSave(data);
  if(campo==='lograda')rMetas();
}
function metaDel(idx,key){
  const data=metasLoad();
  if(!data[key])return;
  data[key].metas.splice(idx,1);
  metasSave(data);rMetas();
}
function addMetaItem(key,tipo){
  const data=metasLoad();
  if(!data[key])data[key]={metas:[],afirmaciones:['','','']};
  data[key].metas.push({texto:'',cat:'personal',prio:'media',lograda:false,subs:[],fechaInicio:'',fechaFin:'',resultado:''});
  metasSave(data);rMetas();
  setTimeout(()=>{
    const inputs=document.querySelectorAll('[placeholder="Escribí tu meta..."]');
    if(inputs.length)inputs[inputs.length-1].focus();
  },80);
}
function metaAddSub(metaIdx,key){
  const data=metasLoad();
  if(!data[key]||!data[key].metas[metaIdx].subs)data[key].metas[metaIdx].subs=[];
  data[key].metas[metaIdx].subs.push({texto:'',done:false});
  metasSave(data);rMetas();
}
function metaDelSub(metaIdx,subIdx,key){
  const data=metasLoad();
  data[key].metas[metaIdx].subs.splice(subIdx,1);
  metasSave(data);rMetas();
}
function metaToggleSub(metaIdx,subIdx,key){
  const data=metasLoad();
  data[key].metas[metaIdx].subs[subIdx].done=!data[key].metas[metaIdx].subs[subIdx].done;
  metasSave(data);rMetas();
}
function metaUpdateSub(metaIdx,subIdx,campo,valor,key){
  const data=metasLoad();
  data[key].metas[metaIdx].subs[subIdx][campo]=valor;
  metasSave(data);
}
function metaAfirmacion(idx,valor,key){
  const data=metasLoad();
  if(!data[key])data[key]={metas:[],afirmaciones:['','','']};
  while(data[key].afirmaciones.length<=idx)data[key].afirmaciones.push('');
  data[key].afirmaciones[idx]=valor;
  metasSave(data);
}
// Compatibilidad con código viejo
function updateMeta(idx,campo,valor,key){metaUpdate(idx,campo,valor,key);}
function addMetaRow(key){addMetaItem(key,'mensual');}
function updateAfirmacion(idx,valor,key){metaAfirmacion(idx,valor,key);}

Chart.register(ChartDataLabels);
buildFinViews();
// Setear día y mes actuales en los selects de fecha, y enter key en monto
MESES.forEach((_,i)=>setTimeout(()=>{
  const curD=String(new Date().getDate()).padStart(2,'0');
  const curM=String(new Date().getMonth()+1).padStart(2,'0');
  const fd=document.getElementById('fd-'+i);
  const fm=document.getElementById('fm-'+i);
  if(fd)fd.value=curD;
  if(fm)fm.value=curM;
  document.getElementById('mn-'+i)?.addEventListener('keydown',e=>{if(e.key==='Enter')addT(i);});
},200));

function cuotasLoad(){try{return JSON.parse(localStorage.getItem('hub_cuotas')||'[]');}catch(e){return[];}}
function cuotasSave(d){try{localStorage.setItem('hub_cuotas',JSON.stringify(d));markUpdated('hub_cuotas');sbSchedulePush();}catch(e){}}
function calcCuota(){
  const total=parseFloat(document.getElementById('cuota-total')?.value)||0;
  const n=parseInt(document.getElementById('cuota-n')?.value)||0;
  const prev=document.getElementById('cuota-preview');if(!prev)return;
  if(total>0&&n>0){
    prev.style.display='block';
    document.getElementById('cuota-prev-monto').textContent=fmt(total/n);
    document.getElementById('cuota-prev-n').textContent=n+'x';
    const mesM=document.getElementById('cuota-mes-m')?.value||String(new Date().getMonth()+1).padStart(2,'0');
    const fin=new Date(new Date().getFullYear(),parseInt(mesM)-1+n-1,1);
    document.getElementById('cuota-prev-fin').textContent=String(fin.getMonth()+1).padStart(2,'0')+'/'+fin.getFullYear();
  } else {prev.style.display='none';}
}
function addCuota(){
  const desc=document.getElementById('cuota-desc')?.value.trim();
  const total=parseFloat(document.getElementById('cuota-total')?.value)||0;
  const n=parseInt(document.getElementById('cuota-n')?.value)||0;
  if(!desc||total<=0||n<=0){showToast('Completa descripcion, total y cuotas');return;}
  const m=document.getElementById('cuota-mes-m')?.value||String(new Date().getMonth()+1).padStart(2,'0');
  const tarjeta=document.getElementById('cuota-tarjeta')?.value.trim()||'';
  const cuotas=cuotasLoad();
  cuotas.push({desc,total,n,monto:total/n,tarjeta,mesInicio:new Date().getFullYear()+'-'+m,pagadas:0,fecha:todayStr()});
  cuotasSave(cuotas);
  ['cuota-desc','cuota-total','cuota-n','cuota-tarjeta'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
  const pv=document.getElementById('cuota-preview');if(pv)pv.style.display='none';
  showToast('Cuota agregada');rCuotas();
}
function rCuotas(){
  fillDateSelects('cuota-mes-d','cuota-mes-m');
  const cuotas=cuotasLoad();
  const activas=cuotas.filter(c=>c.pagadas<c.n);
  const totalMes=activas.reduce((a,c)=>a+c.monto,0);
  const totalRest=activas.reduce((a,c)=>a+(c.n-c.pagadas)*c.monto,0);
  const el=document.getElementById('cuotas-list');if(!el)return;
  if(!cuotas.length){el.innerHTML='<div class="card" style="text-align:center;padding:28px;color:#B09890"><div style="font-size:32px;margin-bottom:8px">&#128179;</div><div style="font-size:14px;font-weight:700;color:#1A0F0A">Sin cuotas</div><div style="font-size:12px">Agrega una compra en cuotas arriba</div></div>';return;}
  let h='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px"><div class="met gb"><div class="lbl">Este mes</div><div class="val" style="color:#c85830">'+fmt(totalMes)+'</div><div class="sub">'+activas.length+' activas</div><div class="met-bar"></div></div><div class="met gr"><div class="lbl">Total restante</div><div class="val" style="color:#C9667A">'+fmt(totalRest)+'</div><div class="sub">hasta terminar</div><div class="met-bar"></div></div></div>';
  h+='<div class="card"><p class="st">Mis cuotas <span class="stl"></span></p><div style="display:flex;flex-direction:column;gap:10px">';
  cuotas.forEach(function(c,i){
    const term=c.pagadas>=c.n;
    const pct=Math.round(c.pagadas/c.n*100);
    const p=c.mesInicio.split('-');
    const fin=new Date(parseInt(p[0]),parseInt(p[1])-1+c.n-1,1);
    const finStr=String(fin.getMonth()+1).padStart(2,'0')+'/'+fin.getFullYear();
    h+='<div style="background:'+(term?'rgba(59,109,17,0.04)':'#FFFFFF')+';border:1.5px solid '+(term?'rgba(59,109,17,0.25)':'rgba(201,102,122,0.12)')+';border-radius:16px;padding:14px">';
    h+='<div style="display:flex;justify-content:space-between;margin-bottom:8px"><div><div style="font-size:14px;font-weight:700;color:#1A0F0A">'+c.desc+'</div><div style="font-size:11px;color:#8B6B5A">'+(c.tarjeta||'')+(c.tarjeta?' &middot; ':'')+fmt(c.monto)+'/mes &middot; vence '+finStr+'</div></div><div style="text-align:right"><div style="font-size:14px;font-weight:700;color:'+(term?'#3B6D11':'#c85830')+'">'+(term?'&#10003; Lista':'Cuota '+fmt(c.monto))+'</div><div style="font-size:11px;color:#8B6B5A">'+c.pagadas+'/'+c.n+'</div></div></div>';
    h+='<div style="height:5px;background:rgba(201,102,122,0.1);border-radius:3px;overflow:hidden;margin-bottom:10px"><div style="height:5px;width:'+pct+'%;background:'+(term?'#3B6D11':'#c85830')+';border-radius:3px"></div></div>';
    h+=(term?'<span style="font-size:11px;color:#3B6D11;font-weight:600">Todas pagadas &#10003;</span>':'<button onclick="pagarCuota('+i+')" class="btn-gh" style="font-size:11px">&#10003; Marcar cuota pagada</button>');
    h+=' <button onclick="delCuota('+i+')" class="btn-del">&#10005;</button></div>';
  });
  h+='</div></div>';el.innerHTML=h;
}
function pagarCuota(i){const c=cuotasLoad();if(!c[i])return;c[i].pagadas=Math.min(c[i].pagadas+1,c[i].n);cuotasSave(c);showToast('Cuota pagada');rCuotas();}
function delCuota(i){
  const c=cuotasLoad();const removed=c[i];
  c.splice(i,1);cuotasSave(c);rCuotas();
  showUndoToast('Cuota eliminada',()=>{
    const c2=cuotasLoad();c2.splice(i,0,removed);cuotasSave(c2);rCuotas();
  });
}

// helper revisión semanal template
function gratGetTemplateField(texto,idx){if(!texto)return'';return texto.split('|||')[idx]||'';}

// Subir TODOS los datos locales a Supabase de una vez (fuerza el push, sin esperar el debounce)
async function syncTodo(){
  showToast('Sincronizando...');
  try{
    const okPull=await sbPull();
    if(!okPull){showToast('⚠️ '+lastSyncError);return;}
    await sbPush();
    if(lastSyncError){showToast('⚠️ '+lastSyncError);}
    else{showToast('✓ Todo sincronizado');renderAll();}
  }catch(e){
    showToast('⚠️ Error al sincronizar: '+(e&&e.message||e));
  }
}

// Prueba de conectividad paso a paso — para diagnosticar sin depender de que
// alguien describa a mano lo que ve en su celu.
async function runDiagnostico(){
  const el=document.getElementById('diag-result');
  if(!el)return;
  const lineas=[];
  const push=(s)=>{lineas.push(s);el.textContent=lineas.join('\n');};
  push('Hora: '+new Date().toLocaleString('es-AR'));
  push('navigator.onLine: '+navigator.onLine);
  push('');
  push('1) Probando internet en general (google.com)...');
  try{
    const t0=Date.now();
    await fetch('https://www.google.com/favicon.ico',{mode:'no-cors',cache:'no-store'});
    push('   ✓ OK ('+(Date.now()-t0)+'ms)');
  }catch(e){
    push('   ✗ FALLÓ: '+(e&&e.message||e));
  }
  push('');
  push('2) Probando conexión a la base de datos (Supabase)...');
  try{
    const t0=Date.now();
    const r=await fetch(SB_URL+'/rest/v1/hub_data?id=eq.euge_2026&select=updated_at',{headers:SB_H,cache:'no-store'});
    const ms=Date.now()-t0;
    if(r.ok){
      const d=await r.json();
      push('   ✓ OK ('+ms+'ms) status='+r.status);
      push('   Última actualización en la nube: '+(d&&d[0]&&d[0].updated_at||'—'));
    }else{
      push('   ✗ FALLÓ: status='+r.status+' '+(await r.text()).slice(0,150));
    }
  }catch(e){
    push('   ✗ FALLÓ: '+(e&&e.name||'')+' — '+(e&&e.message||e));
  }
  push('');
  push('Mandale una captura de esto a Claude.');
}

// Cargar TODOS los datos desde Supabase al abrir (sin pisar datos locales existentes)
// y subir de inmediato el estado de este dispositivo, para que la nube quede al día.
async function bootApp(){
  // ?resync=1: borra el cache local de este dispositivo antes de traer todo de la nube.
  // Se usa una sola vez cuando un dispositivo quedó con datos viejos que le ganan al pull.
  // Antes de borrar, guarda una copia de respaldo por si había cambios sin sincronizar.
  if(new URLSearchParams(location.search).get('resync')==='1'){
    const backup={};
    SB_SYNC_KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)backup[k]=v;});
    try{localStorage.setItem('hub_resync_backup_'+Date.now(),JSON.stringify(backup));}catch(e){}
    SB_SYNC_KEYS.forEach(k=>localStorage.removeItem(k));
    localStorage.removeItem('hub_meta');
  }
  // ?forcepush=1: modo de recuperación — NO trae nada de la nube (no pisa lo local),
  // muestra lo que hay guardado en este dispositivo y pide confirmación explícita
  // antes de subir nada. Usar solo cuando este dispositivo tiene datos buenos y
  // la nube quedó con datos viejos/incompletos.
  const forcePush=new URLSearchParams(location.search).get('forcepush')==='1';
  if(!forcePush)await sbPull();
  GYM_RUTINAS=gLoad('rutinas',DEF_RUTINAS);
  GYM_LOG=gLoad('log',{});
  GYM_WEIGHTS=gLoad('weights',{});
  HAB_LIST=hLoad('list',DEF_HABITS);
  HAB_LOG=hLoad('log',{});
  GRAT_LOG=gratLoad();
  finLoad();
  renderAll();
  if(forcePush){
    showForcePushBanner();
  }else{
    sbPush();
  }
}

function showForcePushBanner(){
  const b=document.createElement('div');
  b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#C9667A;color:#fff;padding:14px 16px;font-family:"DM Sans",sans-serif;font-size:13px;box-shadow:0 4px 12px rgba(0,0,0,.2)';
  b.innerHTML=`<div style="margin-bottom:10px;line-height:1.5">⚠️ Modo recuperación: revisá que Finanzas (y el resto) tenga los datos correctos en <b>este dispositivo</b> antes de subir. Esto va a reemplazar lo que está en la nube.</div>
    <div style="display:flex;gap:8px">
      <button id="fp-confirm" style="background:#fff;color:#C9667A;border:none;border-radius:10px;padding:8px 14px;font-weight:700;font-size:13px">Sí, subir esto a la nube</button>
      <button id="fp-cancel" style="background:rgba(255,255,255,0.2);color:#fff;border:none;border-radius:10px;padding:8px 14px;font-size:13px">Cancelar</button>
    </div>`;
  document.body.appendChild(b);
  document.getElementById('fp-confirm').onclick=async()=>{
    b.innerHTML='<div>Subiendo…</div>';
    SB_SYNC_KEYS.forEach(k=>markUpdated(k));
    sbPulledOnce=true;
    await sbPush(true);
    b.style.background='#3B6D11';
    b.innerHTML='<div>✓ Subido a la nube.</div>';
    setTimeout(()=>b.remove(),3000);
  };
  document.getElementById('fp-cancel').onclick=()=>b.remove();
}
// Si hay un código configurado, pedirlo antes de arrancar la app.
if(localStorage.getItem('hub_pin')){showLockScreen('verify');}else{bootApp();}

// ── PWA: Service Worker para funcionar offline ──
if('serviceWorker' in navigator){
  const swCode=`
    const CACHE='hubeuge-v3';
    self.addEventListener('install',e=>{
      e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./',location.href])));
      self.skipWaiting();
    });
    self.addEventListener('activate',e=>{
      e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
      self.clients.claim();
    });
    self.addEventListener('fetch',e=>{
      const url=new URL(e.request.url);
      // Solo intervenir en pedidos GET al propio sitio (para poder abrir la app offline).
      // Nunca interceptar llamadas a otros orígenes (Supabase, etc.) — si no, un problema
      // de red momentáneo se enmascara con una respuesta en caché y la app cree que
      // sincronizó cuando en realidad el dato nunca llegó a la nube.
      if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
      // "Network-first": siempre intenta traer la versión más nueva primero, y sólo
      // usa lo guardado en caché si no hay conexión — así las actualizaciones de la app
      // llegan enseguida en vez de quedar pisadas por una copia vieja para siempre.
      e.respondWith(
        fetch(e.request).then(r=>{
          caches.open(CACHE).then(c=>c.put(e.request,r.clone()));
          return r;
        }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./')))
      );
    });
  `;
  const blob=new Blob([swCode],{type:'application/javascript'});
  const swUrl=URL.createObjectURL(blob);
  navigator.serviceWorker.register(swUrl).catch(()=>{});
}

// ── Banner "Agregar a inicio" (solo si no está instalada) ──
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();deferredPrompt=e;
  setTimeout(()=>{
    if(deferredPrompt&&!sessionStorage.getItem('pwa-banner-dismissed')){
      const banner=document.createElement('div');
      banner.id='pwa-banner';
      banner.style.cssText='position:fixed;bottom:72px;left:12px;right:12px;background:#C9667A;color:#FAF8F2;border-radius:16px;padding:14px 16px;z-index:8888;display:flex;align-items:center;gap:12px;box-shadow:0 4px 20px rgba(201,102,122,0.3)';
      banner.innerHTML=`
        <div style="font-size:28px">✨</div>
        <div style="flex:1"><div style="font-size:13px;font-weight:700">Instalar HubEuge</div><div style="font-size:11px;opacity:.8">Agregala a tu pantalla de inicio</div></div>
        <button onclick="deferredPrompt.prompt();document.getElementById('pwa-banner').remove()" style="background:#FAF8F2;color:#C9667A;border:none;border-radius:20px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer">Instalar</button>
        <button onclick="sessionStorage.setItem('pwa-banner-dismissed','1');document.getElementById('pwa-banner').remove()" style="background:none;border:none;color:#FAF8F2;font-size:18px;cursor:pointer;padding:0 4px">✕</button>`;
      document.body.appendChild(banner);
    }
  },3000);
});

// ── Instrucciones iOS (Safari no tiene beforeinstallprompt) ──
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone=window.navigator.standalone;
if(isIOS&&!isStandalone&&!sessionStorage.getItem('ios-tip-shown')){
  sessionStorage.setItem('ios-tip-shown','1');
  setTimeout(()=>{
    const tip=document.createElement('div');
    tip.style.cssText='position:fixed;bottom:72px;left:12px;right:12px;background:#C9667A;color:#FAF8F2;border-radius:16px;padding:16px;z-index:8888;box-shadow:0 4px 20px rgba(201,102,122,0.3)';
    tip.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px">
        <div style="font-size:13px;font-weight:700">&#10024; Instalar HubEuge en tu iPhone</div>
        <button onclick="this.parentElement.parentElement.remove()" style="background:none;border:none;color:#FAF8F2;font-size:18px;cursor:pointer;padding:0 4px;line-height:1">&#10005;</button>
      </div>
      <div style="font-size:12px;opacity:.85;line-height:1.6">
        1. Tocá el ícono <strong>compartir</strong> &#x2B06; (abajo en Safari)<br>
        2. Elegí <strong>"Agregar a pantalla de inicio"</strong><br>
        3. Tocá <strong>"Agregar"</strong> — listo &#10003;
      </div>`;
    document.body.appendChild(tip);
    setTimeout(()=>tip.remove(),12000);
  },2000);
}


// ═══════════════════════════════════════
// AGENDA: CALENDARIO + NOTAS
// ═══════════════════════════════════════
var CAL_MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var CAL_DIAS=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
var CAL_TIPOS={
  personal:{l:'Personal',bg:'#E3EEF7',tx:'#2F5573',dot:'#7FA8C9'},
  trabajo:{l:'Trabajo',bg:'#F7E4E1',tx:'#7A3B33',dot:'#D49A8F'},
  nervo:{l:'Nervo',bg:'#F4EADF',tx:'#6E4B2E',dot:'#A87B5E'},
  salud:{l:'Salud',bg:'#E4F0E3',tx:'#355B33',dot:'#8DB88A'},
  recordatorio:{l:'Recordatorio',bg:'#EEE6F4',tx:'#56406B',dot:'#A890C2'},
  cumple:{l:'Cumpleaños',bg:'#FBE8EF',tx:'#7A3550',dot:'#D98BA6'}
};
var cal_view='mes', cal_fecha=new Date(), cal_sel=null, cal_tipo_sel='personal', cal_color_sel='', cal_area_sel='';
function calSetArea(id){cal_area_sel=id;var el=document.getElementById('cal-ev-areas');if(el)el.innerHTML=areaSelectorHTML(cal_area_sel,'calSetArea');}
var CAL_PALETA={
  celeste:{bg:'#E3EEF7',tx:'#2F5573',dot:'#7FA8C9'},
  azul:{bg:'#D9E4F5',tx:'#24406E',dot:'#5B7FC0'},
  salvia:{bg:'#E4F0E3',tx:'#355B33',dot:'#8DB88A'},
  oliva:{bg:'#E9EBD6',tx:'#4E5320',dot:'#9AA05A'},
  mostaza:{bg:'#F8EDCC',tx:'#6B5310',dot:'#D4AE3E'},
  arena:{bg:'#F4EADF',tx:'#6E4B2E',dot:'#A87B5E'},
  terracota:{bg:'#F6DFD3',tx:'#7A3A1E',dot:'#C9714A'},
  coral:{bg:'#F7E4E1',tx:'#7A3B33',dot:'#D49A8F'},
  rosa:{bg:'#FBE8EF',tx:'#7A3550',dot:'#D98BA6'},
  lavanda:{bg:'#EEE6F4',tx:'#56406B',dot:'#A890C2'},
  piedra:{bg:'#ECEAE6',tx:'#4A4540',dot:'#9C958C'}
};
function calCol(ev){var t=calTipo(ev.tipo);var p=ev.color&&CAL_PALETA[ev.color];return p?{l:t.l,bg:p.bg,tx:p.tx,dot:p.dot}:t;}
function calPintarColores(){
  var el=document.getElementById('cal-ev-colores');if(!el)return;
  var base=calTipo(cal_tipo_sel);
  el.innerHTML='<button type="button" title="Color de la categoría" class="cal-cdot'+(!cal_color_sel?' on':'')+'" style="background:'+base.bg+';border-color:'+base.dot+'" onclick="cal_color_sel=\'\';calPintarColores()">A</button>'+
    Object.keys(CAL_PALETA).map(function(k){var p=CAL_PALETA[k];
      return '<button type="button" title="'+k+'" class="cal-cdot'+(cal_color_sel===k?' on':'')+'" style="background:'+p.bg+';border-color:'+p.dot+'" onclick="cal_color_sel=\''+k+'\';calPintarColores()"></button>';}).join('');
}

function calLoad(){try{return JSON.parse(localStorage.getItem('hub_eventos')||'[]')||[];}catch(e){return[];}}
function calStore(arr){localStorage.setItem('hub_eventos',JSON.stringify(arr));markUpdated('hub_eventos');sbSchedulePush();}
function calISO(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function calParse(iso){var p=iso.split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
function calEsc(s){return String(s||'').replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m];});}
var CAL_REP_TXT={diaria:'todos los días',laborables:'de lunes a viernes',semanal:'cada semana',quincenal:'cada 2 semanas',mensual:'cada mes',anual:'cada año'};
var cal_dia_abierto=null;
function calOcurre(e,iso){
  if(!e.rep)return e.fecha===iso;
  if(iso<e.fecha)return false;
  if(e.hasta&&iso>e.hasta)return false;
  if(e.excl&&e.excl.indexOf(iso)>=0)return false;
  var a=calParse(e.fecha),b=calParse(iso),dd=Math.round((b-a)/86400000);
  switch(e.rep){
    case 'diaria':return true;
    case 'laborables':var w=b.getDay();return w>=1&&w<=5;
    case 'semanal':return dd%7===0;
    case 'quincenal':return dd%14===0;
    case 'mensual':var ult=new Date(b.getFullYear(),b.getMonth()+1,0).getDate();
      return a.getDate()===b.getDate()||(a.getDate()>ult&&b.getDate()===ult);
    case 'anual':return a.getMonth()===b.getMonth()&&(a.getDate()===b.getDate()||(a.getMonth()===1&&a.getDate()===29&&b.getDate()===28&&new Date(b.getFullYear(),1,29).getMonth()!==1));
  }
  return false;
}
function calDelDia(iso){return calLoad().filter(function(e){return calOcurre(e,iso)&&(aSection!=='calendario'||areaPasa(e));}).map(function(e){var o=Object.assign({},e);o._dia=iso;return o;}).sort(function(a,b){return(a.horaIni||'99').localeCompare(b.horaIni||'99');});}
function calProximos(desdeISO,dias,max){
  var out=[],d=calParse(desdeISO);
  for(var i=0;i<dias&&out.length<max;i++){var iso=calISO(new Date(d.getFullYear(),d.getMonth(),d.getDate()+i));out=out.concat(calDelDia(iso));}
  return out.slice(0,max);
}
function calRepUI(){
  var r=document.getElementById('cal-ev-rep').value;
  document.getElementById('cal-ev-hasta').style.display=r?'block':'none';document.getElementById('cal-ev-hasta').onchange=calRepUI;
  var t=document.getElementById('cal-rep-txt');
  if(r){var h=document.getElementById('cal-ev-hasta').value;t.textContent='🔁 Se repite '+CAL_REP_TXT[r]+(h?' hasta el '+calParse(h).getDate()+' de '+CAL_MESES[calParse(h).getMonth()]:' (sin fecha de fin — poné una en el cuadro de al lado si querés)');t.style.display='block';}
  else t.style.display='none';
}
function calTipo(t){return CAL_TIPOS[t]||CAL_TIPOS.personal;}

function calSetView(v){cal_view=v;rCalendario();}
function calNav(dir){
  if(cal_view==='mes')cal_fecha=new Date(cal_fecha.getFullYear(),cal_fecha.getMonth()+dir,1);
  else if(cal_view==='semana')cal_fecha=new Date(cal_fecha.getFullYear(),cal_fecha.getMonth(),cal_fecha.getDate()+7*dir);
  else cal_fecha=new Date(cal_fecha.getFullYear(),cal_fecha.getMonth(),cal_fecha.getDate()+dir);
  rCalendario();
}
function calHoy(){cal_fecha=new Date();cal_sel=calISO(new Date());rCalendario();}
function calElegirDia(iso){cal_sel=iso;cal_fecha=calParse(iso);rCalendario();}
function calVerDia(iso){cal_view='dia';cal_fecha=calParse(iso);cal_sel=iso;rCalendario();}

function calPintarTipos(){
  var el=document.getElementById('cal-ev-tipos');if(!el)return;
  el.innerHTML=Object.keys(CAL_TIPOS).map(function(k){var t=CAL_TIPOS[k];
    return '<button type="button" class="'+(k===cal_tipo_sel?'on':'')+'" onclick="cal_tipo_sel=\''+k+'\';if(\''+k+'\'===\'cumple\'&&!document.getElementById(\'cal-ev-rep\').value){document.getElementById(\'cal-ev-rep\').value=\'anual\';calRepUI();}calPintarTipos()"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:'+t.dot+';margin-right:6px"></span>'+t.l+'</button>';}).join('');
  calPintarColores();
}
function calAbrir(ev,fechaISO){
  document.getElementById('cal-ev-titulo').value=ev?ev.titulo:'';
  document.getElementById('cal-ev-fecha').value=ev?ev.fecha:(fechaISO||cal_sel||calISO(new Date()));
  document.getElementById('cal-ev-hora-ini').value=ev?(ev.horaIni||''):'';
  document.getElementById('cal-ev-hora-fin').value=ev?(ev.horaFin||''):'';
  document.getElementById('cal-ev-nota').value=ev?(ev.nota||''):'';
  document.getElementById('cal-ev-id').value=ev?ev.id:'';
  document.getElementById('cal-modal-title').textContent=ev?'Editar evento':'Nuevo evento';
  document.getElementById('cal-ev-rep').value=ev?(ev.rep||''):'';
  document.getElementById('cal-ev-hasta').value=ev?(ev.hasta||''):'';
  var esRep=!!(ev&&ev.rep);
  document.getElementById('cal-btn-eliminar').style.display=ev?'inline-block':'none';
  document.getElementById('cal-btn-eliminar').textContent=esRep?'Borrar todos':'Eliminar';
  document.getElementById('cal-btn-elim-dia').style.display=(esRep&&cal_dia_abierto)?'inline-block':'none';
  if(!ev)cal_dia_abierto=null;
  calRepUI();
  cal_tipo_sel=ev?(ev.tipo||'personal'):'personal';
  cal_color_sel=ev?(ev.color||''):'';
  calSetArea(ev?(ev.area||''):(area_filtro||''));
  calPintarTipos();
  document.getElementById('cal-modal').classList.add('on');
  setTimeout(function(){document.getElementById('cal-ev-titulo').focus();},50);
}
function calAgregarEvento(fechaISO){calAbrir(null,fechaISO);}
function calEditarEvento(id,dia){var ev=calLoad().find(function(e){return String(e.id)===String(id);});cal_dia_abierto=dia||null;if(ev)calAbrir(ev);}
function calCerrarModal(){document.getElementById('cal-modal').classList.remove('on');}
function calRefrescar(){
  if(aSection==='calendario')rCalendario();
  else if(aSection==='dashboard')rDash();
}
function calGuardarEvento(){
  var titulo=document.getElementById('cal-ev-titulo').value.trim();
  var fecha=document.getElementById('cal-ev-fecha').value;
  if(!titulo){document.getElementById('cal-ev-titulo').focus();return;}
  if(!fecha){document.getElementById('cal-ev-fecha').focus();return;}
  var id=document.getElementById('cal-ev-id').value;
  var arr=calLoad();
  var ev={id:id||String(Date.now()),titulo:titulo,fecha:fecha,
    horaIni:document.getElementById('cal-ev-hora-ini').value,
    horaFin:document.getElementById('cal-ev-hora-fin').value,
    tipo:cal_tipo_sel,nota:document.getElementById('cal-ev-nota').value.trim(),
    color:cal_color_sel||'',area:cal_area_sel||'',rep:document.getElementById('cal-ev-rep').value||'',hasta:document.getElementById('cal-ev-rep').value?(document.getElementById('cal-ev-hasta').value||''):''};
  if(!ev.rep){delete ev.rep;delete ev.hasta;}
  if(!ev.color)delete ev.color;
  if(!ev.area)delete ev.area;
  var i=arr.findIndex(function(e){return String(e.id)===String(ev.id);});
  if(i>=0&&ev.rep&&arr[i].excl&&arr[i].fecha===ev.fecha&&arr[i].rep===ev.rep)ev.excl=arr[i].excl;
  if(ev.hasta&&ev.hasta<ev.fecha){alert('La fecha "hasta" tiene que ser después del inicio');return;}
  if(i>=0)arr[i]=ev;else arr.push(ev);
  calStore(arr);
  gcalEnviar('save',ev);
  cal_sel=fecha;
  calCerrarModal();calRefrescar();
  if(typeof showToast==='function')showToast('Guardado ✓');
}
function calEliminarEvento(modo){
  var id=document.getElementById('cal-ev-id').value;if(!id)return;
  var arr=calLoad();var ev=arr.find(function(e){return String(e.id)===String(id);});
  if(modo==='dia'&&ev&&ev.rep&&cal_dia_abierto){
    ev.excl=(ev.excl||[]).concat([cal_dia_abierto]);calStore(arr);gcalEnviar('save',ev);
  }else{
    if(ev&&ev.rep&&!confirm('¿Borrar todas las repeticiones de "'+ev.titulo+'"?'))return;
    gcalEnviar('delete',{id:id});
    calStore(arr.filter(function(e){return String(e.id)!==String(id);}));
  }
  cal_dia_abierto=null;calCerrarModal();calRefrescar();
}
function calChip(ev){var t=calCol(ev);
  return '<div class="nv-ev" style="background:'+t.bg+';color:'+t.tx+'" onclick="event.stopPropagation();calEditarEvento(\''+ev.id+'\',\''+(ev._dia||'')+'\')">'+(ev.horaIni?'<b style="font-weight:600">'+ev.horaIni+'</b> ':'')+(ev.tipo==='cumple'?'🎂 ':'')+calEsc(ev.titulo)+(ev.rep?' <span style="opacity:.6">↻</span>':'')+'</div>';}
function calFila(ev,mostrarFecha){var t=calCol(ev);
  var f='';if(mostrarFecha){var d=calParse(ev._dia||ev.fecha);f=CAL_DIAS[d.getDay()]+' '+d.getDate()+' '+CAL_MESES[d.getMonth()].slice(0,3)+(ev.horaIni?' · ':'');}
  return '<div class="nv-row" onclick="calEditarEvento(\''+ev.id+'\',\''+(ev._dia||'')+'\')"><div class="nv-bar" style="background:'+t.dot+'"></div>'+
    '<div style="flex:1;min-width:0"><div class="nv-rt">'+(ev.tipo==='cumple'?'🎂 ':'')+calEsc(ev.titulo)+'</div><div class="nv-rm">'+(ev.area?areaTag(ev.area):'')+(ev.rep?'↻ '+CAL_REP_TXT[ev.rep]+' · ':'')+f+(ev.horaIni?ev.horaIni+(ev.horaFin?' – '+ev.horaFin:''):(mostrarFecha?'':'Todo el día'))+(ev.nota?' · '+calEsc(ev.nota):'')+'</div></div>'+
    '<span style="font-size:11px;color:'+t.tx+';background:'+t.bg+';padding:3px 8px;border-radius:999px">'+t.l+'</span></div>';}

function rCalMes(){
  var y=cal_fecha.getFullYear(),m=cal_fecha.getMonth(),hoy=calISO(new Date());
  document.getElementById('cal-titulo').textContent=CAL_MESES[m].charAt(0).toUpperCase()+CAL_MESES[m].slice(1)+' '+y;
  var off=(new Date(y,m,1).getDay()+6)%7; // semana empieza lunes
  var dias=new Date(y,m+1,0).getDate();
  var h='<div class="nv-grid">'+['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(function(d){return '<div class="nv-dow">'+d+'</div>';}).join('')+'</div><div class="nv-grid">';
  for(var i=0;i<off;i++)h+='<div class="nv-day out"></div>';
  for(var d=1;d<=dias;d++){
    var iso=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
    var evs=calDelDia(iso);
    var cls='nv-day'+(iso===hoy?' today':'')+(iso===cal_sel?' sel':'');
    h+='<div class="'+cls+'" onclick="calElegirDia(\''+iso+'\')" ondblclick="calAgregarEvento(\''+iso+'\')"><div class="nv-num">'+d+'</div>'+
      (function(){var ch=evs.map(calChip).concat(tarDelDia(iso).map(tarChip));return ch.slice(0,3).join('')+(ch.length>3?'<div class="nv-more">+'+(ch.length-3)+' más</div>':'');})()+
      '<div class="nv-dots">'+evs.slice(0,4).map(function(e){return '<i style="background:'+calCol(e).dot+'"></i>';}).join('')+tarDelDia(iso).filter(function(t){return!t.done;}).slice(0,3).map(function(){return '<i style="background:#8DB0D4"></i>';}).join('')+'</div></div>';
  }
  var resto=(7-(off+dias)%7)%7;for(i=0;i<resto;i++)h+='<div class="nv-day out"></div>';
  document.getElementById('cal-body').innerHTML=h+'</div>';
}
function rCalSemana(){
  var dow=(cal_fecha.getDay()+6)%7;
  var lun=new Date(cal_fecha.getFullYear(),cal_fecha.getMonth(),cal_fecha.getDate()-dow);
  var hoy=calISO(new Date()),dias=[];
  for(var i=0;i<7;i++)dias.push(new Date(lun.getFullYear(),lun.getMonth(),lun.getDate()+i));
  var a=dias[0],z=dias[6];
  document.getElementById('cal-titulo').textContent=a.getMonth()===z.getMonth()?(a.getDate()+' – '+z.getDate()+' de '+CAL_MESES[z.getMonth()]):(a.getDate()+' '+CAL_MESES[a.getMonth()].slice(0,3)+' – '+z.getDate()+' '+CAL_MESES[z.getMonth()].slice(0,3));
  var HH=window.innerWidth<=700?44:48;
  function mins(t){var p=(t||'0:0').split(':');return(+p[0])*60+(+p[1]);}
  var h='<div class="wk"><div class="wk-head"><div></div>';
  dias.forEach(function(d){var iso=calISO(d);
    h+='<div class="wk-hd'+(iso===hoy?' today':'')+'" onclick="calVerDia(\''+iso+'\')"><small>'+CAL_DIAS[d.getDay()]+'</small><b>'+d.getDate()+'</b></div>';});
  h+='</div><div class="wk-all"><div class="wk-lbl">todo<br>el día</div>';
  dias.forEach(function(d){var iso=calISO(d);
    h+='<div class="wk-allc" onclick="calAgregarEvento(\''+iso+'\')">'+calDelDia(iso).filter(function(e){return!e.horaIni;}).map(calChip).join('')+tarDelDia(iso).map(tarChip).join('')+'</div>';});
  h+='</div><div class="wk-scroll" id="wk-scroll"><div class="wk-body"><div class="wk-hours">';
  for(var hr=0;hr<24;hr++)h+='<div>'+(hr?String(hr).padStart(2,'0')+':00':'')+'</div>';
  h+='</div>';
  var primera=24*60;
  dias.forEach(function(d){
    var iso=calISO(d);
    var evs=calDelDia(iso).filter(function(e){return e.horaIni;}).map(function(e){
      var s=mins(e.horaIni),f=e.horaFin?mins(e.horaFin):s+60;if(f<=s)f=s+60;return{e:e,s:s,f:f};});
    // carriles para eventos que se pisan
    var fines=[];evs.forEach(function(x){var l=0;while(fines[l]>x.s)l++;x.l=l;fines[l]=x.f;});
    evs.forEach(function(x){x.n=1+Math.max.apply(null,evs.filter(function(y){return y.s<x.f&&y.f>x.s;}).map(function(y){return y.l;}));if(x.s<primera)primera=x.s;});
    h+='<div class="wk-col'+(iso===hoy?' today':'')+'" style="height:'+(24*HH)+'px" onclick="calClickHora(event,\''+iso+'\')">';
    evs.forEach(function(x){var t=calCol(x.e);var w=100/x.n;
      h+='<div class="wk-ev" style="top:'+(x.s/60*HH+1)+'px;height:'+Math.max((x.f-x.s)/60*HH-2,20)+'px;left:calc('+(x.l*w)+'% + 2px);width:calc('+w+'% - 4px);background:'+t.bg+';color:'+t.tx+';border-color:'+t.dot+'" onclick="event.stopPropagation();calEditarEvento(\''+x.e.id+'\',\''+iso+'\')"><b>'+calEsc(x.e.titulo)+'</b><span>'+x.e.horaIni+(x.e.horaFin?' – '+x.e.horaFin:'')+'</span></div>';});
    if(iso===hoy){var n=new Date();h+='<div class="wk-now" style="top:'+((n.getHours()*60+n.getMinutes())/60*HH)+'px"></div>';}
    h+='</div>';
  });
  h+='</div></div></div>';
  document.getElementById('cal-body').innerHTML=h;
  var sc=document.getElementById('wk-scroll');
  var ahora=new Date();var ini=Math.min(primera,7*60);
  if(dias.some(function(d){return calISO(d)===hoy;}))ini=Math.min(ini,Math.max(ahora.getHours()-1,0)*60);
  if(sc)sc.scrollTop=Math.max(ini/60*HH-8,0);
}
function calClickHora(ev,iso){
  var HH=window.innerWidth<=700?44:48;
  var r=ev.currentTarget.getBoundingClientRect();
  var hr=Math.max(0,Math.min(23,Math.floor((ev.clientY-r.top)/HH)));
  calAbrir(null,iso);
  document.getElementById('cal-ev-hora-ini').value=String(hr).padStart(2,'0')+':00';
  document.getElementById('cal-ev-hora-fin').value=String(Math.min(hr+1,23)).padStart(2,'0')+':'+(hr===23?'59':'00');
}
function rCalDia(){
  var iso=calISO(cal_fecha),d=cal_fecha;
  setTimeout(function(){var el=document.getElementById('cal-lista');if(!el||cal_view!=='dia')return;
    var ts=tarDelDia(iso).sort(tarOrden);
    var hh='<div class="nv-sec">Tareas</div><div class="nv-card">'+(ts.length?ts.map(function(t){return tarFila(t,{fecha:false});}).join(''):'<div class="nv-empty" style="padding:14px">Sin tareas este día</div>')+
      '<div class="tr-add in"><input class="nv-in" id="tar-dia-in" placeholder="Agregar tarea para este día…" onkeydown="if(event.key===\'Enter\')tarAgregarRapido(\'tar-dia-in\',\''+iso+'\')"><button class="nv-btn" onclick="tarAgregarRapido(\'tar-dia-in\',\''+iso+'\')">+</button></div></div>';
    if(iso<=calISO(new Date()))hh+='<div class="nv-sec">Tracker del día</div><div class="nv-card">'+trkHTML(iso,false)+'</div>';
    el.innerHTML=hh;},0);
  document.getElementById('cal-titulo').textContent=CAL_DIAS[d.getDay()]+' '+d.getDate()+' de '+CAL_MESES[d.getMonth()]+' '+d.getFullYear();
  var evs=calDelDia(iso);
  document.getElementById('cal-body').innerHTML=evs.length?evs.map(function(e){return calFila(e,false);}).join('')+
    '<div style="padding:12px 14px"><button class="nv-btn ghost" onclick="calAgregarEvento(\''+iso+'\')">+ Agregar</button></div>'
    :'<div class="nv-empty">Nada agendado este día.<br><br><button class="nv-btn" onclick="calAgregarEvento(\''+iso+'\')">+ Agregar evento</button></div>';
}
function rCalLista(){
  var el=document.getElementById('cal-lista');if(!el)return;
  if(cal_view!=='mes'){el.innerHTML='';return;}
  var h='';
  if(cal_view==='mes'&&cal_sel){
    var d=calParse(cal_sel),evs=calDelDia(cal_sel);
    h+='<div class="nv-sec">'+CAL_DIAS[d.getDay()]+' '+d.getDate()+' de '+CAL_MESES[d.getMonth()]+'</div><div class="nv-card">'+
      (evs.length?evs.map(function(e){return calFila(e,false);}).join(''):'<div class="nv-empty">Nada agendado. <a onclick="calAgregarEvento(\''+cal_sel+'\')">Agregar</a></div>')+
      tarDelDia(cal_sel).sort(tarOrden).map(function(t){return tarFila(t,{fecha:false});}).join('')+'</div>';
  }
  var hoy=calISO(new Date());
  var prox=calProximos(hoy,120,8);
  var _hoy=new Date(),_y=cal_fecha.getFullYear(),_m=cal_fecha.getMonth();
  if(cal_view==='mes'&&(_y<_hoy.getFullYear()||(_y===_hoy.getFullYear()&&_m<_hoy.getMonth())))h+=trkMesHTML(_y,_m,0,'🏆 Logros de '+CAL_MESES[_m]);
  else if(cal_view==='mes'&&_y===_hoy.getFullYear()&&_m===_hoy.getMonth())h+=trkMesHTML(_y,_m,_hoy.getDate(),'Tu '+CAL_MESES[_m]+' hasta hoy');
  h+='<div class="nv-sec">Próximos</div><div class="nv-card">'+(prox.length?prox.map(function(e){return calFila(e,true);}).join(''):'<div class="nv-empty">Todavía no agendaste nada. Tocá <b>+ Evento</b> para empezar.</div>')+'</div>';
  el.innerHTML=h;
}
function rCalendario(){
  var _ca=document.getElementById('cal-areas');if(_ca)_ca.innerHTML=areaFiltroHTML();
  gcalPintarChip();
  ['mes','semana','dia'].forEach(function(t){var b=document.getElementById('cal-tab-'+t);if(b)b.classList.toggle('on',t===cal_view);});
  var n=calDelDia(calISO(new Date())).length;
  var sub=document.getElementById('cal-sub');if(sub)sub.textContent=n?('Hoy tenés '+n+' cosa'+(n>1?'s':'')+' agendada'+(n>1?'s':'')):'Hoy no tenés nada agendado';
  if(cal_view==='mes')rCalMes();else if(cal_view==='semana')rCalSemana();else rCalDia();
  rCalLista();
}

// ── NOTAS ──
var NT_COLORES=['#FFFFFF','#FBF6EE','#F4EADF','#F9E9E7','#EAF2F8','#EDF4EA','#F1ECF6'];
var nt_actual=null;
function notasLoad(){try{var a=JSON.parse(localStorage.getItem('hub_notas')||'[]')||[];
  return a.map(function(n){if(!n.tipo)n.tipo='lista';if(!n.items)n.items=[];if(n.texto==null)n.texto='';return n;});}catch(e){return[];}}
function notasStore(arr){localStorage.setItem('hub_notas',JSON.stringify(arr));markUpdated('hub_notas');sbSchedulePush();}
function ntGet(id){return notasLoad().find(function(n){return n.id===id;});}
function ntUpd(id,fn){var arr=notasLoad();var n=arr.find(function(x){return x.id===id;});if(!n)return;fn(n,arr);n.upd=Date.now();notasStore(arr);}
function ntAuto(t){t.style.height='auto';t.style.height=Math.max(220,t.scrollHeight)+'px';}

function ntNueva(tipo){
  var arr=notasLoad();var n={id:String(Date.now()),tipo:tipo,titulo:'',texto:'',items:[],color:'#FFFFFF',pin:false,upd:Date.now()};
  arr.unshift(n);notasStore(arr);ntAbrir(n.id);
}
function ntAbrir(id){
  var n=ntGet(id);if(!n)return;nt_actual=id;
  document.getElementById('nt-t').value=n.titulo||'';
  var x=document.getElementById('nt-x');x.value=n.texto||'';x.style.display=n.tipo==='nota'?'block':'none';
  document.getElementById('nt-sheet').style.background=n.color||'#fff';
  document.getElementById('nt-convb').textContent=n.tipo==='nota'?'☑ Pasar a lista':'✎ Pasar a texto';
  document.getElementById('nt-pinb').textContent=n.pin?'📌 Desfijar':'📌 Fijar';
  ntPintarColores(n);ntPintarItems();ntPintarAdj();
  document.getElementById('nt-modal').classList.add('on');
  setTimeout(function(){
    if(n.tipo==='nota'){ntAuto(x);(n.titulo?x:document.getElementById('nt-t')).focus();}
    else{var ni=document.getElementById('nt-newitem');(n.titulo&&ni?ni:document.getElementById('nt-t')).focus();}
  },60);
}
function ntPintarColores(n){
  document.getElementById('nt-colores').innerHTML=NT_COLORES.map(function(col){
    return '<button class="nt-dot'+((n.color||'#FFFFFF')===col?' on':'')+'" style="background:'+col+'" onclick="ntColor(\''+col+'\')"></button>';}).join('');
}
function ntColor(col){ntUpd(nt_actual,function(n){n.color=col;});var n=ntGet(nt_actual);document.getElementById('nt-sheet').style.background=col;ntPintarColores(n);}
function ntCampo(k,v){ntUpd(nt_actual,function(n){n[k]=v;});}
function ntPin(){ntUpd(nt_actual,function(n){n.pin=!n.pin;});document.getElementById('nt-pinb').textContent=ntGet(nt_actual).pin?'📌 Desfijar':'📌 Fijar';}
function ntPintarItems(){
  var n=ntGet(nt_actual);var el=document.getElementById('nt-items');
  if(!n||n.tipo!=='lista'){el.innerHTML='';return;}
  el.innerHTML=n.items.map(function(i){
    return '<div class="nt-ed'+(i.done?' done':'')+'"><input type="checkbox" '+(i.done?'checked':'')+' onchange="ntItemToggle(\''+i.id+'\')">'+
      '<input type="text" value="'+calEsc(i.texto)+'" oninput="ntItemTexto(\''+i.id+'\',this.value)" onkeydown="if(event.key===\'Enter\'){event.preventDefault();document.getElementById(\'nt-newitem\').focus();}">'+
      '<button class="nv-x" onclick="ntItemBorrar(\''+i.id+'\')">✕</button></div>';}).join('')+
    '<div class="nt-ed"><span style="width:17px;text-align:center;color:var(--nv-mute)">+</span><input type="text" id="nt-newitem" placeholder="Agregar ítem" onkeydown="if(event.key===\'Enter\'){event.preventDefault();ntItemNuevo(this.value);}"></div>';
}
function ntItemNuevo(t){t=(t||'').trim();if(!t)return;
  ntUpd(nt_actual,function(n){n.items.push({id:String(Date.now()),texto:t,done:false});});
  ntPintarItems();setTimeout(function(){document.getElementById('nt-newitem').focus();},20);}
function ntItemTexto(iid,v){ntUpd(nt_actual,function(n){var i=n.items.find(function(x){return x.id===iid;});if(i)i.texto=v;});}
function ntItemToggle(iid){ntUpd(nt_actual,function(n){var i=n.items.find(function(x){return x.id===iid;});if(i)i.done=!i.done;});ntPintarItems();}
function ntItemBorrar(iid){ntUpd(nt_actual,function(n){n.items=n.items.filter(function(x){return x.id!==iid;});});ntPintarItems();}
function ntConvertir(){
  ntUpd(nt_actual,function(n){
    if(n.tipo==='nota'){n.tipo='lista';n.items=(n.texto||'').split('\n').map(function(s){return s.replace(/^\s*[-•*]\s*/,'').trim();}).filter(Boolean).map(function(s,k){return{id:String(Date.now()+k),texto:s,done:false};});n.texto='';}
    else{n.tipo='nota';n.texto=n.items.map(function(i){return i.texto;}).join('\n');n.items=[];}
  });ntAbrir(nt_actual);
}
function ntBorrar(){if(!confirm('¿Borrar esta nota?'))return;var id=nt_actual;var nb=ntGet(id);(nb&&nb.adj||[]).forEach(function(a){fetch(SB_URL+'/storage/v1/object/'+NT_BUCKET+'/'+a.path,{method:'DELETE',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY}}).catch(function(){});});var arr=notasLoad().filter(function(n){return n.id!==id;});notasStore(arr);nt_actual=null;document.getElementById('nt-modal').classList.remove('on');rNotas();}
function ntCerrar(){
  var ni=document.getElementById('nt-newitem');if(ni&&ni.value.trim())ntItemNuevo(ni.value);
  var n=ntGet(nt_actual);
  if(n&&!n.titulo.trim()&&!n.texto.trim()&&!n.items.length&&!(n.adj&&n.adj.length)){notasStore(notasLoad().filter(function(x){return x.id!==n.id;}));}
  nt_actual=null;document.getElementById('nt-modal').classList.remove('on');
  if(aSection==='notas')rNotas();else if(aSection==='dashboard')rDash();
}
function ntCardToggle(nid,iid){
  var arr=notasLoad();var n=arr.find(function(x){return x.id===nid;});var i=n&&n.items.find(function(x){return x.id===iid;});
  if(i){i.done=!i.done;notasStore(arr);}rNotas();
}
function ntCard(n){
  var cuerpo='';
  if(n.tipo==='nota')cuerpo=n.texto?'<p>'+calEsc(n.texto)+'</p>':'';
  else{var its=n.items.slice().sort(function(a,b){return(a.done?1:0)-(b.done?1:0);});
    cuerpo=its.slice(0,10).map(function(i){return '<div class="nt-li'+(i.done?' done':'')+'"><input type="checkbox" '+(i.done?'checked':'')+' onclick="event.stopPropagation()" onchange="ntCardToggle(\''+n.id+'\',\''+i.id+'\')"><span>'+calEsc(i.texto)+'</span></div>';}).join('')+
      (its.length>10?'<div class="nt-li" style="color:var(--nv-mute)">+ '+(its.length-10)+' más</div>':'');}
  var d=new Date(n.upd||+n.id);var pend=n.tipo==='lista'?n.items.filter(function(i){return!i.done;}).length:0;
  var adj=n.adj||[];var foto=adj.find(function(a){return(a.tipo||'').indexOf('image')===0;});
  return '<div class="nt-card" style="background:'+(n.color||'#fff')+'" onclick="ntAbrir(\''+n.id+'\')">'+(foto?'<div class="nt-cover"><img src="'+foto.url+'" loading="lazy" alt=""></div>':'')+
    (n.titulo?'<h4>'+calEsc(n.titulo)+'</h4>':'')+cuerpo+
    '<div class="nt-foot"><span>'+d.getDate()+' '+CAL_MESES[d.getMonth()].slice(0,3)+(n.tipo==='lista'&&n.items.length?' · '+pend+' pendiente'+(pend!==1?'s':''):'')+'</span><span>'+(adj.length?'📎 '+adj.length+' ':'')+(n.pin?'📌':'')+'</span></div></div>';
}
function rNotas(){
  var cont=document.getElementById('notas-container');if(!cont)return;
  var q=((document.getElementById('nt-buscar')||{}).value||'').toLowerCase().trim();
  var arr=notasLoad().filter(function(n){
    if(!q)return true;
    return (n.titulo+' '+n.texto+' '+n.items.map(function(i){return i.texto;}).join(' ')+' '+(n.adj||[]).map(function(a){return a.nombre;}).join(' ')).toLowerCase().indexOf(q)>=0;});
  arr.sort(function(a,b){return(b.upd||+b.id)-(a.upd||+a.id);});
  if(!arr.length){cont.innerHTML='<div class="nv-card"><div class="nv-empty">'+(q?'No encontré nada con "'+calEsc(q)+'".':'Todavía no tenés notas. Tocá <b>✎ Nota</b> para escribir algo o <b>☑ Lista</b> para una lista de compras.')+'</div></div>';return;}
  var fij=arr.filter(function(n){return n.pin;}),resto=arr.filter(function(n){return!n.pin;});
  var h='';
  if(fij.length)h+='<div class="nv-sec" style="margin-top:0">Fijadas</div><div class="nt-grid">'+fij.map(ntCard).join('')+'</div>'+(resto.length?'<div class="nv-sec">Otras</div>':'');
  h+='<div class="nt-grid">'+resto.map(ntCard).join('')+'</div>';
  cont.innerHTML=h;
}

// ── ADJUNTOS (se guardan en Supabase Storage, carpeta "hub-adjuntos") ──
var NT_BUCKET='hub-adjuntos';
function ntAdjIcono(t,n){t=t||'';n=(n||'').toLowerCase();
  if(t.indexOf('pdf')>=0||n.endsWith('.pdf'))return '📄';
  if(/sheet|excel|csv/.test(t)||/\.(xlsx?|csv)$/.test(n))return '📊';
  if(/word|document/.test(t)||/\.docx?$/.test(n))return '📝';
  if(t.indexOf('audio')>=0)return '🎵';if(t.indexOf('video')>=0)return '🎬';return '📎';}
function ntComprimir(file){
  return new Promise(function(res){
    if(!/^image\/(jpeg|png|webp|heic|heif)/.test(file.type)||file.size<400*1024){res(file);return;}
    var img=new Image();var u=URL.createObjectURL(file);
    img.onload=function(){var M=1800,w=img.width,h=img.height,k=Math.min(1,M/Math.max(w,h));
      var cv=document.createElement('canvas');cv.width=Math.round(w*k);cv.height=Math.round(h*k);
      cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(u);
      cv.toBlob(function(b){res(b&&b.size<file.size?new File([b],file.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'}):file);},'image/jpeg',0.84);};
    img.onerror=function(){URL.revokeObjectURL(u);res(file);};img.src=u;});
}
function ntPintarAdj(subiendo){
  var n=ntGet(nt_actual);var el=document.getElementById('nt-adj');if(!el)return;
  var h=(n&&n.adj||[]).map(function(a){
    var esImg=(a.tipo||'').indexOf('image')===0;
    return '<a class="nt-a" href="'+a.url+'" target="_blank" rel="noopener">'+(esImg?'<img src="'+a.url+'" alt="">':'<div class="nt-f"><b>'+ntAdjIcono(a.tipo,a.nombre)+'</b>'+calEsc(a.nombre)+'</div>')+
      '<button class="nt-del" title="Quitar" onclick="event.preventDefault();event.stopPropagation();ntAdjBorrar(\''+a.id+'\')">✕</button></a>';}).join('');
  (subiendo||[]).forEach(function(nm){h+='<div class="nt-a subiendo"><div class="nt-f"><b>⏳</b>'+calEsc(nm)+'</div></div>';});
  el.innerHTML=h;
}
async function ntSubir(files){
  if(!files||!files.length||!nt_actual)return;
  var id=nt_actual;var lista=Array.prototype.slice.call(files);
  var pend=lista.map(function(f){return f.name;});ntPintarAdj(pend);
  for(var k=0;k<lista.length;k++){
    var f=lista[k];
    if(f.size>25*1024*1024){showToast('"'+f.name+'" pesa más de 25 MB, no se pudo subir');pend.splice(pend.indexOf(f.name),1);continue;}
    try{
      var g=await ntComprimir(f);
      var limpio=(g.name||'archivo').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.\-]+/g,'_');
      var path='notas/'+id+'/'+Date.now()+'_'+limpio;
      var r=await fetch(SB_URL+'/storage/v1/object/'+NT_BUCKET+'/'+path,{method:'POST',
        headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':g.type||'application/octet-stream','x-upsert':'true'},body:g});
      if(!r.ok){var t=await r.text();throw new Error(r.status+' '+t.slice(0,120));}
      var url=SB_URL+'/storage/v1/object/public/'+NT_BUCKET+'/'+path;
      ntUpd(id,function(n){if(!n.adj)n.adj=[];n.adj.push({id:String(Date.now())+k,nombre:f.name,tipo:g.type,url:url,path:path,size:g.size});});
    }catch(e){
      showToast('⚠️ No se pudo subir "'+f.name+'". Si es la primera vez, falta activar los adjuntos en Supabase. ('+(e.message||e)+')');
    }
    pend.splice(pend.indexOf(f.name),1);
    if(nt_actual===id)ntPintarAdj(pend);
  }
  if(aSection==='notas'&&!document.getElementById('nt-modal').classList.contains('on'))rNotas();
}
function ntAdjBorrar(aid){
  if(!confirm('¿Quitar este adjunto?'))return;
  var n=ntGet(nt_actual);var a=n&&(n.adj||[]).find(function(x){return x.id===aid;});if(!a)return;
  ntUpd(nt_actual,function(n){n.adj=(n.adj||[]).filter(function(x){return x.id!==aid;});});
  fetch(SB_URL+'/storage/v1/object/'+NT_BUCKET+'/'+a.path,{method:'DELETE',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY}}).catch(function(){});
  ntPintarAdj();
}

// ═══════════════════════════════════════
// TRACKER DIARIO + LOGROS DEL MES
// Usa los mismos datos que el módulo Hábitos (HAB_LIST / HAB_LOG) y el log de Gym.
// ═══════════════════════════════════════
var TRK_SUGERENCIAS=[
  {g:'Cuerpo',e:'💧',n:'Tomar 2 L de agua',k:'agua'},{g:'Cuerpo',e:'😴',n:'Dormir 7–8 hs',k:'dorm'},{g:'Cuerpo',e:'🚶',n:'Caminar 30 min',k:'camin'},
  {g:'Cuerpo',e:'🥩',n:'Proteína en cada comida',k:'proteína'},{g:'Cuerpo',e:'🥦',n:'Verduras en almuerzo y cena',k:'verduras'},{g:'Cuerpo',e:'🍫',n:'Sin dulces',k:'dulce'},
  {g:'Cuerpo',e:'🌙',n:'Sin picoteo después de cenar',k:'picoteo'},{g:'Cuerpo',e:'🍷',n:'Sin alcohol',k:'alcohol'},{g:'Cuerpo',e:'🤸',n:'Estirar 10 min',k:'estirar'},
  {g:'Cuerpo',e:'💊',n:'Vitaminas',k:'vitam'},{g:'Cuerpo',e:'🧴',n:'Skincare',k:'skin'},
  {g:'Mente',e:'🧘',n:'Respirar / meditar 5 min',k:'medit'},{g:'Mente',e:'📚',n:'Leer 10 min',k:'leer'},{g:'Mente',e:'✍️',n:'Escribir / agradecer',k:'escrib'},
  {g:'Mente',e:'📵',n:'Sin celu antes de dormir',k:'celu'},{g:'Mente',e:'🌿',n:'Salir al aire libre',k:'aire libre'},{g:'Mente',e:'💫',n:'Leer mis afirmaciones',k:'afirmaciones'},
  {g:'Orden y plata',e:'💸',n:'Anotar los gastos del día',k:'gastos'},{g:'Orden y plata',e:'🗓️',n:'Revisar la agenda de mañana',k:'agenda'},{g:'Orden y plata',e:'📥',n:'Mails al día',k:'mails'},
  {g:'Orden y plata',e:'🧹',n:'Ordenar 10 min',k:'orden'},{g:'Orden y plata',e:'🇬🇧',n:'Inglés 15 min',k:'ingl'},
  {g:'Vínculos y yo',e:'📞',n:'Llamar a alguien que quiero',k:'llamar'},{g:'Vínculos y yo',e:'🌸',n:'Un rato para mí',k:'para mí'},{g:'Vínculos y yo',e:'🙏',n:'Algo lindo por otro',k:'por otro'}
];
function trkIdeasHTML(){
  var tiene=(HAB_LIST||[]).map(function(x){return(x.nombre||'').toLowerCase();}).join(' | ');
  var sug=TRK_SUGERENCIAS.filter(function(s){return tiene.indexOf(s.k.toLowerCase())<0;});
  if(!sug.length)return '';
  var gr=[];sug.forEach(function(s){if(gr.indexOf(s.g)<0)gr.push(s.g);});
  return '<div class="he-ideas"><div class="he-ideas-h">💡 Ideas para sumar <span>tocá una y se agrega</span></div>'+gr.map(function(g){
    return '<div class="he-ideas-g">'+g+'</div><div class="trk-sug" style="padding:0 0 4px">'+sug.filter(function(s){return s.g===g;}).map(function(s){return '<button onclick="trkSumar(\''+s.k+'\');trkPintarEditor()">+ '+s.e+' '+s.n+'</button>';}).join('')+'</div>';}).join('')+'</div>';
}
var TRK_COMIDAS=['Desayuno','Almuerzo','Cena'];
function trkLog(iso){return(typeof HAB_LOG!=='undefined'&&HAB_LOG[iso])||{};}
function trkGym(iso){var l=trkLog(iso);return !!(l.trk_gym||(typeof GYM_LOG!=='undefined'&&GYM_LOG[iso]));}
function trkComidas(iso){var a=trkLog(iso).trk_com;return Array.isArray(a)?a:[false,false,false];}
function trkItems(){
  var base=[{id:'trk_com',e:'🥗',n:'3 comidas bien'},{id:'trk_gym',e:'🏋️',n:'Gym'},{id:'trk_pasos',e:'👟',n:'Pasos ('+fmtN(objCfg().pasos)+')'}].filter(function(x){return!trkOculto(x.id);});
  return base.concat((typeof HAB_LIST!=='undefined'?HAB_LIST:[]).map(function(h){return{id:h.id,e:h.emoji||'✓',n:h.nombre};}));
}
function trkHecho(id,iso){
  if(id==='trk_gym')return trkGym(iso);
  if(id==='trk_com')return trkComidas(iso).every(Boolean);
  if(id==='trk_pasos')return pasosDe(iso)>=objCfg().pasos;
  return !!trkLog(iso)[id];
}
var trk_last='',trk_last_t=0;
function trkGuardar(iso){hSave('log',HAB_LOG);trkRefrescar(iso);}
function trkToggle(id,iso){
  trk_last=id;trk_last_t=Date.now();
  if(id==='trk_pasos'){pasosManual(iso);return;}
  if(!HAB_LOG[iso])HAB_LOG[iso]={};
  if(id==='trk_gym'){
    if(typeof GYM_LOG!=='undefined'&&GYM_LOG[iso]&&!HAB_LOG[iso].trk_gym){showToast('Ese día ya tiene un entrenamiento registrado en Gym 💪');return;}
    HAB_LOG[iso].trk_gym=!HAB_LOG[iso].trk_gym;
  }else if(id==='trk_com'){
    var a=trkComidas(iso),todo=a.every(Boolean);HAB_LOG[iso].trk_com=[!todo,!todo,!todo];
  }else HAB_LOG[iso][id]=!HAB_LOG[iso][id];
  trkGuardar(iso);
  var its=trkItems();
  if(iso===calISO(new Date())&&its.every(function(x){return trkHecho(x.id,iso);})){if(typeof fireConfetti==='function')fireConfetti();showToast('✨ ¡Día perfecto! Todo completo');}
}
function trkComida(i,iso){
  if(!HAB_LOG[iso])HAB_LOG[iso]={};
  var a=trkComidas(iso).slice();a[i]=!a[i];HAB_LOG[iso].trk_com=a;trkGuardar(iso);
}
function trkSumar(k){
  var s=TRK_SUGERENCIAS.find(function(x){return x.k===k;});if(!s)return;
  HAB_LIST.push({id:'h'+Date.now(),nombre:s.n,emoji:s.e});hSave('list',HAB_LIST);
  showToast(s.e+' "'+s.n+'" sumado a tu tracker');trkRefrescar();
}
function trkRefrescar(iso){
  if(aSection==='dashboard')rDash();
  else if(aSection==='calendario')rCalendario();
}
function trkHTML(iso,conSugerencias){
  var its=trkItems();var hechos=its.filter(function(x){return trkHecho(x.id,iso);}).length;
  var h='<div class="trk">'+its.map(function(x){
    var ok=trkHecho(x.id,iso);var extra='';
    if(x.id==='trk_pasos'){var pp=pasosDe(iso);extra='<div style="font-size:11px;color:var(--nv-mute);margin-top:2px">'+(pp?fmtN(pp)+' pasos':'tocá para cargar')+'</div>';}
    if(x.id==='trk_com'){var a=trkComidas(iso);
      extra='<div class="trk-meals">'+TRK_COMIDAS.map(function(m,i){return '<button class="'+(a[i]?'on':'')+'" onclick="event.stopPropagation();trkComida('+i+',\''+iso+'\')">'+m+'</button>';}).join('')+'</div>';}
    return '<div class="trk-i'+(ok?' ok':'')+(x.id==='trk_com'?' wide':'')+(x.id===trk_last&&Date.now()-trk_last_t<800?' just':'')+'" onclick="trkToggle(\''+x.id+'\',\''+iso+'\')"><span class="trk-e">'+x.e+'</span><div class="trk-n">'+calEsc(x.n)+extra+'</div><span class="trk-c">'+(ok?'✓':'')+'</span></div>';
  }).join('')+'</div>';
  h+='<div class="trk-foot"><div class="trk-bar"><i style="width:'+(its.length?Math.round(hechos/its.length*100):0)+'%"></i></div><span style="font-size:12px;color:var(--nv-mute)">'+hechos+' de '+its.length+'</span>'+
    '<button class="nt-ib" onclick="trkEditar()">✎ Editar hábitos</button></div>';
  if(false){
    var tiene=its.map(function(x){return x.n.toLowerCase();}).join(' | ');
    var sug=TRK_SUGERENCIAS.filter(function(s){return tiene.indexOf(s.k)<0;}).slice(0,6);
    if(sug.length)h+='<div class="trk-sug"><span style="font-size:12px;color:var(--nv-mute);align-self:center;margin-right:2px">Ideas:</span>'+sug.map(function(s){return '<button onclick="trkSumar(\''+s.k+'\')">+ '+s.e+' '+s.n+'</button>';}).join('')+'</div>';
  }
  return h;
}
function trkResumen(y,m,hastaDia){
  var dias=hastaDia||new Date(y,m+1,0).getDate();var its=trkItems();
  var r=its.map(function(x){var n=0,racha=0,mejor=0;
    for(var d=1;d<=dias;d++){var iso=calISO(new Date(y,m,d));if(trkHecho(x.id,iso)){n++;racha++;if(racha>mejor)mejor=racha;}else racha=0;}
    return{e:x.e,n:x.n,id:x.id,dias:n,mejor:mejor};});
  var perfectos=0;for(var d=1;d<=dias;d++){var iso=calISO(new Date(y,m,d));if(its.length&&its.every(function(x){return trkHecho(x.id,iso);}))perfectos++;}
  return{items:r,dias:dias,perfectos:perfectos};
}
function trkMesHTML(y,m,hastaDia,titulo){
  var R=trkResumen(y,m,hastaDia);
  var gym=R.items.find(function(x){return x.id==='trk_gym';}),com=R.items.find(function(x){return x.id==='trk_com';});
  var mejor=R.items.slice().sort(function(a,b){return b.mejor-a.mejor;})[0];
  var h='<div class="nv-sec">'+titulo+'</div><div class="nv-card"><div class="lg-badges">'+
    (gym?'<div class="lg-b"><b>🏋️ '+gym.dias+'</b><span>días de gym</span></div>':'')+
    (com?'<div class="lg-b"><b>🥗 '+com.dias+'</b><span>días comiendo bien</span></div>':'')+
    '<div class="lg-b"><b>⭐ '+R.perfectos+'</b><span>días perfectos</span></div>'+
    (mejor&&mejor.mejor>1?'<div class="lg-b"><b>🔥 '+mejor.mejor+'</b><span>racha más larga ('+calEsc(mejor.n)+')</span></div>':'')+
    '</div>'+R.items.map(function(x){var p=R.dias?Math.round(x.dias/R.dias*100):0;
      return '<div class="lg-row"><span class="lg-e">'+x.e+'</span><span class="lg-n">'+calEsc(x.n)+'</span><div class="trk-bar"><i style="width:'+p+'%"></i></div><span class="lg-v">'+x.dias+'/'+R.dias+' días</span></div>';}).join('')+'</div>';
  return h;
}

// ── EDITOR DE HÁBITOS (desde el tracker) ──
function trkCfg(){try{var v=localStorage.getItem('hub_trk_cfg');return v?JSON.parse(v):{};}catch(e){return{};}}
function trkCfgSet(o){localStorage.setItem('hub_trk_cfg',JSON.stringify(o));markUpdated('hub_trk_cfg');sbSchedulePush();}
function trkOculto(id){var c=trkCfg();return !!(c.ocultar&&c.ocultar[id]);}
function trkEditar(){trkPintarEditor();document.getElementById('he-modal').classList.add('on');}
function trkCerrarEditor(){
  var n=document.getElementById('he-new-name');if(n&&n.value.trim())trkNuevoHabito();
  document.getElementById('he-modal').classList.remove('on');trkRefrescar();
  if(aSection==='habits'&&typeof rHabits==='function')rHabits();
}
function trkPintarEditor(){
  var fijos=[{id:'trk_com',e:'🥗',n:'3 comidas bien',s:'Desayuno, almuerzo y cena'},{id:'trk_gym',e:'🏋️',n:'Gym',s:'Se tilda solo si registrás un entrenamiento'},{id:'trk_pasos',e:'👟',n:'Pasos',s:'Se tilda solo cuando llegás a tu meta'}];
  var h=fijos.map(function(f){var on=!trkOculto(f.id);
    return '<div class="he-row"><span class="he-emo" style="display:flex;align-items:center;justify-content:center">'+f.e+'</span><div class="he-fixed">'+f.n+'<small>'+f.s+'</small></div>'+
      '<button class="he-sw'+(on?' on':'')+'" title="'+(on?'Ocultar':'Mostrar')+'" onclick="trkFijo(\''+f.id+'\')"></button></div>';}).join('');
  h+=HAB_LIST.map(function(x,i){
    return '<div class="he-row"><input class="he-emo" value="'+calEsc(x.emoji||'')+'" maxlength="4" onchange="trkHabCampo('+i+',\'emoji\',this.value)">'+
      '<input class="he-name" value="'+calEsc(x.nombre||'')+'" onchange="trkHabCampo('+i+',\'nombre\',this.value)">'+
      '<button class="he-ib" title="Subir" '+(i===0?'disabled':'')+' onclick="trkHabMover('+i+',-1)">↑</button>'+
      '<button class="he-ib" title="Bajar" '+(i===HAB_LIST.length-1?'disabled':'')+' onclick="trkHabMover('+i+',1)">↓</button>'+
      '<button class="he-ib" title="Borrar" onclick="trkHabBorrar('+i+')" style="color:#B0675C">✕</button></div>';}).join('');
  if(!HAB_LIST.length)h+='<div class="nv-empty" style="padding:16px">No tenés otros hábitos. Sumá uno abajo.</div>';
  document.getElementById('he-lista').innerHTML=h;
  var tiene=HAB_LIST.map(function(x){return(x.nombre||'').toLowerCase();}).join(' | ');
  var sug=TRK_SUGERENCIAS.filter(function(s){return tiene.indexOf(s.k)<0;});
  document.getElementById('he-sug').innerHTML='';
  document.getElementById('he-lista').innerHTML+=trkIdeasHTML();
}
function trkFijo(id){var c=trkCfg();c.ocultar=c.ocultar||{};c.ocultar[id]=!c.ocultar[id];trkCfgSet(c);trkPintarEditor();}
function trkHabCampo(i,k,v){v=(v||'').trim();if(k==='nombre'&&!v){trkPintarEditor();return;}HAB_LIST[i][k]=v;hSave('list',HAB_LIST);}
function trkHabMover(i,d){var j=i+d;if(j<0||j>=HAB_LIST.length)return;var t=HAB_LIST[i];HAB_LIST[i]=HAB_LIST[j];HAB_LIST[j]=t;hSave('list',HAB_LIST);trkPintarEditor();}
function trkHabBorrar(i){
  if(!confirm('¿Borrar "'+HAB_LIST[i].nombre+'"? Lo que ya marcaste otros días queda guardado igual.'))return;
  HAB_LIST.splice(i,1);hSave('list',HAB_LIST);trkPintarEditor();
}
function trkNuevoHabito(){
  var n=document.getElementById('he-new-name'),e=document.getElementById('he-new-emo');
  var nombre=(n.value||'').trim();if(!nombre){n.focus();return;}
  HAB_LIST.push({id:'h'+Date.now(),nombre:nombre,emoji:(e.value||'').trim()||'✨'});hSave('list',HAB_LIST);
  n.value='';e.value='';trkPintarEditor();setTimeout(function(){n.focus();},30);
}

// ═══════════════════════════════════════
// ÁREAS DE MI VIDA
// ═══════════════════════════════════════
var AREAS_DEF=[
  {id:'mfa',n:'MFA',e:'💼',c:'azul'},
  {id:'wendy',n:'Wendy',e:'📩',c:'lavanda'},
  {id:'nervo',n:'Nervo',e:'✨',c:'arena'},
  {id:'parque',n:'Parque Futura',e:'🏡',c:'salvia'},
  {id:'alquiler',n:'Alquiler',e:'🔑',c:'mostaza'},
  {id:'casa',n:'Casa',e:'🏠',c:'terracota'},
  {id:'familia',n:'Familia',e:'💛',c:'rosa'},
  {id:'personal',n:'Personal',e:'🌿',c:'celeste'}
];
var area_filtro='';
function areasLoad(){try{var v=localStorage.getItem('hub_areas');var a=v?JSON.parse(v):null;return Array.isArray(a)?a:AREAS_DEF.map(function(x){return Object.assign({},x);});}catch(e){return AREAS_DEF.map(function(x){return Object.assign({},x);});}}
function areasStore(a){localStorage.setItem('hub_areas',JSON.stringify(a));markUpdated('hub_areas');sbSchedulePush();}
function areaGet(id){return id?areasLoad().find(function(a){return a.id===id;}):null;}
function areaPal(a){return CAL_PALETA[a&&a.c]||CAL_PALETA.piedra;}
function areaTag(id){var a=areaGet(id);if(!a)return '';var p=areaPal(a);
  return '<span class="ar-tag" style="background:'+p.bg+';color:'+p.tx+'">'+a.e+' '+calEsc(a.n)+'</span>';}
function areaPasa(x){return !area_filtro||x.area===area_filtro;}
function areaFiltroHTML(){
  return '<div class="ar-bar">'+
    '<button class="ar-chip'+(!area_filtro?' on':'')+'" onclick="areaFiltrar(\'\')">Todas</button>'+
    areasLoad().map(function(a){var p=areaPal(a);var on=area_filtro===a.id;
      return '<button class="ar-chip'+(on?' on':'')+'" style="'+(on?'background:'+p.bg+';border-color:'+p.dot+';color:'+p.tx:'')+'" onclick="areaFiltrar(\''+a.id+'\')">'+a.e+' '+calEsc(a.n)+'</button>';}).join('')+
    '<button class="ar-chip ar-edit" title="Editar áreas" onclick="areasEditar()">✎</button></div>';
}
function areaFiltrar(id){area_filtro=id;if(aSection==='calendario')rCalendario();else if(aSection==='tareas')rTareas();}
function areaSelectorHTML(sel,fn){
  return '<button type="button" class="ar-chip'+(!sel?' on':'')+'" onclick="'+fn+'(\'\')">Sin área</button>'+
    areasLoad().map(function(a){var p=areaPal(a);var on=sel===a.id;
      return '<button type="button" class="ar-chip'+(on?' on':'')+'" style="'+(on?'background:'+p.bg+';border-color:'+p.dot+';color:'+p.tx:'')+'" onclick="'+fn+'(\''+a.id+'\')">'+a.e+' '+calEsc(a.n)+'</button>';}).join('');
}
// editor de áreas
function areasEditar(){areasPintarEditor();document.getElementById('ar-modal').classList.add('on');}
function areasCerrar(){var n=document.getElementById('ar-new-name');if(n&&n.value.trim())areaNueva();document.getElementById('ar-modal').classList.remove('on');trkRefrescar();if(aSection==='tareas')rTareas();}
function areasPintarEditor(){
  var a=areasLoad();var cols=Object.keys(CAL_PALETA);
  document.getElementById('ar-lista').innerHTML=a.map(function(x,i){var p=areaPal(x);
    return '<div class="he-row"><input class="he-emo" value="'+calEsc(x.e)+'" maxlength="4" onchange="areaCampo('+i+',\'e\',this.value)">'+
      '<input class="he-name" value="'+calEsc(x.n)+'" onchange="areaCampo('+i+',\'n\',this.value)">'+
      '<button class="cal-cdot" title="Cambiar color" style="background:'+p.bg+';border-color:'+p.dot+';flex-shrink:0" onclick="areaColor('+i+')"></button>'+
      '<button class="he-ib" '+(i===0?'disabled':'')+' onclick="areaMover('+i+',-1)">↑</button>'+
      '<button class="he-ib" '+(i===a.length-1?'disabled':'')+' onclick="areaMover('+i+',1)">↓</button>'+
      '<button class="he-ib" style="color:#B0675C" onclick="areaBorrar('+i+')">✕</button></div>';}).join('');
}
function areaCampo(i,k,v){v=(v||'').trim();var a=areasLoad();if(!v&&k==='n'){areasPintarEditor();return;}a[i][k]=v;areasStore(a);}
function areaColor(i){var a=areasLoad();var cols=Object.keys(CAL_PALETA);var j=(cols.indexOf(a[i].c)+1)%cols.length;a[i].c=cols[j];areasStore(a);areasPintarEditor();}
function areaMover(i,d){var a=areasLoad();var j=i+d;if(j<0||j>=a.length)return;var t=a[i];a[i]=a[j];a[j]=t;areasStore(a);areasPintarEditor();}
function areaBorrar(i){var a=areasLoad();if(!confirm('¿Borrar el área "'+a[i].n+'"? Las tareas y eventos de esa área no se borran, quedan sin área.'))return;a.splice(i,1);areasStore(a);areasPintarEditor();}
function areaNueva(){var n=document.getElementById('ar-new-name'),e=document.getElementById('ar-new-emo');var t=(n.value||'').trim();if(!t){n.focus();return;}
  var a=areasLoad();var cols=Object.keys(CAL_PALETA);a.push({id:'a'+Date.now(),n:t,e:(e.value||'').trim()||'•',c:cols[a.length%cols.length]});areasStore(a);n.value='';e.value='';areasPintarEditor();}

// ═══════════════════════════════════════
// TAREAS CON FECHA
// ═══════════════════════════════════════
var tar_ver_hechas=false, tar_edit=null, tar_area_sel='', tar_prio_sel=false;
function tarLoad(){try{var a=JSON.parse(localStorage.getItem('hub_tareas')||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}}
function tarStore(a){localStorage.setItem('hub_tareas',JSON.stringify(a));markUpdated('hub_tareas');sbSchedulePush();}
function tarHoy(){return calISO(new Date());}
function tarSumarDias(iso,n){var d=calParse(iso);return calISO(new Date(d.getFullYear(),d.getMonth(),d.getDate()+n));}
function tarSiguiente(iso,rep){
  var d=calParse(iso);
  switch(rep){
    case 'diaria':return tarSumarDias(iso,1);
    case 'laborables':var n=tarSumarDias(iso,1);while([0,6].indexOf(calParse(n).getDay())>=0)n=tarSumarDias(n,1);return n;
    case 'semanal':return tarSumarDias(iso,7);
    case 'quincenal':return tarSumarDias(iso,14);
    case 'mensual':var dia=d.getDate();var ult=new Date(d.getFullYear(),d.getMonth()+2,0).getDate();return calISO(new Date(d.getFullYear(),d.getMonth()+1,Math.min(dia,ult)));
    case 'anual':return calISO(new Date(d.getFullYear()+1,d.getMonth(),d.getDate()));
  }
  return iso;
}
function tarMonto(m){if(m===''||m==null)return '';var n=Number(String(m).replace(/[^\d.,-]/g,'').replace(/\./g,'').replace(',','.'));if(isNaN(n))return calEsc(m);return '$ '+n.toLocaleString('es-AR',{maximumFractionDigits:2});}
// Agregar rápido: "pagar luz viernes 10hs $15000 #casa"
function tarParse(txt){
  var r={t:txt,fecha:'',hora:'',monto:'',area:''};var s=' '+txt+' ';
  var hoy=new Date();
  var m;
  // área con #
  var areas=areasLoad();
  s=s.replace(/\s#([\wáéíóúñ]+)/gi,function(_,k){k=k.toLowerCase();var a=areas.find(function(x){return x.id===k||x.n.toLowerCase().replace(/\s+/g,'').indexOf(k)===0;});if(a){r.area=a.id;return ' ';}return _;});
  // monto
  s=s.replace(/\s\$\s?([\d.,]+)(k)?/i,function(_,n,k){r.monto=k?String(Math.round(parseFloat(n.replace(',','.'))*1000)):n;return ' ';});
  // hora
  s=s.replace(/\s(?:a las\s)?(\d{1,2})(?::(\d{2}))?\s?(?:hs|h)\b/i,function(_,h,mi){if(+h<24){r.hora=String(h).padStart(2,'0')+':'+(mi||'00');return ' ';}return _;});
  s=s.replace(/\s(\d{1,2}):(\d{2})\b/,function(_,h,mi){if(+h<24){r.hora=String(h).padStart(2,'0')+':'+mi;return ' ';}return _;});
  // fecha
  if(/\s(hoy)\s/i.test(s)){r.fecha=calISO(hoy);s=s.replace(/\shoy\s/i,' ');}
  else if(/\s(pasado mañana)\s/i.test(s)){r.fecha=tarSumarDias(calISO(hoy),2);s=s.replace(/\spasado mañana\s/i,' ');}
  else if(/\s(mañana|manana)\s/i.test(s)){r.fecha=tarSumarDias(calISO(hoy),1);s=s.replace(/\s(mañana|manana)\s/i,' ');}
  else if((m=s.match(/\s(?:el\s)?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\s/))){var y=m[3]?(m[3].length===2?2000+ +m[3]:+m[3]):hoy.getFullYear();var f=new Date(y,+m[2]-1,+m[1]);if(!m[3]&&calISO(f)<calISO(hoy))f=new Date(y+1,+m[2]-1,+m[1]);r.fecha=calISO(f);s=s.replace(m[0],' ');}
  else{var dias=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
    var norm=s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
    for(var i=0;i<7;i++){var re=new RegExp('\\s(?:el\\s|este\\s|proximo\\s)?'+dias[i]+'\\s');var mm=norm.match(re);
      if(mm){var dif=(i-hoy.getDay()+7)%7;r.fecha=tarSumarDias(calISO(hoy),dif);var idx=mm.index;s=s.slice(0,idx)+' '+s.slice(idx+mm[0].length);break;}}
  }
  r.t=s.replace(/\s+/g,' ').trim()||txt.trim();
  return r;
}
function tarAgregarRapido(inputId,fechaDef){
  var inp=document.getElementById(inputId);var txt=(inp.value||'').trim();if(!txt){inp.focus();return;}
  var p=tarParse(txt);
  var a=tarLoad();
  a.push({id:String(Date.now()),t:p.t,fecha:p.fecha||fechaDef||'',hora:p.hora,area:p.area||(aSection==='tareas'?area_filtro:'')||'',monto:p.monto,done:false,prio:false,nota:'',rep:''});
  tarStore(a);inp.value='';
  showToast('✓ Agregada'+(p.fecha||fechaDef?' para '+tarFechaTxt(p.fecha||fechaDef):''));
  tarRefrescar();setTimeout(function(){var i=document.getElementById(inputId);if(i)i.focus();},30);
}
function tarFechaTxt(iso){
  if(!iso)return 'sin fecha';var h=tarHoy();
  if(iso===h)return 'hoy';if(iso===tarSumarDias(h,1))return 'mañana';if(iso===tarSumarDias(h,-1))return 'ayer';
  var d=calParse(iso);return CAL_DIAS[d.getDay()].toLowerCase()+' '+d.getDate()+' '+CAL_MESES[d.getMonth()].slice(0,3);
}
function tarRefrescar(){
  if(aSection==='tareas')rTareas();else if(aSection==='dashboard')rDash();else if(aSection==='midia'&&typeof rMiDia==='function')rMiDia();else if(aSection==='calendario')rCalendario();
  var rm=document.getElementById('rep-modal');if(rm&&rm.classList.contains('on'))document.getElementById('rep-body').innerHTML=repasoHTML();
}
function tarToggle(id){
  var a=tarLoad();var t=a.find(function(x){return x.id===id;});if(!t)return;
  if(!t.done&&t.rep&&t.fecha){
    // tarea que se repite: queda registrada como hecha y pasa a la próxima fecha
    a.push(Object.assign({},t,{id:String(Date.now()),done:true,doneAt:Date.now(),rep:'',deRep:t.id}));
    t.fecha=tarSiguiente(t.fecha,t.rep);
    showToast('✓ Hecha · la próxima es '+tarFechaTxt(t.fecha));
  }else{t.done=!t.done;t.doneAt=t.done?Date.now():0;}
  tarStore(a);tarRefrescar();
}
function tarToggleAnim(id,btn){
  var row=btn&&btn.closest('.tr-row');
  if(row&&!row.classList.contains('done')){btn.textContent='✓';row.classList.add('saliendo');setTimeout(function(){tarToggle(id);},360);}
  else tarToggle(id);
}
function tarPrio(id){var a=tarLoad();var t=a.find(function(x){return x.id===id;});if(t){t.prio=!t.prio;tarStore(a);tarRefrescar();}}
function tarMover(id,cuando){
  var a=tarLoad();var t=a.find(function(x){return x.id===id;});if(!t)return;var h=tarHoy();
  if(cuando==='hoy')t.fecha=h;else if(cuando==='manana')t.fecha=tarSumarDias(h,1);
  else if(cuando==='lunes'){var d=new Date();var dif=(8-d.getDay())%7||7;t.fecha=tarSumarDias(h,dif);}
  else if(cuando==='sin')t.fecha='';
  tarStore(a);tarRefrescar();
}
function tarFila(t,opts){
  opts=opts||{};var h=tarHoy();var atrasada=!t.done&&t.fecha&&t.fecha<h;
  var meta=[];
  if(opts.fecha!==false&&t.fecha)meta.push('<span style="'+(atrasada?'color:#B0675C;font-weight:600':'')+'">'+tarFechaTxt(t.fecha)+'</span>');
  if(t.hora)meta.push(t.hora);
  if(t.monto)meta.push('<b style="color:var(--nv-ink);font-weight:600">'+tarMonto(t.monto)+'</b>');
  if(t.rep)meta.push('↻ '+CAL_REP_TXT[t.rep]);
  if(t.nota)meta.push(calEsc(t.nota));
  return '<div class="tr-row'+(t.done?' done':'')+'">'+
    '<button class="tr-chk" onclick="tarToggleAnim(\''+t.id+'\',this)">'+(t.done?'✓':'')+'</button>'+
    '<div class="tr-body" onclick="tarAbrir(\''+t.id+'\')"><div class="tr-t">'+calEsc(t.t)+'</div>'+
      ((meta.length||t.area)?'<div class="tr-m">'+(t.area?areaTag(t.area):'')+meta.join(' · ')+'</div>':'')+'</div>'+
    (opts.mover&&!t.done?'<div class="tr-mv"><button onclick="tarMover(\''+t.id+'\',\'manana\')">Mañana</button><button onclick="tarMover(\''+t.id+'\',\'lunes\')">Lunes</button></div>':'')+
    '<button class="tr-star'+(t.prio?' on':'')+'" title="Importante" onclick="tarPrio(\''+t.id+'\')">★</button></div>';
}
function tarOrden(a,b){return (b.prio?1:0)-(a.prio?1:0)||((a.fecha||'9999')+(a.hora||'99')).localeCompare((b.fecha||'9999')+(b.hora||'99'));}
function tarGrupo(titulo,lista,opts,clase){if(!lista.length)return '';
  return '<div class="nv-sec '+(clase||'')+'">'+titulo+' <span style="opacity:.6">'+lista.length+'</span></div><div class="nv-card">'+lista.sort(tarOrden).map(function(t){return tarFila(t,opts);}).join('')+'</div>';}
function rTareas(){
  var el=document.getElementById('tar-root');if(!el)return;
  var h=tarHoy(),man=tarSumarDias(h,1),sem=tarSumarDias(h,7);
  var all=tarLoad().filter(areaPasa);var pend=all.filter(function(t){return!t.done;});
  var atr=pend.filter(function(t){return t.fecha&&t.fecha<h;}),hoy=pend.filter(function(t){return t.fecha===h;}),
      mna=pend.filter(function(t){return t.fecha===man;}),semana=pend.filter(function(t){return t.fecha>man&&t.fecha<=sem;}),
      despues=pend.filter(function(t){return t.fecha>sem;}),sinf=pend.filter(function(t){return!t.fecha;});
  var hechas=all.filter(function(t){return t.done&&(Date.now()-(t.doneAt||0))<7*86400000;}).sort(function(a,b){return(b.doneAt||0)-(a.doneAt||0);});
  var html=
    '<div class="v6-add"><span class="pl">+</span><input id="tar-rapido" placeholder="'+(window.innerWidth<700?'Escribí una tarea…':'Escribí una tarea… ej: pagar cuota viernes 10hs #parque')+'" title="Podés escribir hoy, mañana, un día (viernes, 15/11), una hora (10hs), un monto ($85000) y el área con #" onkeydown="if(event.key===\'Enter\')tarAgregarRapido(\'tar-rapido\')"><button class="v6-det" onclick="tarAbrir()">Detalles</button></div>'+
    areaFiltroHTML();
  if(!pend.length)html+='<div class="nv-card" style="margin-top:12px"><div class="nv-empty">'+(area_filtro?'No hay pendientes en esta área. ':'No tenés pendientes. ')+'🎉</div></div>';
  html+=tarGrupo('Atrasadas',atr,{mover:true},'tr-red')+tarGrupo('Hoy',hoy,{fecha:false})+tarGrupo('Mañana',mna,{fecha:false})+
        tarGrupo('Próximos 7 días',semana)+tarGrupo('Más adelante',despues)+tarGrupo('Sin fecha',sinf);
  if(hechas.length){html+='<div class="nv-sec" style="cursor:pointer" onclick="tar_ver_hechas=!tar_ver_hechas;rTareas()">'+(tar_ver_hechas?'▾':'▸')+' Hechas esta semana <span style="opacity:.6">'+hechas.length+'</span></div>';
    if(tar_ver_hechas)html+='<div class="nv-card">'+hechas.map(function(t){return tarFila(t);}).join('')+'</div>';}
  el.innerHTML=html;
}
// editor de tarea
function tarAbrir(id){
  var t=id?tarLoad().find(function(x){return x.id===id;}):null;tar_edit=t?t.id:null;
  document.getElementById('tar-m-title').textContent=t?'Editar tarea':'Nueva tarea';
  document.getElementById('tar-t').value=t?t.t:'';
  document.getElementById('tar-fecha').value=t?(t.fecha||''):(aSection==='dashboard'?tarHoy():'');
  document.getElementById('tar-hora').value=t?(t.hora||''):'';
  document.getElementById('tar-monto').value=t?(t.monto||''):'';
  document.getElementById('tar-rep').value=t?(t.rep||''):'';
  document.getElementById('tar-nota').value=t?(t.nota||''):'';
  tar_area_sel=t?(t.area||''):(aSection==='tareas'?area_filtro:'');tar_prio_sel=t?!!t.prio:false;
  tarPintarArea();
  document.getElementById('tar-borrar').style.display=t?'inline-block':'none';
  document.getElementById('tar-modal').classList.add('on');
  setTimeout(function(){document.getElementById('tar-t').focus();},50);
}
function tarSetArea(id){tar_area_sel=id;tarPintarArea();}
function tarPintarArea(){document.getElementById('tar-areas').innerHTML=areaSelectorHTML(tar_area_sel,'tarSetArea');
  var b=document.getElementById('tar-prio');b.classList.toggle('on',tar_prio_sel);b.textContent=tar_prio_sel?'★ Importante':'☆ Marcar importante';}
function tarCerrar(){document.getElementById('tar-modal').classList.remove('on');tar_edit=null;}
function tarGuardar(){
  var tt=document.getElementById('tar-t').value.trim();if(!tt){document.getElementById('tar-t').focus();return;}
  var rep=document.getElementById('tar-rep').value,fecha=document.getElementById('tar-fecha').value;
  if(rep&&!fecha){alert('Para que se repita, ponele una fecha');return;}
  var a=tarLoad();var t=tar_edit?a.find(function(x){return x.id===tar_edit;}):null;
  var datos={t:tt,fecha:fecha,hora:document.getElementById('tar-hora').value,monto:document.getElementById('tar-monto').value.trim(),
    rep:rep,nota:document.getElementById('tar-nota').value.trim(),area:tar_area_sel,prio:tar_prio_sel};
  if(t)Object.assign(t,datos);else a.push(Object.assign({id:String(Date.now()),done:false},datos));
  tarStore(a);tarCerrar();tarRefrescar();showToast('Guardado ✓');
}
function tarBorrar(){if(!tar_edit||!confirm('¿Borrar esta tarea?'))return;tarStore(tarLoad().filter(function(x){return x.id!==tar_edit;}));tarCerrar();tarRefrescar();}
function tarDelDia(iso){return tarLoad().filter(function(t){return t.fecha===iso&&(aSection!=='calendario'||areaPasa(t));});}
function tarChip(t){return '<div class="nv-ev tr-chip'+(t.done?' done':'')+'" onclick="event.stopPropagation();tarAbrir(\''+t.id+'\')">'+'<span class="tr-g">'+(t.done?'✓':'○')+' </span>'+calEsc(t.t)+'</div>';}
// Hoy: tareas de hoy + atrasadas
function tarHoyHTML(){
  var h=tarHoy();var a=tarLoad();
  var pend=a.filter(function(t){return!t.done&&t.fecha&&t.fecha<=h;}).sort(tarOrden);
  var hechasHoy=a.filter(function(t){return t.done&&t.doneAt&&calISO(new Date(t.doneAt))===h;}).length;
  return '<div class="nv-sec">Tareas de hoy'+(hechasHoy?' <span style="opacity:.6;text-transform:none;letter-spacing:0">· '+hechasHoy+' hecha'+(hechasHoy>1?'s':'')+' ✓</span>':'')+'</div><div class="nv-card">'+
    (pend.length?pend.map(function(t){return tarFila(t,{fecha:t.fecha<h,mover:t.fecha<h});}).join(''):'<div class="nv-empty" style="padding:16px">Nada pendiente para hoy 🙌</div>')+
    '<div class="tr-add in"><input class="nv-in" id="tar-hoy-in" placeholder="Agregar tarea para hoy…" onkeydown="if(event.key===\'Enter\')tarAgregarRapido(\'tar-hoy-in\',\''+h+'\')"><button class="nv-btn" onclick="tarAgregarRapido(\'tar-hoy-in\',\''+h+'\')">+</button></div></div>';
}

// ═══════════════════════════════════════
// REPASO SEMANAL (domingo)
// ═══════════════════════════════════════
function repasoHTML(){
  var hoy=new Date();var dow=(hoy.getDay()+6)%7;
  var lun=new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()-dow);var dom=new Date(lun.getFullYear(),lun.getMonth(),lun.getDate()+6);
  var lunISO=calISO(lun),domISO=calISO(dom),h=tarHoy();
  var a=tarLoad();
  var hechas=a.filter(function(t){return t.done&&t.doneAt&&calISO(new Date(t.doneAt))>=lunISO&&calISO(new Date(t.doneAt))<=domISO;});
  var pend=a.filter(function(t){return!t.done&&t.fecha&&t.fecha<=domISO;}).sort(tarOrden);
  // hábitos de la semana
  var dias=[];for(var i=0;i<7;i++)dias.push(calISO(new Date(lun.getFullYear(),lun.getMonth(),lun.getDate()+i)));
  var its=trkItems();
  var habHTML=its.map(function(x){var n=0;var dots=dias.map(function(d){var ok=d<=h&&trkHecho(x.id,d);if(ok)n++;return '<i class="'+(ok?'ok':(d>h?'fut':''))+'"></i>';}).join('');
    return '<div class="rp-hab"><span>'+x.e+'</span><span class="rp-hn">'+calEsc(x.n)+'</span><span class="rp-dots">'+dots+'</span><span class="rp-hv">'+n+'/7</span></div>';}).join('');
  // semana que viene
  var prox=[];for(var j=1;j<=7;j++){var d=calISO(new Date(dom.getFullYear(),dom.getMonth(),dom.getDate()+j));
    var evs=calDelDia(d),ts=tarLoad().filter(function(t){return!t.done&&t.fecha===d;});
    if(evs.length||ts.length){var dd=calParse(d);prox.push('<div class="rp-dia"><b>'+CAL_DIAS[dd.getDay()]+' '+dd.getDate()+'</b><div>'+
      evs.map(function(e){return '<span class="rp-it">'+(e.horaIni?e.horaIni+' ':'')+calEsc(e.titulo)+'</span>';}).join('')+
      ts.map(function(t){return '<span class="rp-it">○ '+calEsc(t.t)+(t.monto?' · '+tarMonto(t.monto):'')+'</span>';}).join('')+'</div></div>');}}
  return '<div class="lg-badges"><div class="lg-b"><b>✓ '+hechas.length+'</b><span>tareas hechas</span></div><div class="lg-b"><b>○ '+pend.length+'</b><span>quedaron pendientes</span></div></div>'+
    (pend.length?'<div class="rp-sub">Lo que quedó pendiente — movelo o tildalo</div>'+pend.map(function(t){return tarFila(t,{mover:true});}).join(''):'<div class="rp-sub">No quedó nada pendiente 🎉</div>')+
    '<div class="rp-sub">Tus hábitos esta semana</div>'+habHTML+
    '<div class="rp-sub">La semana que viene</div>'+(prox.length?prox.join(''):'<div class="nv-empty" style="padding:12px">Nada agendado todavía.</div>');
}
function repasoAbrir(){document.getElementById('rep-body').innerHTML=repasoHTML();document.getElementById('rep-modal').classList.add('on');}

// ═══════════════════════════════════════
// MENÚ ABAJO (celu)
// ═══════════════════════════════════════
function tabbarActualizar(){
  document.querySelectorAll('#nv-tabbar button[data-s]').forEach(function(b){
    var s=b.getAttribute('data-s');var on=s===aSection||(s==='mas'&&['midia','dashboard','calendario','tareas','notas'].indexOf(aSection)<0);
    b.classList.toggle('on',on);});
}
function masAbrir(){document.getElementById('mas-modal').classList.add('on');}
function masIr(s){document.getElementById('mas-modal').classList.remove('on');goSection(s);}

// sub-pestañas de Bienestar / Personal
var MENU_GRUPOS={bienestar:[['objetivo','🎯 Objetivo'],['habits','✅ Hábitos'],['gym','🏋️ Gym'],['nutricion','🩺 Salud']],personal:[['metas','🎯 Metas'],['gratitud','✍️ Escritura']]};
function grpDe(s){for(var g in MENU_GRUPOS){if(MENU_GRUPOS[g].some(function(x){return x[0]===s;}))return g;}return null;}
function grpActualizar(){
  var g=grpDe(aSection);var el=document.getElementById('grp-tabs');
  if(!g){if(el)el.remove();return;}
  if(!el){el=document.createElement('div');el.id='grp-tabs';var ca=document.getElementById('content-area');if(ca)ca.prepend(el);}
  el.innerHTML=MENU_GRUPOS[g].map(function(x){return '<button class="'+(x[0]===aSection?'on':'')+'" onclick="goSection(\''+x[0]+'\')">'+x[1]+'</button>';}).join('');
  document.querySelectorAll('#main-nav a[data-grp]').forEach(function(a){a.classList.toggle('active',a.getAttribute('data-grp')===g);});
}

// ═══════════════════════════════════════
// MI OBJETIVO: perder grasa con ritmo
// ═══════════════════════════════════════
var OBJ_DEF={pasos:8000,gym:3,comidas:5,pesoMeta:''};
function objCfg(){try{var v=localStorage.getItem('hub_obj');return Object.assign({},OBJ_DEF,v?JSON.parse(v):{});}catch(e){return Object.assign({},OBJ_DEF);}}
function objCfgSet(o){localStorage.setItem('hub_obj',JSON.stringify(o));markUpdated('hub_obj');sbSchedulePush();}
function pasosLoad(){try{return JSON.parse(localStorage.getItem('hub_pasos')||'{}')||{};}catch(e){return{};}}
function pasosStore(p){localStorage.setItem('hub_pasos',JSON.stringify(p));markUpdated('hub_pasos');sbSchedulePush();}
function pasosDe(iso){var v=pasosLoad()[iso];return typeof v==='number'?v:(v?Number(v)||0:0);}
function pesoLoad(){try{return JSON.parse(localStorage.getItem('hub_peso')||'{}')||{};}catch(e){return{};}}
function pesoStore(p){localStorage.setItem('hub_peso',JSON.stringify(p));markUpdated('hub_peso');sbSchedulePush();}
function fmtN(n){return Math.round(n).toLocaleString('es-AR');}

// ── pasos automáticos (iPhone → Atajos → Google Apps Script → Hub) ──
var pasos_ult_sync=0;
function pasosSync(forzar){
  var u=typeof gcalUrl==='function'?gcalUrl():'';if(!u)return Promise.resolve(false);
  if(!forzar&&Date.now()-pasos_ult_sync<60000)return Promise.resolve(false);
  pasos_ult_sync=Date.now();
  return fetch(u+(u.indexOf('?')>=0?'&':'?')+'action=pasos').then(function(r){return r.json();}).then(function(m){
    if(!m||typeof m!=='object')return false;
    var p=pasosLoad(),cambio=false;
    Object.keys(m).forEach(function(k){if(!/^\d{4}-\d{2}-\d{2}$/.test(k))return;var n=Number(m[k])||0;if(n>0&&n!==p[k]){p[k]=n;cambio=true;}});
    if(cambio){pasosStore(p);if(aSection==='dashboard')rDash();else if(aSection==='objetivo')rObjetivo();}
    return cambio;
  }).catch(function(){return false;});
}
function pasosManual(iso){
  iso=iso||calISO(new Date());
  var v=prompt('¿Cuántos pasos hiciste el '+tarFechaTxt(iso)+'?',pasosDe(iso)||'');
  if(v===null)return;var n=Math.max(0,Math.round(Number(String(v).replace(/[^\d]/g,''))||0));
  var p=pasosLoad();if(n)p[iso]=n;else delete p[iso];pasosStore(p);
  if(aSection==='dashboard')rDash();else if(aSection==='objetivo')rObjetivo();else if(aSection==='calendario')rCalendario();
}

// ── semana actual ──
function objSemana(){
  var hoy=new Date();var dow=(hoy.getDay()+6)%7;var cfg=objCfg();var h=calISO(hoy);
  var dias=[];for(var i=0;i<=dow;i++)dias.push(calISO(new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()-dow+i)));
  var conPasos=dias.filter(function(d){return pasosDe(d)>0;});
  var prom=conPasos.length?conPasos.reduce(function(a,d){return a+pasosDe(d);},0)/conPasos.length:0;
  var gym=dias.filter(function(d){return trkGym(d);}).length;
  var com=dias.filter(function(d){return trkComidas(d).every(Boolean);}).length;
  return{dias:dias,diaN:dow+1,prom:prom,gym:gym,com:com,cfg:cfg,hoy:h};
}
function objRing(val,meta,label,sub,color){
  var p=meta?Math.min(1,val/meta):0;var R=30,C=2*Math.PI*R;
  return '<div class="ob-ring"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="'+R+'" class="bg"/><circle cx="36" cy="36" r="'+R+'" class="fg" style="opacity:'+(p>0?1:0)+';stroke:'+(p>=1?'#7BB37A':color)+';stroke-dasharray:'+(C*p)+' '+C+'"/></svg>'+
    '<div class="ob-rv">'+(p>=1?'✓':Math.round(p*100)+'%')+'</div><b>'+label+'</b><span>'+sub+'</span></div>';
}
function objAnillosHTML(){
  var s=objSemana(),c=s.cfg;
  return '<div class="ob-rings">'+
    objRing(s.prom,c.pasos,'Pasos',(s.prom?fmtN(s.prom):'—')+' / '+fmtN(c.pasos)+' prom.','#C27C8E')+
    objRing(s.gym,c.gym,'Gym',s.gym+' de '+c.gym+' días','#5B7FC0')+
    objRing(s.com,c.comidas,'Comer bien',s.com+' de '+c.comidas+' días','#8DB88A')+
  '</div>';
}

// ── tips ──
var OBJ_TIPS=[
  'La constancia gana. Un día flojo no arruina nada: lo que importa es lo que hacés la mayoría de los días.',
  'Sumá proteína en cada comida (huevo, pollo, carne, pescado, yogur, legumbres): te deja más saciada y cuida el músculo.',
  'Media porción del plato con verduras: más volumen, más fibra, menos hambre.',
  'Caminar es de lo más efectivo y menos cansador para quemar grasa. Una caminata de 20 minutos suma unos 2.000 pasos.',
  'El entrenamiento de fuerza le dice a tu cuerpo "este músculo se queda". Eso hace que lo que perdés sea grasa.',
  'Dormir mal aumenta el hambre al día siguiente. Apuntá a 7–8 horas.',
  'Tomá un vaso de agua antes de cada comida. A veces la sed se disfraza de hambre.',
  'Planificá la comida de mañana hoy: decidir con hambre es lo que más nos complica.',
  'Pesate una vez por semana, mismo día, en ayunas. El peso sube y baja día a día; lo que importa es la tendencia.',
  'Las medidas (cintura) a veces bajan aunque la balanza no se mueva. Medite cada 2 semanas.',
  'Dejá a mano opciones fáciles: fruta lavada, yogur, huevos duros. Lo que está a la vista es lo que se come.',
  'Si comiste de más, la próxima comida es normal. Nada de "compensar" salteándote comidas.',
  'Hablar por teléfono caminando, estacionar más lejos, subir escaleras: todo suma pasos sin pensar.',
  'Las bebidas también cuentan: gaseosas, jugos y alcohol suman mucho sin llenar.',
  'Comé sentada y sin pantalla cuando puedas: te das cuenta antes de que estás llena.',
  'No hace falta ser perfecta, hace falta no abandonar. El 80% bien sostenido le gana al 100% dos semanas.',
  'Después de cenar, 10 minutos de caminata ayudan a la digestión y suman pasos.',
  'Si el gym te cuesta, la regla de los 5 minutos: andá y hacé 5. Casi siempre terminás quedándote.',
  'Celebrá lo que sí hiciste. Mirar el progreso motiva más que mirar lo que falta.',
  'El estrés también da hambre. Respirar 2 minutos antes de abrir la heladera ayuda a distinguir hambre de ansiedad.'
];
function objTip(){
  var s=objSemana(),c=s.cfg,ahora=new Date(),p=pasosDe(s.hoy);
  // tips según cómo vas
  if(ahora.getHours()>=16&&p>0&&p<c.pasos){var f=c.pasos-p;return '🚶 Te faltan '+fmtN(f)+' pasos para tu meta de hoy. Una caminata de '+Math.max(10,Math.round(f/100))+' minutos y listo.';}
  if(s.diaN>=4&&s.gym<Math.ceil(c.gym*s.diaN/7)-0&&s.gym<c.gym)return '🏋️ Esta semana llevás '+s.gym+' de '+c.gym+' días de gym. Si vas hoy o mañana, llegás bien.';
  if(s.gym>=c.gym&&s.com>=Math.min(c.comidas,s.diaN))return '🔥 ¡Vas impecable esta semana! Gym cumplido y comiendo bien. Así se ve el ritmo.';
  var d=Math.floor((new Date(ahora.getFullYear(),ahora.getMonth(),ahora.getDate())-new Date(2026,0,1))/86400000);
  return '💡 '+OBJ_TIPS[((d%OBJ_TIPS.length)+OBJ_TIPS.length)%OBJ_TIPS.length];
}

// ── tarjeta para Hoy ──
function objHoyHTML(){
  var c=objCfg(),h=calISO(new Date()),p=pasosDe(h),pct=Math.min(100,Math.round(p/c.pasos*100));
  return '<div class="nv-sec">🎯 Mi objetivo</div><div class="nv-card">'+
    '<div class="ob-tip">'+objTip()+'</div>'+
    '<div class="ob-steps" onclick="pasosManual()" title="Tocá para cargar a mano"><div><b>'+(p?fmtN(p):'—')+'</b><span>pasos hoy · meta '+fmtN(c.pasos)+'</span></div><div class="trk-bar"><i style="width:'+pct+'%;background:'+(pct>=100?'#7BB37A':'#C27C8E')+'"></i></div></div>'+
    '<div style="padding:0 6px">'+objAnillosHTML()+'</div>'+
    '<div class="trk-foot" style="padding-top:4px"><span style="font-size:12px;color:var(--nv-mute)">Esta semana</span><button class="nt-ib" onclick="goSection(\'objetivo\')">Ver todo →</button></div></div>';
}

// ── gráficos ──
function objBarras(){
  var c=objCfg(),hoy=new Date(),dias=[];
  for(var i=13;i>=0;i--)dias.push(calISO(new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()-i)));
  var max=Math.max(c.pasos*1.25,Math.max.apply(null,dias.map(pasosDe)));
  var W=560,H=150,bw=W/14,metaY=H-(c.pasos/max)*H;
  var bars=dias.map(function(d,i){var v=pasosDe(d),hh=v/max*H,dd=calParse(d);
    return '<g onclick="pasosManual(\''+d+'\')" style="cursor:pointer"><title>'+tarFechaTxt(d)+': '+(v?fmtN(v):'sin datos')+' pasos</title>'+
      '<rect x="'+(i*bw+4)+'" y="'+(H-hh)+'" width="'+(bw-8)+'" height="'+Math.max(hh,v?2:0)+'" rx="5" fill="'+(v>=c.pasos?'#8DB88A':'#D9C3B0')+'"/>'+
      (v?'':'<rect x="'+(i*bw+4)+'" y="'+(H-3)+'" width="'+(bw-8)+'" height="3" rx="1.5" fill="#EDE6DE"/>')+
      '<text x="'+(i*bw+bw/2)+'" y="'+(H+16)+'" text-anchor="middle" class="ob-ax">'+CAL_DIAS[dd.getDay()].charAt(0)+'</text>'+
      (d===calISO(hoy)?'<circle cx="'+(i*bw+bw/2)+'" cy="'+(H+24)+'" r="2" fill="#C27C8E"/>':'')+'</g>';}).join('');
  return '<svg viewBox="0 0 '+W+' '+(H+28)+'" class="ob-svg">'+bars+
    '<line x1="0" x2="'+W+'" y1="'+metaY+'" y2="'+metaY+'" stroke="#C27C8E" stroke-dasharray="4 4" stroke-width="1.2"/>'+
    '<text x="'+(W-2)+'" y="'+(metaY-5)+'" text-anchor="end" class="ob-ax" style="fill:#A35E70">meta '+fmtN(c.pasos)+'</text></svg>';
}
function objPesoGraf(){
  var p=pesoLoad();var ks=Object.keys(p).filter(function(k){return p[k]&&p[k].peso;}).sort().slice(-16);
  if(ks.length<2)return '<div class="nv-empty" style="padding:14px">'+(ks.length?'Cuando tengas 2 registros vas a ver tu evolución acá.':'Registrá tu peso una vez por semana para ver tu evolución.')+'</div>';
  var vals=ks.map(function(k){return Number(p[k].peso);});var mn=Math.min.apply(null,vals)-0.8,mx=Math.max.apply(null,vals)+0.8;
  var W=560,H=140,step=W/(ks.length-1);
  var pts=vals.map(function(v,i){return[(i*step),H-(v-mn)/(mx-mn)*H];});
  var path=pts.map(function(q,i){return(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);}).join(' ');
  return '<svg viewBox="-10 -10 '+(W+20)+' '+(H+34)+'" class="ob-svg"><path d="'+path+'" fill="none" stroke="#C27C8E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'+
    pts.map(function(q,i){var d=calParse(ks[i]);return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.5" fill="#fff" stroke="#C27C8E" stroke-width="2"><title>'+d.getDate()+'/'+(d.getMonth()+1)+': '+vals[i]+' kg</title></circle>'+
      ((i===0||i===pts.length-1||ks.length<=8)?'<text x="'+q[0]+'" y="'+(H+20)+'" text-anchor="middle" class="ob-ax">'+d.getDate()+'/'+(d.getMonth()+1)+'</text>':'');}).join('')+'</svg>';
}
function objPesoResumen(){
  var p=pesoLoad();var ks=Object.keys(p).filter(function(k){return p[k]&&p[k].peso;}).sort();if(!ks.length)return '';
  var ini=p[ks[0]],ult=p[ks[ks.length-1]];var dif=Number(ult.peso)-Number(ini.peso);
  var h='<div class="lg-badges"><div class="lg-b"><b>'+Number(ult.peso).toLocaleString('es-AR')+' kg</b><span>último registro</span></div>';
  if(ks.length>1)h+='<div class="lg-b"><b style="color:'+(dif<=0?'#4E8A4C':'#B0675C')+'">'+(dif>0?'+':'')+dif.toFixed(1).replace('.',',')+' kg</b><span>desde el '+calParse(ks[0]).getDate()+'/'+(calParse(ks[0]).getMonth()+1)+'</span></div>';
  var ksC=ks.filter(function(k){return p[k].cintura;});
  if(ksC.length>1){var dc=Number(p[ksC[ksC.length-1]].cintura)-Number(p[ksC[0]].cintura);h+='<div class="lg-b"><b style="color:'+(dc<=0?'#4E8A4C':'#B0675C')+'">'+(dc>0?'+':'')+dc.toFixed(1).replace('.',',')+' cm</b><span>de cintura</span></div>';}
  else if(ksC.length)h+='<div class="lg-b"><b>'+p[ksC[0]].cintura+' cm</b><span>cintura</span></div>';
  return h+'</div>';
}
function pesoRegistrar(){
  var f=document.getElementById('ob-p-fecha').value||calISO(new Date());
  var kg=String(document.getElementById('ob-p-kg').value||'').replace(',','.'),cm=String(document.getElementById('ob-p-cm').value||'').replace(',','.');
  if(!kg&&!cm){document.getElementById('ob-p-kg').focus();return;}
  var p=pesoLoad();p[f]=Object.assign({},p[f]||{},kg?{peso:Number(kg)}:{},cm?{cintura:Number(cm)}:{});pesoStore(p);
  showToast('Registrado ✓');rObjetivo();
}
function pesoBorrar(f){if(!confirm('¿Borrar el registro del '+tarFechaTxt(f)+'?'))return;var p=pesoLoad();delete p[f];pesoStore(p);rObjetivo();}

// ── vista completa ──
var OBJ_BASES=[
  ['🚶','Moverte todos los días','Los pasos son la forma más fácil de gastar energía sin cansarte. Subí la meta de a poco.'],
  ['🏋️','Fuerza 3 veces por semana','Cuida tu músculo mientras bajás, y así lo que se va es grasa.'],
  ['🍗','Proteína en cada comida','Es lo que más sacia y protege el músculo.'],
  ['🥗','Medio plato de verduras','Volumen y fibra, para comer rico y quedar satisfecha.'],
  ['😴','Dormir 7–8 horas','El mal descanso aumenta el hambre y las ganas de dulce.'],
  ['📈','Constancia, no perfección','Lo que cuenta es la tendencia de semanas, no un día puntual.']
];
function rObjetivo(){
  var el=document.getElementById('obj-root');if(!el)return;
  if(window.__prevSec!=='objetivo'){el.classList.add('obj-anim');setTimeout(function(){el.classList.remove('obj-anim');},1600);}
  pasosSync();
  var c=objCfg(),h=calISO(new Date()),p=pasosDe(h);
  var conectado=!!(typeof gcalUrl==='function'&&gcalUrl());
  var reg=pesoLoad();var ks=Object.keys(reg).sort().reverse().slice(0,6);
  el.innerHTML=
    '<div class="ob-tip big">'+objTip()+'</div>'+
    '<div class="nv-sec">Esta semana</div><div class="nv-card" style="padding:6px">'+objAnillosHTML()+'</div>'+
    '<div class="nv-sec">Pasos</div><div class="nv-card">'+
      '<div class="ob-steps" onclick="pasosManual()"><div><b>'+(p?fmtN(p):'—')+'</b><span>hoy · tocá para cargar a mano</span></div></div>'+
      '<div style="padding:4px 14px 10px">'+objBarras()+'</div>'+
      '<div class="trk-foot"><span style="font-size:12px;color:var(--nv-mute)">'+(conectado?'📱 Se cargan solos desde el iPhone':'📱 Todavía no conectaste los pasos automáticos')+'</span>'+
      '<button class="nt-ib" onclick="'+(conectado?'pasosSync(true).then(function(c){showToast(c?\'Pasos actualizados ✓\':\'Ya estaban al día\')})':'gcalAbrir()')+'">'+(conectado?'Actualizar':'Conectar')+'</button></div></div>'+
    '<div class="nv-sec">Mi evolución</div><div class="nv-card">'+objPesoResumen()+
      '<div style="padding:4px 14px 6px">'+objPesoGraf()+'</div>'+
      '<div class="ob-form"><input class="nv-in" id="ob-p-fecha" type="date" value="'+h+'"><input class="nv-in" id="ob-p-kg" inputmode="decimal" placeholder="Peso (kg)"><input class="nv-in" id="ob-p-cm" inputmode="decimal" placeholder="Cintura (cm)"><button class="nv-btn" onclick="pesoRegistrar()">Registrar</button></div>'+
      (ks.length?'<div class="ob-hist">'+ks.map(function(k){var r=reg[k];return '<span>'+tarFechaTxt(k)+': '+(r.peso?r.peso+' kg':'')+(r.peso&&r.cintura?' · ':'')+(r.cintura?r.cintura+' cm':'')+' <a onclick="pesoBorrar(\''+k+'\')">✕</a></span>';}).join('')+'</div>':'')+
      '<div class="tr-tip" style="margin:0;padding:0 14px 14px">Tip: pesate una vez por semana, el mismo día y en ayunas. Fijate en la tendencia, no en un número suelto.</div></div>'+
    '<div class="nv-sec">Las bases</div><div class="nv-card ob-bases">'+OBJ_BASES.map(function(b){return '<div><span>'+b[0]+'</span><div><b>'+b[1]+'</b><p>'+b[2]+'</p></div></div>';}).join('')+
      '<div class="tr-tip" style="margin:0;padding:12px 14px">Si querés un plan de comidas a medida, lo ideal es armarlo con una nutricionista.</div></div>';
}
function objAjustes(){
  var c=objCfg();
  document.getElementById('ob-a-pasos').value=c.pasos;document.getElementById('ob-a-gym').value=c.gym;document.getElementById('ob-a-com').value=c.comidas;
  document.getElementById('ob-modal').classList.add('on');
}
function objGuardarAjustes(){
  var c=objCfg();
  c.pasos=Math.max(1000,Math.round(Number(document.getElementById('ob-a-pasos').value)||8000));
  c.gym=Math.min(7,Math.max(1,Math.round(Number(document.getElementById('ob-a-gym').value)||3)));
  c.comidas=Math.min(7,Math.max(1,Math.round(Number(document.getElementById('ob-a-com').value)||5)));
  objCfgSet(c);document.getElementById('ob-modal').classList.remove('on');
  if(aSection==='objetivo')rObjetivo();else rDash();
}
// traer pasos al abrir y al volver a la app
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')setTimeout(function(){pasosSync();},1500);});
setTimeout(function(){pasosSync(true);},3000);

// ── GOOGLE CALENDAR (copia automática de los eventos) ──
function gcalUrl(){try{var v=localStorage.getItem('hub_gcal');return v?JSON.parse(v):'';}catch(e){return'';}}
function gcalSetUrl(u){localStorage.setItem('hub_gcal',JSON.stringify(u||''));markUpdated('hub_gcal');sbSchedulePush();}
function gcalPintarChip(){var ch=document.getElementById('gcal-chip');if(!ch)return;var on=!!gcalUrl();
  ch.classList.toggle('on',on);ch.querySelector('span').textContent=on?'Google Calendar conectado':'Conectar Google Calendar';}
function gcalAbrir(){document.getElementById('gcal-url').value=gcalUrl();document.getElementById('gcal-modal').classList.add('on');}
function gcalGuardarUrl(){var u=document.getElementById('gcal-url').value.trim();
  if(u&&!/^https:\/\/script\.google\.com\/.+\/exec/.test(u)){alert('Ese link no parece el correcto. Tiene que empezar con https://script.google.com/ y terminar en /exec');return;}
  gcalSetUrl(u);document.getElementById('gcal-modal').classList.remove('on');gcalPintarChip();
  if(typeof showToast==='function')showToast(u?'Google Calendar conectado ✓':'Desconectado');}
function gcalDesconectar(){document.getElementById('gcal-url').value='';gcalGuardarUrl();}
function gcalEnviar(accion,ev){var u=gcalUrl();if(!u)return Promise.resolve();
  return fetch(u,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:accion,id:String(ev.id),ev:ev})}).catch(function(){
    if(typeof showToast==='function')showToast('⚠️ No se pudo copiar a Google Calendar (sin conexión)');});}
function gcalEnviarTodo(){var u=document.getElementById('gcal-url').value.trim()||gcalUrl();if(!u){alert('Primero pegá el link');return;}
  if(u!==gcalUrl())gcalSetUrl(u);gcalPintarChip();
  var hoy=calISO(new Date());var evs=calLoad().filter(function(e){return e.fecha>=hoy||(e.rep&&(!e.hasta||e.hasta>=hoy));});
  if(!evs.length){alert('No tenés eventos de hoy en adelante para enviar.');return;}
  var p=Promise.resolve();evs.forEach(function(e){p=p.then(function(){return gcalEnviar('save',e);});});
  p.then(function(){if(typeof showToast==='function')showToast('Enviados '+evs.length+' eventos a Google Calendar ✓');});
  document.getElementById('gcal-modal').classList.remove('on');}


// ═══════════════════════════════════════
// ESTILO TABLERO NERVO (overrides de presentación)
// ═══════════════════════════════════════
// próximos: cada evento que se repite aparece una sola vez (su próxima fecha)
function calProximos(desdeISO,dias,max){
  var out=[],vistos={},d=calParse(desdeISO);
  for(var i=0;i<dias&&out.length<max;i++){
    var iso=calISO(new Date(d.getFullYear(),d.getMonth(),d.getDate()+i));
    calDelDia(iso).forEach(function(e){if(!vistos[e.id]){vistos[e.id]=1;out.push(e);}});
  }
  return out.slice(0,max);
}
// ── tarea como tarjeta con etiquetas ──
function tarTags(t,opts){
  var h=tarHoy(),g=[];
  if(t.area){var a=areaGet(t.area);if(a){var p=areaPal(a);g.push('<span class="tg" style="background:'+p.bg+';color:'+p.tx+'">'+a.e+' '+calEsc(a.n)+'</span>');}}
  if(t.fecha&&opts.fecha!==false){
    if(!t.done&&t.fecha<h)g.push('<span class="tg dark">Atrasado · '+tarFechaTxt(t.fecha)+'</span>');
    else if(t.fecha===h)g.push('<span class="tg out">Hoy</span>');
    else if(t.fecha===tarSumarDias(h,1))g.push('<span class="tg out">Mañana</span>');
    else g.push('<span class="tg soft">'+tarFechaTxt(t.fecha)+'</span>');
  }else if(!t.done&&t.fecha&&t.fecha<h)g.push('<span class="tg dark">Atrasado · '+tarFechaTxt(t.fecha)+'</span>');
  if(t.hora)g.push('<span class="tg soft">🕐 '+t.hora+'</span>');
  if(t.rep)g.push('<span class="tg rep">↻ '+CAL_REP_TXT[t.rep]+'</span>');
  if(t.prio)g.push('<span class="tg prio">★ Importante</span>');
  return g.join('');
}
function tarFila(t,opts){
  opts=opts||{};
  var sub=[];if(t.monto)sub.push('<b style="color:#1F1915">'+tarMonto(t.monto)+'</b>');if(t.nota)sub.push(calEsc(t.nota));
  var tags=tarTags(t,opts);
  return '<div class="tr-row'+(t.done?' done':'')+'">'+
    '<button class="tr-chk" onclick="tarToggleAnim(\''+t.id+'\',this)">'+(t.done?'✓':'')+'</button>'+
    '<div class="tr-body" onclick="tarAbrir(\''+t.id+'\')"><div class="tr-t">'+calEsc(t.t)+'</div>'+
      (sub.length?'<div class="tr-sub">'+sub.join(' · ')+'</div>':'')+(tags?'<div class="tr-tags">'+tags+'</div>':'')+'</div>'+
    (opts.mover&&!t.done?'<div class="tr-mv"><button onclick="tarMover(\''+t.id+'\',\'manana\')">Mañana</button><button onclick="tarMover(\''+t.id+'\',\'lunes\')">Lunes</button></div>':'')+
    '<button class="tr-star'+(t.prio?' on':'')+'" title="Importante" onclick="tarPrio(\''+t.id+'\')">★</button></div>';
}
function tarGrupo(titulo,lista,opts,clase){if(!lista.length)return '';
  return '<div class="sec-h '+(clase||'')+'">'+titulo+' <span class="cnt">'+lista.length+'</span></div><div class="tr-list">'+lista.sort(tarOrden).map(function(t){return tarFila(t,opts);}).join('')+'</div>';}
function tarHoyHTML(){
  var h=tarHoy();var a=tarLoad();
  var pend=a.filter(function(t){return!t.done&&t.fecha&&t.fecha<=h;}).sort(tarOrden);
  var hechasHoy=a.filter(function(t){return t.done&&t.doneAt&&calISO(new Date(t.doneAt))===h;}).length;
  return '<div class="sec-h">Para hoy <span class="cnt">'+pend.length+'</span>'+(hechasHoy?'<span style="text-transform:none;letter-spacing:0;font-weight:400;color:#7BB37A">· '+hechasHoy+' hecha'+(hechasHoy>1?'s':'')+' ✓</span>':'')+'</div>'+
    '<div class="tr-list">'+(pend.length?pend.map(function(t){return tarFila(t,{mover:t.fecha<h});}).join(''):'<div class="empty-card">Nada pendiente para hoy 🙌</div>')+'</div>'+
    '<div class="tr-addcard"><span style="color:#C9A58C;font-size:18px">+</span><input id="tar-hoy-in" placeholder="Agregar tarea… (ej: pagar luz viernes $15000 #casa)" onkeydown="if(event.key===\'Enter\')tarAgregarRapido(\'tar-hoy-in\',\''+h+'\')"><button class="nv-btn" onclick="tarAgregarRapido(\'tar-hoy-in\',\''+h+'\')">Agregar</button></div>';
}
// ── evento como tarjeta ──
function evCard(e,conFecha){
  var t=calCol(e);var d=e._dia||e.fecha;var dd=calParse(d);
  var cuando=conFecha?(CAL_DIAS[dd.getDay()]+' '+dd.getDate()+(e.horaIni?' · '+e.horaIni:'')):(e.horaIni?e.horaIni+(e.horaFin?'–'+e.horaFin:''):'Todo el día');
  var meta=[];if(e.area){var a=areaGet(e.area);if(a)meta.push(a.e+' '+calEsc(a.n));}if(e.rep)meta.push('↻ '+CAL_REP_TXT[e.rep]);if(e.nota)meta.push(calEsc(e.nota));
  return '<div class="ev-card" style="border-left-color:'+t.dot+'" onclick="calEditarEvento(\''+e.id+'\',\''+(e._dia||'')+'\')"><div class="ev-h">'+cuando+'</div><div style="flex:1;min-width:0"><div class="ev-t">'+(e.tipo==='cumple'?'🎂 ':'')+calEsc(e.titulo)+'</div>'+(meta.length?'<div class="ev-m">'+meta.join(' · ')+'</div>':'')+'</div><span class="tg" style="background:'+t.bg+';color:'+t.tx+'">'+t.l+'</span></div>';
}
// ── mini calendario (columna derecha de Hoy) ──
var mc_y=null,mc_m=null,mc_sel=null;
function mcItems(iso){return calDelDia(iso).map(function(e){return{t:(e.horaIni?e.horaIni+' ':'')+e.titulo,c:calCol(e).dot,ev:e};}).concat(tarLoad().filter(function(t){return t.fecha===iso&&!t.done;}).map(function(t){return{t:t.t,c:'#2B2420',tar:t};}));}
function mcNav(d){mc_m+=d;if(mc_m<0){mc_m=11;mc_y--;}if(mc_m>11){mc_m=0;mc_y++;}rMiniCal();}
function mcSel(iso){mc_sel=iso;rMiniCal();}
function rMiniCal(){
  var el=document.getElementById('hoy-mc');if(!el)return;
  var now=new Date();if(mc_y===null){mc_y=now.getFullYear();mc_m=now.getMonth();}
  var hoy=calISO(now);if(!mc_sel)mc_sel=hoy;
  var off=(new Date(mc_y,mc_m,1).getDay()+6)%7,dias=new Date(mc_y,mc_m+1,0).getDate();
  var h='<div class="mc"><div class="mc-h"><button onclick="mcNav(-1)">‹</button><b>'+CAL_MESES[mc_m].charAt(0).toUpperCase()+CAL_MESES[mc_m].slice(1)+' '+mc_y+'</b><button onclick="mcNav(1)">›</button></div><div class="mc-g">'+
    ['L','M','M','J','V','S','D'].map(function(x){return '<div class="dw">'+x+'</div>';}).join('');
  for(var i=0;i<off;i++)h+='<div></div>';
  for(var d=1;d<=dias;d++){var iso=calISO(new Date(mc_y,mc_m,d));var its=mcItems(iso);
    h+='<div class="mc-d'+(iso===hoy?' hoy':'')+(iso===mc_sel?' sel':'')+'" onclick="mcSel(\''+iso+'\')" ondblclick="cal_view=\'dia\';cal_fecha=calParse(\''+iso+'\');cal_sel=\''+iso+'\';goSection(\'calendario\')"><span>'+d+'</span>'+
      (its.length?'<i>'+its.slice(0,3).map(function(x){return '<em style="background:'+(iso===hoy?'#2B2420':x.c)+'"></em>';}).join('')+'</i>':'')+'</div>';}
  var sd=calParse(mc_sel),its2=mcItems(mc_sel);
  h+='</div><div class="mc-day"><h5>'+CAL_DIAS[sd.getDay()]+' '+sd.getDate()+' '+CAL_MESES[sd.getMonth()].slice(0,3)+'</h5>'+
    (its2.length?its2.map(function(x){return '<div class="mc-it" style="--c:'+x.c+'" onclick="'+(x.ev?'calEditarEvento(\''+x.ev.id+'\',\''+mc_sel+'\')':'tarAbrir(\''+x.tar.id+'\')')+'">'+calEsc(x.t)+(x.tar&&x.tar.monto?'<small>'+tarMonto(x.tar.monto)+'</small>':'')+'</div>';}).join(''):'<div style="font-size:13px;color:#9A8E84">Nada este día · <a style="color:#A35E70;text-decoration:underline;cursor:pointer" onclick="calAgregarEvento(\''+mc_sel+'\')">agregar</a></div>')+
    '</div></div>';
  el.innerHTML=h;
}
// ── HOY completo ──
function hoyRender(){
  var hoyISO=calISO(new Date()),_n=new Date();
  var evsHoy=calDelDia(hoyISO);
  var tars=tarLoad();
  var pend=tars.filter(function(t){return!t.done&&t.fecha&&t.fecha<=hoyISO;}).length;
  var en7=tarSumarDias(hoyISO,7);
  var aPagar=tars.filter(function(t){return!t.done&&t.monto&&t.fecha&&t.fecha<=en7;}).reduce(function(s,t){var n=Number(String(t.monto).replace(/[^\d.,-]/g,'').replace(/\./g,'').replace(',','.'));return s+(isNaN(n)?0:n);},0);
  var its=trkItems(),ok=its.filter(function(x){return trkHecho(x.id,hoyISO);}).length,ps=pasosDe(hoyISO);
  var h='<div class="kpis">'+
    '<div class="kpi k1" onclick="document.getElementById(\'tar-hoy-in\').focus()"><b>'+(pend+evsHoy.length)+'</b><span>para hoy</span></div>'+
    '<div class="kpi k2" onclick="goSection(\'tareas\')"><b>'+(aPagar?'$'+fmtN(aPagar):'$0')+'</b><span>a pagar en 7 días</span></div>'+
    '<div class="kpi k3" onclick="pasosManual()"><b>'+(ps?fmtN(ps):'—')+'</b><span>pasos hoy</span></div>'+
    '<div class="kpi k4" onclick="var t=document.querySelector(\'.trk\');if(t)t.scrollIntoView({behavior:\'smooth\',block:\'center\'})"><b>'+ok+'/'+its.length+'</b><span>hábitos hoy</span></div></div>';
  if(_n.getDay()===0)h+='<div class="sec-h">📋 Repaso de la semana</div><div class="nv-card">'+repasoHTML()+'</div>';
  h+=tarHoyHTML();
  h+='<div class="sec-h">Agenda de hoy <span class="cnt">'+evsHoy.length+'</span></div><div class="ev-list">'+
    (evsHoy.length?evsHoy.map(function(e){return evCard(e,false);}).join(''):'<div class="empty-card">Nada agendado para hoy · <a onclick="calAgregarEvento(\''+hoyISO+'\')">agregar algo</a></div>')+'</div>';
  h+=objHoyHTML().replace('<div class="nv-sec">🎯 Mi objetivo</div>','<div class="sec-h">🎯 Mi objetivo</div>');
  h+='<div class="sec-h">Tracker de hoy <span class="cnt">'+ok+'/'+its.length+'</span></div><div class="nv-card">'+trkHTML(hoyISO,true)+'</div>';
  var prox=calProximos(tarSumarDias(hoyISO,1),60,6);
  if(prox.length)h+='<div class="sec-h">Próximos días</div><div class="ev-list">'+prox.map(function(e){return evCard(e,true);}).join('')+'</div>';
  var listas=notasLoad().filter(function(l){return l.tipo==='lista'&&l.items.some(function(i){return!i.done;});});
  if(listas.length)h+='<div class="sec-h">Listas pendientes</div><div class="ev-list">'+listas.map(function(l){var p=l.items.filter(function(i){return!i.done;});
    return '<div class="ev-card" style="border-left-color:#C27C8E" onclick="goSection(\'notas\');setTimeout(function(){ntAbrir(\''+l.id+'\')},50)"><div style="flex:1;min-width:0"><div class="ev-t">'+calEsc(l.titulo||'Lista')+'</div><div class="ev-m">'+p.slice(0,5).map(function(i){return calEsc(i.texto);}).join(' · ')+(p.length>5?' …':'')+'</div></div><span class="tg soft">'+p.length+'</span></div>';}).join('')+'</div>';
  var fijadas=notasLoad().filter(function(n){return n.pin&&n.tipo==='nota'&&(n.titulo||n.texto);});
  if(fijadas.length)h+='<div class="sec-h">Notas fijadas</div><div class="ev-list">'+fijadas.map(function(n){
    return '<div class="ev-card" style="border-left-color:#D4AE3E" onclick="goSection(\'notas\');setTimeout(function(){ntAbrir(\''+n.id+'\')},50)"><div style="flex:1;min-width:0"><div class="ev-t">📌 '+calEsc(n.titulo||'Nota')+'</div><div class="ev-m">'+calEsc((n.texto||'').split('\n')[0])+'</div></div></div>';}).join('')+'</div>';
  if(_n.getDate()<=7){var _p=new Date(_n.getFullYear(),_n.getMonth()-1,1);h+=trkMesHTML(_p.getFullYear(),_p.getMonth(),0,'🏆 Logros de '+CAL_MESES[_p.getMonth()]);}
  document.getElementById('dash-left').innerHTML=h;
  document.getElementById('hoy-side').innerHTML='<div><div id="hoy-mc"></div></div>';
  rMiniCal();
  var _w=document.getElementById('hoy-wrap');
  if(_w&&window.__prevSec!=='dashboard'){_w.classList.remove('hoy-anim');void _w.offsetWidth;_w.classList.add('hoy-anim');setTimeout(function(){_w.classList.remove('hoy-anim');},1600);}
}
// ── CALENDARIO: panel del día a la derecha ──
function rCalSide(){
  var el=document.getElementById('cal-side');if(!el)return;
  var iso=cal_sel||calISO(new Date()),d=calParse(iso);
  var evs=calDelDia(iso),ts=tarDelDia(iso).sort(tarOrden);
  var h='<div class="cs"><h6>'+['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]+'</h6><h4>'+d.getDate()+' de '+CAL_MESES[d.getMonth()]+'</h4>';
  h+=evs.map(function(e){var t=calCol(e);return '<div class="cs-it" style="--c:'+t.dot+';--b:'+t.bg+'" onclick="calEditarEvento(\''+e.id+'\',\''+iso+'\')"><div class="cs-h">'+(e.horaIni||'Todo el día')+'</div><div><b>'+(e.tipo==='cumple'?'🎂 ':'')+calEsc(e.titulo)+'</b><small>'+t.l+'</small></div></div>';}).join('');
  h+=ts.map(function(t){return '<div class="cs-it" style="--c:#E7B3A9;--b:#FCF1EE" onclick="tarAbrir(\''+t.id+'\')"><div class="cs-h">'+(t.hora||'Todo el día')+'</div><div><b style="'+(t.done?'text-decoration:line-through;color:#9A8E84':'')+'">'+calEsc(t.t)+'</b><small>Tarea'+(t.monto?' · '+tarMonto(t.monto):'')+'</small></div><button class="tr-chk" onclick="event.stopPropagation();tarToggle(\''+t.id+'\')">'+(t.done?'✓':'')+'</button></div>';}).join('');
  if(!evs.length&&!ts.length)h+='<div style="font-size:14px;color:#9A8E84;padding:4px 0 8px">Nada este día.</div>';
  h+='<div class="cs-links"><a onclick="var f=\''+iso+'\';tarAbrir();document.getElementById(\'tar-fecha\').value=f">+ Tarea</a><a onclick="calAgregarEvento(\''+iso+'\')">+ Evento</a></div>';
  var hoy=tarHoy();var pend=tarLoad().filter(function(t){return!t.done&&areaPasa(t)&&(!t.fecha||t.fecha<=tarSumarDias(hoy,7));}).sort(tarOrden).slice(0,8);
  if(pend.length)h+='<div class="cs-sec"><h6>Tareas pendientes</h6>'+pend.map(function(t){return '<div class="cs-p'+(t.fecha&&t.fecha<hoy?' atr':'')+'"><button class="tr-chk" style="width:20px!important;height:20px!important" onclick="tarToggle(\''+t.id+'\')"></button><span onclick="tarAbrir(\''+t.id+'\')" style="flex:1;min-width:0">'+calEsc(t.t)+'</span><small>'+(t.fecha?tarFechaTxt(t.fecha):'')+'</small></div>';}).join('')+'</div>';
  el.innerHTML=h+'</div>';
}
function rCalLista(){
  var el=document.getElementById('cal-lista');if(!el)return;
  if(cal_view!=='mes'){if(cal_view!=='dia')el.innerHTML='';return;}
  var h='',_hoy=new Date(),_y=cal_fecha.getFullYear(),_m=cal_fecha.getMonth();
  if(_y<_hoy.getFullYear()||(_y===_hoy.getFullYear()&&_m<_hoy.getMonth()))h+=trkMesHTML(_y,_m,0,'🏆 Logros de '+CAL_MESES[_m]);
  else if(_y===_hoy.getFullYear()&&_m===_hoy.getMonth())h+=trkMesHTML(_y,_m,_hoy.getDate(),'Tu '+CAL_MESES[_m]+' hasta hoy');
  el.innerHTML=h;
}
function rCalendario(){
  var _ca=document.getElementById('cal-areas');if(_ca)_ca.innerHTML=areaFiltroHTML();
  gcalPintarChip();
  ['mes','semana','dia'].forEach(function(t){var b=document.getElementById('cal-tab-'+t);if(b)b.classList.toggle('on',t===cal_view);});
  if(!cal_sel)cal_sel=calISO(new Date());
  if(cal_view==='mes')rCalMes();else if(cal_view==='semana')rCalSemana();else rCalDia();
  // título grande: "Octubre 2026"
  var tt=document.getElementById('cal-titulo');
  if(tt&&cal_view==='mes'){var m=cal_fecha.getMonth();tt.innerHTML=CAL_MESES[m].charAt(0).toUpperCase()+CAL_MESES[m].slice(1)+'<small>'+cal_fecha.getFullYear()+'</small>';}
  rCalLista();rCalSide();
}
// ── contadores del menú ──
function navBadges(){
  try{
    var h=tarHoy();var p=tarLoad().filter(function(t){return!t.done&&t.fecha&&t.fecha<=h;}).length;
    var e=calDelDia(h).length;
    var b1=document.getElementById('nb-hoy'),b2=document.getElementById('nb-tar');
    if(b1)b1.textContent=(p+e)||'';if(b2)b2.textContent=p||'';
  }catch(x){}
}


// ═══════════════════════════════════════
// PARQUE FUTURA — inquilinos, cobros y servicios
// ═══════════════════════════════════════
var PF_UNIDADES=[{"id": "PA_A", "n": "PA \"A\"", "gasMed": "PA", "pGas": 33.33, "pEpec": 18, "pAgua": 15}, {"id": "PA_B", "n": "PA \"B\"", "gasMed": "PA", "pGas": 33.33, "pEpec": 12.75, "pAgua": 15}, {"id": "PA_C", "n": "PA \"C\"", "gasMed": "PA", "pGas": 33.33, "pEpec": 14.75, "pAgua": 15}, {"id": "PB_A", "n": "PB \"A\"", "gasMed": "PB", "pGas": 30, "pEpec": 20, "pAgua": 15}, {"id": "PB_B", "n": "PB \"B\"", "gasMed": "PB", "pGas": 30, "pEpec": 11.25, "pAgua": 15}, {"id": "PB_C", "n": "PB \"C\"", "gasMed": "PB", "pGas": 40, "pEpec": 15.99, "pAgua": 15}, {"id": "LOCAL", "n": "LOCAL", "gasMed": "", "pGas": 0, "pEpec": 7.25, "pAgua": 10}];
var pf_tab='resumen',pf_mes=null,pf_edit=null;
var PF_FREC={Mensual:1,Bimestral:2,Trimestral:3,Cuatrimestral:4,Semestral:6,Anual:12};
function pfLoad(){try{var v=localStorage.getItem('hub_pf');return v?JSON.parse(v):null;}catch(e){return null;}}
function pfStore(d){localStorage.setItem('hub_pf',JSON.stringify(d));markUpdated('hub_pf');sbSchedulePush();}
function pfMod(fn){var d=pfLoad();fn(d);pfStore(d);rParque();}
function pfR2(x){return Math.round((Number(x)||0)*100)/100;}
function pfIn(v){return v===''||v==null?'':String(v).replace('.',',');}
function $m(n){n=pfR2(n);var dec=Math.abs(n%1)>0.004;return(n<0?'-':'')+'$'+Math.abs(n).toLocaleString('es-AR',{minimumFractionDigits:dec?2:0,maximumFractionDigits:2});}
function pfNum(v){if(v===''||v==null)return 0;if(typeof v==='number')return v;var s=String(v).replace(/\$/g,'').replace(/\s/g,'').replace('%','');if(s.indexOf(',')>=0)s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return Number(s)||0;}
function pfMesKey(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}
function pfMesLbl(k,corto){var p=k.split('-');var m=CAL_MESES[+p[1]-1];return (corto?m.slice(0,3):m.charAt(0).toUpperCase()+m.slice(1))+' '+p[0];}
function pfMesMov(k,n){var p=k.split('-');return pfMesKey(new Date(+p[0],+p[1]-1+n,1));}
function pfUni(d,id){return d.unidades.find(function(u){return u.id===id;});}
function pfInqAct(d,u){return d.inquilinos.find(function(i){return i.u===u&&i.activo;});}
function pfFecha(iso){if(!iso)return '—';var p=iso.split('-');return p[2]+'/'+p[1]+'/'+p[0];}
function pfProxAjuste(i){if(!i.ultAj||!PF_FREC[i.frec])return '';var p=i.ultAj.split('-');return calISO(new Date(+p[0],+p[1]-1+PF_FREC[i.frec],+p[2]));}
function pfDias(iso){if(!iso)return 9999;return Math.round((calParse(iso)-calParse(calISO(new Date())))/86400000);}

// ── cálculo de cada renglón del mes ──
function pfLinea(d,k,uid){
  var m=d.meses[k];if(!m)return null;var l=m.lin[uid];if(!l||l.vacio)return null;
  var u=pfUni(d,uid)||{};var b=m.bol||{};var ov=l.ov||{};
  var gas,epec,agua;
  if(l.fijo){gas=l.gas||0;epec=l.epec||0;agua=l.agua||0;}
  else{
    var pg=l.pGas!=null?l.pGas:u.pGas,pe=l.pEpec!=null?l.pEpec:u.pEpec,pa=l.pAgua!=null?l.pAgua:u.pAgua;
    var gb=u.gasMed==='PA'?(b.gasPA||0):u.gasMed==='PB'?(b.gasPB||0):0;
    gas=pfR2(gb*(pg||0)/100);epec=pfR2((b.epec||0)*(pe||0)/100);agua=pfR2((b.agua||0)*(pa||0)/100);
  }
  if(ov.gas!=null&&ov.gas!=='')gas=pfNum(ov.gas);if(ov.epec!=null&&ov.epec!=='')epec=pfNum(ov.epec);if(ov.agua!=null&&ov.agua!=='')agua=pfNum(ov.agua);
  var extra=(l.extras||[]).reduce(function(s,x){return s+pfNum(x.m);},0);
  var tot=pfR2(gas+epec+agua+(l.alq||0)+extra);
  var pag=(l.pagos||[]).reduce(function(s,p){return s+pfNum(p.m);},0);
  pag=pfR2(pag);if(pag>0&&Math.abs(tot-pag)<10)pag=tot; // diferencias de redondeo del Excel
  var est=tot<=0?'—':pag>tot?'A favor':pag>=tot?'Abonado':pag>0?'Parcial':'Pendiente';
  return{uid:uid,u:u,n:l.n,gas:gas,epec:epec,agua:agua,alq:l.alq||0,extras:l.extras||[],extra:extra,tot:tot,pag:pag,saldo:tot-pag,est:est,l:l};
}
function pfVacio(d,k,uid){
  var m=d.meses[k];if(!m)return 0;var l=m.lin[uid];if(!l||!l.vacio)return 0;if(l.vacTot!=null)return l.vacTot;
  var u=pfUni(d,uid)||{};var b=m.bol||{};
  var pg=l.pGas!=null?l.pGas:u.pGas,pe=l.pEpec!=null?l.pEpec:u.pEpec,pa=l.pAgua!=null?l.pAgua:u.pAgua;
  var gb=u.gasMed==='PA'?(b.gasPA||0):u.gasMed==='PB'?(b.gasPB||0):0;
  return pfR2(pfR2(gb*(pg||0)/100)+pfR2((b.epec||0)*(pe||0)/100)+pfR2((b.agua||0)*(pa||0)/100));
}
function pfMesTot(d,k){
  var r={tot:0,pag:0,saldo:0,favor:0,alq:0,serv:0,lineas:[]};var m=d.meses[k];if(!m)return r;
  d.unidades.forEach(function(u){var x=pfLinea(d,k,u.id);if(!x)return;r.lineas.push(x);r.tot+=x.tot;r.pag+=Math.min(x.pag,x.tot);r.saldo+=Math.max(0,x.saldo);r.favor+=Math.max(0,-x.saldo);r.alq+=x.alq;});
  r.vac=d.unidades.reduce(function(s,u){return s+pfVacio(d,k,u.id);},0);
  var b=m.bol||{};r.serv=(b.gasPA||0)+(b.gasPB||0)+(b.epec||0)+(b.agua||0)+(pfNum(m.gastos)||0);
  return r;
}
function pfMesCrear(k){
  pfMod(function(d){
    var ant=d.meses[pfMesMov(k,-1)];
    var lin={};d.unidades.forEach(function(u){var i=pfInqAct(d,u.id);var la=ant&&ant.lin[u.id];var pc=pfPctDe(d,ant?pfMesMov(k,-1):null,u.id);u=Object.assign({},u,pc);lin[u.id]=i?{n:i.n,inq:i.id,alq:i.alq,pGas:u.pGas,pEpec:u.pEpec,pAgua:u.pAgua,pagos:[]}:{vacio:true,pGas:u.pGas,pEpec:u.pEpec,pAgua:u.pAgua};});
    d.meses[k]={bol:{gasPA:0,gasPB:0,epec:0,agua:0},gastos:0,lin:lin};
  });
}
// % efectivos de un renglón (si es un monto fijo, se deduce de las boletas)
function pfPctDe(d,k,uid){
  var u=pfUni(d,uid)||{};var r={pGas:u.pGas,pEpec:u.pEpec,pAgua:u.pAgua};if(!k||!d.meses[k])return r;
  var m=d.meses[k],l=m.lin[uid]||{},b=m.bol||{};
  if(l.pGas!=null)r.pGas=l.pGas;if(l.pEpec!=null)r.pEpec=l.pEpec;if(l.pAgua!=null)r.pAgua=l.pAgua;
  if(l.fijo&&!l.vacio){var gb=u.gasMed==='PA'?b.gasPA:u.gasMed==='PB'?b.gasPB:0;
    if(gb&&l.gas!=null)r.pGas=Math.round(l.gas/gb*10000)/100;if(b.epec&&l.epec!=null)r.pEpec=Math.round(l.epec/b.epec*10000)/100;if(b.agua&&l.agua!=null)r.pAgua=Math.round(l.agua/b.agua*10000)/100;}
  return r;
}
function pfPct(uid,campo,v){
  var k=pf_mes;pfMod(function(d){var l=d.meses[k].lin[uid];var pc=pfPctDe(d,k,uid);
    if(l.fijo&&!l.vacio){delete l.fijo;l.pGas=pc.pGas;l.pEpec=pc.pEpec;l.pAgua=pc.pAgua;delete l.gas;delete l.epec;delete l.agua;}
    if(l.ov){delete l.ov[{pGas:'gas',pEpec:'epec',pAgua:'agua'}[campo]];}
    l[campo]=pfNum(String(v).replace('%',''));});
}
// pone una unidad en 0% y reparte su parte entre las demás, proporcional (solo este mes)
function pfRedistribuir(uid){
  var k=pf_mes;var d=pfLoad();var u0=pfUni(d,uid);
  if(!confirm('¿Poner '+u0.n+' en 0% y repartir su parte entre las demás unidades en '+pfMesLbl(k)+'?'))return;
  pfMod(function(d){
    var m=d.meses[k];
    var pcs={};d.unidades.forEach(function(u){pcs[u.id]=pfPctDe(d,k,u.id);});
    d.unidades.forEach(function(u){var l=m.lin[u.id];if(l.fijo&&!l.vacio){delete l.fijo;delete l.gas;delete l.epec;delete l.agua;}l.pGas=pcs[u.id].pGas;l.pEpec=pcs[u.id].pEpec;l.pAgua=pcs[u.id].pAgua;if(l.ov){delete l.ov.gas;delete l.ov.epec;delete l.ov.agua;}});
    ['pGas','pEpec','pAgua'].forEach(function(c){
      var grupo=d.unidades.filter(function(u){return c!=='pGas'||(u.gasMed&&u.gasMed===u0.gasMed);});
      if(c==='pGas'&&!u0.gasMed)return;
      var mio=pcs[uid][c]||0;var resto=grupo.filter(function(u){return u.id!==uid;});
      var sumResto=resto.reduce(function(s,u){return s+(pcs[u.id][c]||0);},0);if(!sumResto||!mio)return;
      var f=(sumResto+mio)/sumResto;
      resto.forEach(function(u){m.lin[u.id][c]=Math.round((pcs[u.id][c]||0)*f*100)/100;});
      m.lin[uid][c]=0;
    });
  });
  showToast('✓ '+u0.n+' en 0% — el resto se repartió entre las demás');
}
function pfMarcarCobrado(k){
  if(!confirm('¿Marcar todo '+pfMesLbl(k)+' como cobrado?'))return;
  pfMod(function(d){d.unidades.forEach(function(u){var x=pfLinea(d,k,u.id);if(!x||x.saldo<=0)return;var l=d.meses[k].lin[u.id];l.pagos=(l.pagos||[]).concat([{m:pfR2(x.saldo),f:''}]);});});
  showToast('✓ '+pfMesLbl(k)+' marcado como cobrado');
}
function pfMesCerrar(k){
  if(!confirm('¿Cerrar '+pfMesLbl(k)+'? Los montos quedan congelados tal cual están ahora. Vas a poder seguir anotando pagos.'))return;
  pfMod(function(d){var m=d.meses[k];
    d.unidades.forEach(function(u){var l=m.lin[u.id];if(!l)return;
      if(l.vacio){l.vacTot=pfVacio(d,k,u.id);return;}
      var x=pfLinea(d,k,u.id);l.gas=x.gas;l.epec=x.epec;l.agua=x.agua;l.fijo=true;delete l.ov;});
    m.cerrado=true;});
  showToast('🔒 '+pfMesLbl(k)+' cerrado');
}
function pfMesReabrir(k){if(!confirm('¿Reabrir '+pfMesLbl(k)+' para corregir? Los montos siguen como estaban hasta que cambies algo.'))return;pfMod(function(d){d.meses[k].cerrado=false;});}
function pfVaciar(){
  var k=pf_mes,uid=pf_edit;
  if(!confirm('¿Marcar esta unidad como vacía en '+pfMesLbl(k)+'? No se le cobra nada este mes y sus servicios quedan a tu cargo.'))return;
  pfMod(function(d){var l=d.meses[k].lin[uid];var u=pfUni(d,uid);d.meses[k].lin[uid]={vacio:true,pGas:l.pGas!=null?l.pGas:u.pGas,pEpec:l.pEpec!=null?l.pEpec:u.pEpec,pAgua:l.pAgua!=null?l.pAgua:u.pAgua};});
  document.getElementById('pf-lmodal').classList.remove('on');
}
function pfOcupar(uid){
  var k=pf_mes;var d=pfLoad();var u=pfUni(d,uid);var i=pfInqAct(d,uid);
  var n=prompt('¿Quién ocupa '+u.n+' en '+pfMesLbl(k)+'?',i?i.n:'');if(n===null||!n.trim())return;
  var a=prompt('Alquiler de ese mes ($)',i?i.alq:'');if(a===null)return;
  pfMod(function(d){var l=d.meses[k].lin[uid]||{};d.meses[k].lin[uid]={n:n.trim(),inq:i?i.id:'',alq:pfNum(a),pGas:l.pGas!=null?l.pGas:u.pGas,pEpec:l.pEpec!=null?l.pEpec:u.pEpec,pAgua:l.pAgua!=null?l.pAgua:u.pAgua,pagos:[]};});
}
var PFX_I={doc:'<path d="M6 3.5h9l3.5 3.5V20.5H6z"/><path d="M14.5 3.5V7.5h4"/>',alert:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.3v.2"/>',puerta:'<path d="M6 20.5V4h12v16.5M3.5 20.5h17"/><circle cx="14.5" cy="12.5" r=".6"/>',ajuste:'<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',img:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 16l-5-5-8 8"/>',wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/>'};
function pfxIc(k,s){return '<svg width="'+(s||15)+'" height="'+(s||15)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PFX_I[k]+'</svg>';}
function pfEstTag(e){var c={'Abonado':'background:#E6F1E9;color:#3F7351','A favor':'background:#E7F0FA;color:#3F6FA8','Parcial':'background:#FBEAF1;color:#A3446C','Pendiente':'background:#F0EBFA;color:#6C56A8'}[e]||'background:#F5F2F2;color:#7D6F68';return '<span class="tg" style="'+c+'">'+e+'</span>';}

// ── vista principal ──
function rParque(){
  var el=document.getElementById('pf-root');if(!el)return;
  var d=pfLoad();
  if(!d){el.innerHTML='<div class="cs" style="max-width:640px"><h4>🏡 Parque Futura</h4><p style="font-size:14px;color:#6E625A;line-height:1.6;margin:0 0 16px">Acá vas a tener tus inquilinos, los cobros de cada mes con el reparto automático de las boletas, los PDF para mandar a cada uno y el resumen del año.</p><label class="nv-btn" style="display:inline-block;cursor:pointer">📂 Importar mis datos (parque_futura_datos.json)<input type="file" accept=".json,application/json" style="display:none" onchange="pfImportar(this.files[0])"></label> <button class="nv-btn ghost" onclick="pfStore({unidades:PF_UNIDADES,inquilinos:[],meses:{},v:1});rParque()">Empezar vacío</button><p style="font-size:12px;color:#9A8E84;margin:14px 0 0">El archivo trae los inquilinos actuales, los garantes y los cobros de enero a octubre 2026 de tu Excel. Va aparte del Hub para que los nombres y DNI no queden publicados en GitHub.</p></div>';return;}
  if(!pf_mes){pf_mes=pfMesKey();if(!d.meses[pf_mes]){var ks=Object.keys(d.meses).sort();if(ks.length)pf_mes=ks[ks.length-1];}}
  var tabs=[['resumen','Resumen'],['mes','Cobros del mes'],['inquilinos','Inquilinos'],['anio','Año']];
  var h='<div class="pfx-band"><div class="pfx-top"><div><div class="pfx-eye">Mi vida · Alquileres</div><h2 class="pfx-h1">Parque Futura</h2></div><div class="pfx-acts"><button class="pfx-b" onclick="pfExportar()">Descargar copia</button><label class="pfx-b">Reemplazar con archivo<input type="file" accept=".json,application/json" style="display:none" onchange="pfReemplazar(this.files[0]);this.value=\'\'"></label></div></div>'+
    '<div class="pf-tabs pfx-tabs">'+tabs.map(function(t){return '<button class="'+(pf_tab===t[0]?'on':'')+'" onclick="pf_tab=\''+t[0]+'\';rParque()">'+t[1]+'</button>';}).join('')+'</div></div><div class="pfx-body">';
  if(pf_tab==='resumen')h+=pfResumenHTML(d);
  else if(pf_tab==='mes')h+=pfMesHTML(d);
  else if(pf_tab==='inquilinos')h+=pfInqHTML(d);
  else h+=pfAnioHTML(d);
  el.innerHTML=h+'</div>';
}

// ── RESUMEN ──
function pfAlertas(d){
  var a=[];var hoyk=pfMesKey();
  d.inquilinos.filter(function(i){return i.activo;}).forEach(function(i){
    var u=pfUni(d,i.u);var dv=pfDias(i.fin);
    if(i.fin&&dv<0)a.push({c:'#B0675C',t:'Contrato vencido · '+u.n+' — '+i.n,s:'Venció el '+pfFecha(i.fin),f:calISO(new Date()),tar:'Renovar contrato '+u.n+' ('+i.n+')'});
    else if(i.fin&&dv<=90)a.push({c:'#D4AE3E',t:'Vence contrato · '+u.n+' — '+i.n,s:'El '+pfFecha(i.fin)+' (en '+dv+' días)',f:i.fin,tar:'Vence contrato '+u.n+' ('+i.n+')'});
    var pa=pfProxAjuste(i),dp=pfDias(pa);
    if(pa&&dp<=30)a.push({c:dp<0?'#B0675C':'#5B7FC0',t:'Actualizar alquiler · '+u.n+' — '+i.n,s:(dp<0?'Tocaba el ':'Toca el ')+pfFecha(pa)+' ('+i.frec.toLowerCase()+')',f:pa<calISO(new Date())?calISO(new Date()):pa,tar:'Actualizar alquiler '+u.n+' ('+i.n+')'});
  });
  d.unidades.forEach(function(u){if(!pfInqAct(d,u.id))a.push({c:'#9C958C',t:u.n+' está vacía',s:'Sin inquilino activo'});});
  Object.keys(d.meses).sort().forEach(function(k){if(k>=hoyk)return;pfMesTot(d,k).lineas.forEach(function(x){if(x.saldo>0)a.push({c:'#B0675C',t:'Deuda '+pfMesLbl(k)+' · '+x.u.n+' — '+x.n,s:'Debe '+$m(x.saldo),go:k});});});
  return a;
}
function pfAgendar(t,f){var a=tarLoad();a.push({id:String(Date.now()),t:t,fecha:f||calISO(new Date()),area:'parque',done:false,prio:false,nota:'',rep:''});tarStore(a);showToast('✓ Agregada a Tareas (Parque Futura)');}
function pfResumenHTML(d){
  var k=pfMesKey(),r=pfMesTot(d,k),ano=k.slice(0,4);var cobAno=0,serie=[];
  Object.keys(d.meses).sort().forEach(function(mk){if(mk.slice(0,4)===ano){var t=pfMesTot(d,mk);cobAno+=t.pag;serie.push(t.pag);}});
  var pc=r.tot?Math.round(r.pag/r.tot*100):0,C=2*Math.PI*28;
  var ring='<svg width="88" height="88" viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="35" r="28" fill="none" stroke="#E6F0E9" stroke-width="6"/><circle cx="35" cy="35" r="28" fill="none" stroke="#4F7F5E" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+(C*Math.min(pc,100)/100).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 35 35)"/><text x="35" y="39.5" text-anchor="middle" font-size="13" fill="#22362A" font-family="Outfit,-apple-system,sans-serif">'+pc+'%</text></svg>';
  var sp='';if(serie.length>1){var mx=Math.max.apply(null,serie)||1,w=220,hh=40;var pts=serie.map(function(v,i){return (i*w/(serie.length-1)).toFixed(1)+','+(hh-4-v/mx*(hh-8)).toFixed(1);});sp='<svg class="pfx-sp" viewBox="0 0 '+w+' '+hh+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+pts.join(' ')+'" fill="none" stroke="#4F7F5E" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';}
  var al=pfAlertas(d);PF_AVISOS=[];
  var tipo=function(x){return /^Deuda/.test(x.t)?'deuda':/contrato/i.test(x.t)?'contrato':/^Actualizar/.test(x.t)?'ajuste':'vacia';};
  var cn={deuda:0,contrato:0,ajuste:0,vacia:0};al.forEach(function(x){cn[tipo(x)]++;});
  var pill=function(t,c,b){return '<span class="pfx-pill" style="background:'+b+';color:'+c+'">'+t+'</span>';};
  var mesN=CAL_MESES[new Date().getMonth()];mesN=mesN.charAt(0).toUpperCase()+mesN.slice(1);
  var h='<div class="pfx-hero"><div class="pfx-card pfx-main" onclick="pf_tab=\'mes\';pf_mes=\''+k+'\';rParque()">'+ring+'<div style="min-width:0"><div class="pfx-lbl g">'+mesN+' · a cobrar</div><div class="pfx-big">'+$m(r.tot)+'</div><div class="pfx-sub g">Cobrado '+$m(r.pag)+' · faltan '+$m(r.saldo)+'</div></div></div>'+
    '<div class="pfx-card" onclick="pf_tab=\'anio\';rParque()"><div class="pfx-lbl">Cobrado en '+ano+'</div><div class="pfx-big s">'+$m(cobAno)+'</div>'+sp+'</div>'+
    '<div class="pfx-card"><div class="pfx-lbl">Avisos</div><div class="pfx-big s r">'+al.length+'</div><div class="pfx-pills">'+(cn.contrato?pill(cn.contrato+' contrato'+(cn.contrato>1?'s':''),'#6C56A8','#F0EBFA'):'')+(cn.deuda?pill(cn.deuda+' deuda'+(cn.deuda>1?'s':''),'#A3446C','#FBEAF1'):'')+(cn.ajuste?pill(cn.ajuste+' ajuste'+(cn.ajuste>1?'s':''),'#3F6FA8','#E7F0FA'):'')+(cn.vacia?pill(cn.vacia+' vacía'+(cn.vacia>1?'s':''),'#7D6F68','#F5F2F2'):'')+(al.length?'':'<span class="pfx-sub">Todo en orden</span>')+'</div></div></div>';
  if(!d.meses[k])h+='<div class="empty-card" style="margin-bottom:16px">Todavía no armaste los cobros de '+pfMesLbl(k)+'. <a onclick="pfMesCrear(\''+k+'\');pf_tab=\'mes\';pf_mes=\''+k+'\';rParque()">Crear el mes</a></div>';
  var un='';
  if(d.meses[k]){var ocup=0;d.unidades.forEach(function(u){var x=pfLinea(d,k,u.id);
    if(!x){un+='<div class="pfx-u vac"><div class="pfx-uh"><span class="pfx-badge">'+u.n+'</span>'+pfEstTag('Vacía')+'</div><div class="pfx-un">Sin inquilino</div><div class="pfx-us">Sin inquilino activo</div></div>';return;}
    ocup++;un+='<div class="pfx-u" onclick="pf_tab=\'mes\';pf_mes=\''+k+'\';rParque();setTimeout(function(){pfLineaAbrir(\''+x.uid+'\')},50)"><div class="pfx-uh"><span class="pfx-badge">'+x.u.n+'</span>'+pfEstTag(x.est)+'</div><div class="pfx-un">'+calEsc(x.n||'')+'</div><div class="pfx-us">'+mesN+' · '+$m(x.tot)+'</div></div>';});
    un='<div class="pfx-sh"><h3>Unidades</h3><span>'+d.unidades.length+' unidades · '+ocup+' ocupadas</span></div><div class="pfx-ug">'+un+'</div>';}
  var av='<div class="pfx-card pfx-av"><div class="pfx-sh in"><h3>Avisos</h3><span>'+al.length+'</span></div>'+(al.length?al.map(function(x){var t=tipo(x);
    var ic={deuda:['alert','#A3446C','#FBEAF1'],contrato:['doc','#6C56A8','#F0EBFA'],ajuste:['ajuste','#3F6FA8','#E7F0FA'],vacia:['puerta','#7D6F68','#F5F2F2']}[t];
    return '<div class="pfx-ar"'+(x.go?' style="cursor:pointer" onclick="pf_tab=\'mes\';pf_mes=\''+x.go+'\';rParque()"':'')+'><span class="pfx-ai" style="color:'+ic[1]+';background:'+ic[2]+'">'+pfxIc(ic[0])+'</span><div style="flex:1;min-width:0"><div class="pfx-at">'+calEsc(x.t)+'</div><div class="pfx-as">'+calEsc(x.s)+'</div></div>'+(x.tar?(pfYaAgendada(x.tar)?'<span class="pfx-pill" style="background:#E6F1E9;color:#3F7351">✓ Agendada</span>':'<button class="pfx-b dark sm" onclick="event.stopPropagation();pfAgendarAviso('+(PF_AVISOS.push(x)-1)+',this)">Agendar</button>'):'')+'</div>';}).join(''):'<div class="pfx-as" style="padding:14px 16px">Todo en orden</div>')+'</div>';
  return h+'<div class="pfx-cols"><div>'+un+'</div>'+av+'</div>';
}

// ── COBROS DEL MES ──
function pfBol(campo,v){var k=pf_mes;pfMod(function(d){d.meses[k].bol[campo]=pfNum(v);});}
function pfGastos(v){var k=pf_mes;pfMod(function(d){d.meses[k].gastos=pfNum(v);});}
function pfMesHTML(d){
  var k=pf_mes;
  var h='<div class="pf-mh"><button class="nv-ib" onclick="pf_mes=pfMesMov(pf_mes,-1);rParque()">‹</button><div class="pf-ml">'+pfMesLbl(k)+'</div><button class="nv-ib" onclick="pf_mes=pfMesMov(pf_mes,1);rParque()">›</button></div>';
  var m=d.meses[k];
  if(!m)return h+'<div class="empty-card">Este mes todavía no está armado. <a onclick="pfMesCrear(\''+k+'\')">Crear '+pfMesLbl(k)+'</a> con los inquilinos y alquileres actuales.</div>';
  var b=m.bol||{};var r=pfMesTot(d,k);var cer=!!m.cerrado;
  h+=cer?'<div class="pf-lock"><b>'+pfMesLbl(k)+' está cerrado.</b> Los montos quedan congelados aunque cambien inquilinos o porcentajes. Podés seguir anotando pagos. <a onclick="pfMesReabrir(\''+k+'\')">Reabrir para corregir</a></div>'
       :'<div class="pf-open">Cuando termines de cargar las boletas y revisar los montos, cerralo así queda congelado. <button class="nv-btn" onclick="pfMesCerrar(\''+k+'\')">Cerrar '+pfMesLbl(k)+'</button></div>';
  h+='<div class="sec-h">Boletas del mes <span style="text-transform:none;letter-spacing:0;font-weight:400;color:#9A8E84">— cargá el total de cada una y se reparte solo</span></div>'+
    '<div class="pf-bol">'+[['gasPA','Gas PA'],['gasPB','Gas PB'],['epec','EPEC (luz)'],['agua','Agua']].map(function(x){
      return '<label><span>'+x[1]+'</span><input inputmode="decimal" value="'+(b[x[0]]?Number(b[x[0]]).toLocaleString('es-AR',{maximumFractionDigits:2}):'')+'" placeholder="$0" onchange="pfBol(\''+x[0]+'\',this.value)"'+(cer?' disabled':'')+'></label>';}).join('')+
    '<label><span>Otros gastos edificio</span><input inputmode="decimal" value="'+(m.gastos?Number(m.gastos).toLocaleString('es-AR',{maximumFractionDigits:2}):'')+'" placeholder="$0" onchange="pfGastos(this.value)"'+(cer?' disabled':'')+'></label></div>';
  h+='<div class="kpis" style="margin-top:18px"><div class="kpi k1"><b>'+$m(r.tot)+'</b><span>total a cobrar</span></div><div class="kpi k4"><b>'+$m(r.pag)+'</b><span>cobrado</span></div><div class="kpi k3"><b>'+$m(r.saldo)+'</b><span>pendiente</span></div><div class="kpi k2"><b>'+$m(r.serv)+'</b><span>servicios / gastos'+(r.vac?' · '+$m(r.vac)+' de unidades vacías':'')+'</span></div></div>';
  h+='<div class="sec-h">Por inquilino <button class="nt-ib" style="margin-left:auto;text-transform:none;letter-spacing:0" onclick="pfPDFTodos(\''+k+'\')">PDF de todos</button></div>';
  h+='<div class="pf-tbl"><div class="pf-tr pf-th"><span>Unidad</span><span>Gas</span><span>Luz</span><span>Agua</span><span>Alquiler</span><span>Total</span><span>Pagado</span><span>Estado</span><span></span></div>';
  d.unidades.forEach(function(u){
    var x=pfLinea(d,k,u.id);
    if(!x){var vs=pfVacio(d,k,u.id);h+='<div class="pf-tr vacio"><span><b>'+u.n+'</b><small>Vacía este mes</small></span><span style="grid-column:2/-2;color:#9A8E84">Servicios a tu cargo: <b style="color:#7D6F65">'+$m(vs)+'</b></span>'+(cer?'<span></span>':'<span class="pf-acc"><button class="nt-ib" onclick="pfOcupar(\''+u.id+'\')">+ Ocupar</button></span>')+'</div>';return;}
    h+='<div class="pf-tr" onclick="pfLineaAbrir(\''+u.id+'\')"><span><b>'+u.n+'</b><small>'+calEsc(x.n||'')+'</small></span><span data-l="Gas">'+(u.gasMed?$m(x.gas):'—')+'</span><span data-l="Luz">'+$m(x.epec)+'</span><span data-l="Agua">'+$m(x.agua)+'</span><span data-l="Alquiler">'+$m(x.alq)+'</span><span data-l="Total"><b>'+$m(x.tot)+'</b></span><span data-l="Pagado">'+$m(x.pag)+'</span><span style="display:flex;flex-direction:column;align-items:flex-start;gap:4px">'+pfEstTag(x.est)+pfEnvBtn(k,u.id,x)+'</span>'+
      '<span class="pf-acc"><button class="nt-ib" title="PDF" onclick="event.stopPropagation();pfPDF(\''+k+'\',\''+u.id+'\')">'+pfxIc('doc')+'</button><button class="nt-ib" title="Imagen" onclick="event.stopPropagation();pfImagen(\''+k+'\',\''+u.id+'\')">'+pfxIc('img')+'</button><button class="nt-ib" title="WhatsApp" onclick="event.stopPropagation();pfWhats(\''+k+'\',\''+u.id+'\')">'+pfxIc('wa')+'</button></span></div>';
  });
  h+='<div class="pf-tr pf-tf"><span><b>Total</b></span><span></span><span></span><span></span><span>'+$m(r.alq)+'</span><span><b>'+$m(r.tot)+'</b></span><span>'+$m(r.pag)+'</span><span>'+(r.saldo?'Falta '+$m(r.saldo):'✓')+'</span><span></span></div></div>';
  h+='<div class="tr-tip" style="margin-top:12px">Tocá un renglón para registrar pagos, corregir un monto o agregar un cargo extra.'+(r.saldo>0?' <a style="color:#A35E70;text-decoration:underline;cursor:pointer" onclick="pfMarcarCobrado(\''+k+'\')">Marcar todo el mes como cobrado</a>':'')+'</div>';
  // porcentajes del mes (editables)
  var sum={gPA:0,gPB:0,e:0,a:0};
  var filas=d.unidades.map(function(u){var pc=pfPctDe(d,k,u.id);var l=m.lin[u.id]||{};
    if(u.gasMed==='PA')sum.gPA+=pc.pGas||0;if(u.gasMed==='PB')sum.gPB+=pc.pGas||0;sum.e+=pc.pEpec||0;sum.a+=pc.pAgua||0;
    var inp=function(c,v){return '<input inputmode="decimal" value="'+pfIn(v)+'" onchange="pfPct(\''+u.id+'\',\''+c+'\',this.value)"'+(cer?' disabled':'')+'>';};
    return '<div class="pf-pr"><span><b>'+u.n+'</b><small>'+(l.vacio?'Vacía':calEsc(l.n||''))+'</small>'+(cer?'':'<a class="pf-red" onclick="pfRedistribuir(\''+u.id+'\')">0% y repartir</a>')+'</span><span>'+(u.gasMed?inp('pGas',pc.pGas)+'<em>% gas '+u.gasMed+'</em>':'<em>—</em>')+'</span><span>'+inp('pEpec',pc.pEpec)+'<em>% luz</em></span><span>'+inp('pAgua',pc.pAgua)+'<em>% agua</em></span></div>';}).join('');
  var ok=function(v){return Math.abs(v-100)<0.6?'#355B33':'#B0675C';};
  h+='<details class="pf-pcts"'+(cer?'':' open')+'><summary>Porcentajes de '+pfMesLbl(k)+(cer?' (congelados)':(k===pfMesKey()?' — iguales a los de Inquilinos':' — editables solo para este mes'))+'</summary>'+filas+
    '<div class="pf-pr pf-ps"><span>Suma</span><span>PA <b style="color:'+ok(sum.gPA)+'">'+sum.gPA.toFixed(1)+'%</b> · PB <b style="color:'+ok(sum.gPB)+'">'+sum.gPB.toFixed(1)+'%</b></span><span><b style="color:'+ok(sum.e)+'">'+sum.e.toFixed(2)+'%</b></span><span><b style="color:'+ok(sum.a)+'">'+sum.a.toFixed(1)+'%</b></span></div>'+
    '<div class="tr-tip" style="margin:8px 0 0">Lo que no llega al 100% queda a tu cargo (por ejemplo una unidad vacía). El mes que viene arranca con estos mismos %.</div></details>';
  return h;
}
// editar renglón
function pfLineaAbrir(uid){
  var d=pfLoad();var x=pfLinea(d,pf_mes,uid);if(!x)return;pf_edit=uid;
  document.getElementById('pf-l-tit').textContent=x.u.n+' — '+(x.n||'')+' · '+pfMesLbl(pf_mes);
  var ov=x.l.ov||{};var cer=!!(d.meses[pf_mes]&&d.meses[pf_mes].cerrado);var dis=cer?' disabled':'';
  document.getElementById('pf-l-body').innerHTML=
    (cer?'<div class="pf-lock" style="margin:0 0 12px">🔒 Mes cerrado: los montos están congelados. Podés anotar pagos y notas.</div>':'')+
    '<div class="pf-f"><label style="grid-column:1/-1">Inquilino este mes<input id="pfl-n" value="'+calEsc(x.n||'')+'"'+dis+'></label></div>'+
    '<div class="pf-f">'+(x.u.gasMed?'<label>Gas<input id="pfl-gas" inputmode="decimal" value="'+pfIn(x.gas)+'"'+dis+'></label>':'')+'<label>Luz (EPEC)<input id="pfl-epec" inputmode="decimal" value="'+pfIn(x.epec)+'"'+dis+'></label><label>Agua<input id="pfl-agua" inputmode="decimal" value="'+pfIn(x.agua)+'"'+dis+'></label><label>Alquiler<input id="pfl-alq" inputmode="decimal" value="'+pfIn(x.alq)+'"'+dis+'></label></div>'+
    (function(){var pc=pfPctDe(d,pf_mes,uid);return '<div class="pf-f" style="margin-top:-2px">'+(x.u.gasMed?'<label>% gas<input inputmode="decimal" value="'+pfIn(pc.pGas)+'"'+dis+' onchange="pfPct(\''+uid+'\',\'pGas\',this.value);pfLineaAbrir(\''+uid+'\')"></label>':'')+'<label>% luz<input inputmode="decimal" value="'+pfIn(pc.pEpec)+'"'+dis+' onchange="pfPct(\''+uid+'\',\'pEpec\',this.value);pfLineaAbrir(\''+uid+'\')"></label><label>% agua<input inputmode="decimal" value="'+pfIn(pc.pAgua)+'"'+dis+' onchange="pfPct(\''+uid+'\',\'pAgua\',this.value);pfLineaAbrir(\''+uid+'\')"></label></div>';})()+
    (cer?'':'<div style="margin:-2px 0 10px;display:flex;gap:18px;flex-wrap:wrap"><a style="font-size:13px;color:#A35E70;text-decoration:underline;cursor:pointer" onclick="document.getElementById(\'pfl-alq\').value=0;document.getElementById(\'pfl-nota\').value=document.getElementById(\'pfl-nota\').value||\'Unidad libre — solo paga servicios\'">Este mes solo paga servicios (sin alquiler)</a><a style="font-size:13px;color:#B0675C;text-decoration:underline;cursor:pointer" onclick="pfVaciar()">Esta unidad quedó vacía este mes</a></div>')+
    '<div style="font-size:12px;color:#9A8E84;margin:-4px 0 12px">Si cambiás gas, luz o agua a mano, ese valor queda fijo y no se recalcula con las boletas. <a style="color:#A35E70;text-decoration:underline;cursor:pointer" onclick="pfLineaReset()">Volver al cálculo automático</a></div>'+
    '<div class="sec-h" style="margin-top:6px">Cargos extra</div><div id="pfl-extras">'+(x.extras.map(function(e,i){return pfExtraRow(e,i);}).join(''))+'</div><button class="nt-ib" onclick="document.getElementById(\'pfl-extras\').insertAdjacentHTML(\'beforeend\',pfExtraRow({c:\'\',m:\'\'},Date.now()))">+ Agregar cargo (ej: expensas, deuda anterior)</button>'+
    '<div class="sec-h">Pagos recibidos</div><div id="pfl-pagos">'+((x.l.pagos||[]).map(function(p,i){return pfPagoRow(p,i);}).join(''))+'</div><button class="nt-ib" onclick="document.getElementById(\'pfl-pagos\').insertAdjacentHTML(\'beforeend\',pfPagoRow({m:\'\',f:calISO(new Date())},Date.now()))">+ Registrar pago</button>'+
    '<div class="pf-sum">Total <b>'+$m(x.tot)+'</b> · Pagado <b>'+$m(x.pag)+'</b> · '+(x.saldo>0?'Falta <b style="color:#B0675C">'+$m(x.saldo)+'</b>':x.saldo<0?'A favor <b style="color:#2F5573">'+$m(-x.saldo)+'</b>':'<b style="color:#355B33">Al día ✓</b>')+'</div>'+
    '<textarea class="nv-in" id="pfl-nota" rows="2" placeholder="Nota del mes (opcional)" style="width:100%;box-sizing:border-box;resize:none;margin-top:10px">'+calEsc(x.l.nota||'')+'</textarea>';
  document.getElementById('pf-lmodal').classList.add('on');
}
function pfExtraRow(e,i){return '<div class="pf-row"><input class="nv-in" placeholder="Concepto" value="'+calEsc(e.c||'')+'" data-x="c"><input class="nv-in" placeholder="$ monto" inputmode="decimal" value="'+pfIn(e.m)+'" data-x="m" style="max-width:140px"><button class="nv-x" onclick="this.parentNode.remove()">✕</button></div>';}
function pfPagoRow(p,i){return '<div class="pf-row"><input class="nv-in" placeholder="$ monto" inputmode="decimal" value="'+pfIn(p.m)+'" data-p="m"><input class="nv-in" type="date" value="'+(p.f||'')+'" data-p="f" style="max-width:170px"><button class="nv-x" onclick="this.parentNode.remove()">✕</button></div>';}
function pfLineaReset(){var k=pf_mes,uid=pf_edit;pfMod(function(d){var l=d.meses[k].lin[uid];delete l.ov;delete l.fijo;});pfLineaAbrir(uid);}
function pfLineaGuardar(){
  var k=pf_mes,uid=pf_edit;var d0=pfLoad();var x=pfLinea(d0,k,uid);
  pfMod(function(d){
    var l=d.meses[k].lin[uid];l.ov=l.ov||{};
    if(!d.meses[k].cerrado)['gas','epec','agua'].forEach(function(c){var i=document.getElementById('pfl-'+c);if(!i)return;var v=pfNum(i.value);if(v!==x[c]){if(l.fijo)l[c]=v;else l.ov[c]=v;}});
    var cer=!!d.meses[k].cerrado;
    if(cer){l.pagos=Array.prototype.map.call(document.querySelectorAll('#pfl-pagos .pf-row'),function(r){return{m:pfNum(r.querySelector('[data-p=m]').value),f:r.querySelector('[data-p=f]').value};}).filter(function(p){return p.m;});l.nota=document.getElementById('pfl-nota').value.trim();return;}
    var nn=document.getElementById('pfl-n');if(nn&&nn.value.trim())l.n=nn.value.trim();
    l.alq=pfNum(document.getElementById('pfl-alq').value);
    l.extras=Array.prototype.map.call(document.querySelectorAll('#pfl-extras .pf-row'),function(r){return{c:r.querySelector('[data-x=c]').value.trim(),m:pfNum(r.querySelector('[data-x=m]').value)};}).filter(function(e){return e.c||e.m;});
    l.pagos=Array.prototype.map.call(document.querySelectorAll('#pfl-pagos .pf-row'),function(r){return{m:pfNum(r.querySelector('[data-p=m]').value),f:r.querySelector('[data-p=f]').value};}).filter(function(p){return p.m;});
    l.nota=document.getElementById('pfl-nota').value.trim();
  });
  document.getElementById('pf-lmodal').classList.remove('on');showToast('Guardado ✓');
}

// ── PDF y WhatsApp ──
function pfHoyTxt(){var n=new Date();return String(n.getDate()).padStart(2,'0')+'/'+String(n.getMonth()+1).padStart(2,'0')+'/'+n.getFullYear();}
function pfMembrete(sub){return '<div class="mb"><div class="mb-l"><div class="mb-n">PARQUE FUTURA</div><div class="mb-s">Administración de alquileres · Córdoba</div></div><div class="mb-r">'+sub+'</div></div>';}
function pfDetalleHTML(d,k,uid){
  var x=pfLinea(d,k,uid);if(!x)return '';
  var filas=(x.u.gasMed?[['Gas natural','Servicio',x.gas]]:[]).concat([['Energía eléctrica (EPEC)','Servicio',x.epec],['Agua','Servicio',x.agua],['Alquiler','Canon locativo del período',x.alq]]).concat(x.extras.map(function(e){return[e.c||'Otro concepto','Cargo adicional',pfNum(e.m)];}));
  return '<div class="pg">'+pfMembrete('Liquidación N.º '+k.replace('-','')+'-'+uid.replace('_',''))+
    '<h1>Liquidación mensual</h1><div class="per">Período: '+pfMesLbl(k)+'</div>'+
    '<table class="dat"><tr><th>Unidad</th><td>'+x.u.n+'</td><th>Fecha de emisión</th><td>'+pfHoyTxt()+'</td></tr><tr><th>Locatario/a</th><td colspan="3">'+calEsc(x.n||'')+'</td></tr></table>'+
    '<table class="det"><thead><tr><th>Concepto</th><th>Detalle</th><th class="r">Importe</th></tr></thead><tbody>'+
    filas.map(function(f){return '<tr><td>'+calEsc(f[0])+'</td><td class="mu">'+f[1]+'</td><td class="r">'+$m(f[2])+'</td></tr>';}).join('')+
    '</tbody><tfoot><tr><td colspan="2">TOTAL A ABONAR</td><td class="r">'+$m(x.tot)+'</td></tr>'+
    (x.pag?'<tr class="sub"><td colspan="2">Pagos recibidos</td><td class="r">'+$m(x.pag)+'</td></tr><tr class="sub"><td colspan="2">'+(x.saldo>0?'Saldo pendiente':'Saldo')+'</td><td class="r">'+$m(Math.max(0,x.saldo))+'</td></tr>':'')+'</tfoot></table>'+
    (x.l.nota?'<p class="obs"><b>Observaciones:</b> '+calEsc(x.l.nota)+'</p>':'')+
    '<p class="pie">Por favor, confirmar fecha de pago a la brevedad.</p>'+
    '<div class="ft">Parque Futura · Documento emitido el '+pfHoyTxt()+'</div></div>';
}
var PF_PDF_CSS='@page{size:A4;margin:18mm}body{font-family:Georgia,"Times New Roman",serif;color:#1B2433;margin:0;background:#fff}.pg{max-width:640px;margin:36px auto;padding:0 8px;page-break-after:always}.mb{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px double #1F3A5F;padding-bottom:12px;margin-bottom:28px}.mb-n{font-size:20px;letter-spacing:.32em;color:#1F3A5F;font-weight:700}.mb-s{font-family:Arial,Helvetica,sans-serif;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#5B6B82;margin-top:4px}.mb-r{font-family:Arial,Helvetica,sans-serif;font-size:10.5px;color:#5B6B82;letter-spacing:.06em;text-align:right}h1{font-size:24px;font-weight:400;color:#1F3A5F;margin:0;letter-spacing:.02em;text-transform:uppercase}.per{font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#4A5A72;margin:4px 0 22px}table{width:100%;border-collapse:collapse}.dat{font-family:Arial,Helvetica,sans-serif;font-size:13px;margin-bottom:24px;border:1px solid #C9D3E1}.dat th{background:#EEF2F8;color:#1F3A5F;text-align:left;font-weight:600;padding:8px 10px;width:22%;border:1px solid #C9D3E1;font-size:11.5px;text-transform:uppercase;letter-spacing:.05em}.dat td{padding:8px 10px;border:1px solid #C9D3E1}.det{font-family:Arial,Helvetica,sans-serif;font-size:13.5px}.det thead th{background:#1F3A5F;color:#fff;text-align:left;padding:9px 10px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:600}.det td{padding:10px;border-bottom:1px solid #DCE3EC}.det .mu{color:#6B7A90;font-size:12px}.r{text-align:right!important;font-variant-numeric:tabular-nums;white-space:nowrap}.det tfoot td{padding:12px 10px;font-weight:700;color:#1F3A5F;border-top:2px solid #1F3A5F;font-size:15px}.det tfoot tr.sub td{font-weight:400;font-size:13px;color:#33435A;border-top:1px solid #DCE3EC;padding:8px 10px}.obs{font-family:Arial,Helvetica,sans-serif;font-size:12.5px;color:#33435A;margin-top:18px;padding:10px 12px;background:#F5F7FB;border-left:3px solid #1F3A5F}.pie{font-size:14px;margin-top:26px;color:#1B2433;font-style:italic}.ft{font-family:Arial,Helvetica,sans-serif;margin-top:40px;padding-top:10px;border-top:1px solid #C9D3E1;font-size:10px;color:#7A889C;letter-spacing:.08em;text-transform:uppercase;text-align:center}h2{font-family:Arial,Helvetica,sans-serif;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:#1F3A5F;padding:7px 10px;margin:22px 0 0}.kv{display:grid;grid-template-columns:190px 1fr;font-family:Arial,Helvetica,sans-serif;font-size:13px;border:1px solid #C9D3E1;border-top:none}.kv b{background:#EEF2F8;color:#1F3A5F;font-weight:600;padding:7px 10px;border-top:1px solid #C9D3E1;font-size:12px}.kv span{padding:7px 10px;border-top:1px solid #C9D3E1}.gar{font-family:Arial,Helvetica,sans-serif;font-size:13px;border:1px solid #C9D3E1;border-top:none}.gar td{padding:8px 10px;border-top:1px solid #C9D3E1}.firma{display:flex;justify-content:space-between;gap:40px;margin-top:60px;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#5B6B82;text-align:center}.firma div{flex:1;border-top:1px solid #1B2433;padding-top:6px}@media print{.pg{margin:0 auto}}';
function pfAbrirPDF(titulo,cuerpo){
  var w=window.open('','_blank');if(!w){showToast('Activá las ventanas emergentes para generar el PDF');return;}
  w.document.write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>'+titulo+'</title><style>'+PF_PDF_CSS+'</style></head><body>'+cuerpo+'</body></html>');
  w.document.close();setTimeout(function(){w.print();},400);
}
function pfPDF(k,uid){var d=pfLoad();var x=pfLinea(d,k,uid);pfAbrirPDF('Parque Futura '+x.u.n+' '+pfMesLbl(k),pfDetalleHTML(d,k,uid));}
function pfPDFTodos(k){var d=pfLoad();pfAbrirPDF('Parque Futura '+pfMesLbl(k),d.unidades.map(function(u){return pfDetalleHTML(d,k,u.id);}).join(''));}
function pfWhats(k,uid){
  var d=pfLoad();var x=pfLinea(d,k,uid);var i=pfInqAct(d,uid);
  var t='*PARQUE FUTURA — '+x.u.n+'*\nDetalle '+pfMesLbl(k)+'\n\n'+(x.u.gasMed?'Gas: '+$m(x.gas)+'\n':'')+'Luz (EPEC): '+$m(x.epec)+'\nAgua: '+$m(x.agua)+'\nAlquiler: '+$m(x.alq)+'\n'+x.extras.map(function(e){return e.c+': '+$m(e.m)+'\n';}).join('')+'\n*TOTAL: '+$m(x.tot)+'*\n\nPor favor, confirmar fecha de pago a la brevedad.';
  var tel=(i&&i.tel||'').replace(/[^\d]/g,'');
  window.open('https://wa.me/'+(tel?tel:'')+'?text='+encodeURIComponent(t),'_blank');
}
function pfFichaPDF(id){
  var d=pfLoad();var i=d.inquilinos.find(function(x){return x.id===id;});var u=pfUni(d,i.u);
  var kv=function(arr){return '<div class="kv">'+arr.filter(function(a){return a[1];}).map(function(a){return '<b>'+a[0]+'</b><span>'+calEsc(String(a[1]))+'</span>';}).join('')+'</div>';};
  var ing=i.ingreso||{},sal=i.salida||{};
  var c='<div class="pg">'+pfMembrete('Ficha del locatario')+'<h1>'+calEsc(i.n)+'</h1><div class="per">Unidad '+u.n+' · '+(i.activo?'Contrato vigente':'Ex locatario/a')+' · Emitida el '+pfHoyTxt()+'</div>'+
    '<h2>Datos personales</h2>'+kv([['DNI',i.dni],['Teléfono',i.tel],['Correo electrónico',i.mail]])+
    '<h2>Contrato de locación</h2>'+kv([['Canon mensual vigente',i.alq?$m(i.alq):''],['Inicio',pfFecha(i.ini)],['Vencimiento',pfFecha(i.fin)],['Actualización',i.frec],['Último ajuste',pfFecha(i.ultAj)],['Próximo ajuste',pfFecha(pfProxAjuste(i))],['Proporción energía eléctrica',u.pEpec+'%'],['Proporción agua',u.pAgua+'%'],['Proporción gas',u.gasMed?u.pGas+'%':'']])+
    '<h2>Garantes</h2>'+((i.gar||[]).length?'<table class="gar">'+i.gar.map(function(g){return '<tr><td><b>'+calEsc(g.n)+'</b>'+(g.obs?'<br><span style="color:#6B7A90;font-size:12px">'+calEsc(g.obs)+'</span>':'')+'</td><td class="r">DNI '+calEsc(g.dni||'')+'</td></tr>';}).join('')+'</table>':'<div class="kv"><span style="grid-column:1/-1">Sin garantes registrados</span></div>')+
    (Object.keys(ing).length?'<h2>Acta de ingreso</h2>'+kv([['Fecha',pfFecha(ing.f)],['Depósito en garantía',ing.dep?$m(ing.dep):''],['Medidor energía eléctrica',ing.luz],['Medidor gas',ing.gas],['Medidor agua',ing.agua],['Llaves entregadas',ing.llaves],['Estado / inventario',ing.estado]]):'')+
    (Object.keys(sal).length?'<h2>Acta de salida</h2>'+kv([['Fecha',pfFecha(sal.f)],['Medidor energía eléctrica',sal.luz],['Medidor gas',sal.gas],['Medidor agua',sal.agua],['Llaves devueltas',sal.llaves],['Estado del inmueble',sal.estado],['Depósito devuelto',sal.dep?$m(sal.dep):''],['Descuentos / deudas',sal.desc]]):'')+
    (i.notas?'<h2>Observaciones</h2><div class="kv"><span style="grid-column:1/-1;white-space:pre-wrap">'+calEsc(i.notas)+'</span></div>':'')+
    '<div class="firma"><div>Firma locador/a</div><div>Firma locatario/a</div></div><div class="ft">Parque Futura · Documento emitido el '+pfHoyTxt()+'</div></div>';
  pfAbrirPDF('Ficha '+i.n,c);
}

// ── INQUILINOS ──
function pfInqHTML(d){
  var h='<div class="pf-cards">';
  d.unidades.forEach(function(u){
    var i=pfInqAct(d,u.id);
    if(!i){h+='<div class="pf-card vacia"><div class="pf-un">'+u.n+'</div><div class="pf-nm" style="color:#9A8E84">Unidad vacía</div><button class="nv-btn" style="margin-top:12px" onclick="pfInqNuevo(\''+u.id+'\')">+ Registrar ingreso</button></div>';return;}
    var tot=i.ini&&i.fin?(calParse(i.fin)-calParse(i.ini)):0,trans=i.ini?(new Date()-calParse(i.ini)):0;var pct=tot?Math.max(0,Math.min(100,Math.round(trans/tot*100))):0;
    var dv=pfDias(i.fin),pa=pfProxAjuste(i),dp=pfDias(pa);
    h+='<div class="pf-card" onclick="pfInqAbrir(\''+i.id+'\')"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div style="display:flex;gap:10px;align-items:center"><span class="pfx-av0">'+calEsc(((i.n||'').split(/\s+/)[0]||'').charAt(0)+((i.n||'').split(/\s+/).slice(-1)[0]||'').charAt(0))+'</span><div class="pf-un">'+u.n+'</div></div>'+(dv<0?'<span class="tg dark">Contrato vencido</span>':dv<=90?'<span class="tg prio">Vence en '+dv+' días</span>':'')+'</div>'+
      '<div class="pf-nm">'+calEsc(i.n)+'</div><div class="pf-alq">'+$m(i.alq)+'<small> / mes</small></div>'+
      '<div class="pf-ct"><span>'+pfFecha(i.ini)+'</span><div class="trk-bar"><i style="width:'+pct+'%;background:'+(dv<0?'#A3446C':'#4F7F5E')+'"></i></div><span>'+pfFecha(i.fin)+'</span></div>'+
      '<div class="tr-tags">'+(i.frec?'<span class="tg soft">Ajuste '+i.frec.toLowerCase()+'</span>':'')+(pa?'<span class="tg '+(dp<=30?'rep':'soft')+'">Próx. ajuste '+pfFecha(pa)+'</span>':'')+'<span class="tg soft">'+(i.gar||[]).length+' garante'+((i.gar||[]).length!==1?'s':'')+'</span></div>'+
      '<div class="pf-btns"><button class="nt-ib" onclick="event.stopPropagation();pfFichaPDF(\''+i.id+'\')">Ficha PDF</button><button class="nt-ib" onclick="event.stopPropagation();pfInqAbrir(\''+i.id+'\',\'salida\')">Registrar salida</button></div></div>';
  });
  h+='</div>';
  var ant=d.inquilinos.filter(function(i){return!i.activo;});
  if(ant.length)h+='<div class="sec-h">Inquilinos anteriores <span class="cnt">'+ant.length+'</span></div><div class="ev-list">'+ant.map(function(i){var u=pfUni(d,i.u);
    return '<div class="ev-card" style="border-left-color:#C9BFB5" onclick="pfInqAbrir(\''+i.id+'\')"><div class="ev-h">'+u.n+'</div><div style="flex:1;min-width:0"><div class="ev-t">'+calEsc(i.n)+'</div><div class="ev-m">'+(i.salida&&i.salida.f?'Salió el '+pfFecha(i.salida.f):'')+'</div></div><button class="nt-ib" onclick="event.stopPropagation();pfFichaPDF(\''+i.id+'\')">'+pfxIc('doc')+'</button></div>';}).join('')+'</div>';
  return h;
}
function pfInqNuevo(uid){
  var id='i'+Date.now();
  pfMod(function(d){d.inquilinos.push({id:id,u:uid,n:'',dni:'',alq:0,ini:calISO(new Date()),fin:'',frec:'Cuatrimestral',ultAj:calISO(new Date()),gar:[],tel:'',mail:'',notas:'',activo:true,ingreso:{f:calISO(new Date())},salida:{}});});
  pfInqAbrir(id,'ingreso',true);
}
var PF_CAMPOS_IO=[['f','Fecha','date'],['luz','Medidor luz'],['gas','Medidor gas'],['agua','Medidor agua'],['llaves','Llaves'],['estado','Estado del depto / inventario','area']];
function pfIOHTML(tipo,o){
  var c=PF_CAMPOS_IO.concat(tipo==='ingreso'?[['dep','Depósito ($)']]:[['dep','Depósito devuelto ($)'],['desc','Descuentos / deudas']]);
  return '<div class="pf-f">'+c.map(function(x){var v=o[x[0]]||'';
    return x[2]==='area'?'<label style="grid-column:1/-1">'+x[1]+'<textarea data-io="'+tipo+'.'+x[0]+'" rows="3">'+calEsc(v)+'</textarea></label>':'<label>'+x[1]+'<input data-io="'+tipo+'.'+x[0]+'" '+(x[2]==='date'?'type="date"':'')+' value="'+calEsc(v)+'"></label>';}).join('')+'</div>';
}
function pfInqAbrir(id,foco,nuevo){
  var d=pfLoad();var i=d.inquilinos.find(function(x){return x.id===id;});if(!i)return;var u=pfUni(d,i.u);pf_edit=id;
  document.getElementById('pf-i-tit').textContent=(nuevo?'Nuevo inquilino · ':'')+u.n+(i.n?' — '+i.n:'');
  var f=function(lbl,k,v,t){return '<label>'+lbl+'<input data-k="'+k+'" '+(t?'type="'+t+'"':'')+' value="'+calEsc(v==null?'':v)+'"></label>';};
  document.getElementById('pf-i-body').innerHTML=
    '<div class="sec-h" style="margin-top:0">Datos</div><div class="pf-f">'+f('Nombre','n',i.n)+f('DNI','dni',i.dni)+f('Teléfono (con código, ej 549351…)','tel',i.tel)+f('Mail','mail',i.mail)+'</div>'+
    '<div class="sec-h">Contrato</div><div class="pf-f">'+f('Alquiler actual ($)','alq',i.alq?Number(i.alq).toLocaleString('es-AR',{maximumFractionDigits:2}):'')+f('Inicio','ini',i.ini,'date')+f('Fin','fin',i.fin,'date')+
      '<label>Frecuencia de ajuste<select data-k="frec">'+['','Mensual','Bimestral','Trimestral','Cuatrimestral','Semestral','Anual'].map(function(o){return '<option '+(o===i.frec?'selected':'')+'>'+o+'</option>';}).join('')+'</select></label>'+f('Último ajuste','ultAj',i.ultAj,'date')+'</div>'+
    '<div class="sec-h">Reparto de servicios de la unidad '+u.n+'</div><div class="pf-f">'+(u.gasMed?'<label>% gas (boleta '+u.gasMed+')<input data-u="pGas" value="'+pfIn(u.pGas)+'"></label>':'')+'<label>% luz (EPEC)<input data-u="pEpec" value="'+pfIn(u.pEpec)+'"></label><label>% agua<input data-u="pAgua" value="'+pfIn(u.pAgua)+'"></label></div>'+
    '<div class="sec-h">Garantes</div><div id="pfi-gar">'+(i.gar||[]).map(pfGarRow).join('')+'</div><button class="nt-ib" onclick="document.getElementById(\'pfi-gar\').insertAdjacentHTML(\'beforeend\',pfGarRow({}))">+ Agregar garante</button>'+
    '<div class="sec-h" id="pfi-ingreso">🔑 Ingreso</div>'+pfIOHTML('ingreso',i.ingreso||{})+
    '<div class="sec-h" id="pfi-salida">🚪 Salida</div>'+pfIOHTML('salida',i.salida||{})+
    (i.activo?'<label class="pf-chk"><input type="checkbox" id="pfi-sale"> Este inquilino ya se fue (la unidad queda libre)</label>':'')+
    '<div class="sec-h">Notas</div><textarea class="nv-in" data-k="notas" rows="4" style="width:100%;box-sizing:border-box;resize:vertical">'+calEsc(i.notas||'')+'</textarea>';
  document.getElementById('pf-i-borrar').style.display=nuevo?'none':'inline-block';
  document.getElementById('pf-imodal').classList.add('on');
  if(foco)setTimeout(function(){var e=document.getElementById('pfi-'+foco);if(e)e.scrollIntoView({behavior:'smooth',block:'start'});if(foco==='salida'){var c=document.getElementById('pfi-sale');if(c)c.checked=true;var fi=document.querySelector('[data-io="salida.f"]');if(fi&&!fi.value)fi.value=calISO(new Date());}},120);
}
function pfGarRow(g){return '<div class="pf-row"><input class="nv-in" data-g="n" placeholder="Nombre" value="'+calEsc(g.n||'')+'"><input class="nv-in" data-g="dni" placeholder="DNI" value="'+calEsc(g.dni||'')+'" style="max-width:130px"><input class="nv-in" data-g="obs" placeholder="Observaciones" value="'+calEsc(g.obs||'')+'"><button class="nv-x" onclick="this.parentNode.remove()">✕</button></div>';}
function pfInqGuardar(){
  var id=pf_edit;var B=document.getElementById('pf-i-body');
  pfMod(function(d){
    var i=d.inquilinos.find(function(x){return x.id===id;});var u=pfUni(d,i.u);
    B.querySelectorAll('[data-k]').forEach(function(e){var k=e.getAttribute('data-k');i[k]=k==='alq'?pfNum(e.value):e.value.trim();});
    B.querySelectorAll('[data-u]').forEach(function(e){u[e.getAttribute('data-u')]=pfNum(String(e.value).replace('%',''));});
    i.gar=Array.prototype.map.call(B.querySelectorAll('#pfi-gar .pf-row'),function(r){return{n:r.querySelector('[data-g=n]').value.trim(),dni:r.querySelector('[data-g=dni]').value.trim(),obs:r.querySelector('[data-g=obs]').value.trim()};}).filter(function(g){return g.n;});
    i.ingreso={};i.salida={};
    B.querySelectorAll('[data-io]').forEach(function(e){var p=e.getAttribute('data-io').split('.');var v=e.value.trim();if(v)i[p[0]][p[1]]=p[1]==='dep'?pfNum(v):v;});
    var s=document.getElementById('pfi-sale');if(s&&s.checked){i.activo=false;if(!i.salida.f)i.salida.f=calISO(new Date());}
    // si el mes actual ya existe y la unidad estaba vacía, sumarlo
    var k=pfMesKey();var m=d.meses[k];if(i.activo&&m&&m.lin[i.u]&&m.lin[i.u].vacio)m.lin[i.u]={n:i.n,inq:i.id,alq:i.alq,pagos:[]};
  });
  document.getElementById('pf-imodal').classList.remove('on');showToast('Guardado ✓');
}
function pfInqBorrar(){if(!confirm('¿Borrar este inquilino y toda su ficha? (los cobros de los meses quedan)'))return;var id=pf_edit;pfMod(function(d){d.inquilinos=d.inquilinos.filter(function(x){return x.id!==id;});});document.getElementById('pf-imodal').classList.remove('on');}

// ── AÑO ──
function pfAnioHTML(d){
  var y=(pf_mes||pfMesKey()).slice(0,4);var ks=[];for(var i=1;i<=12;i++)ks.push(y+'-'+String(i).padStart(2,'0'));
  var rs=ks.map(function(k){return{k:k,r:d.meses[k]?pfMesTot(d,k):null};});
  var T={tot:0,pag:0,saldo:0,serv:0,alq:0};rs.forEach(function(x){if(x.r){T.tot+=x.r.tot;T.pag+=x.r.pag;T.saldo+=x.r.saldo;T.serv+=x.r.serv;T.alq+=x.r.alq;}});
  var max=Math.max.apply(null,rs.map(function(x){return x.r?x.r.tot:0;}).concat([1]));
  var W=720,H=200,bw=W/12;
  var svg='<svg viewBox="0 0 '+W+' '+(H+26)+'" class="ob-svg">'+rs.map(function(x,i){if(!x.r)return '<text x="'+(i*bw+bw/2)+'" y="'+(H+18)+'" text-anchor="middle" class="ob-ax">'+CAL_MESES[i].slice(0,3)+'</text>';
    var hp=x.r.pag/max*H,hs=x.r.saldo/max*H;
    return '<g style="cursor:pointer" onclick="pf_tab=\'mes\';pf_mes=\''+x.k+'\';rParque()"><title>'+pfMesLbl(x.k)+': cobrado '+$m(x.r.pag)+(x.r.saldo?' · pendiente '+$m(x.r.saldo):'')+'</title><rect x="'+(i*bw+8)+'" y="'+(H-hp)+'" width="'+(bw-16)+'" height="'+hp+'" rx="5" fill="#4F7F5E"/>'+(hs?'<rect x="'+(i*bw+8)+'" y="'+(H-hp-hs)+'" width="'+(bw-16)+'" height="'+hs+'" rx="5" fill="#C9B8EA"/>':'')+'<text x="'+(i*bw+bw/2)+'" y="'+(H+18)+'" text-anchor="middle" class="ob-ax">'+CAL_MESES[i].slice(0,3)+'</text></g>';}).join('')+'</svg>';
  var h='<div class="pf-mh"><button class="nv-ib" onclick="pf_mes=(+\''+y+'\'-1)+\'-01\';rParque()">‹</button><div class="pf-ml">'+y+'</div><button class="nv-ib" onclick="pf_mes=(+\''+y+'\'+1)+\'-01\';rParque()">›</button></div>'+
    '<div class="kpis"><div class="kpi k4"><b>'+$m(T.pag)+'</b><span>cobrado</span></div><div class="kpi k3"><b>'+$m(T.saldo)+'</b><span>pendiente</span></div><div class="kpi k1"><b>'+$m(T.alq)+'</b><span>alquileres</span></div><div class="kpi k2"><b>'+$m(T.serv)+'</b><span>servicios / gastos</span></div></div>'+
    '<div class="nv-card" style="padding:18px 18px 10px"><div style="display:flex;gap:14px;font-size:12px;color:#7D6F65;margin-bottom:8px"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#4F7F5E;margin-right:5px"></i>Cobrado</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#C9B8EA;margin-right:5px"></i>Pendiente</span></div>'+svg+'</div>'+
    '<div class="sec-h">Mes a mes</div><div class="pf-tbl pf-anio"><div class="pf-tr pf-th"><span>Mes</span><span>A cobrar</span><span>Servicios</span><span>Alquileres</span><span>Cobrado</span><span>Pendiente</span><span>%</span></div>'+
    rs.filter(function(x){return x.r;}).map(function(x){var p=x.r.tot?Math.round(x.r.pag/x.r.tot*100):0;
      return '<div class="pf-tr" onclick="pf_tab=\'mes\';pf_mes=\''+x.k+'\';rParque()"><span><b>'+CAL_MESES[+x.k.slice(5)-1].charAt(0).toUpperCase()+CAL_MESES[+x.k.slice(5)-1].slice(1)+'</b></span><span data-l="A cobrar">'+$m(x.r.tot)+'</span><span data-l="Servicios">'+$m(x.r.serv)+'</span><span data-l="Alquileres">'+$m(x.r.alq)+'</span><span data-l="Cobrado">'+$m(x.r.pag)+'</span><span data-l="Pendiente" style="'+(x.r.saldo?'color:#B0675C;font-weight:600':'')+'">'+$m(x.r.saldo)+'</span><span>'+pfEstTag(p>=100?'Abonado':p>0?'Parcial':'Pendiente').replace(/>[^<]+</,'>'+p+'%<')+'</span></div>';}).join('')+
    '<div class="pf-tr pf-tf"><span><b>Total</b></span><span><b>'+$m(T.tot)+'</b></span><span>'+$m(T.serv)+'</span><span>'+$m(T.alq)+'</span><span>'+$m(T.pag)+'</span><span>'+$m(T.saldo)+'</span><span></span></div></div>';
  return h;
}

function pfImportar(f){
  if(!f)return;var r=new FileReader();
  r.onload=function(){try{var d=JSON.parse(r.result);if(!d.unidades||!d.inquilinos||!d.meses)throw 0;pfStore(d);pf_mes=null;rParque();showToast('Datos de Parque Futura cargados ✓');}catch(e){alert('Ese archivo no parece el de Parque Futura.');}};
  r.readAsText(f);
}


function pfReemplazar(f){
  if(!f)return;
  if(pfLoad()&&!confirm('Esto reemplaza TODO lo de Parque Futura por el contenido del archivo "'+f.name+'". Lo que cargaste a mano después de importarlo se pierde. ¿Seguir?'))return;
  pfImportar(f);
}
function pfExportar(){
  var d=pfLoad();if(!d){showToast('Todavía no hay datos para descargar');return;}
  var b=new Blob([JSON.stringify(d,null,1)],{type:'application/json'});var u=URL.createObjectURL(b);
  var a=document.createElement('a');a.href=u;a.download='parque_futura_copia_'+calISO(new Date())+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},2000);
}

// ═══════════════════════════════════════
// CIERRE DEL DÍA + MIS LOGROS (reemplazan a Escritura en el menú)
// ═══════════════════════════════════════
var CIE_MOODS=['😩','😐','🙂','😍'];
function cieLoad(){try{return JSON.parse(localStorage.getItem('hub_cierre')||'{}')||{};}catch(e){return{};}}
function cieStore(o){localStorage.setItem('hub_cierre',JSON.stringify(o));markUpdated('hub_cierre');sbSchedulePush();}
function cieDia(iso){return cieLoad()[iso]||{};}
function cieSet(iso,k,v){var o=cieLoad();o[iso]=Object.assign({},o[iso]||{},(function(){var x={};x[k]=v;return x;})());cieStore(o);}
function cieMood(iso,i){var d=cieDia(iso);cieSet(iso,'m',d.m===i?null:i);cieRefrescar();}
function cieManiana(iso){
  var inp=document.getElementById('cie-man');var t=(inp.value||'').trim();if(!t){inp.focus();return;}
  var a=tarLoad();var f=tarSumarDias(iso,1);
  a.push({id:String(Date.now()),t:t,fecha:f,hora:'',area:'',monto:'',done:false,prio:false,nota:'',rep:''});tarStore(a);
  var d=cieDia(iso);var l=(d.man||[]).concat([t]);cieSet(iso,'man',l);
  inp.value='';showToast('✓ "'+t+'" quedó para mañana');cieRefrescar();
}
function cieHTML(iso){
  var d=cieDia(iso),h=new Date().getHours();
  var tit=h>=18?'🌙 Cierre del día':'🌙 Cierre del día <span class="cie-hint">para completar a la noche</span>';
  return '<div class="sec-h">'+tit+'</div><div class="nv-card cie" id="cie-card">'+
    '<div class="cie-l">¿Cómo estuvo hoy?</div><div class="cie-moods">'+CIE_MOODS.map(function(e,i){return '<button class="'+(d.m===i?'on':'')+'" onclick="cieMood(\''+iso+'\','+i+')">'+e+'</button>';}).join('')+'</div>'+
    '<div class="cie-l">Una cosa linda de hoy</div><input class="nv-in cie-in" id="cie-linda" value="'+calEsc(d.linda||'')+'" placeholder="Ej: almuerzo con Pau" onchange="cieSet(\''+iso+'\',\'linda\',this.value.trim())">'+
    '<div class="cie-l">Agradezco hoy…</div><textarea class="nv-in cie-in cie-grac" id="cie-grac" rows="3" placeholder="Ej: la charla con mamá, el sol de la tarde, haber ido al gym" onchange="cieSet(\''+iso+'\',\'grac\',this.value.trim());cieGuardado()">'+calEsc(d.grac||'')+'</textarea>'+
    '<div class="cie-pie"><span id="cie-ok" class="cie-okk">'+((d.grac||d.linda||d.m!=null)?'✓ guardado':'')+'</span><a onclick="cieHistorial()">Ver mis días y el resumen del mes</a></div>'+
    '</div>';
}
function cieRefrescar(){var c=document.getElementById('cie-card');if(!c)return;var w=document.createElement('div');w.innerHTML=cieHTML(calISO(new Date()));c.replaceWith(w.children[1]);}
// lo pone en Hoy, debajo del tracker
var _hoyRenderBase=hoyRender;
hoyRender=function(){
  _hoyRenderBase.apply(this,arguments);
  try{var L=document.getElementById('dash-left');if(!L)return;var trk=L.querySelector('.trk');var card=trk?trk.closest('.nv-card'):null;
    var w=document.createElement('div');w.innerHTML=cieHTML(calISO(new Date()));
    var frag=document.createDocumentFragment();while(w.firstChild)frag.appendChild(w.firstChild);
    if(card&&card.nextSibling)L.insertBefore(frag,card.nextSibling);else L.appendChild(frag);}catch(e){console.log(e);}
};
// en el repaso del domingo: la semana de cierres
var _repasoBase=repasoHTML;
repasoHTML=function(){
  var h=_repasoBase.apply(this,arguments);
  var hoy=new Date();var dow=(hoy.getDay()+6)%7;var lun=new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()-dow);
  var o=cieLoad(),filas=[];
  for(var i=0;i<7;i++){var dt=new Date(lun.getFullYear(),lun.getMonth(),lun.getDate()+i),iso=calISO(dt),d=o[iso];
    if(d&&(d.m!=null||d.linda))filas.push('<div class="cie-sem"><b>'+CAL_DIAS[dt.getDay()]+' '+dt.getDate()+'</b><span class="cie-sm">'+(d.m!=null?CIE_MOODS[d.m]:'·')+'</span><span>'+calEsc(d.linda||'')+'</span></div>');}
  if(filas.length)h+='<div class="rp-sub">Tus días esta semana</div>'+filas.join('');
  return h;
};

// ── MIS LOGROS ──
function logLoad(){try{var a=JSON.parse(localStorage.getItem('hub_logros')||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}}
function logStore(a){localStorage.setItem('hub_logros',JSON.stringify(a));markUpdated('hub_logros');sbSchedulePush();}
function logAgregar(){
  var i=document.getElementById('log-in');var t=(i.value||'').trim();if(!t){i.focus();return;}
  var f=document.getElementById('log-f').value||calISO(new Date());
  var a=logLoad();a.push({id:String(Date.now()),t:t,f:f});logStore(a);
  if(typeof fireConfetti==='function')fireConfetti();showToast('🏆 ¡Bien ahí!');rLogros();
}
function logBorrar(id){if(!confirm('¿Borrar este logro?'))return;logStore(logLoad().filter(function(x){return x.id!==id;}));rLogros();}
function rLogros(){
  var v=document.getElementById('view-logros');if(!v)return;
  var a=logLoad().sort(function(x,y){return x.f<y.f?1:x.f>y.f?-1:(x.id<y.id?1:-1);});
  var hoy=new Date(),mesK=calISO(hoy).slice(0,7);var esteMes=a.filter(function(x){return x.f.slice(0,7)===mesK;}).length;
  var grupos={},orden=[];a.forEach(function(x){var k=x.f.slice(0,7);if(!grupos[k]){grupos[k]=[];orden.push(k);}grupos[k].push(x);});
  var h='<div class="nv-wrap"><div class="nv-head"><div><h2 class="nv-title">🏆 Mis logros</h2><div class="nv-sub">Lo que vas consiguiendo, aunque sea chiquito. Para mirar los días flojos.</div></div></div>'+
    '<div class="nv-card log-add"><input class="nv-in" id="log-in" placeholder="¿Qué lograste? Ej: fui al gym 3 veces esta semana" onkeydown="if(event.key===\'Enter\')logAgregar()">'+
    '<input class="nv-in log-f" id="log-f" type="date" value="'+calISO(hoy)+'"><button class="nv-btn" onclick="logAgregar()">Agregar</button></div>'+
    '<div class="lg-badges" style="margin:16px 0 4px"><div class="lg-b"><b>🏆 '+esteMes+'</b><span>logros en '+CAL_MESES[hoy.getMonth()]+'</span></div><div class="lg-b"><b>✨ '+a.length+'</b><span>en total</span></div></div>';
  if(!a.length)h+='<div class="nv-empty" style="padding:22px">Todavía no anotaste ninguno. Empezá por algo de esta semana 💛</div>';
  orden.forEach(function(k){var y=+k.slice(0,4),m=+k.slice(5,7)-1;
    h+='<div class="sec-h">'+CAL_MESES[m].charAt(0).toUpperCase()+CAL_MESES[m].slice(1)+' '+y+' <span class="cnt">'+grupos[k].length+'</span></div><div class="log-list">'+
      grupos[k].map(function(x){var d=calParse(x.f);return '<div class="log-it"><span class="log-d">'+d.getDate()+'</span><span class="log-t">'+calEsc(x.t)+'</span><button class="log-x" title="Borrar" onclick="logBorrar(\''+x.id+'\')">✕</button></div>';}).join('')+'</div>';});
  h+='<div style="margin:26px 0 0;font-size:13px;color:var(--nv-mute)">Tus escritos viejos siguen guardados · <a style="color:var(--nv-acc-d);text-decoration:underline;cursor:pointer" onclick="goSection(\'gratitud\')">ver Escritura</a></div></div>';
  v.innerHTML=h;
}
(function(){var vm=document.getElementById('view-metas');if(vm&&!document.getElementById('view-logros')){var d=document.createElement('div');d.className='view';d.id='view-logros';vm.parentNode.insertBefore(d,vm.nextSibling);}})();
MENU_GRUPOS.personal=[['metas','🎯 Metas'],['logros','🏆 Mis logros']];
var _renderAllBase=renderAll;
renderAll=function(){
  if(aSection==='logros'){
    var isDark=document.body.classList.contains('theme-dark');document.body.className='s-logros'+(isDark?' theme-dark':'');
    document.querySelectorAll('.view').forEach(function(v){v.classList.remove('on');});
    var b=document.getElementById('btn-pdf-top');if(b)b.style.display='none';
    document.getElementById('view-logros').classList.add('on');rLogros();buildMainNav();return;
  }
  return _renderAllBase.apply(this,arguments);
};

// ── sin íconos de colores en títulos y solapas (look más suave) ──
var EMO_RE=/(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:️|‍(?:\p{Extended_Pictographic})️?)*\s*/gu;
var EMO_SEL='#grp-tabs button,.sec-h,.nv-title,.nv-sec,.cie-l,.he-ideas-h,.rp-sub,.mas-item,#sidebar .sidebar-section,.ob-tip,.hero-h,.section-title,.stab,.prog-pill,.nv-btn,.he-ideas .trk-sug button,.lg-b b,.st,.nt-ib,.mas-item span';
function emoLimpiar(root){try{(root||document).querySelectorAll(EMO_SEL).forEach(function(el){
  var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null);var n;while((n=w.nextNode())){var t=n.nodeValue;if(EMO_RE.test(t)){EMO_RE.lastIndex=0;var r=t.replace(EMO_RE,'');if(/[\p{L}\p{N}]/u.test(r))n.nodeValue=r;}EMO_RE.lastIndex=0;}
  el.querySelectorAll('.cie-hint').forEach(function(){});});}catch(e){}}
(function(){var pend=false;var mo=new MutationObserver(function(){if(pend)return;pend=true;requestAnimationFrame(function(){pend=false;mo.disconnect();emoLimpiar();mo.observe(document.body,{childList:true,subtree:true});});});
  mo.observe(document.body,{childList:true,subtree:true});emoLimpiar();})();

// ── Hoy: la tira "Tu día" va después de la agenda ──
var _hoyRenderSuave=hoyRender;
hoyRender=function(){
  _hoyRenderSuave.apply(this,arguments);
  try{var L=document.getElementById('dash-left');var k=L&&L.querySelector('.kpis');if(!k)return;
    var hs=[].slice.call(L.querySelectorAll('.sec-h'));var ag=hs.find(function(h){return /agenda/i.test(h.textContent);});
    var lista=ag&&ag.nextElementSibling;if(!lista)return;
    var t=document.createElement('div');t.className='sec-h';t.textContent='Tu día';
    lista.parentNode.insertBefore(t,lista.nextSibling);t.parentNode.insertBefore(k,t.nextSibling);
  }catch(e){}
};

// ═══════════════════════════════════════
// MIS FIJOS DEL MES (reemplaza "Fijos rápido")
// Lista de conceptos fijos: se ve cada uno con el monto del mes anterior,
// se puede cambiar el monto o dejarlo, y agregar/quitar conceptos.
// No toca movimientos existentes: solo agrega los que tildás.
// ═══════════════════════════════════════
function fxLoad(){try{var a=JSON.parse(localStorage.getItem('hub_fijos_cfg')||'null');return Array.isArray(a)?a:null;}catch(e){return null;}}
function fxStore(a){localStorage.setItem('hub_fijos_cfg',JSON.stringify(a));markUpdated('hub_fijos_cfg');sbSchedulePush();}
function fxKey(cat,desc){return cat+'|'+String(desc||'').trim().toLowerCase();}
function fxCatL(cat){return (typeof AC!=='undefined'&&AC[cat]&&AC[cat].l)||cat;}
// arma la lista la primera vez con los gastos fijos de los últimos meses
function fxInit(i){
  var vistos={},lista=[];
  for(var k=i-1;k>=Math.max(0,i-3);k--){
    (S.meses[k]&&S.meses[k].txns||[]).forEach(function(t){
      if(!IS_FIJO.has(t.cat))return;
      var d=String(t.desc||'').replace(/\s*\(\d+\/\d+\)\s*$/,'').trim();
      var key=fxKey(t.cat,d);if(vistos[key])return;vistos[key]=1;
      lista.push({id:'fx'+Date.now().toString(36)+lista.length,desc:d||fxCatL(t.cat),cat:t.cat,mp:t.mp||''});
    });
  }
  return lista;
}
function fxLista(i){var a=fxLoad();if(!a){a=fxInit(i);fxStore(a);}return a;}
// último monto pagado de ese concepto antes del mes i
function fxUltimo(f,i){
  for(var k=i-1;k>=0;k--){
    var tx=(S.meses[k]&&S.meses[k].txns)||[];
    for(var j=tx.length-1;j>=0;j--){var t=tx[j];var d=String(t.desc||'').replace(/\s*\(\d+\/\d+\)\s*$/,'').trim();
      if(t.cat===f.cat&&(d.toLowerCase()===String(f.desc).toLowerCase()||!f.desc||d===''))return {m:t.monto,mes:k};}
  }
  if(f.manual)return null;
  for(var k2=i-1;k2>=0;k2--){var tx2=(S.meses[k2]&&S.meses[k2].txns)||[];for(var j2=tx2.length-1;j2>=0;j2--){if(tx2[j2].cat===f.cat)return {m:tx2[j2].monto,mes:k2};}}
  return null;
}
function fxYaCargado(f,i){
  return ((S.meses[i]&&S.meses[i].txns)||[]).some(function(t){var d=String(t.desc||'').replace(/\s*\(\d+\/\d+\)\s*$/,'').trim().toLowerCase();return t.cat===f.cat&&d===String(f.desc).toLowerCase();});
}
var FX_MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function renderFijosRapidos(i){
  var lista=fxLista(i);
  var cuotas=cuotasLoad().map(function(c,ci){return Object.assign({},c,{ci:ci});}).filter(function(c){return c.pagadas<c.n;});
  var fijCats=Object.entries(GRUPOS.fijos.cats).map(function(e){return '<option value="'+e[0]+'">'+e[1].l+'</option>';}).join('')+
    (loadCustomCats().length?'<optgroup label="Personalizadas">'+loadCustomCats().map(function(c){return '<option value="'+c.key+'">'+c.label+'</option>';}).join('')+'</optgroup>':'');
  var tot=0;
  var filas=lista.map(function(f){
    var u=fxUltimo(f,i),ya=fxYaCargado(f,i);if(!ya&&u)tot+=u.m;
    return '<div class="fx-row'+(ya?' ya':'')+'" data-id="'+f.id+'">'+
      '<label class="fx-chk"><input type="checkbox" class="fx-sel" '+(ya?'disabled':'checked')+'></label>'+
      '<div class="fx-c"><div class="fx-n">'+calEsc(f.desc)+'</div><div class="fx-s">'+calEsc(fxCatL(f.cat))+(u?' · '+FX_MES[u.mes]+': '+fmt(u.m):' · sin monto anterior')+'</div></div>'+
      (ya?'<span class="fx-ya">✓ ya cargado</span>':'<input type="number" inputmode="decimal" class="fi fx-m" value="'+(u?u.m:(f.nuevo||''))+'" placeholder="Monto" oninput="fxTotal('+i+')">')+
      '<button class="fx-x" title="Quitar de mi lista" aria-label="Quitar '+calEsc(f.desc)+' de la lista" onclick="fxQuitar(\''+f.id+'\','+i+')">✕</button></div>';
  }).join('');
  var cuotasH=cuotas.map(function(c){
    return '<div class="fx-row fx-cuota" data-ci="'+c.ci+'"><label class="fx-chk"><input type="checkbox" class="fx-selc" checked></label>'+
      '<div class="fx-c"><div class="fx-n">'+calEsc(c.desc)+'</div><div class="fx-s">Cuota '+(c.pagadas+1)+' de '+c.n+'</div></div>'+
      '<input type="number" inputmode="decimal" class="fi fx-m" value="'+c.monto+'" oninput="fxTotal('+i+')"><span style="width:26px"></span></div>';
  }).join('');
  return '<div class="card fx-card" style="margin-bottom:0">'+
    '<p class="st">Mis fijos del mes <span class="stl"></span></p>'+
    '<p class="fx-tip">Cada uno trae el monto del mes anterior. Cambialo si este mes vino distinto, destildá lo que no corresponda y tocá <b>Cargar</b>.</p>'+
    (filas||'<p class="fx-tip">Todavía no tenés fijos en la lista. Agregá el primero abajo.</p>')+
    (cuotasH?'<div class="fx-sub">Cuotas activas</div>'+cuotasH:'')+
    '<div class="fx-sub">Agregar un fijo nuevo</div>'+
    '<div class="fx-add"><input class="fi" id="fx-nd-'+i+'" placeholder="Concepto (ej: Netflix)"><select class="fsel" id="fx-nc-'+i+'"><option value="">Categoría</option>'+fijCats+'</select><input type="number" inputmode="decimal" class="fi" id="fx-nm-'+i+'" placeholder="Monto"><button class="btn-gh" onclick="fxAgregar('+i+')">+ Sumar</button></div>'+
    '<button class="btn-p fx-go" onclick="agregarFijosRapidos('+i+')">Cargar seleccionados · <span id="fx-tot-'+i+'">'+fmt(tot)+'</span></button>'+
    '</div>';
}
function fxTotal(i){var cont=document.getElementById('fijos-rapidos-'+i);if(!cont)return;var t=0;
  cont.querySelectorAll('.fx-row:not(.ya)').forEach(function(r){var c=r.querySelector('.fx-sel,.fx-selc');var m=parseFloat((r.querySelector('.fx-m')||{}).value);if(c&&c.checked&&!isNaN(m))t+=m;});
  var e=document.getElementById('fx-tot-'+i);if(e)e.textContent=fmt(t);}
function fxQuitar(id,i){
  var f=(fxLoad()||[]).find(function(x){return x.id===id;});
  if(!confirm('¿Sacar "'+(f?f.desc:'')+'" de tu lista de fijos? (los movimientos ya cargados no se tocan)'))return;
  fxStore((fxLoad()||[]).filter(function(x){return x.id!==id;}));
  document.getElementById('fijos-rapidos-'+i).innerHTML=renderFijosRapidos(i);
}
function fxAgregar(i){
  var d=(document.getElementById('fx-nd-'+i).value||'').trim();var cat=document.getElementById('fx-nc-'+i).value;var m=parseFloat(document.getElementById('fx-nm-'+i).value);
  if(!d){document.getElementById('fx-nd-'+i).focus();return;}
  var a=fxLista(i);if(!cat){document.getElementById('fx-nc-'+i).focus();showToast('Elegí una categoría');return;}
  a.push({id:'fx'+Date.now().toString(36),desc:d,cat:cat,mp:'',manual:true,nuevo:isNaN(m)?'':m});fxStore(a);
  var cont=document.getElementById('fijos-rapidos-'+i);cont.innerHTML=renderFijosRapidos(i);
  if(!isNaN(m)){var r=cont.querySelector('.fx-row[data-id="'+a[a.length-1].id+'"] .fx-m');if(r)r.value=m;fxTotal(i);}
  showToast('✓ "'+d+'" sumado a tus fijos');
}
function agregarFijosRapidos(i){if(finCerrado(anioVer)){finAvisoCerrado();return;}
  var cont=document.getElementById('fijos-rapidos-'+i);if(!cont)return;
  var mesNum=String(i+1).padStart(2,'0');var hoy=String(new Date().getDate()).padStart(2,'0');
  var lista=fxLoad()||[];var n=0;
  cont.querySelectorAll('.fx-row[data-id]').forEach(function(r){
    if(r.classList.contains('ya'))return;var c=r.querySelector('.fx-sel');if(!c||!c.checked)return;
    var f=lista.find(function(x){return x.id===r.getAttribute('data-id');});if(!f)return;
    var m=parseFloat((r.querySelector('.fx-m')||{}).value);if(isNaN(m)||m<=0)return;
    S.meses[i].txns.push({desc:f.desc,monto:m,cat:f.cat,fecha:hoy+'/'+mesNum,mp:f.mp||'',mpLabel:(f.mp&&MP[f.mp]&&MP[f.mp].l)||''});n++;
  });
  var cuotas=cuotasLoad();var cambio=false;
  cont.querySelectorAll('.fx-cuota').forEach(function(r){
    var c=r.querySelector('.fx-selc');if(!c||!c.checked)return;var ci=parseInt(r.getAttribute('data-ci'));var q=cuotas[ci];if(!q)return;
    var m=parseFloat((r.querySelector('.fx-m')||{}).value);if(isNaN(m)||m<=0)return;
    S.meses[i].txns.push({fecha:hoy+'/'+mesNum,monto:m,cat:'personales',desc:q.desc+' ('+(q.pagadas+1)+'/'+q.n+')'});
    q.pagadas=Math.min(q.pagadas+1,q.n);cambio=true;n++;
  });
  if(cambio)cuotasSave(cuotas);
  if(!n){showToast('No había nada tildado con monto');return;}
  save();rMonth(i);
  var el=document.getElementById('fijos-rapidos-'+i);if(el)el.style.display='none';
  showToast('✓ '+n+' fijo(s) cargado(s)');
}

// ═══════════════════════════════════════
// NOTAS Y LISTAS CON FECHA (opcional) → aparecen en Hoy y en el Calendario
// ═══════════════════════════════════════
function ntDelDia(iso){return notasLoad().filter(function(n){return n.fecha===iso;});}
function ntFechaTxt(iso){var d=calParse(iso);return d.getDate()+' '+CAL_MESES[d.getMonth()].slice(0,3);}
// campo de fecha dentro de la nota
function ntFechaCampo(){var t=document.getElementById('nt-t');if(!t||document.getElementById('nt-frow'))return;
  var r=document.createElement('div');r.id='nt-frow';r.className='nt-frow';
  r.innerHTML='<label for="nt-f">Fecha <span>(opcional)</span></label><input type="date" id="nt-f" onchange="ntCampo(\'fecha\',this.value);ntFechaPintar()"><button type="button" class="nt-fx" id="nt-fx" onclick="document.getElementById(\'nt-f\').value=\'\';ntCampo(\'fecha\',\'\');ntFechaPintar()">Quitar</button><span class="nt-fh" id="nt-fh"></span>';
  t.parentNode.insertBefore(r,t.nextSibling);}
function ntFechaPintar(){var v=(document.getElementById('nt-f')||{}).value||'';var x=document.getElementById('nt-fx');if(x)x.style.display=v?'':'none';
  var h=document.getElementById('nt-fh');if(h)h.textContent=v?(v===calISO(new Date())?'aparece en Hoy':'aparece en el calendario'):'';}
var _ntAbrirBase=ntAbrir;
ntAbrir=function(id){ntFechaCampo();_ntAbrirBase.apply(this,arguments);var n=ntGet(id);var f=document.getElementById('nt-f');if(f)f.value=(n&&n.fecha)||'';ntFechaPintar();};
// etiqueta de fecha en la tarjeta de la nota
var _ntCardBase=ntCard;
ntCard=function(n){var h=_ntCardBase.apply(this,arguments);if(!n.fecha)return h;
  var hoy=calISO(new Date());var cls=n.fecha===hoy?' hoy':(n.fecha<hoy?' pas':'');
  return h.replace('<div class="nt-foot">','<div class="nt-fch'+cls+'">'+(n.fecha===hoy?'Hoy':ntFechaTxt(n.fecha))+'</div><div class="nt-foot">');};
function ntResumen(n){
  if(n.tipo==='lista'){var p=n.items.filter(function(i){return!i.done;});return p.length?p.slice(0,3).map(function(i){return calEsc(i.texto);}).join(' · ')+(p.length>3?' · +'+(p.length-3):''):'todo tildado ✓';}
  return calEsc((n.texto||'').slice(0,80));
}
function ntFilaHoy(n){
  return '<div class="ev-card nt-hoy" onclick="ntAbrir(\''+n.id+'\')"><div style="flex:1;min-width:0"><div class="ev-t">'+calEsc(n.titulo||(n.tipo==='lista'?'Lista':'Nota'))+'</div><div class="ev-m">'+ntResumen(n)+'</div></div><span class="tg soft">'+(n.tipo==='lista'?'Lista':'Nota')+'</span></div>';
}
// en Hoy: debajo de la agenda
var _hoyRenderNotas=hoyRender;
hoyRender=function(){
  _hoyRenderNotas.apply(this,arguments);
  try{var hoy=calISO(new Date());
    var arr=notasLoad().filter(function(n){return n.fecha&&(n.fecha===hoy||(n.fecha<hoy&&n.tipo==='lista'&&n.items.some(function(i){return!i.done;})));});
    if(!arr.length)return;
    var L=document.getElementById('dash-left');var hs=[].slice.call(L.querySelectorAll('.sec-h'));var ag=hs.find(function(h){return /agenda/i.test(h.textContent);});
    var lista=ag&&ag.nextElementSibling;if(!lista)return;
    var w=document.createElement('div');
    w.innerHTML='<div class="sec-h">Notas y listas de hoy <span class="cnt">'+arr.length+'</span></div><div class="ev-list">'+arr.map(ntFilaHoy).join('')+'</div>';
    var ref=lista.nextSibling;while(w.firstChild)lista.parentNode.insertBefore(w.firstChild,ref);
  }catch(e){console.log(e);}
};
// en el calendario: chip en el día del mes y en el panel del día elegido
var _rCalMesNotas=rCalMes;
rCalMes=function(){
  _rCalMesNotas.apply(this,arguments);
  try{var porDia={};notasLoad().forEach(function(n){if(n.fecha)(porDia[n.fecha]=porDia[n.fecha]||[]).push(n);});
    document.querySelectorAll('#cal-body .nv-day[onclick]').forEach(function(c){var m=(c.getAttribute('onclick')||'').match(/(\d{4}-\d{2}-\d{2})/);if(!m||!porDia[m[1]])return;
      var num=c.querySelector('.nv-num');var html=porDia[m[1]].slice(0,2).map(function(n){return '<div class="nv-ev nt-chip" onclick="event.stopPropagation();ntAbrir(\''+n.id+'\')">'+calEsc(n.titulo||(n.tipo==='lista'?'Lista':'Nota'))+'</div>';}).join('');
      var t=document.createElement('div');t.innerHTML=html;while(t.firstChild)c.insertBefore(t.firstChild,num?num.nextSibling:c.firstChild);var dots=c.querySelector('.nv-dots');if(dots){var i=document.createElement('i');i.style.background='#E7AFA6';dots.appendChild(i);}});
  }catch(e){}
};
var _rCalSideNotas=rCalSide;
rCalSide=function(){
  _rCalSideNotas.apply(this,arguments);
  try{var el=document.getElementById('cal-side');var iso=cal_sel||calISO(new Date());var arr=ntDelDia(iso);if(!el||!arr.length)return;
    var cs=el.querySelector('.cs');var w=document.createElement('div');w.className='cs-sec';
    w.innerHTML='<h6>Notas y listas</h6>'+arr.map(function(n){return '<div class="cs-it nt-cs" onclick="ntAbrir(\''+n.id+'\')"><div class="cs-h">'+(n.tipo==='lista'?'Lista':'Nota')+'</div><div><b>'+calEsc(n.titulo||'Sin título')+'</b><div style="font-size:12px;color:#A8968A">'+ntResumen(n)+'</div></div></div>';}).join('');
    var links=cs&&cs.querySelector('.cs-links');if(links)cs.insertBefore(w,links);else if(cs)cs.appendChild(w);
  }catch(e){}
};
// al cerrar la nota, refrescar también el calendario
var _ntCerrarBase=ntCerrar;
ntCerrar=function(){_ntCerrarBase.apply(this,arguments);if(aSection==='calendario')rCalendario();};

var PF_AVISOS=[];
function pfYaAgendada(t){return tarLoad().some(function(x){return !x.done&&x.t===t;});}
function pfAgendarAviso(i,btn){
  var x=PF_AVISOS[i];if(!x)return;
  var f=x.f||calISO(new Date());
  if(pfYaAgendada(x.tar)){showToast('Ya estaba agendada');}
  else{pfAgendar(x.tar,f);}
  if(btn){var s=document.createElement('span');s.className='pf-agok';s.textContent='✓ Agendada '+(f===calISO(new Date())?'para hoy':'para el '+calParse(f).getDate()+'/'+(calParse(f).getMonth()+1));btn.replaceWith(s);}
  if(typeof navBadges==='function')navBadges();
}

// ── historial del cierre del día + resumen del mes ──
var CIE_LBL=['Pesado','Normal','Lindo','Soñado'];
var cie_hist_mes=null;
function cieGuardado(){var e=document.getElementById('cie-ok');if(e)e.textContent='✓ guardado';}
function cieMesDatos(y,m){
  var o=cieLoad(),dias=[];
  Object.keys(o).sort().forEach(function(k){var d=calParse(k);if(d.getFullYear()===y&&d.getMonth()===m){var v=o[k];if(v&&(v.m!=null||v.linda||v.grac))dias.push({iso:k,d:v});}});
  var moods=[0,0,0,0];dias.forEach(function(x){if(x.d.m!=null)moods[x.d.m]++;});
  return {dias:dias,moods:moods,grac:dias.filter(function(x){return x.d.grac;}).length,lindas:dias.filter(function(x){return x.d.linda;}).length};
}
function cieResumenHTML(y,m,corto){
  var r=cieMesDatos(y,m);var tot=r.moods.reduce(function(a,b){return a+b;},0);
  var h='<div class="cie-res"><div class="cie-rk"><div><b>'+r.dias.length+'</b><span>días cerrados</span></div><div><b>'+r.grac+'</b><span>con agradecimientos</span></div><div><b>'+r.lindas+'</b><span>cosas lindas</span></div></div>';
  if(tot){h+='<div class="cie-mbar">'+r.moods.map(function(n,i){return n?'<i class="m'+i+'" style="flex:'+n+'" title="'+CIE_LBL[i]+': '+n+'"></i>':'';}).join('')+'</div><div class="cie-mleg">'+r.moods.map(function(n,i){return n?'<span><i class="m'+i+'"></i>'+CIE_LBL[i]+' '+n+'</span>':'';}).join('')+'</div>';}
  if(corto){var ult=r.dias.filter(function(x){return x.d.grac;}).slice(-3);if(ult.length)h+='<div class="cie-gl">'+ult.map(function(x){return '<div><small>'+calParse(x.iso).getDate()+'</small>'+calEsc(x.d.grac)+'</div>';}).join('')+'</div>';return h+'</div>';}
  if(!r.dias.length)h+='<div class="nv-empty" style="padding:16px">Todavía no cerraste ningún día este mes.</div>';
  h+=r.dias.slice().reverse().map(function(x){var dd=calParse(x.iso);
    return '<div class="cie-dia"><div class="cie-dh"><b>'+CAL_DIAS[dd.getDay()]+' '+dd.getDate()+'</b>'+(x.d.m!=null?'<span class="cie-mt m'+x.d.m+'">'+CIE_LBL[x.d.m]+'</span>':'')+'</div>'+
      (x.d.grac?'<div class="cie-dg"><small>Agradezco</small>'+calEsc(x.d.grac)+'</div>':'')+(x.d.linda?'<div class="cie-dg"><small>Lo lindo</small>'+calEsc(x.d.linda)+'</div>':'')+'</div>';}).join('');
  return h+'</div>';
}
function cieHistorial(){
  if(!cie_hist_mes){var n=new Date();cie_hist_mes=[n.getFullYear(),n.getMonth()];}
  var md=document.getElementById('cie-hmodal');
  if(!md){md=document.createElement('div');md.className='nv-modal';md.id='cie-hmodal';md.onclick=function(e){if(e.target===md)md.classList.remove('on');};document.body.appendChild(md);}
  var y=cie_hist_mes[0],m=cie_hist_mes[1];
  md.innerHTML='<div class="nv-sheet" style="width:560px;max-height:88vh;overflow-y:auto"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px">'+
    '<button class="nt-ib" aria-label="Mes anterior" onclick="cieHistMover(-1)">‹</button><h3 style="margin:0;font-size:22px">'+CAL_MESES[m].charAt(0).toUpperCase()+CAL_MESES[m].slice(1)+' '+y+'</h3><button class="nt-ib" aria-label="Mes siguiente" onclick="cieHistMover(1)">›</button></div>'+
    '<div style="font-size:13px;color:#A8968A;text-align:center;margin-bottom:14px">Tus días, lo lindo y lo que agradeciste</div>'+cieResumenHTML(y,m,false)+
    '<div style="text-align:right;margin-top:14px"><button class="nv-btn" onclick="document.getElementById(\'cie-hmodal\').classList.remove(\'on\')">Listo</button></div></div>';
  md.classList.add('on');
}
function cieHistMover(d){var y=cie_hist_mes[0],m=cie_hist_mes[1]+d;if(m<0){m=11;y--;}if(m>11){m=0;y++;}cie_hist_mes=[y,m];cieHistorial();}
// resumen del mes anterior en Hoy (primeros 7 días del mes)
var _hoyRenderCieRes=hoyRender;
hoyRender=function(){
  _hoyRenderCieRes.apply(this,arguments);
  try{var n=new Date();if(n.getDate()>7)return;var p=new Date(n.getFullYear(),n.getMonth()-1,1);
    var r=cieMesDatos(p.getFullYear(),p.getMonth());if(!r.dias.length)return;
    var card=document.getElementById('cie-card');if(!card)return;var w=document.createElement('div');
    w.innerHTML='<div class="sec-h">Tu '+CAL_MESES[p.getMonth()]+' en resumen</div><div class="nv-card" style="padding:16px 18px;cursor:pointer" onclick="cie_hist_mes=['+p.getFullYear()+','+p.getMonth()+'];cieHistorial()">'+cieResumenHTML(p.getFullYear(),p.getMonth(),true)+'</div>';
    var ref=card.nextSibling;while(w.firstChild)card.parentNode.insertBefore(w.firstChild,ref);
  }catch(e){}
};

// ═══════════════════════════════════════
// MI DÍA — panel de vida en una sola pantalla
// Lo único importante · la línea del día · para hoy · números · herramientas
// (solo lee datos del Hub; lo único que escribe son tareas y accesos directos)
// ═══════════════════════════════════════
var MD_DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
function mdLinks(){try{var a=JSON.parse(localStorage.getItem('hub_links')||'null');return Array.isArray(a)?a:[{n:'Tablero Nervo',u:'https://tinyurl.com/hubnervo'}];}catch(e){return[];}}
function mdLinksSet(a){localStorage.setItem('hub_links',JSON.stringify(a));markUpdated('hub_links');sbSchedulePush();}
var md_editando=false;
function mdMin(h){if(!h)return null;var p=String(h).split(':');return (+p[0])*60+(+p[1]||0);}
function mdHora(m){return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');}
function mdPlata(n){try{return $m(n);}catch(e){return '$'+Math.round(n).toLocaleString('es-AR');}}
function mdUnico(hoy){
  var a=tarLoad().filter(function(t){return !t.done&&t.fecha&&t.fecha<=hoy;});
  return a.find(function(t){return t.prio;})||null;
}
function mdUnicoNuevo(){
  var i=document.getElementById('md-unico-in');var t=(i.value||'').trim();if(!t){i.focus();return;}
  var a=tarLoad();a.push({id:String(Date.now()),t:t,fecha:calISO(new Date()),hora:'',area:'',monto:'',done:false,prio:true,nota:'',rep:''});tarStore(a);rMiDia();
}
function mdDia(k){var f=document.getElementById('md-add-f');var hoy=calISO(new Date());
  if(k==='hoy')f.value=hoy;else if(k==='man')f.value=tarSumarDias(hoy,1);
  else if(k==='otra'&&(!f.value||f.value===hoy||f.value===tarSumarDias(hoy,1))){if(f.value===hoy||f.value===tarSumarDias(hoy,1))k=f.value===hoy?'hoy':'man';}
  document.querySelectorAll('.md-addopts .md-d').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-d')===k);});
  var t=document.getElementById('md-add-ft');if(t)t.textContent=(k==='otra'&&f.value)?tarFechaTxt(f.value):'Otra fecha';}
function mdFecha2(){var v=document.getElementById('md-add-f2').value;var hoy=calISO(new Date());var f=document.getElementById('md-add-f');f.value=v;
  var k=!v?'otra':(v===hoy?'hoy':(v===tarSumarDias(hoy,1)?'man':'otra'));mdDia(k);
  var t=document.getElementById('md-add-f2t');t.textContent=!v?'Sin fecha':(k==='hoy'?'Hoy':(k==='man'?'Mañana':tarFechaTxt(v).replace(/^\S+\s/,'')));t.parentNode.classList.toggle('on',k!=='hoy');}
function mdHoraTxt(){var v=document.getElementById('md-add-h').value;var t=document.getElementById('md-add-ht');t.textContent=v||'Hora';t.parentNode.classList.toggle('on',!!v);}
function mdAgregar(){
  var i=document.getElementById('md-add-in');var t=(i.value||'').trim();if(!t){i.focus();return;}
  var f=document.getElementById('md-add-f').value||'';var hr=(document.getElementById('md-add-h')||{}).value||'';var imp=document.getElementById('md-add-imp').classList.contains('on');
  var a=tarLoad();a.push({id:String(Date.now()),t:t,fecha:f,hora:hr,area:'',monto:'',done:false,prio:imp,nota:'',rep:''});tarStore(a);
  var hoy=calISO(new Date());rMiDia();
  if(f&&f>hoy)showToast('✓ Agendada para '+(f===tarSumarDias(hoy,1)?'mañana':tarFechaTxt(f))+(hr?' a las '+hr:''));
  setTimeout(function(){var n=document.getElementById('md-add-in');if(n)n.focus();},60);
}
function mdHecho(id){tarToggle(id);setTimeout(rMiDia,420);}
function mdTimeline(hoy){
  var evs=calDelDia(hoy);var todoDia=evs.filter(function(e){return !e.horaIni;});var conHora=evs.filter(function(e){return e.horaIni;});
  var ahora=new Date();var nowMin=ahora.getHours()*60+ahora.getMinutes();
  var ini=8*60,fin=21*60;conHora.forEach(function(e){var s=mdMin(e.horaIni),f=mdMin(e.horaFin)||s+60;ini=Math.min(ini,Math.floor(s/60)*60);fin=Math.max(fin,Math.ceil(f/60)*60);});
  if(nowMin<ini)ini=Math.floor(nowMin/60)*60;if(nowMin>fin)fin=Math.ceil((nowMin+1)/60)*60;
  var PX=28/60;var h='';
  if(todoDia.length)h+='<div class="md-allday">'+todoDia.map(function(e){var c=calCol(e);return '<span style="background:'+c.bg+';color:'+c.tx+'" onclick="calEditarEvento(\''+e.id+'\',\''+hoy+'\')">'+(e.tipo==='cumple'?'Cumple · ':'')+calEsc(e.titulo)+'</span>';}).join('')+'</div>';
  if(!conHora.length){return h+'<div class="md-libre0">Sin nada agendado con hora · <a onclick="calAgregarEvento(\''+hoy+'\')">agregar algo</a></div>';}
  h+='<div class="md-tl" style="height:'+Math.round((fin-ini)*PX)+'px">';
  for(var m=ini;m<=fin;m+=60)h+='<div class="md-hr" style="top:'+Math.round((m-ini)*PX)+'px"><span>'+mdHora(m)+'</span></div>';
  conHora.forEach(function(e){var s=mdMin(e.horaIni),f=mdMin(e.horaFin)||s+60;if(f<=s)f=s+45;var c=calCol(e);var pas=f<nowMin;
    h+='<div class="md-ev'+(pas?' pas':'')+((f-s)<75?' corto':'')+'" style="top:'+Math.round((s-ini)*PX)+'px;height:'+Math.max(26,Math.round((f-s)*PX)-3)+'px;background:'+c.bg+';border-left-color:'+c.dot+';color:'+c.tx+'" onclick="calEditarEvento(\''+e.id+'\',\''+hoy+'\')"><b>'+calEsc(e.titulo)+'</b><small>'+e.horaIni+(e.horaFin?' – '+e.horaFin:'')+'</small></div>';});
  if(nowMin>=ini&&nowMin<=fin)h+='<div class="md-now" style="top:'+Math.round((nowMin-ini)*PX)+'px"><i></i><span>'+mdHora(nowMin)+'</span></div>';
  if(!evs.length)h+='<div class="md-libre">Día libre en la agenda · <a onclick="calAgregarEvento(\''+hoy+'\')">agregar algo</a></div>';
  h+='</div>';
  // lo próximo
  var prox=conHora.filter(function(e){return mdMin(e.horaIni)>nowMin;}).sort(function(a,b){return mdMin(a.horaIni)-mdMin(b.horaIni);})[0];
  var txt='';if(prox){var faltan=mdMin(prox.horaIni)-nowMin;txt='<div class="md-next"><span>Lo próximo</span><b>'+calEsc(prox.titulo)+'</b><em>'+(faltan<60?'en '+faltan+' min':'a las '+prox.horaIni)+'</em></div>';}
  return txt+h;
}
function mdNumeros(){
  var out=[];
  try{var mi=new Date().getMonth();var r=calcM(mi);
    out.push('<button class="md-num" onclick="goFin(\'month\','+mi+')"><span>Plata · '+CAL_MESES[mi]+'</span><b>'+mdPlata(r.gas)+'</b><small>'+(r.ing?'gastado de '+mdPlata(r.ing)+' que entró':'gastado este mes')+'</small></button>');}catch(e){}
  try{var d=pfLoad();if(d&&d.meses){var k=pfMesKey();if(d.meses[k]){var t=pfMesTot(d,k);
    out.push('<button class="md-num" onclick="goSection(\'parque\')"><span>Parque Futura</span><b>'+mdPlata(t.saldo)+'</b><small>'+(t.saldo>0?'falta cobrar':'todo cobrado ✓')+'</small></button>');}}}catch(e){}
  return out.join('');
}
function mdTools(){
  var L=mdLinks();
  var h='<div class="md-tools">'+L.map(function(l,i){
    var ini=(l.n||'?').trim().charAt(0).toUpperCase();
    return '<div class="md-tool"><a href="'+calEsc(l.u)+'" target="_blank" rel="noopener"><span class="md-ti t'+(i%5)+'">'+calEsc(ini)+'</span><span class="md-tn">'+calEsc(l.n)+'</span></a>'+(md_editando?'<button class="md-tx" aria-label="Quitar '+calEsc(l.n)+'" onclick="mdToolQuitar('+i+')">✕</button>':'')+'</div>';}).join('')+
    '<button class="md-tool md-add" onclick="mdToolForm()"><span class="md-ti">+</span><span class="md-tn">Agregar</span></button></div>';
  h+='<div id="md-tform" class="md-tform" style="display:none"><input class="nv-in" id="md-tn" placeholder="Nombre (ej: Tienda Nube)"><input class="nv-in" id="md-tu" placeholder="Link (https://…)"><button class="nv-btn" onclick="mdToolGuardar()">Guardar</button></div>';
  return h;
}
function mdToolForm(){var f=document.getElementById('md-tform');f.style.display=f.style.display==='none'?'flex':'none';if(f.style.display!=='none')document.getElementById('md-tn').focus();}
function mdToolGuardar(){var n=(document.getElementById('md-tn').value||'').trim(),u=(document.getElementById('md-tu').value||'').trim();
  if(!n||!u){showToast('Poné nombre y link');return;}if(!/^https?:\/\//i.test(u))u='https://'+u;var a=mdLinks();a.push({n:n,u:u});mdLinksSet(a);rMiDia();}
function mdToolQuitar(i){var a=mdLinks();a.splice(i,1);mdLinksSet(a);rMiDia();}
function mdEditar(){md_editando=!md_editando;rMiDia();}
function rMiDia(){
  var v=document.getElementById('view-midia');if(!v)return;
  var n=new Date(),hoy=calISO(n),hr=n.getHours();
  var sal=hr<12?'Buen día':hr<19?'Buenas tardes':'Buenas noches';
  var uno=null;
  var tars=tarLoad().filter(function(t){return !t.done&&t.fecha&&t.fecha<=hoy&&(!uno||t.id!==uno.id);}).sort(tarOrden);
  var notas=[];try{notas=notasLoad().filter(function(x){return x.fecha===hoy;});}catch(e){}
  var h='<div class="md">'+
    '<header class="md-top"><div class="md-fecha"><span class="md-dow">'+MD_DIAS[n.getDay()]+'</span><span class="md-dia">'+n.getDate()+'</span><span class="md-mes">'+CAL_MESES[n.getMonth()]+'</span></div>'+
    '<div class="md-hola">'+sal+', Euge</div></header>'+
    '<section class="md-uno" style="display:none">'+(uno?
      '<div class="md-uno-c"><span class="md-lbl">Lo único de hoy</span><div class="md-uno-t">'+calEsc(uno.t)+'</div></div><button class="md-hecho" onclick="mdHecho(\''+uno.id+'\')">Listo</button>':
      '<span class="md-lbl">Lo único de hoy</span><div class="md-uno-in"><input id="md-unico-in" placeholder="¿Qué es lo que sí o sí tiene que salir hoy?" onkeydown="if(event.key===\'Enter\')mdUnicoNuevo()"><button class="md-hecho" onclick="mdUnicoNuevo()">Fijar</button></div>')+
    '</section>'+
    '<div class="md-grid"><section class="md-col"><div class="md-h">Agenda de hoy</div><div class="md-card md-dia-card">'+mdTimeline(hoy)+'</div></section>'+
    '<section class="md-col"><div class="md-h">Hoy <span>'+(tars.length+notas.length)+'</span></div><div class="md-card md-list">'+
      (tars.length||notas.length?tars.map(function(t){return '<div class="md-it"><button class="md-chk" aria-label="Marcar hecha" onclick="mdHecho(\''+t.id+'\')"></button><div class="md-itx" onclick="tarAbrir(\''+t.id+'\')" style="cursor:pointer"><span>'+calEsc(t.t)+'</span>'+(t.fecha<hoy?'<em>pendiente de antes</em>':(t.hora?'<em>'+t.hora+'</em>':''))+'</div>'+(t.prio?'<i class="md-imp">Importante</i>':'')+(t.monto?'<i>'+tarMonto(t.monto)+'</i>':'')+'</div>';}).join('')+
        notas.map(function(x){return '<div class="md-it" onclick="ntAbrir(\''+x.id+'\')"><span class="md-nt">'+(x.tipo==='lista'?'Lista':'Nota')+'</span><div class="md-itx"><span>'+calEsc(x.titulo||'Sin título')+'</span></div></div>';}).join('')
       :'<div class="md-vacio">Nada más para hoy. Disfrutá ✨</div>')+
      '</div>'+
      '<div class="md-addbar"><div class="md-addrow"><button type="button" class="md-plus" aria-label="Agregar" onclick="mdAgregar()">+</button><input id="md-add-in" placeholder="Agregar una tarea" enterkeyhint="done" onkeydown="if(event.key===\'Enter\')mdAgregar()">'+
      '<label class="md-in-b md-in-f"><span id="md-add-f2t">Hoy</span><input type="date" id="md-add-f2" value="'+hoy+'" onchange="mdFecha2()"></label>'+
      '<button type="button" class="md-in-b md-in-imp" id="md-add-imp2" aria-label="Importante" onclick="this.classList.toggle(\'on\');document.getElementById(\'md-add-imp\').classList.toggle(\'on\',this.classList.contains(\'on\'))"><svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg></button></div>'+
      '<div class="md-addopts"><button type="button" class="md-opt md-d on" data-d="hoy" onclick="mdDia(\'hoy\')">Hoy</button><button type="button" class="md-opt md-d" data-d="man" onclick="mdDia(\'man\')">Mañana</button>'+
      '<label class="md-opt md-d md-fch" data-d="otra"><span id="md-add-ft">Otra fecha</span><input type="date" id="md-add-f" value="'+hoy+'" onchange="mdDia(\'otra\')"></label>'+
      '<label class="md-opt md-fch md-hora"><span id="md-add-ht">Hora</span><input type="time" id="md-add-h" onchange="mdHoraTxt()"></label>'+
      '<button type="button" id="md-add-imp" class="md-opt md-imp-b" onclick="this.classList.toggle(\'on\')">Importante</button>'+
      '<button type="button" class="md-addok" onclick="mdAgregar()">Agregar</button></div></div>'+
      '<div class="md-h">Números</div><div class="md-nums">'+mdNumeros()+'</div>'+
      '<div class="md-h">Herramientas <a onclick="mdEditar()">'+(md_editando?'Listo':'Editar')+'</a></div>'+mdTools()+
    '</section></div></div>';
  v.innerHTML=h;
}
(function(){var vd=document.getElementById('view-dashboard');if(vd&&!document.getElementById('view-midia')){var d=document.createElement('div');d.className='view';d.id='view-midia';vd.parentNode.insertBefore(d,vd);}
  var nav=document.getElementById('main-nav');if(nav&&!nav.querySelector('[data-section="midia"]')){var a=document.createElement('a');a.setAttribute('data-section','midia');a.setAttribute('onclick',"goSection('midia')");
    a.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Mi día';nav.insertBefore(a,nav.firstChild);}})();
var _renderAllMiDia=renderAll;
renderAll=function(){
  if(aSection==='midia'){var isDark=document.body.classList.contains('theme-dark');document.body.className='s-midia'+(isDark?' theme-dark':'');
    document.querySelectorAll('.view').forEach(function(v){v.classList.remove('on');});var b=document.getElementById('btn-pdf-top');if(b)b.style.display='none';
    document.getElementById('view-midia').classList.add('on');rMiDia();buildMainNav();return;}
  return _renderAllMiDia.apply(this,arguments);
};
// se actualiza solo cada minuto (la línea de "ahora")
setInterval(function(){if(aSection==='midia'&&!document.activeElement.closest('#view-midia input'))rMiDia();},60000);

// ═══════════════════════════════════════
// MI DÍA reemplaza a HOY: el botón Hoy abre Mi día, y suma hábitos (tirita),
// cierre del día, próximos días, listas y notas fijadas. (La pantalla Hoy vieja queda en el código, sin uso.)
// ═══════════════════════════════════════
(function(){var a=document.querySelector('#main-nav a[data-section="dashboard"]');if(a)a.style.display='none';})();
var _renderAllHoyAMiDia=renderAll;
renderAll=function(){if(aSection==='dashboard')aSection='midia';return _renderAllHoyAMiDia.apply(this,arguments);};
function mdHab(id){var hoy=calISO(new Date());trkToggle(id,hoy);setTimeout(function(){if(aSection==='midia')rMiDia();},80);}
function mdHabitos(hoy){
  var its=trkItems();if(!its.length)return '';var ok=its.filter(function(x){return trkHecho(x.id,hoy);}).length;
  return '<div class="md-h">Hábitos <span>'+ok+'/'+its.length+'</span> <a onclick="trkEditar()">Editar</a></div>'+
    '<div class="md-habs">'+its.map(function(x){var on=trkHecho(x.id,hoy);
      return '<button class="md-hab'+(on?' on':'')+'" onclick="mdHab(\''+x.id+'\')"><i></i>'+calEsc(x.n)+'</button>';}).join('')+'</div>';
}
function mdExtras(hoy){
  var h='<div class="md-extras">';
  // izquierda: hábitos + cierre
  h+='<section class="md-col">'+mdHabitos(hoy);
  try{if(new Date().getHours()>=17||cieDia(hoy).m!=null)h+='<details class="md-cie"'+(md_cie_abierto?' open':'')+' ontoggle="md_cie_abierto=this.open"><summary><span>Cerrar el día</span><small>cómo estuvo y qué agradecés</small></summary>'+cieHTML(hoy).replace(/<div class="sec-h">[\s\S]*?<\/div>/,'')+'</details>';}catch(e){}
  h+='</section><section class="md-col">';
  // derecha: próximos días + listas y notas
  try{var items=[];var tsAll=tarLoad();
    for(var k=1;k<=21&&items.length<3;k++){var iso=tarSumarDias(hoy,k);
      calDelDia(iso).forEach(function(e){items.push({iso:iso,h:e.horaIni||'',t:e.titulo,ev:e});});
      tsAll.filter(function(x){return!x.done&&x.fecha===iso;}).forEach(function(x){items.push({iso:iso,h:x.hora||'',t:x.t,tar:x});});}
    items=items.slice(0,3);
    if(items.length)h+='<div class="md-h">Próximos días <a onclick="goSection(\'calendario\')">Ver calendario</a></div><div class="md-list">'+items.map(function(x){var d=calParse(x.iso);
      var oc=x.tar?'tarAbrir(\''+x.tar.id+'\')':'calEditarEvento(\''+x.ev.id+'\',\''+x.iso+'\')';
      return '<div class="md-it" style="cursor:pointer" onclick="'+oc+'"><span class="md-pd">'+(x.iso===tarSumarDias(hoy,1)?'mañana':d.getDate()+' '+CAL_MESES[d.getMonth()].slice(0,3))+'</span><div class="md-itx"><span>'+calEsc(x.t)+'</span>'+(x.h?'<em>'+x.h+'</em>':'')+'</div>'+(x.tar?(x.tar.prio?'<i class="md-imp">Importante</i>':'<i class="md-tt">Tarea</i>'):'')+'</div>';}).join('')+'</div>';
  }catch(e){console.log(e);}
  try{var ns=notasLoad().filter(function(n){return (n.tipo==='lista'&&n.items.some(function(i){return!i.done;}))||(n.pin&&n.tipo==='nota'&&(n.titulo||n.texto));});
    if(ns.length)h+='<div class="md-h">Listas y notas</div><div class="md-list">'+ns.map(function(n){
      return '<div class="md-it" style="cursor:pointer" onclick="ntAbrir(\''+n.id+'\')"><span class="md-nt">'+(n.tipo==='lista'?'Lista':'Nota')+'</span><div class="md-itx"><span>'+calEsc(n.titulo||(n.tipo==='lista'?'Lista':'Nota'))+'</span><em class="md-res">'+ntResumen(n)+'</em></div></div>';}).join('')+'</div>';
  }catch(e){}
  return h+'</section></div>';
}
var _rMiDiaBase=rMiDia;
rMiDia=function(){_rMiDiaBase.apply(this,arguments);try{var hoy=calISO(new Date());var m=document.querySelector('#view-midia .md');if(m)m.insertAdjacentHTML('beforeend',mdExtras(hoy));
  var ab=document.querySelector('#view-midia .md-addbar');var hs=tarLoad().filter(function(t){return t.done&&t.doneAt&&calISO(new Date(t.doneAt))===hoy;});
  mdOrdenar();try{mdAreasPintar();}catch(e){}
  if(ab&&hs.length)ab.insertAdjacentHTML('afterend','<details class="md-hechas"'+(md_hechas_abierto?' open':'')+' ontoggle="md_hechas_abierto=this.open"><summary>Hechas hoy · '+hs.length+'</summary><div class="md-list">'+hs.map(function(t){
    return '<div class="md-it hecha"><button class="md-chk on" aria-label="Desmarcar" onclick="mdHecho(\''+t.id+'\')">✓</button><div class="md-itx"><span>'+calEsc(t.t)+'</span></div></div>';}).join('')+'</div><a class="md-vertodas" onclick="goSection(\'tareas\')">Ver todas en Tareas</a></details>');
}catch(e){console.log(e);}};
var md_hechas_abierto=false,md_cie_abierto=false;
// tareas de Hoy: color y etiqueta de su área
function mdAreasPintar(){
  var tl=tarLoad();
  document.querySelectorAll('#view-midia [data-k="hoy"] .md-list .md-it').forEach(function(r){
    var b=r.querySelector('.md-chk');if(!b)return;var m=(b.getAttribute('onclick')||'').match(/'([^']+)'/);if(!m)return;
    var t=tl.find(function(x){return String(x.id)===m[1];});if(!t||!t.area)return;var a=areaGet(t.area);if(!a)return;var p=areaPal(a);
    if(!t.prio)r.style.background=p.bg;
    var tag=document.createElement('i');tag.className='md-area';tag.textContent=a.n;tag.style.background=t.prio?p.bg:'#FFFFFF';tag.style.color=p.tx;
    var itx=r.querySelector('.md-itx');if(itx)itx.parentNode.insertBefore(tag,itx.nextSibling);
  });
}

// ── Agenda de hoy en tiritas (Google + Hub), en vez de la línea de horas ──
mdTimeline=function(hoy){
  var evs=calDelDia(hoy);var ahora=new Date();var now=ahora.getHours()*60+ahora.getMinutes();
  if(!evs.length)return '<div class="md-libre0">Nada agendado hoy · <a onclick="calAgregarEvento(\''+hoy+'\')">agregar algo</a></div>';
  var todo=evs.filter(function(e){return!e.horaIni;}),con=evs.filter(function(e){return e.horaIni;}).sort(function(a,b){return mdMin(a.horaIni)-mdMin(b.horaIni);});
  var prox=con.find(function(e){var f=mdMin(e.horaFin)||mdMin(e.horaIni)+60;return f>now;});
  function fila(e){var ini=e.horaIni?mdMin(e.horaIni):null,fin=e.horaIni?(mdMin(e.horaFin)||ini+60):null;
    var pas=(ini!==null&&fin<=now)||/^✓/.test(e.titulo||''),ya=ini!==null&&ini<=now&&fin>now;
    var tag=ya?'<i class="md-ag-now">ahora</i>':(e===prox&&ini>now&&ini-now<=120?'<i class="md-ag-now">en '+(ini-now<60?(ini-now)+' min':Math.round((ini-now)/60)+' h')+'</i>':'');
    var c=calCol(e);
    return '<div class="md-ag'+(pas?' pas':'')+(ya?' ya':'')+'" style="background:'+c.bg+';color:'+c.tx+';--agdot:'+c.dot+'" onclick="calEditarEvento(\''+e.id+'\',\''+hoy+'\')"><span class="md-ag-h">'+(e.horaIni?e.horaIni:'todo el día')+'</span><span class="md-ag-t">'+calEsc(e.titulo)+'</span>'+tag+'</div>';}
  return '<div class="md-ags">'+todo.map(fila).join('')+con.map(fila).join('')+'</div>';
};

function mdOrdenar(){
  var md=document.querySelector('#view-midia .md');if(!md)return;
  var grid=md.querySelector('.md-grid'),ex=md.querySelector('.md-extras');if(!grid)return;
  var cols=grid.querySelectorAll(':scope > .md-col');var dia=cols[0],der=cols[1];
  function grupos(col){var g=[],cur=null;[].slice.call(col.children).forEach(function(el){
      if(el.classList.contains('md-h')||el.tagName==='DETAILS'){cur=document.createElement('div');cur.className='mdb';g.push(cur);}
      if(!cur){cur=document.createElement('div');cur.className='mdb';g.push(cur);}cur.appendChild(el);});return g;}
  function tit(b){var h=b.querySelector('.md-h');return h?h.textContent.toLowerCase():(b.querySelector('.md-cie')?'cerrar':'');}
  var bl={};bl.dia=document.createElement('div');bl.dia.className='mdb';while(dia.firstChild)bl.dia.appendChild(dia.firstChild);
  grupos(der).concat(ex?[].concat.apply([],[].slice.call(ex.querySelectorAll(':scope > .md-col')).map(grupos)):[]).forEach(function(b){var t=tit(b);
    var k=/^(para )?hoy/.test(t.trim())?'hoy':/números/.test(t)?'num':/herramientas/.test(t)?'tools':/hábitos/.test(t)?'hab':/próximos/.test(t)?'prox':/listas/.test(t)?'listas':/cerrar/.test(t)?'cie':'otro';
    if(bl[k]){while(b.firstChild)bl[k].appendChild(b.firstChild);}else{bl[k]=b;}});
  var lay=document.createElement('div');lay.className='md-lay';
  var L=document.createElement('div');L.className='md-lc';var R=document.createElement('div');R.className='md-rc';
  ['hoy','prox','listas','cie','otro'].forEach(function(k){if(bl[k]){bl[k].setAttribute('data-k',k);L.appendChild(bl[k]);}});
  ['dia','tools','num'].forEach(function(k){if(bl[k]){bl[k].setAttribute('data-k',k);R.appendChild(bl[k]);}});
  lay.appendChild(L);lay.appendChild(R);if(bl.hab){bl.hab.setAttribute('data-k','hab');bl.hab.classList.add('md-full');lay.appendChild(bl.hab);}grid.replaceWith(lay);if(ex)ex.remove();
  var ab=md.querySelector('.md-addbar');if(ab){ab.classList.add('cerrada');var inp=ab.querySelector('#md-add-in');if(inp)inp.addEventListener('focus',function(){ab.classList.remove('cerrada');});}
}
var _ntCerrarMd=ntCerrar;
ntCerrar=function(){_ntCerrarMd.apply(this,arguments);if(aSection==='midia')rMiDia();};

// ═══════════════════════════════════════
// GOOGLE CALENDAR → HUB: trae tus eventos de Google y los muestra
// en Mi día y en el Calendario (solo para ver; se editan en Google).
// ═══════════════════════════════════════
function gcalEvsLoad(){try{var a=JSON.parse(localStorage.getItem('hub_gcal_evs')||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}}
var gcal_trayendo=false;
function gcalTraer(forzar){
  var u=gcalUrl();if(!u||gcal_trayendo)return Promise.resolve(false);
  var last=0;try{last=+localStorage.getItem('hub_gcal_t')||0;}catch(e){}
  if(!forzar&&Date.now()-last<10*60000)return Promise.resolve(false);
  gcal_trayendo=true;var hoy=calISO(new Date());
  return fetch(u+'?action=eventos&desde='+tarSumarDias(hoy,-31)+'&hasta='+tarSumarDias(hoy,120)).then(function(r){return r.json();}).then(function(d){
    gcal_trayendo=false;
    if(!d||!Array.isArray(d.eventos)){if(forzar&&typeof showToast==='function')showToast('Falta actualizar el código en Google (te paso los pasos)');return false;}
    try{localStorage.setItem('hub_gcal_evs',JSON.stringify(d.eventos));localStorage.setItem('hub_gcal_t',String(Date.now()));}catch(e){}
    if(forzar&&typeof showToast==='function')showToast('✓ Google Calendar al día · '+d.eventos.length+' eventos');
    if(aSection==='midia'&&typeof rMiDia==='function'&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#view-midia input')))rMiDia();
    else if(aSection==='calendario')rCalendario();
    return true;
  }).catch(function(){gcal_trayendo=false;if(forzar&&typeof showToast==='function')showToast('⚠️ No se pudo leer Google Calendar');return false;});
}
// color de cada evento de Google según de qué se trata (Nervo marrón, MFA azul, etc.)
function gcalColor(e){
  var t=((e.titulo||'')+' '+(e.cal||'')).toLowerCase();
  if(/festivo|feriado|holiday/.test(t))return 'piedra';
  if(/cumple/.test(t))return 'rosa';
  if(/nervo/.test(t))return 'arena';
  try{var ar=areasLoad();for(var i=0;i<ar.length;i++){var a=ar[i];if(a.id==='personal'||a.id==='nervo')continue;
    var n=(a.n||'').toLowerCase();if(n&&t.indexOf(n)>=0&&a.c&&CAL_PALETA[a.c])return a.c;}}catch(x){}
  if(/lawmatics|matter flow|\bmfa\b/.test(t))return 'azul';
  return 'celeste';
}
var _calDelDiaBase=calDelDia;
calDelDia=function(iso){
  var a=_calDelDiaBase.apply(this,arguments);
  var g=gcalEvsLoad().filter(function(e){return e.fecha===iso;}).map(function(e){
    return {id:'g_'+e.gid,titulo:e.titulo||'(sin título)',fecha:e.fecha,horaIni:e.horaIni||'',horaFin:e.horaFin||'',tipo:(function(c){return c==='arena'?'nervo':(c==='azul'?'trabajo':'personal');})(gcalColor(e)),color:gcalColor(e),nota:e.lugar||'',_dia:iso,_g:1,_cal:e.cal||''};});
  var vistos={};g=g.filter(function(e){var k=(e.titulo||'').replace(/^[✓•]\s*/,'').replace(/\s·\s.*$/,'').toLowerCase()+'|'+e.horaIni;if(vistos[k])return false;vistos[k]=1;return true;});
  if(!g.length)return a;
  return a.concat(g).sort(function(x,y){return(x.horaIni||'99').localeCompare(y.horaIni||'99');});
};
var _calEditarEventoBase=calEditarEvento;
calEditarEvento=function(id,dia){
  if(String(id).indexOf('g_')===0){var e=gcalEvsLoad().find(function(x){return 'g_'+x.gid===String(id);});
    if(typeof showToast==='function')showToast((e?e.titulo+(e.horaIni?' · '+e.horaIni:'')+' — ':'')+'es de Google Calendar, se edita ahí');return;}
  return _calEditarEventoBase.apply(this,arguments);
};
// botón "Traer de Google ahora" en la ventanita de Google Calendar
var _gcalAbrirBase=gcalAbrir;gcalAbrir=function(){_gcalAbrirBase.apply(this,arguments);(function(){var m=document.querySelector('#gcal-modal .nv-sheet');if(!m||document.getElementById('gcal-traer'))return;
  var b=document.createElement('button');b.id='gcal-traer';b.className='nv-btn ghost';b.style.cssText='width:100%;margin-top:10px';b.textContent='Traer mis eventos de Google ahora';
  b.onclick=function(){gcalTraer(true);document.getElementById('gcal-modal').classList.remove('on');};m.appendChild(b);})();};
var _renderAllGcal=renderAll;
renderAll=function(){var r=_renderAllGcal.apply(this,arguments);if(aSection==='midia'||aSection==='calendario')setTimeout(function(){gcalTraer(false);},300);return r;};
setInterval(function(){gcalTraer(false);},10*60000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)gcalTraer(false);});
setTimeout(function(){gcalTraer(false);},2500);

// el botón de Google va abajo del calendario (no corta los filtros)
(function(){var ch=document.getElementById('gcal-chip');var lay=document.querySelector('#view-calendario .cal-layout');if(!ch||!lay)return;
  var f=document.createElement('div');f.className='cal-gfoot';lay.parentNode.insertBefore(f,lay.nextSibling);ch.style.margin='0';f.appendChild(ch);})();

// ── FINANZAS POR VOZ: "pagué 15 mil de luz" → carga con confirmación (solo agrega, nunca borra) ──
var FV_CSS=document.createElement('style');FV_CSS.textContent=''
+'.fv-bar{display:flex;align-items:center;gap:8px;background:#FFFFFF;border:1.5px solid #F1E8DF;border-radius:16px;padding:8px 8px 8px 14px;margin:0 0 14px;box-shadow:0 4px 14px rgba(62,44,34,.05)}'
+'.fv-bar input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:15px;color:#3E2C22;padding:6px 0}'
+'.fv-mic,.fv-go{flex-shrink:0;width:38px;height:38px;border-radius:19px;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}'
+'.fv-mic{background:#FCE9EC}.fv-mic.rec{background:#E6A9BD;animation:fvp 1s infinite}.fv-go{background:#3E2C22}'
+'@keyframes fvp{50%{transform:scale(1.08)}}'
+'.fv-ov{position:fixed;inset:0;background:rgba(62,44,34,.32);z-index:9990;display:flex;align-items:flex-end;justify-content:center}'
+'@media(min-width:769px){.fv-ov{align-items:center}}'
+'.fv-card{background:#FFFDF9;width:100%;max-width:440px;border-radius:26px 26px 0 0;padding:18px 20px calc(22px + env(safe-area-inset-bottom));box-sizing:border-box;display:flex;flex-direction:column;gap:12px;color:#3E2C22;font-family:inherit;max-height:92vh;overflow:auto}'
+'@media(min-width:769px){.fv-card{border-radius:24px}}'
+'.fv-card h3{margin:0;font-size:20px;font-weight:400}.fv-q{font-size:13px;color:#8E7B6B;font-style:italic}'
+'.fv-tipos{display:flex;gap:6px}.fv-tipos button{flex:1;border:1.5px solid #EFE6DD;background:#fff;border-radius:99px;padding:7px 0;font:inherit;font-size:13px;color:#7E6B5E;cursor:pointer}'
+'.fv-tipos button.on[data-t=gasto]{background:#FCE9EC;border-color:#E6A9BD;color:#8C3E5B}.fv-tipos button.on[data-t=ing]{background:#EAF4EA;border-color:#AFCFB2;color:#34603A}.fv-tipos button.on[data-t=aho]{background:#E6EFFA;border-color:#A9BFE2;color:#2D4C7C}'
+'.fv-f{display:flex;flex-direction:column;gap:4px}.fv-f label{font-size:10.5px;letter-spacing:.18em;color:#8E7B6B;font-weight:500}'
+'.fv-f input,.fv-f select{-webkit-appearance:none;appearance:none;min-width:0;max-width:100%;display:block;height:46px;line-height:22px;text-align:left;border:1.5px solid #EFE6DD;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px;background:#fff;color:#3E2C22;width:100%;box-sizing:border-box}'
+'.fv-monto{font-size:26px!important;font-weight:300;height:54px!important}.fv-f select{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%238E7B6B%27 stroke-width=%272.4%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:32px!important}.fv-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}.fv-row .fv-f{min-width:0}'
+'.fv-btns{display:flex;gap:10px;margin-top:4px}.fv-btns button{border:0;border-radius:99px;padding:13px 0;font:inherit;font-size:15px;cursor:pointer}'
+'.fv-ok{flex:2;background:#3E2C22;color:#fff}.fv-no{flex:1;background:#F7F1EA;color:#5B4A3F}';
document.head.appendChild(FV_CSS);

function fvNorm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
var FV_NUMW={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,quince:15,veinte:20,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100,ciento:100,doscientos:200,trescientos:300,quinientos:500};
function fvMonto(n){
  var m=n.match(/(\d{1,3}(?:[.\s]\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)\s*(mil\b|k\b|lucas?\b|millon(?:es)?\b|palos?\b)?/);
  if(m){var raw=m[1],v;
    if(/[.\s]\d{3}/.test(raw)&&!/^\d+[.,]\d{1,2}$/.test(raw))v=parseFloat(raw.replace(/[.\s]/g,'').replace(',','.'));
    else v=parseFloat(raw.replace(',','.'));
    var u=m[2]||'';if(/^(millon|palo)/.test(u))v*=1000000;else if(/^(mil|k|luca)/.test(u))v*=1000;
    return {v:Math.round(v*100)/100,txt:m[0]};}
  var w=n.match(/\b(un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|doscientos|trescientos|quinientos)\s+(mil|millon(?:es)?)\b/);
  if(w)return {v:FV_NUMW[w[1]]*(w[2]==='mil'?1000:1000000),txt:w[0]};
  if(/\bmil\b/.test(n))return {v:1000,txt:'mil'};
  return null;
}
var FV_MP=[[/mercado ?pago|\bmp\b/,'mercadopago'],[/personal ?pay/,'personalpay'],[/celesol/,'celesol'],[/\bvisa\b/,'visa'],[/master/,'master'],
  [/banco (de )?cordoba|bancor/,'bancocordoba_debito'],[/galicia/,'galicia'],[/transferen|transferi/,'transferencia'],[/efectivo|cash|en mano/,'efectivo'],[/\buala\b/,'uala']];
var FV_GASTO=[[/\bluz\b|epec/,'epec'],[/ecogas|\bgas\b/,'ecogas'],[/internet|wifi|fibertel/,'internet'],[/expensa/,'expensas'],[/caja|jubilac|autonomo/,'caja_jub'],
  [/celular|telefono|claro|movistar/,'celular'],[/psicolog|terapia/,'psicologa'],[/mariana/,'mariana'],[/ingles/,'ingles'],[/\bgym\b|gimnasio/,'gimnasio'],
  [/seguro/,'seguro_auto'],[/obra social|prepaga|osde/,'obra_social'],[/municipalidad|\bmuni\b/,'muni_auto'],[/rentas|patente/,'rentas_auto'],
  [/verduler|verdura|fruta/,'verduleria'],[/carnicer|\bcarne\b/,'carniceria'],[/poller|pollo/,'polleria'],[/diesel|nafta|combustible|gasoil|\bypf\b|shell|axion/,'diesel'],
  [/super (de )?(la )?casa/,'super_casa'],[/super|chango|carrefour|disco\b|vea\b/,'super_propio'],[/farmacia|remedio/,'farmacia'],[/arreglo/,'arreglos_dpto'],[/incorpor/,'incorp_dpto'],
  [/netflix|spotify|suscrip|disney|\bhbo\b|youtube|icloud|chatgpt|claude|\bmax\b/,'suscripciones'],[/sellos/,'imp_sellos'],[/\biva\b/,'imp_iva'],[/dietetica/,'dietetica'],
  [/ropa|zapatilla|remera|pantalon|vestido|campera/,'ropa'],[/salida|cena|cine|boliche|\bbar\b|restaurant|resto\b/,'salidas'],[/vacacion|viaje|hotel|pasaje/,'vacaciones'],
  [/regalo/,'regalos'],[/cafe|barcito|cafeteria|medialuna/,'cafe'],[/delivery|pedidos ?ya|rappi/,'delivery']];
function fvCatExiste(k){var ok=false;Object.values(GRUPOS).forEach(function(g){if(g.cats[k])ok=true;});(loadCustomCats()||[]).forEach(function(c){if(c.key===k)ok=true;});return ok;}
function fvParse(text){
  var n=fvNorm(text),r={tipo:'gasto',monto:null,cat:'',mp:'',fecha:new Date(),desc:'',cc:0,ct:0};
  var CW={una:1,un:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,dieciocho:18,veinticuatro:24};
  var cq=n.match(/cuota\s*(?:n(?:ro|umero)?\.?\s*)?(\d+)\s*(?:de|\/)\s*(\d+)/);
  if(cq){r.cc=+cq[1];r.ct=+cq[2];}
  else{var cq2=n.match(/(?:en\s+)?(\d+|una|un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|dieciocho|veinticuatro)\s+cuotas/);if(cq2){r.ct=/^\d+$/.test(cq2[1])?+cq2[1]:CW[cq2[1]];r.cc=1;}}
  var nM=n.replace(/cuota\s*(?:n(?:ro|umero)?\.?\s*)?\d+\s*(?:de|\/)\s*\d+/g,' ').replace(/(?:en\s+)?(\d+|una|un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|dieciocho|veinticuatro)\s+cuotas(\s+de)?/g,' ');
  if(/\b(cobre|me pagaron|me pago|me depositaron|me transfirieron|me entro|me entraron|ingreso|ingresaron|entraron|sueldo)\b/.test(n))r.tipo='ing';
  else if(/\b(ahorre|guarde|compre (dolares|usd|verdes))\b/.test(n))r.tipo='aho';
  var mo=fvMonto(nM);if(mo)r.monto=mo.v;
  var sinMp=n;
  for(var i=0;i<FV_MP.length;i++){if(FV_MP[i][0].test(n)&&!(FV_MP[i][1]==='uala'&&/dolar/.test(n))){r.mp=FV_MP[i][1];sinMp=n.replace(FV_MP[i][0],' ');break;}}
  if(/credito/.test(n)&&r.mp==='bancocordoba_debito')r.mp='bancocordoba_credito';
  if(r.tipo==='ing'){r.cat=/parque|futura/.test(n)?'parque_futura':/rendimiento|interes|plazo fijo/.test(n)?'rendimientos':/nervo|sueldo/.test(n)?'sueldo_nervo':'otros_ing';}
  else if(r.tipo==='aho'){r.cat=/uala/.test(n)&&/dolar|usd/.test(n)?'dolar_uala':/dolar|usd|verdes/.test(n)?'dolar_efectivo':'ahorro_ars';}
  else{
    (loadCustomCats()||[]).forEach(function(c){if(!r.cat&&c.label&&sinMp.indexOf(fvNorm(c.label))>=0)r.cat=c.key;});
    for(var j=0;j<FV_GASTO.length&&!r.cat;j++)if(FV_GASTO[j][0].test(sinMp))r.cat=FV_GASTO[j][1];
    if(!r.cat)r.cat='otros';
  }
  if(!fvCatExiste(r.cat))r.cat='';
  var d=new Date();
  if(/antes de ayer|anteayer/.test(n))d.setDate(d.getDate()-2);
  else if(/\bayer\b/.test(n))d.setDate(d.getDate()-1);
  else{var dm=n.match(/\b(?:el|dia)\s+(\d{1,2})\b(?!\s*(mil|k|luca))/);if(dm){var dd=parseInt(dm[1],10);if(dd>=1&&dd<=31)d.setDate(dd);}}
  r.fecha=d;
  var desc=String(text||'').trim().replace(/^(agreg[aá]r?|agreg[aá]|anot[aá]r?|carg[aá]r?|sum[aá]r?|pon[eé]r?)\s+(un|el|la)?\s*/i,'').replace(/^(pago|gasto)\s+(de|del)\s+/i,'').replace(/^(pagar|pague|pagué|gaste|gasté|cobre|cobré|me pagaron|ahorre|ahorré|guarde|guardé)\s+/i,'');
  if(mo){var re=new RegExp('\\$?\\s*'+mo.txt.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s*'),'i');desc=desc.replace(re,' ');}
  desc=desc.replace(/cuota\s*(?:n(?:ro|[uú]mero)?\.?\s*)?\d+\s*(?:de|\/)\s*\d+/ig,' ').replace(/(?:en\s+)?(\d+|una|un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|dieciocho|veinticuatro)\s+cuotas(\s+de)?/ig,' ').replace(/\b(antes de ayer|anteayer|ayer|hoy)\b/ig,' ').replace(/\b(el|dia|día)\s+\d{1,2}\b/ig,' ')
    .replace(/\b(con|por|en|via|vía)\s+(la\s+|el\s+|tarjeta\s+)?(mercado ?pago|mp|personal ?pay|celesol|visa|master(card)?|banco (de )?c[oó]rdoba|bancor|galicia|transferencia|efectivo|cash|ual[aá])\b(\s+(d[eé]bito|cr[eé]dito))?/ig,' ')
    .replace(/\b(mercado ?pago|personal ?pay|celesol|visa|master(card)?|banco (de )?c[oó]rdoba( d[eé]bito| cr[eé]dito)?|bancor|galicia|transferencia|efectivo|cash|ual[aá])\b/ig,' ').replace(/\b(con|por|en|via|vía)\s*$/i,' ')
    .replace(/^\s*(pagu[eé]|gast[eé]|cobr[eé]|ahorr[eé]|guard[eé])\s+/i,' ').replace(/\s+/g,' ').trim();
  desc=desc.replace(/^\s*(de|en|por|del|la|el)\s+/i,'').replace(/^\s*(de|en|por|del|la|el)\s+/i,'').replace(/\s+/g,' ').trim();
  r.desc=desc?desc.charAt(0).toUpperCase()+desc.slice(1):'';
  return r;
}
function fvEsPlata(t){var n=fvNorm(t);return /^(?:(?:hoy|ayer|anteayer|antes de ayer)\s+)?(pago de|pagar|pague|gaste|cobre|me pagaron|me pago|me depositaron|me transfirieron|ahorre|guarde|compre dolares)\b/.test(n)&&!!fvMonto(n);}

function fvAbrir(text){
  try{if(document.activeElement)document.activeElement.blur();}catch(e){}
  var p=fvParse(text);var old=document.getElementById('fv-ov');if(old)old.remove();
  var ov=document.createElement('div');ov.id='fv-ov';ov.className='fv-ov';
  var dd=String(p.fecha.getDate()).padStart(2,'0'),mm=String(p.fecha.getMonth()+1).padStart(2,'0');
  ov.innerHTML='<div class="fv-card" role="dialog" aria-label="Cargar en Finanzas">'
   +'<h3>¿Lo cargo así?</h3><div class="fv-q">“'+String(text).replace(/</g,'&lt;')+'”</div>'
   +'<div class="fv-tipos"><button data-t="gasto">Gasto</button><button data-t="ing">Ingreso</button><button data-t="aho">Ahorro</button></div>'
   +'<div class="fv-f"><label>MONTO</label><input id="fv-m" class="fv-monto" inputmode="decimal" placeholder="$ 0"></div>'
   +'<div class="fv-f"><label>CATEGORÍA</label><select id="fv-c">'+catOpts()+'</select></div>'
   +'<div class="fv-row"><div class="fv-f"><label>FECHA</label><input id="fv-d" type="date"></div>'
   +'<div class="fv-f"><label>PAGO</label><select id="fv-p">'+mpOpts()+'</select></div></div>'
   +'<div class="fv-f"><label>DETALLE</label><input id="fv-x" placeholder="Detalle"></div>'
   +'<div class="fv-f"><label>FORMA DE PAGO</label><div style="display:flex;gap:8px;align-items:center"><select id="fv-tp" style="flex:1"><option value="unico">Pago único</option><option value="cuota">En cuotas</option></select><span id="fv-cw" style="display:none;align-items:center;gap:6px;font-size:13px;color:#7E6B5E">cuota <input id="fv-cc" inputmode="numeric" style="width:52px!important;text-align:center"> de <input id="fv-ct" inputmode="numeric" style="width:52px!important;text-align:center"></span></div></div>'
   +'<div class="fv-btns"><button class="fv-no">Cancelar</button><button class="fv-ok">Guardar en Finanzas</button></div></div>';
  document.body.appendChild(ov);
  var tipo=p.tipo;function pintaTipo(){ov.querySelectorAll('.fv-tipos button').forEach(function(b){b.classList.toggle('on',b.dataset.t===tipo);});}
  pintaTipo();var fvT0=Date.now();
  ov.querySelectorAll('.fv-tipos button').forEach(function(b){b.onclick=function(){if(Date.now()-fvT0<700)return;tipo=b.dataset.t;pintaTipo();
    var c=document.getElementById('fv-c');if(tipo==='ing'&&!IS_ING.has(c.value))c.value='otros_ing';if(tipo==='aho'&&!IS_AHO.has(c.value))c.value='ahorro_ars';
    if(tipo==='gasto'&&(IS_ING.has(c.value)||IS_AHO.has(c.value)))c.value='otros';};});
  if(p.monto)document.getElementById('fv-m').value=p.monto;
  if(p.cat)document.getElementById('fv-c').value=p.cat;
  document.getElementById('fv-p').value=p.mp||'';
  document.getElementById('fv-d').value=p.fecha.getFullYear()+'-'+mm+'-'+dd;
  document.getElementById('fv-x').value=p.desc;
  var tpS=document.getElementById('fv-tp'),cw=document.getElementById('fv-cw');
  function pintaTp(){cw.style.display=tpS.value==='cuota'?'flex':'none';}
  tpS.onchange=function(){if(tpS.value==='cuota'&&!document.getElementById('fv-cc').value)document.getElementById('fv-cc').value='1';pintaTp();};
  if(p.ct){tpS.value='cuota';document.getElementById('fv-cc').value=p.cc||1;document.getElementById('fv-ct').value=p.ct;}pintaTp();
  function cerrar(){ov.remove();}
  ov.addEventListener('click',function(e){if(e.target===ov&&Date.now()-fvT0>700)cerrar();});
  ov.querySelector('.fv-no').onclick=function(){if(Date.now()-fvT0>700)cerrar();};
  ov.querySelector('.fv-ok').onclick=function(){if(Date.now()-fvT0<700)return;
    var mv=String(document.getElementById('fv-m').value).trim();if(/\d\.\d{3}(\D|$)/.test(mv))mv=mv.replace(/\./g,'');var monto=parseFloat(mv.replace(',','.'));
    if(isNaN(monto)||monto<=0){var mi=document.getElementById('fv-m');mi.style.borderColor='#E6A9BD';mi.focus();return;}
    var cat=document.getElementById('fv-c').value;var mp=document.getElementById('fv-p').value||'';
    var dv=document.getElementById('fv-d').value;var fd=new Date();if(dv){var q=dv.split('-');fd=new Date(+q[0],+q[1]-1,+q[2]);}
    if(finCerrado(fd.getFullYear())){showToast('El '+fd.getFullYear()+' está cerrado: cargalo en otro año');return;}var mesIdx=fd.getMonth();var MSx=(typeof mesesDe==='function')?mesesDe(fd.getFullYear()):S.meses;if(!S||!MSx||!MSx[mesIdx]){showToast('No encontré ese mes en Finanzas');return;}
    var dsc=document.getElementById('fv-x').value.trim();
    if(document.getElementById('fv-tp').value==='cuota'){var ccv=parseInt(document.getElementById('fv-cc').value,10)||1,ctv=parseInt(document.getElementById('fv-ct').value,10)||0;dsc=dsc+(dsc?' ':'')+'('+ccv+'/'+(ctv||'?')+')';}
    var txn={desc:dsc,monto:monto,cat:cat,fecha:String(fd.getDate()).padStart(2,'0')+'/'+String(mesIdx+1).padStart(2,'0'),mp:mp,mpLabel:(MP[mp]&&MP[mp].l)||''};
    MSx[mesIdx].txns.push(txn);save();
    try{rMonth(mesIdx);}catch(e){}
    cerrar();var bi=document.getElementById('fv-in-'+mesIdx);if(bi)bi.value='';
    showToast('✓ Cargado en Finanzas · '+(typeof fmt==='function'?fmt(monto):('$'+monto)));
  };
  setTimeout(function(){if(!p.monto)document.getElementById('fv-m').focus();},80);
}

var FV_SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function fvMic(btn,inp,onDone){
  if(!FV_SR){inp.focus();showToast('Tocá el micrófono del teclado y hablá');return;}
  try{var r=new FV_SR();r.lang='es-AR';r.interimResults=true;r.maxAlternatives=1;
    btn.classList.add('rec');
    r.onresult=function(e){var t='';for(var k=0;k<e.results.length;k++)t+=e.results[k][0].transcript;inp.value=t;
      if(e.results[e.results.length-1].isFinal){btn.classList.remove('rec');if(t.trim())onDone(t.trim());}};
    r.onerror=function(){btn.classList.remove('rec');inp.focus();};
    r.onend=function(){btn.classList.remove('rec');};
    r.start();
  }catch(e){btn.classList.remove('rec');inp.focus();}
}
var FV_MIC_SVG='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B4577D" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0014 0M12 18v3"></path></svg>';
var FV_GO_SVG='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>';

function fvBarra(i){
  var md=document.getElementById('mt-'+i);if(!md||document.getElementById('fv-bar-'+i))return;
  var b=document.createElement('div');b.className='fv-bar';b.id='fv-bar-'+i;
  b.innerHTML='<input id="fv-in-'+i+'" placeholder="Decime qué pagaste o cobraste…" enterkeyhint="done" autocomplete="off">'
   +'<button class="fv-mic" aria-label="Hablar">'+FV_MIC_SVG+'</button><button class="fv-go" aria-label="Cargar">'+FV_GO_SVG+'</button>';
  md.parentNode.insertBefore(b,md);
  var inp=b.querySelector('input');
  function go(){var t=inp.value.trim();if(!t){inp.focus();return;}fvAbrir(t);}
  b.querySelector('.fv-go').onclick=go;
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go();}});
  b.querySelector('.fv-mic').onclick=function(){fvMic(this,inp,function(t){fvAbrir(t);});};
}
var _rMonthFV=rMonth;
rMonth=function(i){var r=_rMonthFV.apply(this,arguments);try{fvBarra(i);}catch(e){}return r;};
try{for(var _fi=0;_fi<12;_fi++)fvBarra(_fi);}catch(e){}

// Desde "Mi día": si escribís o dictás "pagué…/cobré…" con un monto, te ofrece cargarlo en Finanzas
var _mdAgregarFV=mdAgregar;
mdAgregar=function(){var i=document.getElementById('md-add-in');var t=(i&&i.value||'').trim();
  if(t&&fvEsPlata(t)){i.value='';fvAbrir(t);return;}
  return _mdAgregarFV.apply(this,arguments);};
// ── MI DÍA 2.0 (celu): encabezado compacto, semana, clima + frase, progreso, barra flotante ──
var MD2_CSS=document.createElement('style');MD2_CSS.textContent=''
+'.md2-week,.md2-clima,.md2-prog{display:none}'
+'@media(max-width:768px){'
+'#view-midia .md-top{display:flex!important;flex-direction:column!important;align-items:flex-start!important;text-align:left!important;gap:2px;padding-top:6px;margin-bottom:12px}#view-midia .md-top>*{margin-left:0!important;text-align:left!important}'
+'#view-midia .md-fecha{display:flex!important;align-items:baseline;justify-content:flex-start!important;gap:6px;height:auto}'
+'#view-midia .md-dow,#view-midia .md-dia,#view-midia .md-mes{font-size:11px!important;letter-spacing:.2em!important;text-transform:uppercase;color:#8A6A55!important;font-weight:500!important;line-height:1.4!important;font-family:inherit!important}'
+'#view-midia .md-mes:before{content:"· ";}'
+'#view-midia .md-hola{font-size:31px!important;font-weight:300!important;color:#3E2C22!important;letter-spacing:-.02em;line-height:1.15!important;margin:0!important}'
+'#view-midia .md-hola b{font-weight:300;color:#D9A3B6}'
+'.md2-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin:4px 0 14px}'
+'.md2-d{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0;border-radius:14px;border:0;background:transparent;font:inherit;cursor:pointer}'
+'.md2-d span{font-size:10px;color:#8E7B6B;letter-spacing:.06em}.md2-d b{font-size:17px;font-weight:400;color:#3E2C22}.md2-d i{width:4px;height:4px;border-radius:2px;background:transparent}'
+'.md2-d.pas b{color:#A8988A}.md2-d.hoy{background:#3E2C22}.md2-d.hoy span{color:#E8D9CC}.md2-d.hoy b{color:#fff}'
+'.md2-clima{display:flex;align-items:center;gap:12px;background:#FBF1F4;border-radius:18px;padding:12px 14px;margin:0 0 16px}'
+'.md2-clima .tx{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0}.md2-clima .t1{font-size:14px;color:#3E2C22}.md2-clima .t1 b{font-weight:400;font-size:18px}'
+'.md2-clima .t2{font-size:12.5px;font-style:italic;color:#A98593}'
+'.md2-prog{display:block;height:4px;border-radius:2px;background:#F1E8DF;overflow:hidden;margin:2px 0 10px}.md2-prog i{display:block;height:4px;background:#E6A9BD;border-radius:2px;transition:width .4s}'
+'#nv-tabbar{left:12px!important;right:12px!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;height:66px!important;border-radius:26px!important;background:rgba(255,255,255,.82)!important;-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);border:1px solid #EFE6DD!important;box-shadow:0 8px 28px rgba(62,44,34,.12)!important;padding:0 4px!important}'
+'#view-midia .md{padding-bottom:40px}'
+'}';
document.head.appendChild(MD2_CSS);

var MD2_FRASES=['Hoy alcanza con dar el próximo paso.','Lo simple, bien hecho, también es avanzar.','Tu ritmo también es un buen ritmo.','Hacé una cosa a la vez y hacela con cariño.','Lo que hoy empieces, mañana te va a agradecer.','Ordená lo de afuera para descansar lo de adentro.','Pequeños avances, todos los días, cambian todo.','Hoy elegí lo importante, no lo urgente.','Confiá en lo que ya construiste.','Un día tranquilo también es un día productivo.','Lo que hacés con amor se nota.','Respirá, priorizá, avanzá.','No tiene que ser perfecto, tiene que estar hecho.','Cada tarea tildada es una promesa cumplida con vos.','Tu energía es valiosa: cuidala.','Las buenas ideas aparecen cuando hay espacio.','Hoy es un buen día para terminar algo.','Agradecé lo que ya tenés y andá por lo que querés.','Paso a paso se llega lejos.','Hacelo simple, hacelo lindo.','Lo que te importa merece tu mejor hora del día.','Menos ruido, más foco.','Celebrá lo que ya hiciste esta semana.','Un poco cada día suma mucho.','Tu forma de hacer las cosas es tu sello.','Empezá por lo que te da más paz.','Hoy también se vale ir despacio.','Lo que sembrás con constancia florece.','Elegí una prioridad y dale tu mejor energía.','Que el día te encuentre presente.','Hacé espacio para lo que te hace bien.'];
function md2Frase(){var n=new Date();var d=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5);return MD2_FRASES[d%MD2_FRASES.length];}
var MD2_MANGA='M8 4L4 7v12h3V10M16 4l4 3v12h-3V10M8 4c1 1.5 2.5 2 4 2s3-.5 4-2';
var MD2_ROPA={remera:['remera','M8 4L4 7l2 3 2-1v11h8V9l2 1 2-3-4-3c-1 1.5-2.5 2-4 2s-3-.5-4-2z'],buzo:['algo liviano',MD2_MANGA+'M7 10v10h10V10'],campera:['campera',MD2_MANGA+'M7 10v10h10V10M12 6v14M10 13h0.01M14 13h0.01'],abrigo:['abrigo',MD2_MANGA+'M7 10v12h10V10M9.5 4.5L12 9l2.5-4.5M12 9v13']};
function md2ClimaTxt(c){return c===0?'Despejado':c<=2?'Algo nublado':c===3?'Nublado':c<=48?'Niebla':c<=57?'Llovizna':c<=67?'Lluvia':c<=77?'Nieve':c<=82?'Chaparrones':'Tormenta';}
var md2Clima=null;try{var _mc=JSON.parse(localStorage.getItem('hub_clima_cache2')||'null');if(_mc&&Date.now()-_mc.at<45*60000)md2Clima=_mc;}catch(e){}
function md2TraerClima(){
  if(md2Clima&&Date.now()-md2Clima.at<45*60000)return;
  fetch('https://api.open-meteo.com/v1/forecast?latitude=-31.42&longitude=-64.18&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FArgentina%2FCordoba&forecast_days=1')
  .then(function(r){return r.json();}).then(function(c){var mx=Math.round(c.daily.temperature_2m_max[0]);
    md2Clima={at:Date.now(),co:c.current.weather_code,mx:mx,mn:Math.round(c.daily.temperature_2m_min[0]),t:Math.round(c.current.temperature_2m),d:md2ClimaTxt(c.current.weather_code),ll:c.current.weather_code>=51,ropa:mx>=25?'remera':mx>=19?'buzo':mx>=12?'campera':'abrigo'};
    try{localStorage.setItem('hub_clima_cache2',JSON.stringify(md2Clima));}catch(e){}md2PintarClima();}).catch(function(){});
}
function md2PintarClima(){
  var el=document.querySelector('#view-midia .md2-clima');if(!el)return;
  var c=md2Clima,ic='',t1='';
  if(c){var r=MD2_ROPA[c.ropa]||MD2_ROPA.remera;
    ic='<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#C9A3B0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="'+r[1]+'"></path></svg>'
      +(c.ll?'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7F9AC8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 18 0zM12 12v6.5a2 2 0 0 1-4 0"></path></svg>':'');
    t1='<span class="t1"><b>'+c.t+'°</b>  '+c.d+' · '+r[0]+'</span>';}
  else{ic='<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B08F78" stroke-width="1.4" stroke-linecap="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>';t1='<span class="t1">Córdoba</span>';}
  el.innerHTML=ic+'<div class="tx">'+t1+'<span class="t2">'+md2Frase()+'</span></div>';
}
function md2Pintar(){
  var v=document.getElementById('view-midia');if(!v)return;var top=v.querySelector('.md-top');if(!top)return;
  var hola=top.querySelector('.md-hola');if(hola&&!hola.querySelector('b'))hola.innerHTML=hola.innerHTML.replace(/Euge/,'<b>Euge</b>');
  var hoy=new Date();hoy.setHours(0,0,0,0);var hoyIso=calISO(hoy);
  var lun=new Date(hoy);var dw=(lun.getDay()+6)%7;lun.setDate(lun.getDate()-dw);
  var tars=[];try{tars=tarLoad()||[];}catch(e){}
  var DN=['LUN','MAR','MIÉ','JUE','VIE','SÁB','DOM'],h='';
  for(var i=0;i<7;i++){var d=new Date(lun);d.setDate(lun.getDate()+i);var iso=calISO(d);
    var tieneT=tars.some(function(t){return t.fecha===iso&&!t.done;});var tieneE=false;try{tieneE=(calDelDia(iso)||[]).length>0;}catch(e){}
    var dot=tieneT?'#E6A9BD':tieneE?'#A9BFE2':'transparent';if(iso===hoyIso&&(tieneT||tieneE))dot='#F2C9C3';
    h+='<button type="button" class="md2-d'+(iso===hoyIso?' hoy':iso<hoyIso?' pas':'')+'" onclick="goSection(\'calendario\')"><span>'+DN[i]+'</span><b>'+d.getDate()+'</b><i style="background:'+dot+'"></i></button>';}
  var wk=v.querySelector('.md2-week');if(!wk){wk=document.createElement('div');wk.className='md2-week';top.parentNode.insertBefore(wk,top.nextSibling);}
  wk.innerHTML=h;
  var cl=v.querySelector('.md2-clima');if(!cl){cl=document.createElement('div');cl.className='md2-clima';wk.parentNode.insertBefore(cl,wk.nextSibling);}
  md2PintarClima();md2TraerClima();
  var hb=v.querySelector('.mdb[data-k="hoy"] .md-h');
  if(hb){var deHoy=tars.filter(function(t){return t.fecha===hoyIso;});var hechas=deHoy.filter(function(t){return t.done;}).length;
    var pg=v.querySelector('.md2-prog');if(!pg){pg=document.createElement('div');pg.className='md2-prog';pg.innerHTML='<i></i>';hb.parentNode.insertBefore(pg,hb.nextSibling);}
    pg.style.display=deHoy.length?'':'none';pg.firstChild.style.width=(deHoy.length?Math.round(hechas/deHoy.length*100):0)+'%';}
}
var _rMiDiaMD2=rMiDia;
rMiDia=function(){var r=_rMiDiaMD2.apply(this,arguments);try{md2Pintar();}catch(e){}return r;};
try{md2Pintar();}catch(e){}
// ── AVISOS: se apagó la copia de tareas a Google Calendar (pedido de Euge). Borra solo las que había copiado el Hub. ──
function avLimpiar(){
  var mapa;try{mapa=JSON.parse(localStorage.getItem('hub_tar_gsync')||'{}')||{};}catch(e){mapa={};}
  var ids=Object.keys(mapa).filter(function(k){return k.indexOf('t_')===0;});if(!ids.length||!gcalUrl())return;
  var p=Promise.resolve();ids.forEach(function(gid){p=p.then(function(){return gcalEnviar('delete',{id:gid});}).then(function(){delete mapa[gid];try{localStorage.setItem('hub_tar_gsync',JSON.stringify(mapa));}catch(e){}});});
}
setTimeout(avLimpiar,3000);
function md3Plata(n){try{return fmt(n);}catch(e){return '$'+Math.round(n).toLocaleString('es-AR');}}
// ── CALENDARIO: arrastrar eventos (compu: arrastrás; celu: mantené apretado y arrastrá) ──
var DRG_CSS=document.createElement('style');DRG_CSS.textContent=''
+'.wk-ev{cursor:grab;touch-action:pan-y}.wk-ev.drg{cursor:grabbing;z-index:30!important;box-shadow:0 12px 28px rgba(62,44,34,.25)!important;opacity:.96;transform:scale(1.02);transition:none!important}'
+'.wk-ev{-webkit-user-select:none;user-select:none}body.drg-on{-webkit-user-select:none;user-select:none;cursor:grabbing}.wk-ev.drg span{font-weight:600}'
+'.wk-ghost{position:absolute;border:1.5px dashed #C9AE98;border-radius:8px;background:rgba(235,220,203,.25);pointer-events:none}';
document.head.appendChild(DRG_CSS);
function drgHHMM(m){m=Math.max(0,Math.min(24*60-15,m));return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');}
function drgMins(t){var p=(t||'0:0').split(':');return(+p[0])*60+(+p[1]);}
function calDragInit(){
  var HH=window.innerWidth<=700?44:48;
  document.querySelectorAll('#cal-body .wk-ev').forEach(function(el){
    if(el._drg)return;el._drg=1;
    var oc=el.getAttribute('onclick')||'';var mm=oc.match(/calEditarEvento\('([^']*)','([^']*)'\)/);if(!mm)return;
    var id=mm[1],isoOrig=mm[2];
    var st=null,timer=null,arr0=false;
    function evData(){return calLoad().filter(function(e){return String(e.id)===String(id);})[0];}
    function empezar(){
      var ev=evData();
      if(!ev){showToast('Este evento es de Google: movelo desde Google Calendar');st=null;return;}
      if(ev.rep){showToast('Es un evento que se repite: cambiale la hora desde el evento');st=null;return;}
      st.on=true;el.classList.add('drg');
      var col=el.parentNode,g=document.createElement('div');g.className='wk-ghost';
      g.style.cssText+=';top:'+el.style.top+';height:'+el.style.height+';left:'+el.style.left+';width:'+el.style.width;col.appendChild(g);st.ghost=g;
      st.dur=(ev.horaFin?drgMins(ev.horaFin):drgMins(ev.horaIni)+60)-drgMins(ev.horaIni);if(st.dur<=0)st.dur=60;
      st.ini=drgMins(ev.horaIni);st.ev=ev;st.iso=isoOrig;
      st.bub=el.querySelector('span')||el;document.body.classList.add('drg-on');try{var ss=window.getSelection();if(ss)ss.removeAllRanges();}catch(x){}
      el.style.left='2px';el.style.width='calc(100% - 4px)';
      if(navigator.vibrate)try{navigator.vibrate(15);}catch(e){}
      mover(st.lx,st.ly);
    }
    function mover(x,y){
      if(!st||!st.on)return;
      var cols=[].slice.call(document.querySelectorAll('#cal-body .wk-col')),col=null;
      cols.forEach(function(c){var r=c.getBoundingClientRect();if(x>=r.left&&x<=r.right)col=c;});
      if(!col)col=el.parentNode;
      var ni=Math.round(calMfromY(calY(st.ini)+(y-st.y0))/15)*15;ni=Math.max(0,Math.min(24*60-st.dur,ni));
      if(el.parentNode!==col)col.appendChild(el);
      el.style.top=(calY(ni)+1)+'px';
      var ciso=((col.getAttribute('onclick')||'').match(/'(\d{4}-\d{2}-\d{2})'/)||[])[1]||st.iso;
      st.nuevoIni=ni;st.nuevoIso=ciso;
      st.bub.textContent=drgHHMM(ni)+' – '+drgHHMM(ni+st.dur)+(ciso!==st.iso?' · '+calParse(ciso).getDate()+'/'+(calParse(ciso).getMonth()+1):'');
    }
    function soltar(){
      clearTimeout(timer);
      if(!st)return;var s=st;st=null;
      document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerup',onUp);document.removeEventListener('pointercancel',onUp);
      document.body.classList.remove('drg-on');if(!s.on)return;
      el._noClick=Date.now();
      var cambio=s.nuevoIni!=null&&(s.nuevoIni!==s.ini||s.nuevoIso!==s.iso);
      if(cambio){
        var arr=calLoad(),ev=arr.filter(function(e){return String(e.id)===String(id);})[0];
        if(ev){ev.fecha=s.nuevoIso;ev.horaIni=drgHHMM(s.nuevoIni);ev.horaFin=drgHHMM(s.nuevoIni+s.dur);calStore(arr);
          try{gcalEnviar('save',ev);}catch(e){}
          showToast('✓ Movido a las '+ev.horaIni);}
      }
      rCalendario();
    }
    function onMove(e){
      if(!st)return;st.lx=e.clientX;st.ly=e.clientY;
      if(!st.on){if(Math.abs(e.clientY-st.y0)>6||Math.abs(e.clientX-st.x0)>6){if(st.touch){clearTimeout(timer);st=null;document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerup',onUp);return;}empezar();}return;}
      e.preventDefault();mover(e.clientX,e.clientY);
    }
    function onUp(){soltar();}
    el.addEventListener('pointerdown',function(e){
      if(e.button&&e.button!==0)return;if(e.pointerType==='mouse')e.preventDefault();
      st={x0:e.clientX,y0:e.clientY,lx:e.clientX,ly:e.clientY,on:false,touch:e.pointerType!=='mouse'};
      document.addEventListener('pointermove',onMove,{passive:false});document.addEventListener('pointerup',onUp);document.addEventListener('pointercancel',onUp);
      if(st.touch)timer=setTimeout(function(){if(st&&!st.on){empezar();}},380);
    });
    el.addEventListener('touchmove',function(e){if(st&&st.on)e.preventDefault();},{passive:false});
    el.addEventListener('contextmenu',function(e){if(st)e.preventDefault();});
    el.addEventListener('click',function(e){if(el._noClick&&Date.now()-el._noClick<500){e.stopImmediatePropagation();e.preventDefault();}},true);
  });
}
var _rCalSemanaDRG=rCalSemana;
rCalSemana=function(){var r=_rCalSemanaDRG.apply(this,arguments);try{calDragInit();}catch(e){}return r;};
// ── MI DÍA COMPU v2 (mockup 11): clima arriba a la derecha, tu día a la izquierda, Finanzas + Parque Futura al costado ──
var MD4_CSS=document.createElement('style');MD4_CSS.textContent=''
+'@media(max-width:900px){html,body{overflow-x:hidden!important;max-width:100%;overscroll-behavior-x:none}#app-shell,#content-area,.main{max-width:100vw;overflow-x:hidden}#view-midia .md-lay>.mdb,#view-midia .md-lay .mdb{min-width:0!important;max-width:100%!important}#view-midia .md-habs{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}#view-midia .md-habs::-webkit-scrollbar{display:none}input,select,textarea{font-size:16px!important}}'
+'#hub-toast{pointer-events:none!important}'
+'body:not(.theme-dark){background-color:#FDFCFA!important}'
+'.md4-head-r,.md4-side,.md4-frase{display:none}'
+'@media(min-width:769px){'
+'body:not(.theme-dark) #sidebar{background:#F8F6F3!important;border-right:1px solid #EEEAE5!important;padding:22px 14px 16px!important}'
+'body:not(.theme-dark) #sidebar .brand{display:flex!important;align-items:center;gap:10px;padding:0 6px 18px!important;font-family:inherit!important;letter-spacing:0!important;text-transform:none!important}'
+'#sidebar .md4-logo{width:34px;height:34px;border-radius:11px;background:#3E2C22;color:#F6E4EA;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:400;flex-shrink:0}'
+'#sidebar .md4-bt{display:flex;flex-direction:column;line-height:1.2}#sidebar .md4-bt b{font-size:15px;font-weight:500;color:#3E2C22;letter-spacing:0}#sidebar .md4-bt small{font-size:11px;color:#A8988A;letter-spacing:0;text-transform:none;margin:0}'
+'body:not(.theme-dark) #sidebar nav a{border-radius:11px!important;padding:8px 12px!important;margin:1px 0!important;color:#5E4C40!important;font-size:14px!important;font-weight:400!important;width:100%!important;box-sizing:border-box}'
+'body:not(.theme-dark) #sidebar nav a:hover{background:#EFEAE4!important}'
+'body:not(.theme-dark) #sidebar nav a.active{background:#4A362B!important;color:#FFFFFF!important;font-weight:400!important;box-shadow:0 4px 12px rgba(62,44,34,.18)}'
+'body:not(.theme-dark) #sidebar nav a.active svg{stroke:#F6E4EA!important}'
+'body:not(.theme-dark) #sidebar nav a.active .nb{background:rgba(255,255,255,.18)!important;color:#fff!important}'
+'body:not(.theme-dark) #sidebar .sidebar-section{color:#A8988A!important;font-size:10px!important;letter-spacing:.2em!important;font-weight:500!important;padding:16px 12px 6px!important}'
+'body:not(.theme-dark) #sidebar .sidebar-bottom{border-top:1px solid #EEEAE5!important}'
+'}'
+'@media(min-width:901px){'
+'#view-midia .md-top{display:flex!important;flex-direction:row!important;justify-content:space-between!important;align-items:stretch!important;gap:24px;margin-bottom:20px}'
+'#view-midia .md4-head-l{display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0}'
+'#view-midia .md-fecha{display:flex!important;align-items:baseline;justify-content:flex-start!important;gap:6px;height:auto}'
+'#view-midia .md-dow,#view-midia .md-dia,#view-midia .md-mes{font-size:11px!important;letter-spacing:.2em!important;text-transform:uppercase;color:#8A6A55!important;font-weight:500!important;line-height:1.4!important;font-family:inherit!important}'
+'#view-midia .md-mes:before{content:"· ";}'
+'#view-midia .md-hola{font-size:38px!important;font-weight:300!important;color:#3E2C22!important;letter-spacing:-.02em;line-height:1.1!important;margin:0!important;text-align:left!important}'
+'#view-midia .md-hola b{font-weight:300;color:#D9A3B6}'
+'#view-midia .md4-frase{display:block;font-size:14px;font-style:italic;color:#A98593}'
+'#view-midia .md4-head-r{display:flex;width:430px;flex-shrink:0;background:linear-gradient(135deg,#EEF4FB 0%,#F8F1F6 100%);border-radius:24px;padding:12px 20px;align-items:center;gap:16px;box-sizing:border-box}'
+'.md4-w{display:flex;flex-direction:column;flex:1;min-width:0}.md4-w b{font-size:44px;font-weight:200;line-height:1}.md4-w span{font-size:13.5px;color:#5F6F82}.md4-w small{font-size:12px;color:#8E9BAA}'
+'.md4-ropa{display:flex;flex-direction:column;align-items:center;gap:4px;background:rgba(255,255,255,.75);border-radius:16px;padding:10px 12px;font-size:11.5px;color:#8A6A75}'
+'#view-midia .md2-week,#view-midia .md2-clima,#view-midia .md3-top{display:none!important}'
+'#view-midia .md-lay{display:grid!important;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 340px;gap:18px;align-items:start}'
+'#view-midia .md-lc,#view-midia .md-rc{display:contents!important}'
+'#view-midia .md-lay .mdb{min-width:0}'
+'#view-midia [data-k="hoy"],#view-midia [data-k="dia"],#view-midia [data-k="prox"],#view-midia [data-k="listas"],#view-midia [data-k="otro"]{background:#fff;border:1px solid #F3EBE3;border-radius:22px;padding:18px}'
+'#view-midia [data-k="hoy"]{grid-column:1;grid-row:1}'
+'#view-midia [data-k="dia"]{grid-column:2;grid-row:1}'
+'#view-midia [data-k="prox"]{grid-column:1;grid-row:2}'
+'#view-midia [data-k="cie"]{grid-column:2;grid-row:2}'
+'#view-midia .md-lay:not(:has([data-k="prox"])) [data-k="cie"]{grid-column:1 / 3}'
+'#view-midia [data-k="listas"]{grid-column:1 / 3;grid-row:3}'
+'#view-midia [data-k="otro"]{grid-column:1 / 3}'
+'#view-midia [data-k="num"]{display:none!important}'
+'#view-midia .md4-side{display:flex;flex-direction:column;gap:18px;grid-column:3;grid-row:1 / span 3;min-width:0}'
+'#view-midia .md4-side [data-k="tools"]{background:#fff;border:1px solid #F3EBE3;border-radius:22px;padding:16px 18px}'
+'#view-midia .md4-side [data-k="tools"] .md-h{margin:0 0 10px!important}'
+'#view-midia .md4-side .md-tools{display:flex;flex-wrap:wrap;gap:10px}'
+'#view-midia .md4-side .md-ti{width:42px!important;height:42px!important;font-size:16px!important;border-radius:13px!important}#view-midia .md4-side .md-tn{font-size:11px!important}'
+'#view-midia [data-k="hab"]{grid-column:1 / -1}'
+'#view-midia [data-k="cie"] .md-cie>summary{background:#FBF7F3;border-radius:22px;border:0}'
+'#view-midia [data-k="prox"] .md-it,#view-midia [data-k="listas"] .md-it{background:#F7F2EC!important;border:0!important;border-radius:13px!important;padding:9px 13px!important;margin:0 0 6px!important;box-shadow:none!important;display:flex;align-items:center;gap:10px}'
+'#view-midia [data-k="prox"] .md-pd{background:#fff!important;border-radius:99px;padding:2px 9px;font-size:11px;white-space:nowrap;color:#8A6A55}'
+'#view-midia [data-k="prox"] .md-tt{background:#fff!important;border-radius:99px;padding:2px 8px;font-size:10.5px;font-style:normal}'
+'.md4-c{border-radius:22px;padding:18px 20px;display:flex;flex-direction:column;gap:12px;min-width:0}'
+'.md4-c .lb{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;letter-spacing:.2em;font-weight:500}.md4-c .lb small{letter-spacing:0;font-weight:400;font-size:11.5px}'
+'.md4-fin{background:#F2F7F2}.md4-fin .lb{color:#5D8461}'
+'.md4-big{display:flex;flex-direction:column;cursor:pointer}.md4-big span{font-size:12.5px;color:#6A8F6D}.md4-big b{font-size:30px;font-weight:300;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.md4-dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.md4-dos div{background:#fff;border-radius:12px;padding:8px 12px;display:flex;flex-direction:column;min-width:0}'
+'.md4-dos span{font-size:11.5px}.md4-dos b{font-size:16px;font-weight:300;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.md4-voz{display:flex;align-items:center;gap:6px;background:#fff;border-radius:12px;padding:4px 4px 4px 12px}'
+'.md4-voz input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:13px;color:#3E2C22;padding:6px 0}'
+'.md4-voz button{width:30px;height:30px;border-radius:15px;border:0;background:#FBEDF1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.md4-voz button.rec{background:#E6A9BD}'
+'.md4-pf{background:#F6F2FB;cursor:pointer}.md4-pf .lb{color:#7A66A0}.md4-pf .mo{display:flex;align-items:baseline;gap:8px}.md4-pf .mo span{font-size:12.5px;color:#8A76AB}.md4-pf .mo b{font-size:24px;font-weight:300;color:#4A355F}'
+'.md4-bar{height:8px;border-radius:4px;background:#fff;overflow:hidden}.md4-bar i{display:block;height:8px;background:#D8CCEC;border-radius:4px}'
+'}';
document.head.appendChild(MD4_CSS);

function md4Brand(){var b=document.querySelector('#sidebar .brand');if(!b||b.querySelector('.md4-logo'))return;
  b.innerHTML='<span class="md4-logo">E</span><span class="md4-bt"><b>Mi agenda</b><small>panel de vida</small></span>';}
function md4Ilus(code){
  var sol='<g stroke="#F2C9A8" stroke-width="2.4" stroke-linecap="round"><path d="M36 6v7M36 59v-4M12 32h-7M18 14l-5-5M54 14l5-5M18 50l-5 5"></path></g><circle cx="36" cy="32" r="15" fill="#FCE6CF"></circle>';
  var nube='<path d="M34 66h44a14 14 0 0 0 0-28 19 19 0 0 0-36.5 5A12 12 0 0 0 34 66z" fill="#FFFFFF" stroke="#D6E2F0" stroke-width="1.6"></path>';
  var gotas='<g stroke="#9DB7D8" stroke-width="2.2" stroke-linecap="round"><path d="M44 70l-3 6M58 70l-3 6M72 70l-3 6"></path></g>';
  var rayo='<path d="M60 64l-6 9h6l-4 7" fill="none" stroke="#E8C77E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>';
  var g;if(code==null||code===0)g='<g transform="translate(12,6)">'+sol+'</g>';
  else if(code<=2)g=sol+nube;
  else if(code<=48)g='<g transform="translate(-14,-10)">'+nube+'</g>'+nube;
  else if(code<=67||(code>=80&&code<=82))g='<g transform="translate(0,-6)">'+nube+gotas+'</g>';
  else if(code<=77)g='<g transform="translate(0,-6)">'+nube+'</g><g fill="#D6E2F0"><circle cx="46" cy="72" r="2.5"></circle><circle cx="60" cy="74" r="2.5"></circle><circle cx="74" cy="72" r="2.5"></circle></g>';
  else g='<g transform="translate(0,-6)">'+nube+rayo+'</g>';
  return '<svg aria-hidden="true" width="96" height="80" viewBox="0 0 96 82">'+g+'</svg>';
}
function md4Pintar(){
  md4Brand();
  var v=document.getElementById('view-midia');if(!v)return;var top=v.querySelector('.md-top');if(!top)return;
  var hola=top.querySelector('.md-hola');if(hola&&!hola.querySelector('b'))hola.innerHTML=hola.innerHTML.replace(/Euge/,'<b>Euge</b>');
  var L=top.querySelector('.md4-head-l');
  if(!L){L=document.createElement('div');L.className='md4-head-l';while(top.firstChild)L.appendChild(top.firstChild);top.appendChild(L);
    var fr=document.createElement('span');fr.className='md4-frase';L.appendChild(fr);}
  var fr2=L.querySelector('.md4-frase');if(fr2)fr2.textContent=(typeof md2Frase==='function')?md2Frase():'';
  var R=top.querySelector('.md4-head-r');if(!R){R=document.createElement('div');R.className='md4-head-r';top.appendChild(R);}
  var c=(typeof md2Clima!=='undefined')?md2Clima:null;
  if(c){var r=(MD2_ROPA[c.ropa]||MD2_ROPA.remera);
    R.innerHTML=md4Ilus(c.co)+'<div class="md4-w"><b>'+c.t+'°</b><span>'+c.d+' · Córdoba</span>'+(c.mx!=null?'<small>máx '+c.mx+'° · mín '+c.mn+'°</small>':'')+'</div>'
      +'<div class="md4-ropa"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#C9A3B0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="'+r[1]+'"></path></svg>'+r[0]+(c.ll?' + paraguas':'')+'</div>';}
  else R.innerHTML=md4Ilus(1)+'<div class="md4-w"><span>Córdoba</span><small>cargando el clima…</small></div>';
  // columna derecha
  var lay=v.querySelector('.md-lay');if(!lay)return;
  var side=lay.querySelector('.md4-side');if(!side){side=document.createElement('div');side.className='md4-side';lay.appendChild(side);}
  var MS=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var hoy=new Date(),mi=hoy.getMonth(),rest=new Date(hoy.getFullYear(),mi+1,0).getDate()-hoy.getDate();
  var fin='';try{var m=calcM(mi);
    fin='<div class="lb"><span>FINANZAS · '+MS[mi].toUpperCase()+'</span><small>quedan '+rest+' días</small></div>'
     +'<div class="md4-big" onclick="goFin(\'month\','+mi+')"><span>Te queda</span><b style="color:'+(m.neto>=0?'#2F5A33':'#A0463E')+'">'+md3Plata(m.neto)+'</b></div>'
     +'<div class="md4-dos"><div><span style="color:#6A8F6D">Entró</span><b>'+md3Plata(m.ing)+'</b></div><div><span style="color:#B08484">Salió</span><b>'+md3Plata(m.gas)+'</b></div></div>';}
  catch(e){fin='<div class="lb"><span>FINANZAS</span></div>';}
  fin+='<div class="md4-voz"><input id="md4-voz-in" placeholder="Decime qué pagaste…" autocomplete="off"><button type="button" aria-label="Hablar">'+(typeof FV_MIC_SVG!=='undefined'?FV_MIC_SVG:'')+'</button></div>';
  var pf='';try{var d=pfLoad();
    if(d&&d.meses&&d.meses[pfMesKey()]){var t=pfMesTot(d,pfMesKey());var pc=t.tot>0?Math.max(0,Math.min(100,Math.round(t.pag/t.tot*100))):0;
      pf='<div class="lb"><span>PARQUE FUTURA</span><small>'+MS[mi]+'</small></div><div class="mo"><span>Falta cobrar</span><b>'+md3Plata(t.saldo)+'</b></div><div class="md4-bar"><i style="width:'+pc+'%"></i></div><span style="font-size:12px;color:#7A66A0">Cobrado '+md3Plata(t.pag)+' de '+md3Plata(t.tot)+'</span>';}
    else pf='<div class="lb"><span>PARQUE FUTURA</span></div><span style="font-size:13.5px;color:#7A66A0">'+MS[mi].charAt(0).toUpperCase()+MS[mi].slice(1)+' todavía sin cargar</span>';}
  catch(e){pf='<div class="lb"><span>PARQUE FUTURA</span></div>';}
  var tools=lay.querySelector('[data-k="tools"]');if(tools&&tools.parentNode===side)side.removeChild(tools);
  side.innerHTML='<div class="md4-c md4-fin">'+fin+'</div><div class="md4-c md4-pf" onclick="goSection(\'parque\')">'+pf+'</div>';
  if(tools){if(window.innerWidth>900)side.appendChild(tools);else{var hb=lay.querySelector('[data-k="hab"]');var rc=lay.querySelector('.md-rc')||lay;if(tools.parentNode!==rc)rc.appendChild(tools);}}
  var vi=side.querySelector('#md4-voz-in'),vb=side.querySelector('.md4-voz button');
  if(vi){vi.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var tx=vi.value.trim();if(tx&&typeof fvAbrir==='function'){fvAbrir(tx);vi.value='';}}});}
  if(vb&&typeof fvMic==='function')vb.onclick=function(){fvMic(vb,vi,function(tx){fvAbrir(tx);vi.value='';});};
}
var _rMiDiaMD4=rMiDia;
rMiDia=function(){var r=_rMiDiaMD4.apply(this,arguments);try{md4Pintar();}catch(e){}
var md4RT;window.addEventListener('resize',function(){clearTimeout(md4RT);md4RT=setTimeout(function(){try{if(aSection==='midia')md4Pintar();}catch(e){}},250);});return r;};
var _md2PintarClimaMD4=md2PintarClima;
md2PintarClima=function(){var r=_md2PintarClimaMD4.apply(this,arguments);try{if(document.querySelector('#view-midia .md4-head-r'))md4Pintar();}catch(e){}return r;};
try{md4Pintar();}catch(e){}
// ── CALENDARIO: colores reales (área del evento y de la tarea) ──
var _calColAR=calCol;
calCol=function(ev){var r=_calColAR.apply(this,arguments);
  try{if(ev&&!ev.color&&ev.area){var a=areaGet(ev.area);if(a&&CAL_PALETA[a.c]){var p=CAL_PALETA[a.c];return {l:r.l,bg:p.bg,tx:p.tx,dot:p.dot};}}}catch(e){}return r;};
tarChip=function(t){
  var st='';try{var a=t.area?areaGet(t.area):null;
    if(a&&CAL_PALETA[a.c]){var p=CAL_PALETA[a.c];st='background:#FFFFFF!important;color:'+p.tx+'!important;border:1.5px solid '+p.dot+'!important';}
    else if(t.prio)st='background:#FFFFFF!important;color:#8C4F46!important;border:1.5px solid #E3A79C!important';
    else st='background:#FFFFFF!important;color:#6B4A30!important;border:1.5px solid #D6C2B0!important';}catch(e){}
  return '<div class="nv-ev tr-chip'+(t.done?' done':'')+'"'+(st?' style="'+st+'"':'')+' onclick="event.stopPropagation();tarAbrir(\''+t.id+'\')">'+'<span class="tr-g">'+(t.done?'✓':'○')+' </span>'+(t.hora?'<b style="font-weight:600">'+t.hora+'</b> ':'')+calEsc(t.t)+'</div>';};
var _rCalSideAR=rCalSide;
rCalSide=function(){var r=_rCalSideAR.apply(this,arguments);
  try{var tars=tarLoad();document.querySelectorAll('#cal-side .cs-it').forEach(function(el){var m=(el.getAttribute('onclick')||'').match(/tarAbrir\('([^']+)'\)/);if(!m)return;
    var t=tars.filter(function(x){return String(x.id)===m[1];})[0];if(!t)return;var a=t.area?areaGet(t.area):null;
    if(a&&CAL_PALETA[a.c]){var p=CAL_PALETA[a.c];el.style.setProperty('--c',p.dot);el.style.setProperty('--b',p.bg);var s=el.querySelector('small');if(s)s.textContent='Tarea · '+a.n;}
    else if(t.prio){var s2=el.querySelector('small');if(s2)s2.textContent='Tarea · Importante';}
    else{el.style.setProperty('--c','#D6C2B0');el.style.setProperty('--b','#F7F2EC');}});}catch(e){}
  return r;};
// ── CALENDARIO SEMANA: 1 a 5 am contraído + tareas con hora en su horario ──
var NCH_CSS=document.createElement('style');NCH_CSS.textContent=''
+'.wk-col.wk-cmp{background-image:none!important}'
+'.wk-ln{position:absolute;left:0;right:0;height:1px;background:var(--nv-line,#EFE6DD);pointer-events:none}'
+'.wk-noche{position:absolute;left:0;right:0;background:repeating-linear-gradient(135deg,rgba(214,194,176,.10) 0 6px,rgba(214,194,176,.22) 6px 12px);pointer-events:none;border-top:1px solid var(--nv-line,#EFE6DD);border-bottom:1px solid var(--nv-line,#EFE6DD)}'
+'.wk-hours div.wk-hz{display:flex;align-items:center;justify-content:flex-end;font-size:9.5px;color:#B8A898;transform:none}'
+'.wk-ev.wk-tar{background:#fff;border:1px solid #EFC9C1;border-left:3px solid #E6A9BD;color:#8C4F46;cursor:pointer;display:flex;gap:4px;align-items:flex-start}'
+'.wk-ev.wk-tar.done{opacity:.55;text-decoration:line-through}';
document.head.appendChild(NCH_CSS);
var CAL_NOCHE_HC=26;
function calHHnow(){return window.innerWidth<=700?44:48;}
function calY(m){var HH=calHHnow(),HC=CAL_NOCHE_HC;
  if(m<=60)return m/60*HH;if(m<=300)return HH+(m-60)/240*HC;return HH+HC+(m-300)/60*HH;}
function calMfromY(y){var HH=calHHnow(),HC=CAL_NOCHE_HC;
  if(y<=HH)return y/HH*60;if(y<=HH+HC)return 60+(y-HH)/HC*240;return 300+(y-HH-HC)/HH*60;}
function calWkPost(){
  var HH=calHHnow(),body=document.querySelector('#cal-body .wk');if(!body)return;
  var total=calY(24*60);
  // horas
  var hs=document.querySelectorAll('#cal-body .wk-hours > div');
  hs.forEach(function(d,i){if(i>=1&&i<=4){if(i===1){d.className='wk-hz';d.style.height=CAL_NOCHE_HC+'px';d.textContent='1–5 am';}else d.style.display='none';}});
  // columnas
  var tars=[];try{tars=tarLoad()||[];}catch(e){}
  document.querySelectorAll('#cal-body .wk-col').forEach(function(col){
    if(col.classList.contains('wk-cmp'))return;col.classList.add('wk-cmp');col.style.height=total+'px';
    for(var h=1;h<=24;h++){if(h>=2&&h<=4)continue;var ln=document.createElement('div');ln.className='wk-ln';ln.style.top=(calY(h*60)-1)+'px';col.appendChild(ln);}
    var nz=document.createElement('div');nz.className='wk-noche';nz.style.top=calY(60)+'px';nz.style.height=CAL_NOCHE_HC+'px';col.appendChild(nz);
    col.querySelectorAll('.wk-ev').forEach(function(ev){
      var t=parseFloat(ev.style.top)||0,hh=parseFloat(ev.style.height)||20;
      var s=(t-1)/HH*60,f=s+(hh+2)/HH*60;
      ev.style.top=(calY(s)+1)+'px';ev.style.height=Math.max(calY(f)-calY(s)-2,20)+'px';});
    var now=col.querySelector('.wk-now');if(now){var n=new Date();now.style.top=calY(n.getHours()*60+n.getMinutes())+'px';}
    // tareas con hora → en su horario
    var iso=((col.getAttribute('onclick')||'').match(/'(\d{4}-\d{2}-\d{2})'/)||[])[1];if(!iso)return;
    tars.filter(function(x){return x.fecha===iso&&x.hora;}).forEach(function(x){
      var p=x.hora.split(':'),s=(+p[0])*60+(+p[1]||0);
      var st='background:#fff;color:#6B4A30;border:1.5px solid #D6C2B0;';try{var a=x.area?areaGet(x.area):null;if(a&&CAL_PALETA[a.c]){var pl=CAL_PALETA[a.c];st='background:#fff;color:'+pl.tx+';border:1.5px solid '+pl.dot+';';}else if(x.prio)st='background:#fff;color:#8C4F46;border:1.5px solid #E3A79C;';}catch(e){}
      var el=document.createElement('div');el.className='wk-ev wk-tar'+(x.done?' done':'');el._drg=1;
      el.setAttribute('style',st+'top:'+(calY(s)+1)+'px;height:'+Math.max(calY(s+30)-calY(s)-2,20)+'px;left:2px;width:calc(100% - 4px);z-index:2');
      el.innerHTML='<span>'+(x.done?'✓':'○')+'</span><b>'+calEsc(x.t)+'</b>';
      el._tarId=x.id;el.onclick=function(e){e.stopPropagation();tarAbrir(x.id);};col.appendChild(el);});
  });
  // sacar del "todo el día" las tareas que ya tienen hora
  document.querySelectorAll('#cal-body .wk-allc .tr-chip').forEach(function(ch){var m=(ch.getAttribute('onclick')||'').match(/tarAbrir\('([^']+)'\)/);if(!m)return;
    var t=tars.filter(function(x){return String(x.id)===m[1];})[0];if(t&&t.hora)ch.remove();});
  var sc=document.getElementById('wk-scroll');if(sc){var ah=new Date();var m0=Math.max(ah.getHours()-1,6)*60;sc.scrollTop=Math.max(calY(Math.min(m0,7*60))-8,0);}
}
var _rCalSemanaNCH=rCalSemana;
rCalSemana=function(){var r=_rCalSemanaNCH.apply(this,arguments);try{calWkPost();}catch(e){}return r;};
calClickHora=function(ev,iso){
  var r=ev.currentTarget.getBoundingClientRect();var m=calMfromY(ev.clientY-r.top);var hr=Math.max(0,Math.min(23,Math.floor(m/60)));
  calAbrir(null,iso);
  document.getElementById('cal-ev-hora-ini').value=String(hr).padStart(2,'0')+':00';
  document.getElementById('cal-ev-hora-fin').value=String(Math.min(hr+1,23)).padStart(2,'0')+':'+(hr===23?'59':'00');
};
// ── Agregar tarea: botón para guardar (celu) ──
var MDOK_CSS=document.createElement('style');MDOK_CSS.textContent='.md-okb{display:none}@media(max-width:900px){#view-midia .md-addrow{min-width:0}#view-midia .md-addrow #md-add-in{min-width:0;flex:1 1 auto;width:auto}.md-okb{display:flex;flex-shrink:0;width:34px;height:34px;border-radius:17px;border:0;background:#3E2C22;align-items:center;justify-content:center;padding:0;margin-left:2px;opacity:.35;transition:opacity .2s,transform .15s}.md-okb.on{opacity:1}.md-okb:active{transform:scale(.92)}}';document.head.appendChild(MDOK_CSS);
function mdOkPoner(){var row=document.querySelector('#view-midia .md-addrow');if(!row||row.querySelector('.md-okb'))return;
  var b=document.createElement('button');b.type='button';b.className='md-okb';b.setAttribute('aria-label','Agregar');
  b.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>';
  b.addEventListener('mousedown',function(e){e.preventDefault();});
  b.onclick=function(){mdAgregar();setTimeout(mdOkEstado,50);};row.appendChild(b);
  var inp=row.querySelector('#md-add-in');if(inp)inp.addEventListener('input',mdOkEstado);mdOkEstado();}
function mdOkEstado(){var b=document.querySelector('#view-midia .md-okb'),i=document.getElementById('md-add-in');if(b&&i)b.classList.toggle('on',!!i.value.trim());}
var _rMiDiaOK=rMiDia;rMiDia=function(){var r=_rMiDiaOK.apply(this,arguments);try{mdOkPoner();}catch(e){}return r;};
try{mdOkPoner();}catch(e){}
// ── Agregar tarea simple también en la compu + Nervo en marrón de verdad ──
try{CAL_PALETA.arena={bg:'#EBDCCB',tx:'#5E3F25',dot:'#B08F78'};}catch(e){}
var ADD2_CSS=document.createElement('style');ADD2_CSS.textContent='#view-midia .md-addopts{display:none!important}'
+'#view-midia .md-addrow{display:flex!important;align-items:center;gap:6px}'
+'#view-midia .md-addrow .md-in-b{display:inline-flex!important;align-items:center;justify-content:center}'
+'#view-midia .md-addrow #md-add-in{min-width:0;flex:1 1 auto}'
+'#view-midia .md-okb{display:flex!important;flex-shrink:0;width:34px;height:34px;border-radius:17px;border:0;background:#3E2C22;align-items:center;justify-content:center;padding:0;cursor:pointer;opacity:.35;transition:opacity .2s}'
+'#view-midia .md-okb.on{opacity:1}';
document.head.appendChild(ADD2_CSS);
// ── Tareas: cada tarea con el color de su área (tiritas) ──
var TRA_CSS=document.createElement('style');TRA_CSS.textContent='.tr-chip .tr-g{color:inherit!important;opacity:.75}body:not(.theme-dark) .tr-row.tr-ar{border-radius:14px!important;margin:6px 8px!important;border-bottom:0!important;border-left:4px solid var(--ard)!important;background:var(--arb)!important}body:not(.theme-dark) .tr-row.tr-ar .tr-t{color:var(--art)!important}body:not(.theme-dark) .tr-row.tr-ar .ar-tag{background:#fff!important}';document.head.appendChild(TRA_CSS);
var _tarFilaAR=tarFila;
tarFila=function(t,opts){var h=_tarFilaAR.apply(this,arguments);
  try{var a=t.area?areaGet(t.area):null,p=null;if(a&&CAL_PALETA[a.c])p=CAL_PALETA[a.c];else if(t.prio)p={bg:'#FBEDEA',tx:'#8C4F46',dot:'#E3A79C'};
    if(p)h=h.replace('<div class="tr-row','<div style="--arb:'+p.bg+';--art:'+p.tx+';--ard:'+p.dot+'" class="tr-ar tr-row');}catch(e){}
  return h;};
// ── Áreas y colores: acceso fácil + los colores se mantienen en todos lados ──
(function(){var sb=document.querySelector('#sidebar .sidebar-bottom');if(!sb||sb.querySelector('.ar-side'))return;
  var a=document.createElement('a');a.className='ar-side';a.setAttribute('data-section','');a.onclick=function(){areasEditar();};
  a.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><circle cx="8.5" cy="10" r="1.2"></circle><circle cx="12" cy="7.5" r="1.2"></circle><circle cx="15.5" cy="10" r="1.2"></circle><path d="M12 21a3 3 0 0 1 0-6h2"></path></svg>Áreas y colores';
  sb.insertBefore(a,sb.firstChild);})();
var _areasCerrarAR=areasCerrar;
areasCerrar=function(){var r=_areasCerrarAR.apply(this,arguments);try{if(aSection==='midia')rMiDia();else if(aSection==='calendario')rCalendario();}catch(e){}return r;};
var _gcalColorAR=gcalColor;
gcalColor=function(e){var c=_gcalColorAR.apply(this,arguments);
  try{var t=((e.titulo||'')+' '+(e.cal||'')).toLowerCase();
    if(/nervo/.test(t)){var n=areaGet('nervo');if(n&&CAL_PALETA[n.c])return n.c;}
    if(/lawmatics|matter flow|\bmfa\b/.test(t)){var m=areaGet('mfa');if(m&&CAL_PALETA[m.c])return m.c;}}catch(x){}
  return c;};
// ── Mi día: la tirita siempre del color de su área; etiquetas blancas con borde de color ──
mdAreasPintar=function(){
  var tl=tarLoad();
  document.querySelectorAll('#view-midia .md-list .md-it').forEach(function(r){
    var b=r.querySelector('.md-chk');if(!b)return;var m=(b.getAttribute('onclick')||'').match(/'([^']+)'/);if(!m)return;
    var t=tl.find(function(x){return String(x.id)===m[1];});if(!t)return;
    var imp=r.querySelector('.md-imp');if(imp)imp.setAttribute('style','background:#E8798F!important;color:#FFFFFF!important;border:1px solid #E8798F!important;font-weight:500');
    if(!t.area)return;var a=areaGet(t.area);if(!a)return;var p=areaPal(a);
    r.style.setProperty('background',p.bg,'important');
    if(!r.querySelector('.md-area')){var tag=document.createElement('i');tag.className='md-area';tag.textContent=a.n;var itx=r.querySelector('.md-itx');if(itx)itx.parentNode.insertBefore(tag,itx.nextSibling);}
    r.querySelectorAll('.md-area').forEach(function(tg){tg.setAttribute('style','background:#fff!important;color:'+p.tx+'!important;border:1px solid '+p.dot+'!important');});
  });
};
// ── CALENDARIO: arrastrar tareas y eventos en Mes, Semana y Día ──
var DG2_CSS=document.createElement('style');DG2_CSS.textContent=''
+'.nv-day .nv-ev,.wk-allc .nv-ev,.wk-ev.wk-tar{cursor:grab;-webkit-user-select:none;user-select:none;touch-action:pan-y}'
+'.dg2-ghost{position:fixed;z-index:9999;pointer-events:none;opacity:.92;box-shadow:0 12px 28px rgba(62,44,34,.28);transform:rotate(-1.5deg) scale(1.04);border-radius:8px}'
+'.dg2-src{opacity:.35}.dg2-over{outline:2px dashed #B08F78!important;outline-offset:-3px;background:rgba(235,220,203,.35)!important}'
+'.dg2-hint{position:fixed;z-index:10000;pointer-events:none;background:#3E2C22;color:#fff;font-size:12px;border-radius:99px;padding:4px 10px;white-space:nowrap}'
+'.wk.wk-1 .wk-head,.wk.wk-1 .wk-all,.wk.wk-1 .wk-body{grid-template-columns:var(--gut) minmax(0,1fr)!important}';
document.head.appendChild(DG2_CSS);
function dg2Iso(el){var m=((el&&el.getAttribute('onclick'))||'').match(/'(\d{4}-\d{2}-\d{2})'/);return m?m[1]:null;}
function dg2Info(el){
  var oc=el.getAttribute('onclick')||'',m;
  if((m=oc.match(/calEditarEvento\('([^']*)','([^']*)'\)/)))return {kind:'ev',id:m[1],iso:m[2]};
  if((m=oc.match(/tarAbrir\('([^']+)'\)/)))return {kind:'tar',id:m[1]};
  if(el._tarId)return {kind:'tar',id:el._tarId};
  return null;}
function dg2Target(x,y){
  var els=document.elementsFromPoint(x,y);
  for(var i=0;i<els.length;i++){var e=els[i];
    if(e.classList.contains('wk-col'))return {el:e,iso:dg2Iso(e),col:true};
    if(e.classList.contains('nv-day')&&!e.classList.contains('out'))return {el:e,iso:dg2Iso(e)};
    if(e.classList.contains('wk-allc'))return {el:e,iso:dg2Iso(e)};}
  return null;}
function dg2Mover(info,iso,mins){
  var hh=mins==null?null:String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');
  if(info.kind==='tar'){var a=tarLoad(),t=a.filter(function(x){return String(x.id)===String(info.id);})[0];if(!t)return;
    t.fecha=iso;if(hh)t.hora=hh;tarStore(a);showToast('✓ Tarea movida'+(hh?' a las '+hh:''));}
  else{var arr=calLoad(),ev=arr.filter(function(x){return String(x.id)===String(info.id);})[0];
    if(!ev){showToast('Este evento es de Google: movelo desde Google Calendar');return;}
    if(ev.rep){showToast('Es un evento que se repite: cambiale el día desde el evento');return;}
    ev.fecha=iso;
    if(hh){var dur=60;try{if(ev.horaIni&&ev.horaFin){var a1=ev.horaIni.split(':'),b1=ev.horaFin.split(':');dur=((+b1[0])*60+(+b1[1]))-((+a1[0])*60+(+a1[1]));if(dur<=0)dur=60;}}catch(e){}
      var f=Math.min(mins+dur,24*60-1);ev.horaIni=hh;ev.horaFin=String(Math.floor(f/60)).padStart(2,'0')+':'+String(f%60).padStart(2,'0');}
    calStore(arr);try{gcalEnviar('save',ev);}catch(e){}showToast('✓ Evento movido'+(hh?' a las '+hh:''));}
  try{rCalendario();}catch(e){}}
function dg2Init(){
  var items=document.querySelectorAll('#cal-body .nv-day .nv-ev, #cal-body .wk-allc .nv-ev, #cal-body .wk-ev.wk-tar');
  items.forEach(function(el){
    if(el._dg2)return;el._dg2=1;
    var st=null,timer=null;
    function fin(){clearTimeout(timer);document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',cancel);}
    function limpiar(s){s=s||st;if(s){if(s.g)s.g.remove();if(s.h)s.h.remove();if(s.over)s.over.classList.remove('dg2-over');}el.classList.remove('dg2-src');document.body.classList.remove('drg-on');}
    function empezar(){
      var info=dg2Info(el);if(!info){st=null;return;}st.info=info;st.on=true;
      var r=el.getBoundingClientRect();st.ox=st.x0-r.left;st.oy=st.y0-r.top;
      var g=el.cloneNode(true);g.className+=' dg2-ghost';g.style.width=r.width+'px';g.style.height=r.height+'px';g.style.left=r.left+'px';g.style.top=r.top+'px';g.style.position='fixed';document.body.appendChild(g);st.g=g;
      var h=document.createElement('div');h.className='dg2-hint';document.body.appendChild(h);st.h=h;
      el.classList.add('dg2-src');document.body.classList.add('drg-on');
      if(navigator.vibrate)try{navigator.vibrate(15);}catch(e){}
      seguir(st.lx,st.ly);}
    function seguir(x,y){
      st.g.style.left=(x-st.ox)+'px';st.g.style.top=(y-st.oy)+'px';
      var tg=dg2Target(x,y);if(st.over&&(!tg||tg.el!==st.over))st.over.classList.remove('dg2-over');st.tg=tg;st.mins=null;
      if(tg){st.over=tg.el;tg.el.classList.add('dg2-over');var d=calParse(tg.iso),txt=d.getDate()+'/'+(d.getMonth()+1);
        if(tg.col){var rc=tg.el.getBoundingClientRect();var m=Math.round(calMfromY(y-st.oy-rc.top)/15)*15;m=Math.max(0,Math.min(23*60+45,m));st.mins=m;txt+=' · '+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');}
        st.h.textContent=txt;st.h.style.display='';}
      else st.h.style.display='none';
      st.h.style.left=(x+14)+'px';st.h.style.top=(y-34)+'px';}
    function mv(e){if(!st)return;st.lx=e.clientX;st.ly=e.clientY;
      if(!st.on){if(Math.abs(e.clientX-st.x0)>6||Math.abs(e.clientY-st.y0)>6){if(st.touch){fin();st=null;return;}empezar();}return;}
      e.preventDefault();seguir(e.clientX,e.clientY);}
    function up(){fin();if(!st)return;var s=st;st=null;limpiar(s);if(!s.on)return;
      el._dg2nc=Date.now();
      if(s.tg&&s.tg.iso){var same=s.info.iso&&s.info.iso===s.tg.iso&&s.mins==null;if(!same)dg2Mover(s.info,s.tg.iso,s.mins);}}
    function cancel(){fin();limpiar();st=null;}
    el.addEventListener('pointerdown',function(e){
      if(e.button&&e.button!==0)return;e.stopPropagation();if(e.pointerType==='mouse')e.preventDefault();
      st={x0:e.clientX,y0:e.clientY,lx:e.clientX,ly:e.clientY,on:false,touch:e.pointerType!=='mouse'};
      document.addEventListener('pointermove',mv,{passive:false});document.addEventListener('pointerup',up);document.addEventListener('pointercancel',cancel);
      if(st.touch)timer=setTimeout(function(){if(st&&!st.on)empezar();},380);});
    el.addEventListener('touchmove',function(e){if(st&&st.on)e.preventDefault();},{passive:false});
    el.addEventListener('contextmenu',function(e){if(st)e.preventDefault();});
    el.addEventListener('click',function(e){if(el._dg2nc&&Date.now()-el._dg2nc<600){e.stopImmediatePropagation();e.preventDefault();}},true);
  });
}
// Vista Día: grilla por horas (como Semana pero un solo día)
function rCalDiaGrilla(){
  var iso=calISO(cal_fecha),hoy=calISO(new Date()),d=cal_fecha;
  var HH=window.innerWidth<=700?44:48;function mins(t){var p=(t||'0:0').split(':');return(+p[0])*60+(+p[1]);}
  var h='<div class="wk wk-1"><div class="wk-head"><div></div><div class="wk-hd'+(iso===hoy?' today':'')+'"><small>'+CAL_DIAS[d.getDay()]+'</small><b>'+d.getDate()+'</b></div></div>';
  h+='<div class="wk-all"><div class="wk-lbl">todo<br>el día</div><div class="wk-allc" onclick="calAgregarEvento(\''+iso+'\')">'+calDelDia(iso).filter(function(e){return!e.horaIni;}).map(calChip).join('')+tarDelDia(iso).map(tarChip).join('')+'</div></div>';
  h+='<div class="wk-scroll" id="wk-scroll"><div class="wk-body"><div class="wk-hours">';for(var hr=0;hr<24;hr++)h+='<div>'+(hr?String(hr).padStart(2,'0')+':00':'')+'</div>';h+='</div>';
  var evs=calDelDia(iso).filter(function(e){return e.horaIni;}).map(function(e){var s=mins(e.horaIni),f=e.horaFin?mins(e.horaFin):s+60;if(f<=s)f=s+60;return{e:e,s:s,f:f};});
  var fines=[];evs.forEach(function(x){var l=0;while(fines[l]>x.s)l++;x.l=l;fines[l]=x.f;});
  evs.forEach(function(x){x.n=1+Math.max.apply(null,evs.filter(function(y){return y.s<x.f&&y.f>x.s;}).map(function(y){return y.l;}));});
  h+='<div class="wk-col'+(iso===hoy?' today':'')+'" style="height:'+(24*HH)+'px" onclick="calClickHora(event,\''+iso+'\')">';
  evs.forEach(function(x){var t=calCol(x.e);var w=100/x.n;
    h+='<div class="wk-ev" style="top:'+(x.s/60*HH+1)+'px;height:'+Math.max((x.f-x.s)/60*HH-2,20)+'px;left:calc('+(x.l*w)+'% + 2px);width:calc('+w+'% - 4px);background:'+t.bg+';color:'+t.tx+';border-color:'+t.dot+'" onclick="event.stopPropagation();calEditarEvento(\''+x.e.id+'\',\''+iso+'\')"><b>'+calEsc(x.e.titulo)+'</b><span>'+x.e.horaIni+(x.e.horaFin?' – '+x.e.horaFin:'')+'</span></div>';});
  if(iso===hoy){var n=new Date();h+='<div class="wk-now" style="top:'+((n.getHours()*60+n.getMinutes())/60*HH)+'px"></div>';}
  h+='</div></div></div></div>';
  document.getElementById('cal-body').innerHTML=h;
  try{calDragInit();}catch(e){}try{calWkPost();}catch(e){}
}
var _rCalDiaDG2=rCalDia;
rCalDia=function(){var r=_rCalDiaDG2.apply(this,arguments);try{rCalDiaGrilla();}catch(e){}try{dg2Init();}catch(e){}return r;};
var _rCalMesDG2=rCalMes;rCalMes=function(){var r=_rCalMesDG2.apply(this,arguments);try{dg2Init();}catch(e){}return r;};
var _rCalSemanaDG2=rCalSemana;rCalSemana=function(){var r=_rCalSemanaDG2.apply(this,arguments);try{dg2Init();}catch(e){}return r;};
// ── HORAS (para Toggl): anotar lo que voy haciendo, copiar y pegar en Toggl ──
try{if(SB_SYNC_KEYS.indexOf('hub_horas')<0)SB_SYNC_KEYS.push('hub_horas');}catch(e){}
function hrLoad(){try{var v=JSON.parse(localStorage.getItem('hub_horas')||'null');if(v&&v.items)return v;}catch(e){}return {items:[],cargado:{},run:null};}
function hrStore(d){localStorage.setItem('hub_horas',JSON.stringify(d));try{markUpdated('hub_horas');sbSchedulePush();}catch(e){}}
var hr_dia=null;
function hrHoy(){return calISO(new Date());}
function hrFmt(m){m=Math.round(m);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0');}
function hrFmtLargo(m){m=Math.round(m);var h=Math.floor(m/60),r=m%60;return (h?h+'h':'')+(r?(h?' ':'')+r+'m':(h?'':'0m'));}
function hrParse(s){s=String(s||'').trim().toLowerCase().replace(',','.');if(!s)return 0;var m;
  if((m=s.match(/^(\d+):(\d{1,2})$/)))return (+m[1])*60+(+m[2]);
  if((m=s.match(/^(\d+(?:\.\d+)?)\s*h(?:s|oras?)?\s*(?:(\d+)\s*(?:m|min)?)?$/)))return Math.round((+m[1])*60+(+(m[2]||0)));
  if((m=s.match(/^(\d+)\s*(?:m|min|mins|minutos)$/)))return +m[1];
  if((m=s.match(/^(\d+(?:\.\d+)?)$/))){var v=+m[1];return v<=8?Math.round(v*60):Math.round(v);}
  return 0;}
var HR_CSS=document.createElement('style');HR_CSS.textContent=''
+'#view-horas .hr{max-width:880px;display:flex;flex-direction:column;gap:18px;padding-bottom:40px}'
+'.hr h1{margin:0;font-size:32px;font-weight:300;letter-spacing:-.02em;color:#3E2C22}.hr .sub{font-size:13px;color:#8E7B6B}'
+'.hr-card{background:#fff;border:1px solid #F3EBE3;border-radius:22px;padding:18px}'
+'.hr-add{display:flex;gap:8px;flex-wrap:wrap;align-items:center}'
+'.hr-add input{border:1.5px solid #EFE6DD;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px;background:#fff;color:#3E2C22;min-width:0}'
+'.hr-add .d{flex:2 1 220px}.hr-add .p{flex:1 1 140px}.hr-add .t{flex:0 0 92px;text-align:center}'
+'.hr-b{border:0;border-radius:99px;padding:10px 16px;font:inherit;font-size:14px;cursor:pointer;background:#3E2C22;color:#fff}'
+'.hr-b.sec{background:#F7F1EA;color:#5B4A3F}.hr-b.ok{background:#EAF4EA;color:#34603A}'
+'.hr-run{display:flex;align-items:center;gap:12px;background:#FBEDF1;border-radius:16px;padding:12px 16px;color:#8C3E5B}'
+'.hr-run b{font-size:22px;font-weight:300;font-variant-numeric:tabular-nums}'
+'.hr-days{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.hr-days::-webkit-scrollbar{display:none}'
+'.hr-day{flex:0 0 auto;border:1.5px solid #EFE6DD;background:#fff;border-radius:14px;padding:7px 12px;font:inherit;font-size:13px;color:#5B4A3F;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:58px}'
+'.hr-day small{font-size:10.5px;color:#A8988A}.hr-day.on{background:#3E2C22;color:#fff;border-color:#3E2C22}.hr-day.on small{color:#E8D9CC}'
+'.hr-day i{width:6px;height:6px;border-radius:3px;background:transparent;font-style:normal}.hr-day i.pend{background:#E8798F}.hr-day i.ok{background:#8DB58A}'
+'.hr-it{display:flex;align-items:center;gap:10px;background:#F7F2EC;border-radius:13px;padding:10px 14px;margin-bottom:6px}'
+'.hr-it .tx{flex:1;min-width:0;display:flex;flex-direction:column}.hr-it .tx b{font-weight:400;font-size:15px;color:#3E2C22}.hr-it .tx small{font-size:12px;color:#8E7B6B}'
+'.hr-it .du{font-size:15px;font-variant-numeric:tabular-nums;color:#3E2C22;background:#fff;border-radius:99px;padding:3px 10px}'
+'.hr-it button{border:0;background:transparent;color:#B8A898;cursor:pointer;font-size:16px;padding:2px 6px}'
+'.hr-tot{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:6px}'
+'.hr-tot .n{font-size:15px;color:#5B4A3F}.hr-tot .n b{font-size:22px;font-weight:300;color:#3E2C22}'
+'.hr-badge{font-size:12px;border-radius:99px;padding:4px 10px}.hr-badge.pend{background:#FBEDF1;color:#A9566A}.hr-badge.ok{background:#EAF4EA;color:#34603A}'
+'.hr-aviso{display:flex;align-items:center;gap:10px;background:#FBEDF1;color:#8C3E5B;border-radius:16px;padding:12px 16px;font-size:14px;cursor:pointer}'
+'@media(max-width:768px){.hr h1{font-size:28px}.hr-add .t{flex:1 1 80px}}';
document.head.appendChild(HR_CSS);
(function(){
  var main=document.querySelector('.main');if(main&&!document.getElementById('view-horas')){var v=document.createElement('div');v.className='view';v.id='view-horas';v.innerHTML='<div class="hr" id="hr-root"></div>';main.appendChild(v);}
  var nav=document.getElementById('main-nav');
  if(nav&&!nav.querySelector('[data-section="horas"]')){var a=document.createElement('a');a.setAttribute('data-section','horas');a.onclick=function(){goSection('horas');};
    a.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"></circle><path d="M12 9v4l2.5 2M10 2h4"></path></svg>Horas · Toggl<span class="nb" id="nb-hr"></span>';
    var notas=nav.querySelector('[data-section="notas"]');if(notas&&notas.nextSibling)nav.insertBefore(a,notas.nextSibling);else nav.appendChild(a);}
  var mas=document.querySelector('#mas-modal .mas-item');if(mas&&!document.getElementById('mas-horas')){var b=document.createElement('button');b.className='mas-item';b.id='mas-horas';b.innerHTML='<span>⏱</span>Horas · Toggl';b.onclick=function(){masIr('horas');};mas.parentNode.insertBefore(b,mas);}
})();
var _renderAllHR=renderAll;
renderAll=function(){
  if(aSection!=='horas')return _renderAllHR.apply(this,arguments);
  var isDark=document.body.classList.contains('theme-dark');document.body.className='s-horas'+(isDark?' theme-dark':'');
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('on');});
  var b=document.getElementById('btn-pdf-top');if(b)b.style.display='none';
  document.getElementById('view-horas').classList.add('on');rHoras();try{buildMainNav();}catch(e){}window.scrollTo(0,0);};
function hrProyectos(d){var c={};d.items.forEach(function(x){if(x.p)c[x.p]=(c[x.p]||0)+1;});return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).slice(0,12);}
function rHoras(){
  var el=document.getElementById('hr-root');if(!el)return;var d=hrLoad();if(!hr_dia)hr_dia=hrHoy();
  var hoy=hrHoy(),DN=['dom','lun','mar','mié','jue','vie','sáb'];
  var dias='';for(var i=13;i>=0;i--){var dt=new Date();dt.setDate(dt.getDate()-i);var iso=calISO(dt);var tiene=d.items.some(function(x){return x.f===iso;});
    dias+='<button class="hr-day'+(iso===hr_dia?' on':'')+'" onclick="hr_dia=\''+iso+'\';rHoras()"><small>'+(iso===hoy?'hoy':DN[dt.getDay()])+'</small>'+dt.getDate()+'<i class="'+(tiene?(d.cargado[iso]?'ok':'pend'):'')+'"></i></button>';}
  var its=d.items.filter(function(x){return x.f===hr_dia;});var tot=its.reduce(function(s,x){return s+x.m;},0);
  var pr=hrProyectos(d);
  var run=d.run?'<div class="hr-run"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C25C7D" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"></circle><path d="M12 9v4"></path></svg><div style="flex:1;min-width:0"><div style="font-size:14px">'+calEsc(d.run.d||'Trabajando…')+(d.run.p?' · '+calEsc(d.run.p):'')+'</div><b id="hr-reloj">0:00</b></div><button class="hr-b" onclick="hrParar()">Parar y guardar</button></div>':'';
  var lista=its.length?its.map(function(x){return '<div class="hr-it"><div class="tx"><b>'+calEsc(x.d||'(sin descripción)')+'</b><small>'+(x.p?calEsc(x.p):'Sin proyecto')+'</small></div><span class="du">'+hrFmt(x.m)+'</span><button title="Borrar" onclick="hrBorrar(\''+x.id+'\')">×</button></div>';}).join(''):'<div style="color:#A8988A;font-size:14px;padding:6px 2px 10px">Todavía nada anotado este día.</div>';
  var cargado=!!d.cargado[hr_dia];
  el.innerHTML='<div><span style="font-size:11px;letter-spacing:.2em;color:#8A6A55;font-weight:500">PARA TOGGL</span><h1>Horas</h1><span class="sub">Anotá lo que vas haciendo y a la noche lo copiás a Toggl.</span></div>'
   +run
   +'<div class="hr-card"><div class="hr-add"><input class="d" id="hr-d" placeholder="¿Qué hiciste? (ej: inbox de Wendy)" autocomplete="off"><input class="p" id="hr-p" list="hr-pl" placeholder="Proyecto / cliente" autocomplete="off"><datalist id="hr-pl">'+pr.map(function(p){return '<option value="'+calEsc(p)+'">';}).join('')+'</datalist><input class="t" id="hr-t" placeholder="1h30" inputmode="text" autocomplete="off"><button class="hr-b" onclick="hrAgregar()">Agregar</button>'+(d.run?'':'<button class="hr-b sec" onclick="hrArrancar()">▶ Cronómetro</button>')+'</div>'
   +'<div style="font-size:12px;color:#A8988A;margin-top:8px">Tiempo: “1h30”, “1:30”, “45m” o “1.5”. O tocá ▶ y paralo cuando termines.</div></div>'
   +'<div class="hr-days">'+dias+'</div>'
   +'<div class="hr-card">'+lista
   +'<div class="hr-tot"><span class="n">Total del día <b>'+hrFmtLargo(tot)+'</b></span>'
   +(its.length?'<span class="hr-badge '+(cargado?'ok':'pend')+'">'+(cargado?'✓ Cargado en Toggl':'Falta cargar en Toggl')+'</span>':'')+'</div>'
   +(its.length?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="hr-b" onclick="hrCopiar()">Copiar para Toggl</button><button class="hr-b '+(cargado?'sec':'ok')+'" onclick="hrMarcar()">'+(cargado?'Desmarcar':'✓ Ya lo cargué')+'</button></div>':'')+'</div>';
  var dIn=document.getElementById('hr-d'),tIn=document.getElementById('hr-t'),pIn=document.getElementById('hr-p');
  [dIn,pIn,tIn].forEach(function(i){if(i)i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();hrAgregar();}});});
  if(pIn&&!pIn.value&&pr[0])pIn.value=localStorage.getItem('hub_horas_ultp')||'';
  hrTick();
  var dd=el.querySelector('.hr-days');if(dd)dd.scrollLeft=dd.scrollWidth;
}
function hrAgregar(){var d=hrLoad();var de=(document.getElementById('hr-d').value||'').trim(),p=(document.getElementById('hr-p').value||'').trim(),m=hrParse(document.getElementById('hr-t').value);
  if(!m){var ti=document.getElementById('hr-t');ti.style.borderColor='#E8798F';ti.focus();showToast('Poné cuánto tiempo (ej: 1h30)');return;}
  d.items.push({id:String(Date.now()),f:hr_dia||hrHoy(),d:de,p:p,m:m});delete d.cargado[hr_dia||hrHoy()];hrStore(d);
  try{localStorage.setItem('hub_horas_ultp',p);}catch(e){}
  rHoras();showToast('✓ Anotado '+hrFmtLargo(m));setTimeout(function(){var i=document.getElementById('hr-d');if(i)i.focus();},50);}
function hrBorrar(id){var d=hrLoad();d.items=d.items.filter(function(x){return x.id!==id;});hrStore(d);rHoras();}
function hrArrancar(){var d=hrLoad();d.run={s:Date.now(),d:(document.getElementById('hr-d').value||'').trim(),p:(document.getElementById('hr-p').value||'').trim()};hrStore(d);rHoras();}
function hrParar(){var d=hrLoad();if(!d.run)return;var m=Math.max(5,Math.round((Date.now()-d.run.s)/60000/5)*5);
  d.items.push({id:String(Date.now()),f:calISO(new Date(d.run.s)),d:d.run.d,p:d.run.p,m:m});d.run=null;hrStore(d);rHoras();showToast('✓ Guardado '+hrFmtLargo(m));}
var hrTimer=null;function hrTick(){clearInterval(hrTimer);var d=hrLoad();if(!d.run)return;
  function pinta(){var e=document.getElementById('hr-reloj');if(!e){clearInterval(hrTimer);return;}var s=Math.floor((Date.now()-d.run.s)/1000);e.textContent=Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
  pinta();hrTimer=setInterval(pinta,1000);}
function hrTexto(f){var d=hrLoad(),its=d.items.filter(function(x){return x.f===f;});
  var p=calParse(f),tot=its.reduce(function(s,x){return s+x.m;},0);
  return its.map(function(x){return (x.p?x.p+' · ':'')+(x.d||'')+' · '+hrFmt(x.m);}).join('\n')+'\nTotal '+p.getDate()+'/'+(p.getMonth()+1)+': '+hrFmt(tot);}
function hrCopiar(){var t=hrTexto(hr_dia);
  function ok(){showToast('✓ Copiado. Pegalo en Toggl');}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,function(){hrCopiarViejo(t);ok();});else{hrCopiarViejo(t);ok();}}
function hrCopiarViejo(t){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();}
function hrMarcar(){var d=hrLoad();if(d.cargado[hr_dia])delete d.cargado[hr_dia];else d.cargado[hr_dia]=Date.now();hrStore(d);rHoras();}
// Aviso de las 21 hs (si el Hub está abierto) + puntito en el menú
function hrPendienteHoy(){var d=hrLoad(),h=hrHoy();return !d.cargado[h];}
function hrAvisoChequear(){return;
  try{var nb=document.getElementById('nb-hr');if(nb){var pend=hrPendienteHoy()&&new Date().getHours()>=21;nb.textContent=pend?'!':'';nb.style.display=pend?'':'none';}}catch(e){}
  var n=new Date();if(n.getHours()!==21||n.getMinutes()>1)return;var k='hub_horas_aviso_'+hrHoy();if(localStorage.getItem(k)||!hrPendienteHoy())return;
  try{localStorage.setItem(k,'1');}catch(e){}
  showToast('⏰ Son las 21 hs: cargá Toggl');
  try{if(window.Notification&&Notification.permission==='granted')new Notification('Cargar Toggl ⏰',{body:'Anotá y copiá tus horas de hoy.'});}catch(e){}
}
setInterval(hrAvisoChequear,30000);setTimeout(hrAvisoChequear,3000);
// en Mi día, de noche, un recordatorio clickeable
var _rMiDiaHR=rMiDia;rMiDia=function(){var r=_rMiDiaHR.apply(this,arguments);
  try{var top=document.querySelector('#view-midia .md-top');var old=document.getElementById('hr-md-aviso');if(old)old.remove();
    if(top&&new Date().getHours()>=21&&hrPendienteHoy()){var a=document.createElement('div');a.id='hr-md-aviso';a.className='hr-aviso';a.innerHTML='⏰ <span style="flex:1">Son más de las 21: <b style="font-weight:500">cargá Toggl</b></span><span>Abrir →</span>';a.onclick=function(){goSection('horas');};top.parentNode.insertBefore(a,top.nextSibling);a.style.margin='0 0 16px';}}catch(e){}
  return r;};
// ── HORAS: traducción automática al inglés para Toggl ──
function hrTraducir(txt){
  txt=String(txt||'').trim();if(!txt)return Promise.resolve('');
  var u1='https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=en&dt=t&q='+encodeURIComponent(txt);
  return fetch(u1).then(function(r){return r.json();}).then(function(j){return (j[0]||[]).map(function(p){return p[0];}).join('').trim();})
   .catch(function(){return fetch('https://api.mymemory.translated.net/get?langpair=es|en&q='+encodeURIComponent(txt)).then(function(r){return r.json();}).then(function(j){return (j.responseData&&j.responseData.translatedText)||'';});})
   .catch(function(){return '';});}
function hrTraducirPendientes(){var d=hrLoad();var falta=d.items.filter(function(x){return x.d&&!x.en;});if(!falta.length)return;
  var p=Promise.resolve();falta.forEach(function(x){p=p.then(function(){return hrTraducir(x.d).then(function(en){if(!en)return;var d2=hrLoad();var it=d2.items.filter(function(y){return y.id===x.id;})[0];if(it&&!it.en){it.en=en;hrStore(d2);}});});});
  p.then(function(){if(aSection==='horas')rHoras();});}
function hrEditarEn(id){var d=hrLoad();var it=d.items.filter(function(x){return x.id===id;})[0];if(!it)return;
  var v=prompt('Texto en inglés para Toggl:',it.en||'');if(v===null)return;it.en=v.trim();hrStore(d);rHoras();}
var _rHorasTR=rHoras;
rHoras=function(){var r=_rHorasTR.apply(this,arguments);
  try{var d=hrLoad();document.querySelectorAll('#hr-root .hr-it').forEach(function(row){var b=row.querySelector('button[onclick*="hrBorrar"]');if(!b)return;var id=(b.getAttribute('onclick').match(/'([^']+)'/)||[])[1];
      var it=d.items.filter(function(x){return x.id===id;})[0];if(!it||!it.d)return;var tx=row.querySelector('.tx');if(!tx||tx.querySelector('.hr-en'))return;
      var en=document.createElement('span');en.className='hr-en';en.style.cssText='font-size:12.5px;color:#4A6A8E;cursor:pointer';en.title='Tocá para corregir';
      en.textContent=it.en?'🇬🇧 '+it.en:'🇬🇧 traduciendo…';en.onclick=function(){hrEditarEn(id);};tx.appendChild(en);});
    var cb=document.querySelector('#hr-root button[onclick="hrCopiar()"]');if(cb)cb.textContent='Copiar en inglés para Toggl';}catch(e){}
  setTimeout(hrTraducirPendientes,50);return r;};
hrTexto=function(f){var d=hrLoad(),its=d.items.filter(function(x){return x.f===f;});
  var p=calParse(f),tot=its.reduce(function(s,x){return s+x.m;},0);
  return its.map(function(x){return (x.p?x.p+' · ':'')+(x.en||x.d||'')+' · '+hrFmt(x.m);}).join('\n')+'\nTotal '+(p.getMonth()+1)+'/'+p.getDate()+': '+hrFmt(tot);};
// ── AHORROS: "Mi plata hoy" con colores, editable y foto de cada mes ──
var PAT_CSS=document.createElement('style');PAT_CSS.textContent=''
+'.pt{display:flex;flex-direction:column;gap:16px}'
+'.pt-hero{border-radius:24px;padding:20px 22px;background:linear-gradient(135deg,#EEF6EE 0%,#F6F2FB 55%,#FBEDF1 100%);display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}'
+'.pt-hero div{display:flex;flex-direction:column;gap:2px}.pt-hero span{font-size:11px;letter-spacing:.18em;font-weight:500;color:#7E6B5E}'
+'.pt-hero b{font-size:30px;font-weight:300;color:#2F5A33;letter-spacing:-.01em}.pt-hero b.sm{font-size:20px;color:#4A355F}.pt-hero small{font-size:12px;color:#8E7B6B}'
+'.pt-sec{font-size:11px;letter-spacing:.2em;color:#7E6B5E;font-weight:500;margin:4px 2px -4px}'
+'.pt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px}'
+'.pt-c{border-radius:18px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;position:relative}'
+'body:not(.theme-dark) #ahorros-content .pt-c input:not([type=checkbox]),#ahorros-content .pt-c input{-webkit-appearance:none;border-radius:0!important;border:0!important;background:transparent!important;box-shadow:none!important;font:inherit;color:inherit;width:100%;outline:0;padding:0!important;height:auto!important;min-height:0!important}'+'@media(max-width:768px){.pt-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pt-c .mo input{font-size:18px}.pt-c .tg button{padding:2px 6px;font-size:10px}.pt-hero b{font-size:26px}}'
+'.pt-c .lb{font-size:13px;font-weight:500}.pt-c .mo{display:flex;align-items:baseline;gap:4px;background:rgba(255,255,255,.75);border-radius:12px;padding:6px 10px}'
+'.pt-c .mo span{font-size:13px;opacity:.7}.pt-c .mo input{font-size:22px;font-weight:300}.pt-c input:focus{outline:2px solid rgba(62,44,34,.18);border-radius:8px}'
+'.pt-c .x{position:absolute;top:6px;right:8px;border:0;background:transparent;cursor:pointer;font-size:15px;opacity:.35;color:inherit}.pt-c .x:hover{opacity:.8}'
+'.pt-c .tg{display:flex;gap:4px;flex-wrap:wrap}.pt-c .tg button{border:0;border-radius:99px;font:inherit;font-size:10.5px;padding:2px 8px;cursor:pointer;background:rgba(255,255,255,.6);color:inherit;opacity:.7}.pt-c .tg button.on{opacity:1;background:#fff;font-weight:500}'
+'.pt-c.ap{opacity:.6;background:repeating-linear-gradient(135deg,#F4F1EC 0 8px,#EFEAE4 8px 16px)!important;color:#6E5B4E!important}'
+'.pt-add{display:flex;gap:8px;flex-wrap:wrap}.pt-add input,.pt-add select{border:1.5px solid #EFE6DD;border-radius:12px;padding:9px 12px;font:inherit;font-size:14px;background:#fff;min-width:0}'
+'.pt-add input.l{flex:2 1 180px}.pt-add input.m{flex:1 1 100px}.pt-b{border:0;border-radius:99px;padding:9px 16px;font:inherit;font-size:14px;cursor:pointer;background:#3E2C22;color:#fff}.pt-b.sec{background:#F7F1EA;color:#5B4A3F}'
+'.pt-hist{display:flex;flex-direction:column;gap:6px}.pt-h{display:flex;align-items:center;gap:10px;background:#FBF7F3;border-radius:12px;padding:8px 12px;font-size:13.5px}'
+'.pt-h b{font-weight:500}.pt-h .d{flex:1;color:#7E6B5E}.pt-h .up{color:#34603A}.pt-h .dn{color:#A0463E}';
document.head.appendChild(PAT_CSS);
var PAT_COL=[['#E4F0E3','#2C5029'],['#E3EEF7','#24496B'],['#F3EEFA','#4A355F'],['#FCE9EC','#7A3550'],['#FDF1E6','#7A4A1F'],['#EBDCCB','#5E3F25'],['#E9EBD6','#4E5320'],['#D9E4F5','#24406E']];
function patTipo(p){return p.aparte?'aparte':(/recuperar|me debe|deben/i.test(p.label)?'deben':'tengo');}
function patNum(n){return (Math.round(n*100)/100).toLocaleString('es-AR',{maximumFractionDigits:2});}
function patTot(){var P=S.patrimonio||[],r={tengo:0,deben:0,ars:0};P.forEach(function(p){if(p.aparte)return;if(p.moneda==='ARS'){r.ars+=p.monto;return;}r[patTipo(p)]+=p.monto;});return r;}
function patSet(i,k,v){var p=S.patrimonio[i];if(!p)return;
  if(k==='monto'){var n=parseFloat(String(v).replace(/\./g,'').replace(',','.'));if(isNaN(n))return;p.monto=n;}
  else if(k==='label'){if(!String(v).trim())return;p.label=String(v).trim();}
  else if(k==='tipo'){p.aparte=(v==='aparte');if(v==='deben'&&!/recuperar/i.test(p.label))p.label='A recuperar: '+p.label.replace(/^A recuperar:\s*/i,'');if(v==='tengo')p.label=p.label.replace(/^A recuperar( de)?:?\s*/i,'');}
  S.patrimonio_fecha=calISO(new Date());save();patPintar();}
function patBorrar(i){if(!confirm('¿Sacar "'+S.patrimonio[i].label+'"?'))return;S.patrimonio.splice(i,1);save();patPintar();}
function patNueva(){var l=document.getElementById('pt-nl').value.trim(),m=parseFloat(String(document.getElementById('pt-nm').value).replace(/\./g,'').replace(',','.')),mo=document.getElementById('pt-nmo').value;
  if(!l||isNaN(m))return;if(!S.patrimonio)S.patrimonio=[];S.patrimonio.push({label:l,monto:m,moneda:mo});S.patrimonio_fecha=calISO(new Date());save();patPintar();}
function patFoto(){var t=patTot();if(!S.patrimonio_hist)S.patrimonio_hist=[];var f=calISO(new Date()),k=f.slice(0,7);
  S.patrimonio_hist=S.patrimonio_hist.filter(function(h){return h.f.slice(0,7)!==k;});S.patrimonio_hist.push({f:f,tengo:Math.round(t.tengo*100)/100,deben:Math.round(t.deben*100)/100});
  S.patrimonio_hist.sort(function(a,b){return a.f<b.f?-1:1;});save();patPintar();showToast('✓ Foto del mes guardada');}
function patPintar(){
  var cont=document.getElementById('ahorros-content');if(!cont)return;var cards=cont.querySelectorAll(':scope > .card');var card=cards[cards.length-1];if(!card)return;
  var P=S.patrimonio||[],t=patTot(),f=S.patrimonio_fecha||'2026-11-02',fd=calParse(f);
  function tarjeta(p,i,ci){var c=PAT_COL[ci%PAT_COL.length],tp=patTipo(p);
    return '<div class="pt-c'+(p.aparte?' ap':'')+'" style="background:'+c[0]+';color:'+c[1]+'"><button class="x" title="Sacar" onclick="patBorrar('+i+')">×</button>'
     +'<input class="lb" value="'+calEsc(p.label)+'" onchange="patSet('+i+',\'label\',this.value)">'
     +'<div class="mo"><span>'+(p.moneda==='USD'?'US$':'$')+'</span><input inputmode="decimal" value="'+patNum(p.monto)+'" onfocus="this.select()" onchange="patSet('+i+',\'monto\',this.value)" onkeydown="if(event.key===\'Enter\')this.blur()"></div>'
     +'<div class="tg"><button class="'+(tp==='tengo'?'on':'')+'" onclick="patSet('+i+',\'tipo\',\'tengo\')">Tengo</button><button class="'+(tp==='deben'?'on':'')+'" onclick="patSet('+i+',\'tipo\',\'deben\')">Me deben</button><button class="'+(tp==='aparte'?'on':'')+'" onclick="patSet('+i+',\'tipo\',\'aparte\')">Aparte</button></div></div>';}
  var g={tengo:[],deben:[],aparte:[]};P.forEach(function(p,i){g[patTipo(p)].push(i);});var ci=0;
  function grupo(k,tit){if(!g[k].length)return '';return '<div class="pt-sec">'+tit+'</div><div class="pt-grid">'+g[k].map(function(i){return tarjeta(P[i],i,ci++);}).join('')+'</div>';}
  var H=(S.patrimonio_hist||[]).slice(-12).reverse();var MS=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var hist=H.length?'<div class="pt-sec">CÓMO VENÍS MES A MES <small style="letter-spacing:0;font-weight:400">(tengo + me deben)</small></div><div class="pt-hist">'+H.map(function(h,j){var prev=H[j+1];var hT=function(x){return x.tengo+(x.deben||0);};var dif=prev?hT(h)-hT(prev):null;var d=calParse(h.f);
      return '<div class="pt-h"><b>'+MS[d.getMonth()]+' '+d.getFullYear()+'</b><span class="d">al '+d.getDate()+'/'+(d.getMonth()+1)+'</span><span>US$ '+patNum(hT(h))+'</span>'+(dif!=null?'<span class="'+(dif>=0?'up':'dn')+'">'+(dif>=0?'▲ +':'▼ ')+patNum(dif)+'</span>':'')+'<button title="Sacar" onclick="patHistDel(\''+h.f+'\')" style="border:0;background:transparent;cursor:pointer;opacity:.4;font-size:14px">×</button></div>';}).join('')+'</div>':'';
  card.innerHTML='<div class="pt"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap"><p class="st" style="margin:0">Mi plata hoy</p><span style="font-size:12px;color:#8E7B6B">Actualizado al '+fd.getDate()+'/'+(fd.getMonth()+1)+'/'+fd.getFullYear()+' · tocá un número para cambiarlo</span></div>'
   +'<div class="pt-hero"><div><span>TENGO HOY</span><b>US$ '+patNum(t.tengo)+'</b></div><div><span>ME DEBEN</span><b class="sm">US$ '+patNum(t.deben)+'</b><small>Total con esto: US$ '+patNum(t.tengo+t.deben)+'</small></div>'+(t.ars?'<div><span>EN PESOS</span><b class="sm">$ '+patNum(t.ars)+'</b></div>':'')+'</div>'
   +grupo('tengo','DÓNDE LA TENGO')+grupo('deben','ME DEBEN')+grupo('aparte','APARTE (NO SUMA)')
   +'<div class="pt-sec">AGREGAR</div><div class="pt-add"><input class="l" id="pt-nl" placeholder="Ej: Plazo fijo"><input class="m" id="pt-nm" inputmode="decimal" placeholder="Monto"><select id="pt-nmo"><option>USD</option><option>ARS</option></select><button class="pt-b" onclick="patNueva()">Agregar</button></div>'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="pt-b sec" onclick="patFoto()">📸 Guardar hoy en el historial</button><span style="font-size:12px;color:#A8988A">Guarda el total de hoy (si ya guardaste este mes, lo reemplaza).</span></div>'
   +'<div class="pt-sec">AGREGAR UN TOTAL AL HISTORIAL</div><div class="pt-add"><input type="date" id="pt-hf" class="m"><input class="m" id="pt-ht" inputmode="decimal" placeholder="Total US$"><button class="pt-b" onclick="patHistAdd()">Agregar</button></div>'
   +hist+'</div>';
}
function patHistAdd(){var f=document.getElementById('pt-hf').value,t=parseFloat(String(document.getElementById('pt-ht').value).replace(/\./g,'').replace(',','.'));if(!f||isNaN(t)){showToast('Poné fecha y total');return;}
  if(!S.patrimonio_hist)S.patrimonio_hist=[];S.patrimonio_hist=S.patrimonio_hist.filter(function(h){return h.f!==f;});S.patrimonio_hist.push({f:f,tengo:t,deben:0});S.patrimonio_hist.sort(function(a,b){return a.f<b.f?-1:1;});save();patPintar();showToast('✓ Agregado al historial');}
function patHistDel(f){if(!confirm('¿Sacar este total del historial?'))return;S.patrimonio_hist=(S.patrimonio_hist||[]).filter(function(h){return h.f!==f;});save();patPintar();}
var _rAhorrosPT=rAhorros;rAhorros=function(){var r=_rAhorrosPT.apply(this,arguments);try{patPintar();}catch(e){}return r;};

// ── PARQUE FUTURA: monto inicial + 4 aumentos con fecha, en la ficha del inquilino ──
var AUM_CSS=document.createElement('style');AUM_CSS.textContent=''
+'.aum-t{display:flex;flex-direction:column;gap:8px}'
+'.aum-r{display:grid;grid-template-columns:120px 1fr 1fr 90px;gap:8px;align-items:center;background:#FBF7F3;border-radius:12px;padding:8px 10px}'
+'.aum-r b{font-size:13px;font-weight:500;color:#5B4A3F}.aum-r input{border:1.5px solid #EFE6DD;border-radius:10px;padding:7px 9px;font:inherit;font-size:14px;background:#fff;min-width:0;width:100%;box-sizing:border-box}'
+'.aum-r .pc{font-size:12px;color:#34603A;text-align:right}.aum-r.ini{background:#F3EEFA}'
+'.aum-nota{font-size:12px;color:#8E7B6B;margin:2px 2px 0}'
+'@media(max-width:600px){.aum-r{grid-template-columns:1fr 1fr}.aum-r b{grid-column:1/-1}.aum-r .pc{grid-column:1/-1;text-align:left}}';
document.head.appendChild(AUM_CSS);
function aumLbl(j){return j?'Aumento '+j:'Inicial';}
function aumFila(j,x){x=x||{};return '<div class="aum-r'+(j?'':' ini')+'"><b>'+aumLbl(j)+'</b><input data-am="'+j+'" inputmode="decimal" placeholder="Monto $" value="'+(x.m?pfIn(x.m):'')+'" oninput="aumPct();aumSync()"><input data-af="'+j+'" type="date" onchange="aumSync()" value="'+(x.f||'')+'"><span class="pc"></span></div>';}
function aumSync(){var B=document.getElementById('pf-i-body');if(!B)return;var ult=null,uj=-1;B.querySelectorAll('#aum-t .aum-r').forEach(function(r,j){var m=pfNum(r.querySelector('[data-am]').value);if(m){ult={m:m,f:r.querySelector('[data-af]').value};uj=j;}});if(!ult)return;
  var a=B.querySelector('[data-k="alq"]');if(a)a.value=ult.m.toLocaleString('es-AR',{maximumFractionDigits:2});var u=B.querySelector('[data-k="ultAj"]');if(u&&uj>0&&ult.f)u.value=ult.f;}
function aumMas(){var t=document.getElementById('aum-t');t.insertAdjacentHTML('beforeend',aumFila(t.querySelectorAll('.aum-r').length));}
function aumPct(){var rs=document.querySelectorAll('#aum-t .aum-r');if(!rs.length)return;var base=pfNum(rs[0].querySelector('[data-am]').value);
  rs.forEach(function(r,j){var pc=r.querySelector('.pc');if(!j){pc.textContent='';return;}var v=pfNum(r.querySelector('[data-am]').value);
    pc.textContent=(base&&v)?('+'+(Math.round((v/base-1)*1000)/10).toString().replace('.',',')+'% del inicial'):'';});}
function aumHTML(i){var a=i.aum||[];var h='<div class="sec-h">Monto inicial y aumentos</div><div class="aum-t" id="aum-t">';
  var n=Math.max(8,a.length+1);for(var j=0;j<n;j++)h+=aumFila(j,a[j]);
  return h+'</div><button class="nt-ib" style="margin-top:8px" onclick="aumMas()">+ Agregar otro aumento</button><p class="aum-nota">Los meses anteriores no se tocan. El último monto que completes pasa a ser el alquiler actual, desde el mes de su fecha.</p>';}
var _pfInqAbrirAUM=pfInqAbrir;
pfInqAbrir=function(id){var r=_pfInqAbrirAUM.apply(this,arguments);
  try{var d=pfLoad();var i=d.inquilinos.find(function(x){return x.id===id;});var B=document.getElementById('pf-i-body');
    var hs=B.querySelectorAll('.sec-h'),ref=null;hs.forEach(function(e){if(!ref&&/Reparto/.test(e.textContent))ref=e;});
    var w=document.createElement('div');w.innerHTML=aumHTML(i);
    if(ref)while(w.firstChild)B.insertBefore(w.firstChild,ref);else while(w.firstChild)B.appendChild(w.firstChild);aumPct();}catch(e){}
  return r;};
var _pfInqGuardarAUM=pfInqGuardar;
pfInqGuardar=function(){
  var id=pf_edit,B=document.getElementById('pf-i-body'),nuevo=[];
  if(B&&B.querySelector('#aum-t'))var nr=B.querySelectorAll('#aum-t .aum-r').length;for(var j=0;j<nr;j++){var m=pfNum(B.querySelector('[data-am="'+j+'"]').value),f=B.querySelector('[data-af="'+j+'"]').value;nuevo.push(m||f?{m:m,f:f}:null);}
  var r=_pfInqGuardarAUM.apply(this,arguments);
  if(!nuevo.length)return r;
  pfMod(function(d){var i=d.inquilinos.find(function(x){return x.id===id;});if(!i)return;
    var viejo=(i.aum||[]).filter(function(x){return x&&x.m;}).pop()||null;
    while(nuevo.length&&!nuevo[nuevo.length-1])nuevo.pop();i.aum=nuevo;
    var ult=null,uj=-1;nuevo.forEach(function(x,j){if(x&&x.m){ult=x;uj=j;}});if(!ult)return;
    i.alq=ult.m;if(uj>0&&ult.f)i.ultAj=ult.f;
    if(!ult.f)return;var desde=ult.f.slice(0,7);
    Object.keys(d.meses||{}).forEach(function(k){var mm=d.meses[k];if(k<desde||mm.cerrado)return;var l=mm.lin&&mm.lin[i.u];if(l&&!l.vacio&&l.inq===i.id)l.alq=ult.m;});
  });
  return r;};

// ── PARQUE FUTURA: tablita de % de luz, agua y gas al final de Inquilinos ──
var PCT_CSS=document.createElement('style');PCT_CSS.textContent=''
+'.pct-w{overflow-x:auto;margin-top:6px}.pct-tb{width:100%;border-collapse:separate;border-spacing:0 6px;font-size:14px}'
+'.pct-tb th{font-size:11px;letter-spacing:.14em;font-weight:500;color:#7E6B5E;text-align:left;padding:0 8px}'
+'.pct-tb td{background:#FBF7F3;padding:6px 8px}.pct-tb td:first-child{border-radius:12px 0 0 12px;font-weight:500;color:#5B4A3F}.pct-tb td:last-child{border-radius:0 12px 12px 0}'
+'.pct-tb input{width:74px;border:1.5px solid #EFE6DD;border-radius:10px;padding:6px 8px;font:inherit;font-size:14px;background:#fff;text-align:right}'
+'.pct-tb tr.vac td{background:#F4F1EC;color:#9A8E84}.pct-tb small{font-size:11px;color:#A8988A;margin-left:4px}'
+'.pct-tb tr.tot td{background:#fff;border:1.5px solid #EFE6DD;border-width:1.5px 0;font-weight:500}.pct-tb tr.tot td:first-child{border-left-width:1.5px}.pct-tb tr.tot td:last-child{border-right-width:1.5px}'
+'.pct-tb td:nth-child(2){background:#FBF3D9}.pct-tb td:nth-child(3){background:#E3EEF7}.pct-tb td:nth-child(4){background:#FCE9EC}.pct-tb td:nth-child(5){background:#F0EAF8}'+'.pct-tb th:nth-child(2){color:#8A6A12}.pct-tb th:nth-child(3){color:#24496B}.pct-tb th:nth-child(4){color:#7A3550}.pct-tb th:nth-child(5){color:#4A355F}'+'.pct-tb td:first-child{background:#EBDCCB!important;color:#5E3F25}.pct-tb tr.vac td{opacity:.55}'+'.pct-tb tr.tot td{background:#fff!important}.pct-ok{color:#34603A;background:#E4F0E3;border-radius:99px;padding:2px 8px}.pct-no{color:#A0463E;background:#FBE6E3;border-radius:99px;padding:2px 8px}';
document.head.appendChild(PCT_CSS);
function pctTabla(d){
  var gm=[];d.unidades.forEach(function(u){if(u.gasMed&&gm.indexOf(u.gasMed)<0)gm.push(u.gasMed);});
  var h='<div class="sec-h">Porcentajes de luz, agua y gas</div><div class="pct-w"><table class="pct-tb" id="pct-tb"><tr><th>Unidad</th><th>💡 % Luz</th><th>💧 % Agua</th><th>🔥 % Gas planta alta</th><th>🔥 % Gas planta baja</th></tr>';
  d.unidades.forEach(function(u){var i=pfInqAct(d,u.id);
    var inp=function(c){return '<input inputmode="decimal" data-pu="'+u.id+'" data-pc="'+c+'" data-gm="'+(u.gasMed||'')+'" value="'+pfIn(u[c]==null?'':u[c])+'" oninput="pctSum()" onchange="pctSet(this)">';};
    h+='<tr'+(i?'':' class="vac"')+'><td>'+u.n+'<small>'+(i?calEsc(i.n):'vacía')+'</small></td><td>'+inp('pEpec')+'</td><td>'+inp('pAgua')+'</td><td>'+(u.gasMed==='PA'?inp('pGas'):'<small>—</small>')+'</td><td>'+(u.gasMed==='PB'?inp('pGas'):'<small>—</small>')+'</td></tr>';});
  h+='<tr class="tot"><td>Total</td><td id="pct-t-pEpec"></td><td id="pct-t-pAgua"></td><td id="pct-t-gPA"></td><td id="pct-t-gPB"></td></tr></table></div>'
   +'<p class="aum-nota">Es la misma tabla que la de '+pfMesLbl(pfMesKey())+' en Cobros del mes: si cambiás acá, cambia allá y en la ficha. Los meses anteriores no se tocan.</p>';
  return h;}
function pctFmt(n){n=Math.round(n*100)/100;return '<span class="'+(Math.abs(n-100)<0.01?'pct-ok':'pct-no')+'">'+String(n).replace('.',',')+'%'+(Math.abs(n-100)<0.01?' ✓':'')+'</span>';}
function pctSum(){var t=document.getElementById('pct-tb');if(!t)return;var s={pEpec:0,pAgua:0},g={};
  t.querySelectorAll('input[data-pc]').forEach(function(e){var c=e.getAttribute('data-pc'),v=pfNum(String(e.value).replace('%',''));if(c==='pGas'){var m=e.getAttribute('data-gm');g[m]=(g[m]||0)+v;}else s[c]+=v;});
  document.getElementById('pct-t-pEpec').innerHTML=pctFmt(s.pEpec);document.getElementById('pct-t-pAgua').innerHTML=pctFmt(s.pAgua);
  ['PA','PB'].forEach(function(k){var el=document.getElementById('pct-t-g'+k);if(el)el.innerHTML=g[k]!=null?pctFmt(g[k]):'—';});}
function pctSet(e){var uid=e.getAttribute('data-pu'),c=e.getAttribute('data-pc'),v=pfNum(String(e.value).replace('%',''));
  var d=pfLoad();var u=pfUni(d,uid);if(!u)return;u[c]=v;
  var k=pfMesKey(),m=d.meses&&d.meses[k];
  if(m&&!m.cerrado&&m.lin&&m.lin[uid]){var l=m.lin[uid];var pc=pfPctDe(d,k,uid);
    if(l.fijo&&!l.vacio){delete l.fijo;l.pGas=pc.pGas;l.pEpec=pc.pEpec;l.pAgua=pc.pAgua;delete l.gas;delete l.epec;delete l.agua;}
    if(l.ov)delete l.ov[{pGas:'gas',pEpec:'epec',pAgua:'agua'}[c]];l[c]=v;}
  pfStore(d);showToast('✓ Guardado');}
var _pfInqHTMLPCT=pfInqHTML;pfInqHTML=function(d){var h=_pfInqHTMLPCT.apply(this,arguments);try{h+=pctTabla(d);setTimeout(pctSum,0);}catch(e){}return h;};

// ── PARQUE FUTURA: marcar una deuda como "Incobrable" (no suma como pendiente) ──
var _pfLineaINC=pfLinea;
pfLinea=function(d,k,uid){var x=_pfLineaINC.apply(this,arguments);if(!x||!x.l||!x.l.incob)return x;
  x.deudaInc=Math.max(0,x.saldo);x.saldo=Math.min(0,x.saldo);x.est='Incobrable';return x;};
var _pfMesTotINC=pfMesTot;
pfMesTot=function(d,k){var r=_pfMesTotINC.apply(this,arguments);r.incob=0;(r.lineas||[]).forEach(function(x){if(x.deudaInc){r.incob+=x.deudaInc;r.tot-=x.deudaInc;}});return r;};
var _pfEstTagINC=pfEstTag;
pfEstTag=function(e){if(e==='Incobrable')return '<span class="tg" style="background:#EDE8E3;color:#6E5B4E;text-decoration:line-through">Incobrable</span>';return _pfEstTagINC.apply(this,arguments);};
var _pfLineaAbrirINC=pfLineaAbrir;
pfLineaAbrir=function(uid){var r=_pfLineaAbrirINC.apply(this,arguments);
  try{var d=pfLoad();var l=d.meses[pf_mes].lin[uid];var x=_pfLineaINC(d,pf_mes,uid);var B=document.getElementById('pf-l-body');
    var w=document.createElement('label');w.id='pfl-incw';w.style.cssText='display:flex;gap:8px;align-items:center;background:#F4F1EC;border-radius:12px;padding:10px 12px;margin:0 0 12px;font-size:14px;color:#5B4A3F;cursor:pointer';
    w.innerHTML='<input type="checkbox" id="pfl-inc" '+(l.incob?'checked':'')+' style="width:18px;height:18px"><span><b style="font-weight:500">Incobrable</b> · no se suma como pendiente'+(x&&x.saldo>0?' (deuda '+$m(x.saldo)+')':'')+'</span>';
    B.insertBefore(w,B.firstChild);}catch(e){}
  return r;};
var _pfLineaGuardarINC=pfLineaGuardar;
pfLineaGuardar=function(){var k=pf_mes,uid=pf_edit,c=document.getElementById('pfl-inc');var v=c?c.checked:null;
  var r=_pfLineaGuardarINC.apply(this,arguments);
  if(v!==null)pfMod(function(d){var l=d.meses[k]&&d.meses[k].lin[uid];if(!l)return;if(v)l.incob=true;else delete l.incob;});
  return r;};

// ── PARQUE FUTURA: los % quedan iguales en la tabla de Inquilinos, la ficha y el mes actual ──
function pctMesAplicar(d,uid,c,v){var k=pfMesKey(),m=d.meses&&d.meses[k];if(!m||m.cerrado||!m.lin||!m.lin[uid])return;var l=m.lin[uid];var pc=pfPctDe(d,k,uid);
  if(l.fijo&&!l.vacio){delete l.fijo;l.pGas=pc.pGas;l.pEpec=pc.pEpec;l.pAgua=pc.pAgua;delete l.gas;delete l.epec;delete l.agua;}
  if(l.ov)delete l.ov[{pGas:'gas',pEpec:'epec',pAgua:'agua'}[c]];l[c]=v;}
// desde la ficha del inquilino
var _pfInqGuardarSYNC=pfInqGuardar;
pfInqGuardar=function(){var B=document.getElementById('pf-i-body'),vals={},uid=null;
  try{var d0=pfLoad();var i0=d0.inquilinos.find(function(x){return x.id===pf_edit;});uid=i0&&i0.u;
    B.querySelectorAll('[data-u]').forEach(function(e){vals[e.getAttribute('data-u')]=pfNum(String(e.value).replace('%',''));});}catch(e){}
  var r=_pfInqGuardarSYNC.apply(this,arguments);
  if(uid&&Object.keys(vals).length)pfMod(function(d){Object.keys(vals).forEach(function(c){pctMesAplicar(d,uid,c,vals[c]);});});
  return r;};
// desde la tabla del mes: si es el mes actual, también cambia la ficha y la tabla de Inquilinos
var _pfPctSYNC=pfPct;
pfPct=function(uid,campo,v){var r=_pfPctSYNC.apply(this,arguments);
  if(pf_mes===pfMesKey()){var d=pfLoad();var u=pfUni(d,uid);if(u){u[campo]=pfNum(String(v).replace('%',''));pfStore(d);}}
  return r;};
var _pfRedistSYNC=pfRedistribuir;
pfRedistribuir=function(uid){var r=_pfRedistSYNC.apply(this,arguments);
  if(pf_mes===pfMesKey()){var d=pfLoad();var m=d.meses[pf_mes];if(m){d.unidades.forEach(function(u){var pc=pfPctDe(d,pf_mes,u.id);u.pGas=pc.pGas;u.pEpec=pc.pEpec;u.pAgua=pc.pAgua;});pfStore(d);}}
  return r;};

// ── PARQUE FUTURA: el detalle también como imagen (para quien no puede abrir el PDF) ──
function pfImagen(k,uid){
  var d=pfLoad();var x=pfLinea(d,k,uid);if(!x)return;showToast('Armando la imagen…');
  var nombre='Parque Futura '+x.u.n.replace(/"/g,'')+' '+pfMesLbl(k)+'.png';
  var fr=document.createElement('iframe');fr.style.cssText='position:fixed;left:-9999px;top:0;width:720px;height:1200px;border:0';document.body.appendChild(fr);
  var doc=fr.contentDocument;doc.open();
  doc.write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>'+PF_PDF_CSS+'.pg{margin:0 auto;padding:28px 32px;page-break-after:auto}body{background:#fff}</style></head><body>'+pfDetalleHTML(d,k,uid)+'</body></html>');doc.close();
  var s=doc.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  s.onload=function(){fr.contentWindow.html2canvas(doc.querySelector('.pg'),{scale:2,backgroundColor:'#ffffff'}).then(function(c){
    c.toBlob(function(b){fr.remove();if(!b){showToast('No se pudo armar la imagen');return;}
      var f=null;try{f=new File([b],nombre,{type:'image/png'});}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:nombre}).catch(function(){});return;}
      var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nombre;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);showToast('✓ Imagen descargada');},'image/png');
  }).catch(function(){fr.remove();showToast('No se pudo armar la imagen');});};
  s.onerror=function(){fr.remove();showToast('No se pudo armar la imagen (sin internet)');};
  doc.head.appendChild(s);
}

// ── PARQUE FUTURA: marcar el detalle como "Enviado" ──
var ENV_CSS=document.createElement('style');ENV_CSS.textContent='.pf-env{border:0;border-radius:99px;font:inherit;font-size:11.5px;padding:4px 9px;cursor:pointer;background:#F3EFEA;color:#7D6F65;white-space:nowrap}.pf-env.on{background:#E4F0E3;color:#355B33;font-weight:500}';document.head.appendChild(ENV_CSS);ENV_CSS.textContent+='@media(min-width:901px){.pf-tr{grid-template-columns:minmax(140px,1.5fr) repeat(6,minmax(0,1fr)) 116px 112px!important}}';
function pfEnvTxt(f){if(!f)return '';var p=f.split('-');return +p[2]+'/'+(+p[1]);}
function pfEnvBtn(k,uid,x){var l=x&&x.l||{};return '<button class="pf-env'+(l.env?' on':'')+'" title="'+(l.env?'Enviado el '+pfFecha(l.env)+' · tocá para desmarcar':'Marcar que ya le mandaste el resumen')+'" onclick="event.stopPropagation();pfEnv(\''+k+'\',\''+uid+'\')">'+(l.env?'✓ Enviado '+pfEnvTxt(l.env):'Enviar')+'</button>';}
function pfEnv(k,uid){pfMod(function(d){var l=d.meses[k]&&d.meses[k].lin[uid];if(!l)return;if(l.env)delete l.env;else l.env=calISO(new Date());});}
var _pfLineaAbrirENV=pfLineaAbrir;pfLineaAbrir=function(uid){var r=_pfLineaAbrirENV.apply(this,arguments);try{var b=document.getElementById('pfl-envb');var l=pfLoad().meses[pf_mes].lin[uid];if(b)b.textContent=l.env?'✓ Enviado':'✉️ Marcar enviado';}catch(e){}return r;};

// ── PERSONAL · METAS: diseño "Una a la vez" (lista a la izquierda, la meta elegida en grande) ──
var MF_CSS=document.createElement('style');MF_CSS.textContent=''
+'.mf{display:grid;grid-template-columns:300px 1fr;gap:22px;align-items:start}'
+'.mf-l{display:flex;flex-direction:column;gap:10px}'
+'.mf-it{text-align:left;border:2px solid transparent;border-radius:20px;padding:14px 16px;font:inherit;display:flex;flex-direction:column;gap:7px;cursor:pointer;width:100%}'
+'.mf-it.on{border-color:var(--ac)}.mf-it .t{display:flex;justify-content:space-between;gap:8px;font-size:15.5px}.mf-it .t span{font-size:12.5px;opacity:.8}'
+'.mf-bar{height:8px;border-radius:99px;background:#fff;overflow:hidden;display:block}.mf-bar i{display:block;height:100%;border-radius:99px}'
+'.mf-it small{font-size:12px}.mf-venc{color:#A0463E!important}'
+'.mf-log{background:#FBF3EA;border-radius:20px;padding:14px 16px;display:flex;flex-direction:column;gap:6px;color:#5E3F25;font-size:13.5px;line-height:1.5}'
+'.mf-log b{font-size:11px;letter-spacing:.18em;font-weight:500;color:#8A6A52}'
+'.mf-f{border-radius:28px;padding:30px 34px;display:flex;flex-direction:column;gap:20px}'
+'.mf-f .tt{font-size:36px;font-weight:300;letter-spacing:-.01em;border:0;background:transparent;font-family:inherit;color:inherit;width:100%;padding:0;outline:0}'
+'.mf-f .tt:focus{background:rgba(255,255,255,.5);border-radius:10px}'
+'.mf-tags{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12px}.mf-tags select,.mf-tags input{border:0;border-radius:99px;background:rgba(255,255,255,.75);font:inherit;font-size:12.5px;padding:5px 10px;color:inherit}.mf-tags input{width:92px}'
+'.mf-dias{background:#fff;border-radius:20px;padding:12px 18px;display:flex;flex-direction:column;align-items:center;min-width:90px}.mf-dias b{font-size:38px;font-weight:200;line-height:1}.mf-dias span{font-size:12px;opacity:.8}'
+'.mf-big{height:14px;border-radius:99px;background:#fff;overflow:hidden}.mf-big i{display:block;height:100%;border-radius:99px;transition:width .4s}'
+'.mf-next{background:#fff;border-radius:22px;padding:18px 20px;display:flex;align-items:center;gap:14px;box-shadow:0 8px 24px rgba(62,44,34,.06)}'
+'.mf-next .k{font-size:11px;letter-spacing:.18em;font-weight:500;opacity:.8}.mf-next .v{font-size:20px}'
+'.mf-b{border:0;border-radius:99px;padding:11px 20px;font:inherit;font-size:14.5px;cursor:pointer;color:#fff;white-space:nowrap}'
+'.mf-b.sec{background:#fff!important;color:inherit}'
+'.mf-st{display:flex;align-items:center;gap:12px;padding:9px 4px;border-bottom:1px solid rgba(255,255,255,.8)}'
+'.mf-st input[type=checkbox]{width:20px;height:20px;flex-shrink:0;cursor:pointer}'
+'.mf-st input[type=text]{flex:1;border:0;background:transparent;font:inherit;font-size:15px;color:inherit;outline:0;padding:2px 0}'
+'.mf-st.done input[type=text]{text-decoration:line-through;opacity:.6}'
+'.mf-st button{border:0;background:transparent;cursor:pointer;opacity:.35;font-size:14px;color:inherit}.mf-st button:hover{opacity:.8}'
+'.mf-lab{font-size:11px;letter-spacing:.18em;font-weight:500;opacity:.8}'
+'.mf-add{border:0;background:transparent;font:inherit;font-size:14px;cursor:pointer;padding:8px 4px;align-self:flex-start;color:inherit;opacity:.85}'
+'#view-metas .mf input,#view-metas .mf select{box-shadow:none!important;height:auto!important;min-height:0!important}'+'html body:not(.theme-dark) #view-metas .mf-f input.tt:not([type=checkbox]):not([type=radio]):not([type=color]){font-size:36px!important;font-weight:300!important;border:0!important;background:transparent!important;padding:0!important;color:inherit!important;font-family:inherit!important}'+'html body:not(.theme-dark) #view-metas .mf-st input[type=text]:not([type=checkbox]):not([type=radio]):not([type=color]){border:0!important;background:transparent!important;font-size:15px!important;color:inherit!important;padding:2px 0!important}'+'html body:not(.theme-dark) #view-metas .mf-tags select,html body:not(.theme-dark) #view-metas .mf-tags input:not([type=checkbox]):not([type=radio]):not([type=color]){border:0!important;border-radius:99px!important;background:rgba(255,255,255,.8)!important;font-size:12.5px!important;padding:6px 12px!important;color:inherit!important}'+'#view-metas .mf-l .btn-p{background:#3E2C22!important;color:#fff!important}'+'@media(max-width:900px){.mf-f>div:first-child{flex-wrap:wrap}.mf-f>div:first-child>div:first-child{flex:1 1 100%!important}html body:not(.theme-dark) #view-metas .mf-f input.tt:not([type=checkbox]):not([type=radio]):not([type=color]){font-size:28px!important}.mf{grid-template-columns:1fr}.mf-f{padding:22px 20px}.mf-f .tt{font-size:28px}.mf-next{flex-wrap:wrap}}';
document.head.appendChild(MF_CSS);
var MF_COL=[{bg:'#F2EDF9',ac:'#8A6BB5',tx:'#3E2B55'},{bg:'#EAF1F8',ac:'#5F86B0',tx:'#23405E'},{bg:'#FCEDEF',ac:'#C9748B',tx:'#6E2F44'},{bg:'#FBF1E4',ac:'#C08A4E',tx:'#5E3F1E'},{bg:'#EEF3E2',ac:'#89A35A',tx:'#3F5022'}];
var MF_AH={bg:'#EAF3E8',ac:'#7FAF78',tx:'#244421'};
var mfSel=null;
function mfFecha(t){if(!t)return null;var p=String(t).trim().split(/[\/\-.]/);if(p.length<2)return null;var d=+p[0],m=+p[1]-1,y=p[2]?+p[2]:new Date().getFullYear();if(y<100)y+=2000;var f=new Date(y,m,d);return isNaN(f)?null:f;}
function mfDias(m){var f=mfFecha(m.fechaFin);if(!f)return null;var h=new Date();h.setHours(0,0,0,0);return Math.round((f-h)/86400000);}
function mfEsc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
function renderMetasActivas(data){
  var metas=data.metasActivas||[],ah=data.ahorros||[];
  var act=[];metas.forEach(function(m,i){if(!m.cumplida)act.push({k:'m'+i,i:i,m:m});});
  var aha=[];ah.forEach(function(m,i){var cum=!!m.cumplidaManual;aha.push({k:'a'+i,i:i,m:m,cum:cum});});
  var todos=act.concat(aha.filter(function(x){return !x.cum;}));
  if(!todos.some(function(x){return x.k===mfSel;}))mfSel=todos.length?todos[0].k:null;
  var lista=act.map(function(x,n){var c=MF_COL[n%MF_COL.length];var s=x.m.subs||[],d=s.filter(function(z){return z.done;}).length,p=s.length?Math.round(d/s.length*100):0;var dd=mfDias(x.m);x.c=c;
    var sub=dd==null?(s.length?d+' de '+s.length+' pasos':'Sin pasos todavía'):(dd<0?'<span class="mf-venc">Venció el '+mfFecha(x.m.fechaFin).getDate()+'/'+(mfFecha(x.m.fechaFin).getMonth()+1)+'</span>':(dd===0?'Vence hoy':'Faltan '+dd+' días'));
    return '<button class="mf-it'+(x.k===mfSel?' on':'')+'" style="--ac:'+c.ac+';background:'+c.bg+';color:'+c.tx+'" onclick="mfSel=\''+x.k+'\';rMetas()"><span class="t">'+mfEsc(x.m.texto||'Meta sin nombre')+'<span>'+p+'%</span></span><span class="mf-bar"><i style="width:'+p+'%;background:'+c.ac+'"></i></span><small>'+sub+'</small></button>';}).join('');
  lista+=aha.filter(function(x){return !x.cum;}).map(function(x){var prog=metaAhorroProgreso(x.m),p=x.m.monto>0?Math.min(100,Math.round(prog/x.m.monto*100)):0,f=x.m.moneda==='USD'?fmtU:fmt;
    return '<button class="mf-it'+(x.k===mfSel?' on':'')+'" style="--ac:'+MF_AH.ac+';background:'+MF_AH.bg+';color:'+MF_AH.tx+'" onclick="mfSel=\''+x.k+'\';rMetas()"><span class="t">'+mfEsc(x.m.titulo||'Ahorro')+'<span>'+(prog>=x.m.monto?'✓':p+'%')+'</span></span><span class="mf-bar"><i style="width:'+p+'%;background:'+MF_AH.ac+'"></i></span><small>'+f(prog)+' de '+f(x.m.monto)+'</small></button>';}).join('');
  var logr=metas.filter(function(m){return m.cumplida;}).map(function(m){return m.texto;}).concat(aha.filter(function(x){return x.cum;}).map(function(x){return x.m.titulo;}));
  var izq='<div class="mf-l">'+(lista||'<div class="card" style="text-align:center;padding:24px;color:#8E7B6B;font-size:13px">Todavía no tenés metas. Tocá "+ Nueva meta".</div>')
    +'<button class="btn-p" onclick="metaActivaAdd()" style="height:44px;border-radius:99px">+ Nueva meta</button>'
    +(logr.length?'<div class="mf-log"><b>LOGRADAS · '+logr.length+'</b>'+logr.map(function(t){return '✓ '+mfEsc(t);}).join('<br>')+'</div>':'')+'</div>';
  var der='';var sel=todos.filter(function(x){return x.k===mfSel;})[0];
  if(sel&&sel.k[0]==='m'){var m=sel.m,i=sel.i,c=sel.c,s=m.subs||[],d=s.filter(function(z){return z.done;}).length,p=s.length?Math.round(d/s.length*100):0,dd=mfDias(m);
    var nx=-1;s.forEach(function(z,j){if(nx<0&&!z.done)nx=j;});
    var area=META_AREAS[m.cat]||META_AREAS.personal;
    der='<section class="mf-f" style="background:'+c.bg+';color:'+c.tx+'">'
     +'<div style="display:flex;gap:18px;align-items:flex-start"><div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0">'
     +'<div class="mf-tags"><select onchange="metaActivaUpdate('+i+',\'cat\',this.value)">'+Object.entries(META_AREAS).map(function(e){return '<option value="'+e[0]+'"'+((m.cat||'personal')===e[0]?' selected':'')+'>'+e[1].l+'</option>';}).join('')+'</select>'
     +'<select onchange="metaActivaUpdate('+i+',\'prio\',this.value)">'+Object.entries(META_PRIO).map(function(e){return '<option value="'+e[0]+'"'+((m.prio||'media')===e[0]?' selected':'')+'>Prioridad '+e[1].l.toLowerCase()+'</option>';}).join('')+'</select>'
     +'<input placeholder="Desde" value="'+mfEsc(m.fechaInicio)+'" onchange="metaActivaUpdate('+i+',\'fechaInicio\',this.value)"><input id="mf-fin" placeholder="Hasta dd/mm/aaaa" value="'+mfEsc(m.fechaFin)+'" onchange="metaActivaUpdate('+i+',\'fechaFin\',this.value)"></div>'
     +'<input class="tt" value="'+mfEsc(m.texto)+'" placeholder="Escribí tu meta…" onchange="metaActivaUpdate('+i+',\'texto\',this.value)"></div>'
     +(dd==null?'':(dd<0?'<div class="mf-dias" style="color:#A0463E"><span>venció el</span><b style="font-size:26px;padding:4px 0">'+mfFecha(m.fechaFin).getDate()+'/'+(mfFecha(m.fechaFin).getMonth()+1)+'</b><button class="mf-add" style="font-size:12px;padding:2px 0" onclick="var e=document.getElementById(\'mf-fin\');e.focus();e.select()">Poner fecha nueva</button></div>':'<div class="mf-dias"><b>'+dd+'</b><span>'+(dd===1?'día':'días')+'</span></div>'))+'</div>'
     +'<div style="display:flex;flex-direction:column;gap:7px"><div style="display:flex;justify-content:space-between;font-size:14px;opacity:.85"><span>'+d+' de '+s.length+' pasos</span><span>'+p+'%</span></div><div class="mf-big"><i style="width:'+p+'%;background:'+c.ac+'"></i></div></div>'
     +(nx>=0?'<div class="mf-next"><div style="flex:1;display:flex;flex-direction:column;gap:3px;min-width:0"><span class="k">TU PRÓXIMO PASO</span><span class="v">'+mfEsc(s[nx].texto||'Paso sin nombre')+'</span></div><button class="mf-b" style="background:'+c.ac+'" onclick="metaActivaToggleSub('+i+','+nx+')">Lo hice ✓</button></div>'
       :(s.length?'<div class="mf-next"><div style="flex:1"><span class="k">¡HICISTE TODOS LOS PASOS!</span><div class="v">¿La marcás como lograda?</div></div><button class="mf-b" style="background:'+c.ac+'" onclick="metaActivaCumplir('+i+')">✓ Lograda</button></div>':''))
     +'<div style="display:flex;flex-direction:column"><span class="mf-lab" style="padding-bottom:6px">TODOS LOS PASOS</span>'
     +s.map(function(z,j){return '<div class="mf-st'+(z.done?' done':'')+'"><input type="checkbox"'+(z.done?' checked':'')+' style="accent-color:'+c.ac+'" onchange="metaActivaToggleSub('+i+','+j+')" aria-label="Hecho"><input type="text" value="'+mfEsc(z.texto)+'" placeholder="Paso…" onchange="metaActivaUpdateSub('+i+','+j+',this.value)"><button title="Sacar paso" onclick="metaActivaDelSub('+i+','+j+')">✕</button></div>';}).join('')
     +'<button class="mf-add" onclick="metaActivaAddSub('+i+')">+ Agregar paso</button></div>'
     +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="mf-b" style="background:'+c.ac+'" onclick="metaActivaCumplir('+i+')">✓ Marcar lograda</button><button class="mf-b sec" onclick="metaActivaDel('+i+')">Borrar meta</button></div>'
     +'</section>';}
  else if(sel){var m=sel.m,i=sel.i,prog=metaAhorroProgreso(m),p=m.monto>0?Math.min(100,Math.round(prog/m.monto*100)):0,f=m.moneda==='USD'?fmtU:fmt,ok=prog>=m.monto;var MSN=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    der='<section class="mf-f" style="background:'+MF_AH.bg+';color:'+MF_AH.tx+'"><div style="display:flex;flex-direction:column;gap:6px"><span class="mf-lab">AHORRO · '+(MSN[m.mesInicio]||'').toUpperCase()+' A '+(MSN[m.mesFin]||'').toUpperCase()+'</span><div class="tt" style="font-size:36px">'+mfEsc(m.titulo||'Ahorro')+'</div><span style="font-size:14px;opacity:.85">Meta '+f(m.monto)+'</span></div>'
     +'<div style="display:flex;align-items:baseline;gap:10px"><span style="font-size:48px;font-weight:200">'+f(prog)+'</span><span style="font-size:14px;opacity:.85">ahorrados</span></div>'
     +'<div class="mf-big"><i style="width:'+p+'%;background:'+MF_AH.ac+'"></i></div>'
     +(ok?'<div class="mf-next"><div style="flex:1"><span class="k">¡LLEGASTE!</span><div class="v">Pasaste la meta por '+f(prog-m.monto)+'</div></div><button class="mf-b" style="background:#2C5029" onclick="metaAhorroToggle('+i+')">✓ Marcar lograda</button></div>'
        :'<div class="mf-next"><div style="flex:1"><span class="k">TE FALTA</span><div class="v">'+f(m.monto-prog)+'</div></div></div>')
     +'<p style="margin:0;font-size:13px;opacity:.8">El avance se calcula solo con lo que cargás en Finanzas. Para cambiar el monto o los meses, andá a la pestaña 💰 Ahorro.</p></section>';}
  return '<div class="mf">'+izq+(der||'<div></div>')+'</div>';
}
var _metaActivaAddMF=metaActivaAdd;metaActivaAdd=function(){var r=_metaActivaAddMF.apply(this,arguments);try{var d=metasLoad();var n=(d.metasActivas||[]).length;if(n){mfSel='m'+(n-1);rMetas();}}catch(e){}return r;};
