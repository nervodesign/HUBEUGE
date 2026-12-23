// Pone en index.html la versión (?v=...) de cada archivo CSS y JS según su contenido.
// Correr SIEMPRE antes de subir un cambio: así los dispositivos nunca mezclan partes viejas y nuevas.
// Uso: node herramientas/versiones.mjs            actualiza
//      node herramientas/versiones.mjs --revisar  solo avisa si falta actualizar
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
const R = path.join(import.meta.dirname, '..'), H = path.join(R, 'index.html'), antes = fs.readFileSync(H, 'utf8');
const ahora = antes.replace(/((?:href|src)=")((?:css|js)\/[^"?]+)(?:\?v=[^"]*)?"/g, (_, ini, a) => `${ini}${a}?v=${createHash('sha256').update(fs.readFileSync(path.join(R, a))).digest('hex').slice(0, 10)}"`);
if (antes === ahora) console.log('Versiones al día');
else if (process.argv.includes('--revisar')) { console.log('FALTA correr: node herramientas/versiones.mjs'); process.exit(1); }
else { fs.writeFileSync(H, ahora); console.log('Versiones actualizadas'); }
