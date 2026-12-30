
const SB_URL='https://syupcxljrwfbmdgpnzjx.supabase.co';
const SB_KEY='sb_publishable_qMHY4nMt7kwQIoVIIMO0pA_N5m5pMeN';
const SB_H={'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json'};

const SB_SYNC_KEYS=['hub_fin','hub_gym_rutinas','hub_gym_log','hub_gym_weights',
  'hub_hab_list','hub_hab_log','hub_grat','hub_medidas','hub_nut','hub_turnos',
  'hub_metas','hub_plataformas','hub_cuotas','hub_gym_rutinas_version','hub_custom_cats','hub_custom_mps','hub_eventos','hub_notas','hub_gcal','hub_trk_cfg','hub_areas','hub_tareas','hub_pasos','hub_obj','hub_peso','hub_pf','hub_limits','hub_plan_inicio','hub_cierre','hub_logros','hub_fijos_cfg','hub_links','hub_fin_plan'];

// Marca cuándo se modificó por última vez cada área de datos — la base de la
// sincronización "gana el más nuevo" entre dispositivos (compu/celu).
// La fecha siempre avanza respecto de la versión que se tenía, aunque el reloj del dispositivo atrase.
// auto=true: cambio que hizo la app sola (no Euge). Avanza lo mínimo, así nunca le gana
// a algo que se cargó de verdad en otro dispositivo.
function markUpdated(key,auto){
  try{
    const meta=JSON.parse(localStorage.getItem('hub_meta')||'{}');
    const antes=Number(meta[key])||0;
    meta[key]=auto?antes+1:Math.max(Date.now(),antes+1);
    localStorage.setItem('hub_meta',JSON.stringify(meta));
  }catch(e){}
}

// Trae los datos de Supabase. Para cada área, si la nube tiene una versión más
// nueva que la local (o el dispositivo no tiene esa área todavía), la trae.
// Si lo local es igual o más nuevo, lo deja intacto (se subirá con el próximo push).
// Parque Futura se comparte y se junta aparte (js/parque-juntar.js): con eso andando, la copia de esta fila no pisa.
function sbPfAparte(){return !!localStorage.getItem('hub_pf_base')&&localStorage.getItem('hub_pf')!==null;}
let sbPulledOnce=false;
let lastSyncError='';
// cancelarSi: función opcional; si da true cuando llega la respuesta, no se aplica nada.
async function sbPull(cancelarSi){
  try{
    const r=await fetch(SB_URL+'/rest/v1/hub_data?id=eq.euge_2026&select=data',{headers:SB_H});
    if(!r.ok){lastSyncError='Pull HTTP '+r.status+': '+(await r.text()).slice(0,200);return false;}
    const d=await r.json();
    if(!d||!d[0]){lastSyncError='Pull: respuesta vacía de la nube';return false;}
    if(cancelarSi&&cancelarSi())return false;
    const cloud=d[0].data;
    const cloudMeta=cloud.hub_meta?JSON.parse(cloud.hub_meta):{};
    const localMeta=JSON.parse(localStorage.getItem('hub_meta')||'{}');
    let metaChanged=false;
    SB_SYNC_KEYS.forEach(k=>{
      if(!(k in cloud))return;
      if(k==='hub_pf'&&sbPfAparte())return;
      const cloudTime=cloudMeta[k]||0;
      const localTime=localMeta[k]||0;
      const existsLocally=localStorage.getItem(k)!==null;
      if(!existsLocally||cloudTime>localTime){
        const v=cloud[k];
        localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));
        if(k==='hub_pf')localStorage.removeItem('hub_pf_base');
        localMeta[k]=cloudTime;
        metaChanged=true;
      }
    });
    if(metaChanged)localStorage.setItem('hub_meta',JSON.stringify(localMeta));
    sbPulledOnce=true;
    lastSyncError='';
    return true;
  }catch(e){lastSyncError='Pull: '+(e&&e.message||e);return false;}
}

// Sube los cambios de este dispositivo. Clave por clave gana la versión más nueva: si la nube
// tiene algo más nuevo no se pisa, y al terminar se trae a este dispositivo.
// forzar=true (solo modo recuperación): este dispositivo gana en todo.
async function sbPush(forzar){
  // Nunca empujar antes de haber sincronizado con la nube al menos una vez en esta
  // sesión. Si el pull inicial falló (ej. un bache de red al abrir la app), se reintenta acá
  // mismo en vez de bloquear el resto de la sesión en silencio.
  if(!sbPulledOnce){
    const ok=await sbPull();
    if(!ok){
      if(typeof showToast==='function')showToast('Sin conexión por ahora. Tus cambios quedan guardados acá y se suben solos.');
      return;
    }
  }
  const avisar=()=>{if(typeof showToast==='function')showToast('⚠️ No se pudo sincronizar ('+lastSyncError+'). Tus cambios quedaron guardados en este dispositivo.');};
  try{
    let versionAnterior=null;
    for(let intento=0;intento<4;intento++){
      const r0=await fetch(SB_URL+'/rest/v1/hub_data?id=eq.euge_2026&select=data,updated_at',{headers:SB_H,cache:'no-store'});
      if(!r0.ok){lastSyncError='Push (lectura previa) HTTP '+r0.status;avisar();return;}
      const d0=await r0.json();
      if(!d0||!d0[0]){lastSyncError='Push: respuesta vacía de la nube';avisar();return;}
      const version=d0[0].updated_at||'';
      const {data,cambio,nubeNueva}=sbCombinar(d0[0].data||{},forzar);
      if(cambio){
        // Solo escribe si nadie guardó entre la lectura y este momento. Si alguien guardó,
        // vuelve a leer y combina de nuevo.
        const cuidar=version&&version!==versionAnterior;
        const r=await fetch(SB_URL+'/rest/v1/hub_data?id=eq.euge_2026&select=id'+(cuidar?'&updated_at=eq.'+encodeURIComponent(version):''),{
          method:'PATCH',
          headers:{...SB_H,'Prefer':'return=representation'},
          body:JSON.stringify({data,updated_at:new Date().toISOString()})
        });
        if(!r.ok){lastSyncError='Push HTTP '+r.status+': '+(await r.text()).slice(0,200);avisar();return;}
        const filas=await r.json().catch(()=>null);
        if(Array.isArray(filas)&&!filas.length){
          if(!cuidar){lastSyncError='Push: la nube no aceptó el cambio';avisar();return;}
          versionAnterior=version;continue;
        }
      }
      lastSyncError='';
      if(nubeNueva)sbTraerCuandoSePueda();
      return;
    }
    lastSyncError='Push: la nube estaba ocupada';avisar();
    sbSchedulePush();
  }catch(e){
    lastSyncError='Push: '+(e&&e.message||e);
    if(typeof showToast==='function')showToast('⚠️ Sin conexión ('+lastSyncError+') — tus cambios quedaron guardados en este dispositivo.');
  }
}

// Combina la nube con este dispositivo. Lo que este dispositivo no tiene queda tal cual está
// en la nube: uno recién instalado o vacío nunca puede borrar nada.
function sbCombinar(cloud,forzar){
  const leer=t=>{try{return JSON.parse(t||'{}')||{};}catch(e){return {};}};
  const nube=leer(cloud.hub_meta),local=leer(localStorage.getItem('hub_meta'));
  const data={...cloud},meta={...nube};
  let cambio=false,nubeNueva=false;
  SB_SYNC_KEYS.forEach(k=>{
    const v=localStorage.getItem(k);
    if(v===null)return;
    const tn=Number(nube[k])||0,tl=Number(local[k])||0;
    if(!forzar&&k in cloud&&tn>tl){if(k!=='hub_pf'||!sbPfAparte())nubeNueva=true;return;}
    if(cloud[k]!==v){data[k]=v;cambio=true;}
    const t=forzar?Math.max(tl,tn+1):tl;
    if(t>tn){meta[k]=t;cambio=true;}
  });
  data.hub_meta=JSON.stringify(meta);
  return {data,cambio,nubeNueva};
}

let sbTimer=null;
function sbSchedulePush(){clearTimeout(sbTimer);sbTimer=setTimeout(sbPush,2000);}

// Al volver a primer plano (ej: se cambia de app en el celu y se vuelve), traer
// cambios de otros dispositivos y re-renderizar con lo más nuevo.
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible')sbPull().then(hubReleer);
});

// Vuelve a leer lo guardado y redibuja la pantalla.
function hubReleer(){
  GYM_RUTINAS=gLoad('rutinas',DEF_RUTINAS);
  GYM_LOG=gLoad('log',{});
  GYM_WEIGHTS=gLoad('weights',{});
  HAB_LIST=hLoad('list',DEF_HABITS);
  HAB_LOG=hLoad('log',{});
  GRAT_LOG=gratLoad();
  finLoad();
  renderAll();
}

// Trae lo más nuevo de la nube sin interrumpir: si Euge está escribiendo o tiene una
// ventana abierta, espera a que termine.
let sbTraerTimer=null,hubUltimoToque=0;
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{hubUltimoToque=Date.now();},true));
function hubOcupado(){
  if(document.querySelector('.nv-modal.on,.pl-capa.on,.cs-ov.on,.modal-overlay.on,.pdf-overlay.on'))return true;
  const a=document.activeElement;
  if(!a||!(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||/^(checkbox|radio|button)$/.test(a.type))return false;
  return !!(a.value||a.textContent)||Date.now()-hubUltimoToque<20000;
}
function sbTraerCuandoSePueda(){
  clearTimeout(sbTraerTimer);
  if(hubOcupado()){sbTraerTimer=setTimeout(sbTraerCuandoSePueda,3000);return;}
  sbPull(hubOcupado).then(ok=>{
    if(!ok){sbTraerTimer=setTimeout(sbTraerCuandoSePueda,30000);return;}
    const y=window.scrollY;hubReleer();window.scrollTo(0,y);
  });
}
