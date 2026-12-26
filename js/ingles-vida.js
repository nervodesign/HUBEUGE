// ═══ ENGLISH ACADEMY · sonidos, festejos y movimiento ═══
// Todo se genera en el momento: no hay archivos de audio ni servicios externos. Se apaga con el botón de sonido.
var en_ac=null;
var EN_SON={toque:[[620,0,.05,.12]],bien:[[660,0,.09,.3],[880,.08,.16,.3]],casi:[[330,0,.12,.2],[294,.11,.18,.2]],par:[[740,0,.08,.25],[988,.07,.14,.25]],paso:[[520,0,.06,.15],[660,.05,.08,.15]],
  fin:[[523,0,.12,.3],[659,.11,.12,.3],[784,.22,.12,.3],[1047,.33,.4,.34]],logro:[[587,0,.1,.3],[740,.09,.1,.3],[880,.18,.1,.3],[1175,.27,.5,.34],[1480,.36,.5,.18]]};
function enMudo(){return enL().cfg.son===0;}
// 'playback' permite que suene con el iPhone en silencio. Mientras se graba, el micrófono necesita su propio modo.
function enSesion(m){try{if(navigator.audioSession)navigator.audioSession.type=m||'playback';}catch(e){}}
function enDespertar(){if(enGr)return;enSesion();try{if(!en_ac||en_ac.state==='closed')en_ac=new (window.AudioContext||window.webkitAudioContext)();if(en_ac.state!=='running')en_ac.resume().catch(function(){});}catch(e){}}
function enSon(k,sube){if(enMudo()||enGr)return;try{enDespertar();var n=en_ac.currentTime+.01,f=Math.pow(2,Math.min(7,sube||0)/12);
  EN_SON[k].forEach(function(s){var o=en_ac.createOscillator(),g=en_ac.createGain(),a=n+s[1];o.type='triangle';o.frequency.value=s[0]*f;g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(Math.min(.9,s[3]*2),a+.012);g.gain.exponentialRampToValueAtTime(.0001,a+s[2]+.08);o.connect(g);g.connect(en_ac.destination);o.start(a);o.stop(a+s[2]+.1);});}catch(e){}}
function enSonBtn(){return '<button class="pl-x en-sonb" aria-label="Sonidos" aria-pressed="'+!enMudo()+'" onclick="enSonar(this)">'+plIc(enMudo()?'mudo':'son',20)+'</button>';}
function enSonar(b){var g=enL().cfg;g.son=enMudo()?1:0;enGuardar();enSon('fin');b.outerHTML=enSonBtn();showToast(enMudo()?'Sonidos apagados':'Sonidos prendidos. ¿No escuchás? Subí el volumen y sacá el silencio');}
function enQuieto(){return matchMedia('(prefers-reduced-motion:reduce)').matches;}
// Festejo: papelitos cortos en los colores de la app.
function enFiesta(n){if(enQuieto())return;var d=document.createElement('div');d.className='en-fiesta';d.setAttribute('aria-hidden','true');var co=['#B53389','#CC8799','#77957B','#F3DDE3'];
  for(var i=0;i<(n||36);i++){var a=Math.random()*6.28,r=90+Math.random()*190;d.innerHTML+='<i style="background:'+co[i%4]+';--x:'+Math.round(Math.cos(a)*r)+'px;--y:'+Math.round(Math.sin(a)*r-70)+'px;--g:'+Math.round(Math.random()*540-270)+'deg;animation-delay:'+(Math.random()*.12).toFixed(2)+'s'+(i%3?'':';border-radius:50%')+'"></i>';}
  document.body.appendChild(d);setTimeout(function(){d.remove();},1700);}
// Los números suben solos al terminar.
function enContar(){document.querySelectorAll('.en-sube').forEach(function(e){var f=+e.dataset.n,t0=null;if(enQuieto()||!f){e.textContent=f;return;}(function p(t){if(!e.isConnected)return;if(t0==null)t0=t;var q=Math.min(1,(t-t0)/800);e.textContent=Math.round(f*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(p);})(performance.now());});}
// Niveles: cada uno pide un poco más que el anterior (100, 300, 600, 1000… puntos).
function enNivel(x){var n=1;while(x>=50*n*(n+1))n++;return {n:n,de:50*n*(n-1),a:50*n*(n+1)};}
function enSaludo(){var h=new Date().getHours();return h<5?'Good night':h<12?'Good morning':h<19?'Good afternoon':'Good evening';}
function enAnimo(ok){var a=ok?['¡Eso!','¡Muy bien!','Perfecto','¡Así se hace!','¡Exacto!']:['Casi','Buen intento','Estuviste cerca','Vamos a verlo'];return a[(enX.i*7+enX.lista.length)%a.length];}
