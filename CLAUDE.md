# Mi agenda: guía para trabajar en este proyecto

Leer completo antes de tocar nada.
La dueña no es programadora: hablarle siempre en español, con respuestas cortas y simples.
Este repositorio es **público**, y este archivo también: no escribir acá datos personales.

## Qué es

- App en vivo: https://nervodesign.github.io/HUBEUGE/ (GitHub Pages publica sola la rama `main`).
- `index.html`: toda la app (HTML, CSS y JS en un solo archivo de unos 1,4 MB).
- `casa.html`: app "Gastos casa", que usa otra persona. **No se toca.**
- `sw.js`: service worker, solo para las notificaciones de Gastos casa. No guarda copias de la app.
- No hay instalación ni compilación. Las pruebas están fuera del repositorio, en la carpeta vecina `HUBEUGE-pruebas` (ver su `LEEME.md`), con datos inventados.

## Reglas que no se pueden romper

1. Nunca borrar ni modificar datos de Finanzas, ni un movimiento. "Cerrar año" tiene que seguir igual (2026 cerrado en solo lectura, carga en 2027).
2. Gastos casa queda exactamente igual. No tocar `casa.html`. La otra persona conserva su acceso. La sección `casa` de `index.html` también se ve igual (letra Jost).
3. Parque Futura y Finanzas mantienen todas sus funciones y su forma de trabajar. Solo puede cambiar el diseño.
4. Nunca subir datos personales, gastos ni el JSON de Parque Futura.
5. Nunca escribir contraseñas.
6. Antes de subir: probar en compu y en celular (390 px), sin errores en la consola y revisando que no se rompa otra sección.
7. Antes de cambiar el diseño: mostrar un boceto y esperar el OK.
8. Antes de reemplazar lo publicado: guardar una rama o tag de respaldo y explicar cómo volver atrás.
9. Commits en español y en positivo ("Se suma…", "Se corrige…", "Se mejora…"), nunca que suenen a sacar cosas.
10. No copiar tareas al Google Calendar.

## Cómo está armado `index.html`

Las líneas son aproximadas; buscar siempre por nombre.

| Líneas | Qué hay |
|---|---|
| 15-22 | Íconos y logo incrustados (`window.HUB_LOGO`; no cambiar el ícono) |
| 23-54 | Login por código de mail. Envuelve `window.fetch` para sumar la sesión |
| 55-172 | Sincronización: `SB_SYNC_KEYS`, `markUpdated`, `sbPull`, `sbPush`, `sbSchedulePush` |
| 173-780, 812-2417 | CSS original y capas de tema |
| 781-809 | Chart.js y su complemento, incrustados (unos 218 KB) |
| 2418-2798 | HTML de las secciones (`#view-<nombre>`) |
| 2799-11304 | JS principal |
| 11481-11578 | Capa `neo-css` y fijos de Finanzas |
| 11579-12154 | CSS `v2` a `v6` (diseño actual) |
| 12155-12819 | JS de Gastos casa, casi igual al de `casa.html` |
| 12820-13078 | Aviso de actualización y JS `v3` a `v6` |

Los bloques nuevos van al final: CSS antes del último `</style>` y JS antes del último `</script>`.

### Secciones

Se abren con `goSection(nombre)` y el `body` lleva la clase `s-<sección>`:
`midia` = Hoy, `calendario` = Agenda, `tareas` = Objetivos y tareas, `notas`, `fin` = Finanzas,
`casa` = Gastos casa, `parque` = Parque Futura, `objetivo` = Salud, `search`.

### Capas: gana la última definición

Muchas funciones se definen varias veces. Hay dos casos muy distintos:

- **Reemplazo**: la nueva no llama a la anterior.
- **Envoltura**: la nueva guarda la anterior (`var _x = x`) y la llama. Las viejas siguen trabajando: **no borrarlas sin revisar la cadena entera**.

Las más enredadas: `renderAll`, `rMiDia`, `hoyRender`, `rCalSemana`, `tarFila`.
`rMiDia` (v3) usa la cadena anterior como respaldo si falla.

Antes de editar una función, buscar todas sus definiciones:

```bash
grep -n -E "(function NOMBRE\(|NOMBRE *= *function)" index.html
```

Muchos botones llaman funciones por nombre desde texto (`onclick="..."`): buscar el nombre en todo el archivo antes de darla por no usada.

## Datos

- Todo se guarda en `localStorage` con claves `hub_*` y se copia a Supabase, tabla `hub_data`.
- Una fila es de la app personal y otra es de Gastos casa. Cada fila es **un solo JSON** que se baja y se sube entero.
- Para guardar algo nuevo: sumarlo a `SB_SYNC_KEYS`, escribir en `localStorage`, llamar `markUpdated(k)` y después `sbSchedulePush()`.
- Algunas claves se suman a la lista más abajo en el código (`hub_horas`, `hub_casa`, `hub_objetivos`).
- La comparación es por clave completa: gana la versión con fecha más nueva de **toda** esa clave.
- `sbPush` nunca pisa una clave más nueva de la nube: la deja y después la trae (`sbTraerCuandoSePueda`, que espera si se está escribiendo). Solo escribe si la fila no cambió desde que la leyó (`updated_at`).
- `markUpdated(k)` es para cambios de la persona. Si el cambio lo hace la app sola, usar `markUpdated(k,true)` (o `save(true)` en Finanzas), para que nunca le gane a algo cargado de verdad.
- Gastos casa combina ítem por ítem (`merge`), y lo borrado queda marcado con `del: true`.
- `csMirror` copia a Finanzas la parte propia de los gastos de casa (`casaId`). Tocar una puede afectar a la otra.
- Archivos en Storage: `hub-adjuntos` (notas) y `casa-docs` (privado, documentos de departamentos).
- `hub_horas` (vieja sección Horas/Toggl): no está en el menú, pero **sus datos se conservan**.
- `?forcepush=1` y `?resync=1` son modos de recuperación: no usarlos sin explicarlo y tener el OK.

### Al probar

Nunca probar contra la base real: abrir la app ya sincroniza y puede escribir.
Usar datos inventados y bloquear o simular las llamadas a Supabase.

## Diseño

- Nombre: "Mi agenda". Letras: **Outfit** (títulos y números grandes) e **Inter** (texto). Nada con serif.
- Tamaños: 32, 20, 16, 14 y 12. En celular, los campos de texto van a 16 px.
- Colores: fondo muy blanco; Fandango `#B53389` (botones y activo); Puce `#CC8799` (detalles); Xanadu `#77957B` (verde y "guardado"); versiones claritas para fondos.
- No usar: gris frío, naranja, salmón, amarillo, degradés ni emojis de colores.
- Redondeo sutil, movimientos cortos y suaves que expliquen algo, nada fuera de los márgenes.
- Las tareas hechas no se tachan: se resaltan suave.
- Cada pantalla: un objetivo claro y una sola acción principal (botón Fandango).
- Grilla de 8 px: 8, 16, 24, 32 y 48.
- Un mismo componente para lo que se repite.
- Cuidar estados vacíos, carga, errores en español simple, textos largos y montos grandes.
- Textos humanos ("Tu día está libre"), nunca de máquina ("0 items").
- Contraste mínimo 4,5:1; zonas para tocar de 44 px o más; uso con una mano.
- Pensar primero en el celular. Probar con casos difíciles, no con ejemplos perfectos.
- Ser crítico antes de mostrar: "¿Esto lo aprobaría Apple?". Si una idea está mal pensada, decirlo y proponer algo mejor.

## Pendientes, después del orden del código

- Modo claro y oscuro con botón (existe `themeToggle()` y `body.theme-dark`, pero el diseño nuevo es solo claro).
- Rediseño de Agenda, Finanzas y Parque Futura, sin cambiar cómo funcionan.
- Salud con reloj Garmin: Garmin Connect, Salud del iPhone, Atajo, Supabase, y de ahí a Hoy y Salud.
- Secciones nuevas: Bandeja de entrada, Espacio creativo y Repaso semanal mejorado.
- Gastos casa: hay un aviso de que una parte "se carga mal". No tocar hasta tener un ejemplo.
