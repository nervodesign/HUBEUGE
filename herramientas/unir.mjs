// Une todas las partes en un solo HTML, igual a como era antes. Sirve para comprobar o respaldar.
// Uso: node herramientas/unir.mjs > salida.html
import fs from 'node:fs'; import path from 'node:path';
const R = path.join(import.meta.dirname, '..'), leer = a => fs.readFileSync(path.join(R, a.split('?')[0]), 'utf8');
process.stdout.write(fs.readFileSync(path.join(R, 'index.html'), 'utf8')
  .replace(/<link rel="stylesheet"( id="[^"]+")? href="(css\/[^"]+)">/g, (_, id = '', a) => `<style${id}>${leer(a)}</style>`)
  .replace(/<script src="(js\/[^"]+)"><\/script>/g, (_, a) => `<script>${leer(a)}</script>`));
