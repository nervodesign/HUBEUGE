// ═══ La chica de la agenda: ilustración propia que respira, pestañea y saluda ═══
// Dibujo hecho a mano en SVG (sin archivos ni servicios externos). El movimiento está en css/14-chica.css.
function v7Chica(cl){return '<svg class="chica '+(cl||'')+'" viewBox="0 0 240 230" aria-hidden="true" focusable="false">'+
  '<g class="ch-cu">'+
    // pelo de atrás
    '<path class="ch-pb" fill="#3B1C22" d="M120 26c-39 0-60 27-60 63 0 27-3 45-14 66-6 12 1 26 14 30 21 6 40 0 60 0s41 6 61 0c13-4 19-18 13-30-11-21-14-39-14-66 0-36-21-63-60-63z"/>'+
    // cuerpo
    '<path fill="#E9B79C" d="M106 126h28v28c0 9-28 9-28 0z"/><path fill="#D99F84" d="M106 134c8 9 20 9 28 0v7c-8 8-20 8-28 0z"/>'+
    '<path fill="#B53389" d="M105 147c-26 5-45 15-51 40-3 13-5 28-5 43h142c0-15-2-30-5-43-6-25-25-35-51-40-6 9-24 9-30 0z"/>'+
    '<path fill="none" stroke="#D77DB8" stroke-width="4" stroke-linecap="round" d="M103 149c5 14 29 14 34 0"/>'+
    // agenda abrazada
    '<g class="ch-ag"><rect x="92" y="180" width="62" height="60" rx="6" fill="#3A0D2A"/><rect x="98" y="180" width="5" height="60" fill="#54193F"/><rect x="114" y="194" width="30" height="16" rx="3" fill="#F0D9E4"/><path d="M119 200h20M119 205h12" stroke="#B53389" stroke-width="2" stroke-linecap="round"/></g>'+
    '<path fill="#9E2A77" d="M186 184c8 16 9 32 4 48h-34c4-7 5-14 3-22-8 3-17 5-26 5-9 0-12-13-3-16 15-4 30-9 41-22 6-7 12-1 15 7z"/><path fill="#E9B79C" d="M134 199c-8-3-17-2-23 2-5 4-2 8 3 8-3 3 0 7 5 6 5 1 11 1 16-1z"/>'+
    // brazo que saluda
    '<g class="ch-br"><path fill="none" stroke="#B53389" stroke-width="27" stroke-linecap="round" d="M68 184c-14 4-26 4-33-4"/><g class="ch-ma"><path fill="none" stroke="#B53389" stroke-width="25" stroke-linecap="round" d="M35 180c-3-14-4-26-3-38"/><path fill="none" stroke="#D77DB8" stroke-width="5" stroke-linecap="round" d="M21 137c7-3 15-3 22 0"/>'+
      '<path fill="#E9B79C" d="M23 134c-3-9-5-17-4-24 1-4 6-4 7 0l1 8-1-18c0-5 7-5 8 0l1 16 2-17c1-5 8-4 7 1l-1 17 4-10c2-4 8-2 7 3-2 9-5 17-10 24-5 3-15 3-21 0z"/></g></g>'+
    // cabeza
    '<g class="ch-ca"><path fill="#F2C6AC" d="M81 83c0-28 16-42 39-42s39 14 39 42c0 29-17 52-39 52S81 112 81 83z"/>'+
      '<ellipse cx="80" cy="90" rx="6" ry="9" fill="#F2C6AC"/><ellipse cx="160" cy="90" rx="6" ry="9" fill="#F2C6AC"/><circle cx="79" cy="101" r="3" fill="#CC8799"/><circle cx="161" cy="101" r="3" fill="#CC8799"/>'+
      '<ellipse cx="96" cy="105" rx="8" ry="5" fill="#E59FA6" opacity=".55"/><ellipse cx="144" cy="105" rx="8" ry="5" fill="#E59FA6" opacity=".55"/>'+
      '<g class="ch-oj"><ellipse cx="104" cy="91" rx="4.200" ry="5.500" fill="#3B1C22"/><ellipse cx="136" cy="91" rx="4.200" ry="5.500" fill="#3B1C22"/><circle cx="105.600" cy="89" r="1.400" fill="#fff"/><circle cx="137.600" cy="89" r="1.400" fill="#fff"/></g>'+
      '<path fill="none" stroke="#3B1C22" stroke-width="2.400" stroke-linecap="round" d="M97 79c4-3 9-3 13-1M130 78c4-2 9-2 13 1M97.500 87.500l-3-2M142.500 87.500l3-2"/><path fill="none" stroke="#D08E78" stroke-width="2.400" stroke-linecap="round" d="M119 98c-1 3 0 5 3 5"/>'+
      '<path fill="#A3344F" d="M109 111c7 3 15 3 22 0-1 9-6 13-11 13s-10-4-11-13z"/><path fill="#fff" d="M111.500 112.200c6 2 11 2 17 0-.4 2-1 3-1.600 4-4 1.300-9.800 1.300-13.800 0-.6-1-1.200-2-1.600-4z"/>'+
      // flequillo
      '<path fill="#4A242B" d="M120 22c-34 0-52 22-50 60 1 9 4 15 8 18 1-20 7-33 21-42 9 7 24 10 40 6 13 8 21 20 23 36 4-3 7-9 8-18 2-38-16-60-50-60z"/><path fill="none" stroke="#6B3A41" stroke-width="3" stroke-linecap="round" d="M88 50c7-9 17-14 29-15"/>'+
    '</g></g></svg>';}
