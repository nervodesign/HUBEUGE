// Pide el libro a Mi agenda (js/ingles-libro.js) y recién ahí arranca el motor. Abierto suelto, vuelve a la app.
(function(){var p=null;try{p=window.parent!==window&&window.parent.lbDatos;}catch(e){}if(!p){location.replace('./');return;}
  p().then(function(d){window.LIBRO=d;var s=document.createElement('script');s.src=document.getElementById('motor').href;s.onerror=function(){d.falla();};document.body.appendChild(s);});})();
