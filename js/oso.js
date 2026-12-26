// ═══ El osito de la agenda: juega a las escondidas ═══
// Dibujo propio en SVG, sin archivos ni servicios externos. El movimiento está en css/14-oso.css.
function v7Oso(cl){
  var brazo=function(k,d,x){return '<g class="os-'+k+'"><path d="'+d+'" stroke="#8A5A31" stroke-width="40"/><path d="'+d+'" stroke="#B27A45" stroke-width="36.500"/><circle cx="'+x+'" cy="146" r="19" fill="#9A6638"/></g>';};
  return '<svg class="oso '+(cl||'')+'" viewBox="0 0 240 230" aria-hidden="true" focusable="false"><g class="os-cu">'+
    // cuerpo
    '<path fill="#9A6638" d="M120 112c-40 0-54 36-54 68 0 30 21 48 54 48s54-18 54-48c0-32-14-68-54-68z"/><ellipse cx="120" cy="184" rx="33" ry="36" fill="#B98350"/>'+
    '<g fill="none" stroke="#A06C3C" stroke-width="2.500" stroke-linecap="round"><path d="M108 176l3 5M130 170l3 5M118 196l3 5M136 194l3 5M103 199l3 4"/></g>'+
    // cabeza
    '<g class="os-ca"><circle cx="70" cy="42" r="23" fill="#A8713F"/><circle cx="170" cy="42" r="23" fill="#A8713F"/><circle cx="71" cy="44" r="12.500" fill="#D7A97B"/><circle cx="169" cy="44" r="12.500" fill="#D7A97B"/>'+
      '<path fill="#BD8650" d="M120 22c-40 0-62 25-62 55 0 33 27 53 62 53s62-20 62-53c0-30-22-55-62-55z"/>'+
      '<g fill="none" stroke="#A8713F" stroke-width="2.500" stroke-linecap="round"><path d="M112 34l2 6M122 31l1 6M132 35l-1 6M86 46l3 5M152 46l-3 5"/></g>'+
      '<ellipse cx="79" cy="98" rx="10" ry="6.500" fill="#D98C8F" opacity=".5"/><ellipse cx="161" cy="98" rx="10" ry="6.500" fill="#D98C8F" opacity=".5"/>'+
      '<g class="os-oj"><ellipse cx="96" cy="77" rx="6.500" ry="8" fill="#2A1715"/><ellipse cx="144" cy="77" rx="6.500" ry="8" fill="#2A1715"/><circle cx="98.500" cy="74" r="2.300" fill="#fff"/><circle cx="146.500" cy="74" r="2.300" fill="#fff"/></g>'+
      '<ellipse cx="120" cy="101" rx="26" ry="20" fill="#DDB286"/><path fill="#2A1715" d="M110 91c0-5 20-5 20 0 0 6-6 10-10 10s-10-4-10-10z"/><path fill="none" stroke="#2A1715" stroke-width="2.600" stroke-linecap="round" d="M120 101v5M109 107c2 6 9 6 11 0 2 6 9 6 11 0"/></g>'+
    // moño
    '<g class="os-mo"><path fill="#7D6B6A" d="M116 136c-8 14-16 27-18 44l11-4 7 9c1-17 4-33 8-47z"/><path fill="#8E7C7A" d="M123 136c8 12 17 25 20 41l-10-3-7 8c-1-16-4-31-8-44z"/><path fill="#94817F" d="M118 133c-14-13-30-14-32-7-2 8 2 18 8 19 8 1 17-4 24-12zM122 133c14-13 30-14 32-7 2 8-2 18-8 19-8 1-17-4-24-12z"/><rect x="112" y="125" width="16" height="16" rx="6" fill="#6E5D5C"/></g>'+
    // patas
    '<g class="os-pi"><ellipse cx="58" cy="202" rx="30" ry="27" fill="#A8713F" transform="rotate(-14 58 202)"/><ellipse cx="55" cy="204" rx="19.500" ry="18.500" fill="#DDB286" transform="rotate(-14 55 204)"/></g><g class="os-pd"><ellipse cx="182" cy="202" rx="30" ry="27" fill="#A8713F" transform="rotate(14 182 202)"/><ellipse cx="185" cy="204" rx="19.500" ry="18.500" fill="#DDB286" transform="rotate(14 185 204)"/></g>'+
    // brazos: arrancan tapando los ojos
    '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+brazo('bi','M84 142C64 130 62 104 93 79',88)+brazo('bd','M156 142c20-12 22-38-9-63',152)+'</g>'+
  '</g></svg>';}
