// Modo oscuro. No tiene colores propios: lee todos los estilos de la app y arma la versión de noche de cada color.
// Lo claro pasa a ciruela muy oscuro, la letra oscura pasa a clara, y el ciruela, el fucsia y las fotos quedan igual.
// Gastos casa no cambia. Los colores nuevos que se sumen a la app se convierten solos.
(function(){
var RA=document.documentElement,hoja=null,mem={f:{},t:{},l:{}},vuelta={f:{},t:{},l:{}},prep=0;
function lin(c){c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);}
function gam(c){return Math.round(255*Math.min(1,Math.max(0,c<=.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055)));}
function aLch(r,g,b){r=lin(r);g=lin(g);b=lin(b);var l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),
  A=1.9779984951*l-2.4285922050*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.8086757660*s;return [.2104542553*l+.7936177850*m-.0040720468*s,Math.hypot(A,B),Math.atan2(B,A)];}
function aRgb(L,C,h){var A=C*Math.cos(h),B=C*Math.sin(h),l=Math.pow(L+.3963377774*A+.2158037573*B,3),m=Math.pow(L-.1055613458*A-.0638541728*B,3),s=Math.pow(L-.0894841775*A-1.2914855480*B,3);
  return [gam(4.0767416621*l-3.3077115913*m+.2309699292*s),gam(-1.2684380046*l+2.6097574011*m-.3413193965*s),gam(-.0041960863*l-.7034186147*m+1.7076147010*s)];}
function leer(c){var m;if(c.charAt(0)==='#'){c=c.slice(1);if(c.length<5)c=c.replace(/./g,'$&$&');return [0,2,4].map(function(i){return parseInt(c.substr(i,2),16);}).concat(c.length>6?parseInt(c.substr(6,2),16)/255:1);}
  if(/^white$/i.test(c))return [255,255,255,1];if(/^black$/i.test(c))return [0,0,0,1];
  m=c.match(/[\d.]+%?/g);if(!m||m.length<3)return null;return [+m[0],+m[1],+m[2],m[3]==null?1:/%/.test(m[3])?parseFloat(m[3])/100:+m[3]];}
// k: f = fondo, t = letra o ícono, l = línea
function noche(c,k){if(mem[k][c])return mem[k][c];var v=leer(c),o=c;
  if(v&&!v.some(isNaN)){var x=aLch(v[0],v[1],v[2]),L=x[0],C=x[1],h=x[2],n=null,PH=-.17; // PH: el tono ciruela
    if(k==='t'){if(L<.72){n=L<.35?.93:L<.6?.93-(L-.35)*.62:.78;if(C>.09)C=Math.min(C,.15);else{C=Math.min(C,.02);}}}
    else if(k==='f'){if(L>.68&&!(v[3]<.5&&L>.97)){n=L>.985?.185:L>.9?.185+(.985-L)*1.15:.283+(.9-L)*.45;if(C>.012&&(h<-.8||h>1.9)){n=Math.max(n,.3);C=Math.min(.065,C*2.4);}else if(C<.03&&L>.93||C<.012){C=.028;h=PH;}else C=Math.min(.075,C*1.3);}
      else if(L<.55&&C>.05&&(h<-.8||h>.2))n=.6;} // marcas de color oscuras: un poco más claras
    else if(L>.72){n=.31+(1-L)*.5;if(C<.05){C=.03;h=PH;}else C=Math.min(.09,C);}
    if(n!=null){var r=aRgb(n,C,h);o=v[3]<1?'rgba('+r.join(',')+','+v[3]+')':'rgb('+r.join(',')+')';vuelta[k][o.replace(/\s/g,'')]=c;}}
  return mem[k][c]=o;}
var COL=/#[0-9a-f]{3,8}\b|rgba?\([^()]*\)|\bwhite\b|\bblack\b/gi;
function tipo(p){return /^(color|fill|stroke|caret-color|-webkit-text-fill-color|text-decoration|text-decoration-color)$/.test(p)?'t':/^background/.test(p)?'f':/^(border|outline|column-rule)/.test(p)&&!/radius|spacing|collapse|width|style|image/.test(p)?'l':p==='box-shadow'?'s':'';}
function trozos(s){var o=[],n=0,q='',a=0;for(var i=0;i<s.length;i++){var c=s[i];if(q){if(c===q)q='';}else if(c==='"'||c==="'")q=c;else if(c==='(')n++;else if(c===')')n--;else if(c===';'&&!n){o.push(s.slice(a,i));a=i+1;}}o.push(s.slice(a));return o;}
function valor(v,k){var urls=[];v=v.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/g,function(u){urls.push(u);return '@U'+(urls.length-1)+'@';});
  if(prep)v=v.replace(/var\((--[\w-]+)/g,'var($1--'+k);
  return v.replace(COL,function(c){return noche(c,k);}).replace(/@U(\d+)@/g,function(_,i){return urls[i];});}
function reglas(tx){var o='';trozos(tx).forEach(function(d){var i=d.indexOf(':');if(i<0)return;var p=d.slice(0,i).trim().toLowerCase(),v=d.slice(i+1).trim(),k;
  if(p.indexOf('--')===0){if(/^--(tw|osc)/.test(p))return;['f','t','l'].forEach(function(z){o+=p+'--'+z+':'+valor(v,z)+';';});return;}
  k=tipo(p);if(!k)return;if(k==='s'){if(/inset/.test(v)||/(^|\s)0(px)?\s+0(px)?\s+0(px)?\s+\d/.test(v))k='l';else if(/-?[\d.]+(px)?\s+-?[\d.]+(px)?\s+0(px)?(\s|$|,)/.test(v))k='f';else return;}
  // de los bordes solo se cambia el color, nunca el ancho
  if(/^(border|outline)(-(top|right|bottom|left))?$/.test(p)){var im=/!important/.test(v)?'!important':'';v=v.replace('!important','').replace(/(^|\s)(-?[\d.]+(px|em|rem)?|thin|medium|thick|none|hidden|solid|dashed|dotted|double|initial|currentcolor)(?=\s|$)/gi,' ').trim();if(!v)return;p+='-color';v+=im;}
  if(/^(border|outline).*-color$/.test(p)&&/^(initial|currentcolor)/i.test(v))return;
  o+=p+':'+valor(v,k)+';';});return o;}
function parte(s){var o=[],n=0,a=0;for(var i=0;i<s.length;i++){var c=s[i];if(c==='('||c==='[')n++;else if(c===')'||c===']')n--;else if(c===','&&!n){o.push(s.slice(a,i));a=i+1;}}o.push(s.slice(a));return o;}
function sel(s){return parte(s).map(function(x){x=x.trim();return /^html(?![\w-])/.test(x)?x.replace(/^html/,'html.osc'):/^:root/.test(x)?x.replace(/^:root/,':root.osc'):'.osc '+x;}).join(',');}
function recorre(l){var o='';for(var i=0;i<l.length;i++){var r=l[i];if(r.type===1){var t=r.selectorText;if(/hub-login|\.ef(d|-|\{|,|$)/.test(t))continue; // la entrada y el edificio amarillo quedan igual de noche
    var b=reglas(r.style.cssText);if(b)o+=sel(t)+'{'+b+'}';}
  else if(r.type===4||r.type===12){var d=recorre(r.cssRules);if(d)o+=(r.type===4?'@media ':'@supports ')+r.conditionText+'{'+d+'}';}}return o;}
function armar(){var o='';prep=1;[].forEach.call(document.styleSheets,function(s){if(s.ownerNode===hoja||(s.media.mediaText&&!matchMedia(s.media.mediaText).matches&&s.media.mediaText!=='print'))return;try{o+=recorre(s.cssRules);}catch(e){}});prep=0;
  if(!hoja){hoja=document.createElement('style');hoja.id='hoja-oscura';}hoja.textContent=o+'html.osc{color-scheme:dark}';document.head.appendChild(hoja);}
// Colores escritos directo en cada elemento. Lo que se escribe a mano (notas) y Gastos casa no se tocan.
function fuera(e){return e.closest('[contenteditable],#view-casa,#hub-login,.cm,#cs-m');}
function uno(e,atras){if(!e.getAttribute||fuera(e))return;var s=e.getAttribute('style');
  if(s&&/#|rgb|white|black|var\(/.test(s)){var n=trozos(s).map(function(d){var i=d.indexOf(':');if(i<0)return d;var p=d.slice(0,i).trim().toLowerCase(),v=d.slice(i+1),k=tipo(p);
      if(p.indexOf('--')===0){if(/--[ftl]$/.test(p))return atras?'':d;if(atras||!COL.test(v)){COL.lastIndex=0;return d;}COL.lastIndex=0;return d+['f','t','l'].map(function(z){return ';'+p+'--'+z+':'+valor(v,z);}).join('');}
      if(!k||k==='s')return d;
      if(atras)return d.slice(0,i+1)+v.replace(/var\((--[\w-]+)--[ftl]\b/g,'var($1').replace(COL,function(c){return vuelta[k][c.replace(/\s/g,'')]||c;});
      return d.slice(0,i+1)+valor(v.replace(/var\((--[\w-]+?)(?:--[ftl])?(?=[,)])/g,'var($1--'+k),k);}).filter(Boolean).join(';');
    if(n!==s&&!(!atras&&n.split(';').filter(function(x,i,a){return a.indexOf(x)===i;}).join(';')===s))e.setAttribute('style',n.split(';').filter(function(x,i,a){return !/^\s*--/.test(x)||a.lastIndexOf(x)===i;}).join(';'));}
  ['fill','stroke'].forEach(function(a){var v=e.getAttribute(a);if(!v||!/^(#|rgb|white|black)/i.test(v)||e.closest('.oso,[data-color]'))return;var L=leer(v);if(!L)return;L=aLch(L[0],L[1],L[2]);var k=L[0]>.9?'l':'t',r=atras?vuelta.t[v.replace(/\s/g,'')]||vuelta.l[v.replace(/\s/g,'')]:(L[1]<.06?noche(v,k):v);if(r&&r!==v)e.setAttribute(a,r);});}
var SE='[style],[fill],[stroke]';
function todo(n,atras){if(n.nodeType!==1)return;if(n.matches(SE))uno(n,atras);n.querySelectorAll(SE).forEach(function(e){uno(e,atras);});}
var ob=new MutationObserver(function(l){var css=0;l.forEach(function(m){if(m.type==='attributes')uno(m.target);else m.addedNodes.forEach(function(n){if(n!==hoja&&n.nodeName==='STYLE')css=1;todo(n);});});if(css)armar();});
var activo=false;
function seccion(){RA.classList.toggle('osc',activo&&!document.body.classList.contains('s-casa'));}
new MutationObserver(seccion).observe(document.body,{attributes:true,attributeFilter:['class']});
window.hubOscuro=function(si){if(si===undefined)return RA.classList.contains('osc');si=!!si;if(si===activo){seccion();return;}activo=si;
  if(si){armar();todo(document.body);ob.observe(RA,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});}
  else{ob.disconnect();todo(document.body,true);if(hoja)hoja.remove();}
  seccion();};
window.hubOscuroColor=function(c,k){return activo?noche(c,k||'t'):c;};
hubOscuro(localStorage.getItem('hub_theme')==='dark');
})();
