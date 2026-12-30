// Pone en index.html, casa.html, parque.html y libro.html la versión (?v=...) de cada archivo CSS y JS según su contenido.
// Correr SIEMPRE antes de subir un cambio: así los dispositivos nunca mezclan partes viejas y nuevas.
// Uso: node herramientas/versiones.mjs            actualiza
//      node herramientas/versiones.mjs --revisar  solo avisa si falta actualizar
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
const R = path.join(import.meta.dirname, '..'); let falta = false;
for (const n of ['index.html', 'casa.html', 'parque.html', 'libro.html']) {
  const H = path.join(R, n), antes = fs.readFileSync(H, 'utf8');
  const ahora = antes.replace(/((?:href|src)=")((?:css|js)\/[^"?]+)(?:\?v=[^"]*)?"/g, (_, ini, a) => `${ini}${a}?v=${createHash('sha256').update(fs.readFileSync(path.join(R, a))).digest('hex').slice(0, 10)}"`);
  if (antes === ahora) continue;
  falta = true; if (!process.argv.includes('--revisar')) fs.writeFileSync(H, ahora);
}
if (!falta) console.log('Versiones al día');
else if (process.argv.includes('--revisar')) { console.log('FALTA correr: node herramientas/versiones.mjs'); process.exit(1); }
else console.log('Versiones actualizadas');
