# Mi agenda: guía para trabajar en este proyecto

Leer completo antes de tocar nada.
La dueña no es programadora: hablarle siempre en español, con respuestas cortas y simples.
Este repositorio es **público**, y este archivo también: no escribir acá datos personales.

## Qué es

- App en vivo: https://nervodesign.github.io/HUBEUGE/ (GitHub Pages publica sola la rama `main`).
- `index.html`: la página (textos, secciones e íconos). El diseño está en `css/` y las funciones en `js/`.
- `casa.html`: app "Gastos casa", que usa otra persona. **No se toca sin permiso.** Comparte el diseño con la sección de la app.
- `sw.js`: service worker, solo para las notificaciones de Gastos casa. No guarda copias de la app.
- No hay instalación ni compilación. Las pruebas están fuera del repositorio, en la carpeta vecina `HUBEUGE-pruebas` (ver su `LEEME.md`), con datos inventados.

## Reglas que no se pueden romper

1. Nunca borrar ni modificar datos de Finanzas, ni un movimiento. "Cerrar año" tiene que seguir igual (2026 cerrado en solo lectura, carga en 2027). Única excepción, pedida por la dueña: Contame y la carga rápida pueden **agregar** en el mes en curso aunque el año esté cerrado (`finSePuede`).
2. Gastos casa mantiene todas sus funciones, datos y sincronización, y la otra persona conserva su acceso. Su diseño es azul marino, **solo en esa sección** (el resto sigue con los colores de siempre), y va en `css/15-casa.css` y `js/casa-diseno.js`. Sin osito.
3. Parque Futura y Finanzas mantienen todas sus funciones y su forma de trabajar. Solo puede cambiar el diseño.
4. Nunca subir datos personales, gastos ni el JSON de Parque Futura.
5. Nunca escribir contraseñas.
6. Antes de subir: probar en compu y en celular (390 px), sin errores en la consola y revisando que no se rompa otra sección.
7. Antes de cambiar el diseño: mostrar un boceto y esperar el OK.
8. Antes de reemplazar lo publicado: guardar una rama o tag de respaldo y explicar cómo volver atrás.
9. Commits en español y en positivo ("Se suma…", "Se corrige…", "Se mejora…"), nunca que suenen a sacar cosas.
10. No copiar tareas al Google Calendar.

## Cómo está armado

| Archivo | Qué hay |
|---|---|
| `index.html` | Íconos y logo (`window.HUB_LOGO`; no cambiar el ícono), HTML de las secciones (`#view-<nombre>`) y ventanas |
| `js/login.js` | Login por código de mail. Envuelve `window.fetch` para sumar la sesión |
| `js/sincronizacion.js` | `SB_SYNC_KEYS`, `markUpdated`, `sbPull`, `sbPush`, `sbSchedulePush` |
| `js/lib/` | Chart.js y su complemento. No editar |
| `js/app.js` | Casi todas las funciones |
| `js/fijos.js` | Fijos de Finanzas |
| `js/casa.js` | Gastos casa, casi igual al código de `casa.html` |
| `js/plan.js` y `css/9-plan.css` | Sección Salud: plan, entrenamiento guiado, timer con sonido, comidas y controles |
| `js/ciclo.js` | Mi ciclo, dentro de Salud |
| `js/ingles-datos.js`, `js/ingles-vida.js`, `js/ingles-ejercicios.js`, `js/ingles-juegos.js`, `js/ingles-importar.js`, `js/ingles-guia.js`, `js/ingles.js`, `js/ingles-voz.js` (voz y paquetes de voces), `js/ingles-unidad.js` (unidades), `js/ingles-camino.js` (camino de clases y videos por tema) y `css/10-ingles.css`, `css/18-academia.css` | English Academy: datos y nube, sonidos y festejos, motor de ejercicios, juegos, importar/copias/impresión, portadas/introducción/cuadros/recordatorio, pantallas |
| `libro.html`, `js/libro-abrir.js`, `js/libro.js`, `css/26-libro.css` | Libro interactivo de inglés: hojas, ejercicios, marcas, notas y buscador. Es solo el motor, **sin contenido**. Se abre en un marco adentro de la app y su CSP deja correr solo código de este sitio |
| `js/ingles-libro.js` y `css/27-libro-app.css` | Cargar el archivo `.libro`, la tarjeta de Inicio, abrir y cerrar (`lbAbrir`, `lbCerrar`), respuestas y minutos de estudio |
| `js/ingles-libros.js` | Portada de Inglés con los tres libros (`LB_LIBROS`: títulos y temas), índice de cada libro, consulta rápida en todos y la tarjeta de Hoy. Para sumar una unidad lista: poner el id de su `.libro` en la tercera posición |
| `img/ingles/` | Portadas de las clases: fotos CC0, con su origen en `CREDITOS.md` |
| `ingles/` y `ENGLISH_ACADEMY_IMPORT_SCHEMA.md` | Estructura del curso, esquema JSON, ejemplos mínimos y guía del formato |
| `js/contame.js` y `css/11-contame.css` | Contame: chat para anotar gastos, ingresos, ahorros, tareas, listas y notas. Funciona en el dispositivo, sin servicios externos; la plata siempre se confirma antes de guardar |
| `js/diseno-actual.js` | Aviso de actualización y capas `v3` a `v6` |
| `js/finanzas-tablero.js` y `css/13-finanzas.css` | Tablero de cada mes de Finanzas (`f7Pinta`) y hoja de carga simple (`cgAbrir`, en `js/contame.js`). La vista vieja del mes queda oculta (`#f7-mas-N`) porque otras funciones usan sus campos. Un solo menú: Mes, Planilla, año que viene, Lo que tengo y Categorías (`buildFinSubNav`, `f7Ir`); `js/finanzas-categorias.js` es la solapa Categorías (nombre, fija o variable, sacar de la lista; rige desde 2027 y no toca movimientos). Ahorros, Inversiones y Límites se abren como detalle con "Volver". Nota, meta y cierre del mes: `f7TuMes`. Ingresos del mes (los dos sueldos y el resto): `f7Ingresos`. Nada queda fijo al bajar (`f7Baja` guarda el menú en celu). La planilla tiene solo período, lupa y + arriba; los filtros van en la hoja `fnFiltra` y `fnAncho` reparte las columnas para que entren meses enteros |
| `js/finanzas-planilla.js` y `css/17-finanzas-nueva.css` | Planilla (por mes y movimientos, con filtros), corregir desde la planilla, plan 2027. Corregir usa los mismos movimientos del mes (`fnEdita`, respeta el año cerrado). Lo elegido en 2027 va en `hub_fin_plan` y `hub_fijos_cfg`: nunca toca movimientos. Fijo o variable lo decide `fnDe(año)`; los cambios a mano valen desde 2027. Todo el diseño va dentro de `.fz` |
| `js/finanzas-cargas.js` | "Lo que tengo": cada carga guarda su fecha y se compara con la anterior. En `hub_fin_plan`, `c` es la última y `ch` las anteriores. El plan del año arranca con la última carga anterior al 1 de enero (`fnCArr`) |
| `css/12-diseno-pro.css` | Menú ciruela, Hoy, tira de arriba y barra del celu (Hoy, Agenda, chat al centro, Inglés, Salud). El resto se abre con `v7Menu()` |
| `css/16-hoy-delicado.css` | Hoy en tamaño delicado (letra chica, líneas finas) y el renglón de anotar primero |
| `js/oso.js` y `css/14-oso.css` | Osito dibujado que juega a las escondidas (Hoy y chat). Quieto si el dispositivo pide menos movimiento |
| `css/15-casa.css` y `js/casa-diseno.js` | Diseño de Gastos casa, compartido por `index.html` y `casa.html`. Solo acomoda lo que `js/casa.js` ya dibujó (mueve los mismos botones); nunca guarda. Lee las cuentas con `csCuentas` |
| `js/parque.js` y `css/23-parque.css` | Pantallas de Parque Futura: edificio, planilla, carpeta de cada depto (`pqFicha`), porcentajes, año y "Empezar año". Las cuentas y los PDF siguen en `js/app.js` (`pf…`). `pqMod` guarda con Deshacer; `l.pm` marca un porcentaje distinto solo ese mes; `pqAlqPoner` cambia el alquiler desde un mes sin tocar los anteriores ni los cerrados |
| `js/parque-carpeta.js` | Dentro de la carpeta de cada depto: alquiler base y aumentos en orden (`i.aum=[{m,f,fr}]`, `pqAumGuardar` no toca meses cerrados), garantes con todos sus datos y documentos (`i.docs`, solo en `casa-docs`, que es privado; nunca en `hub-adjuntos`) |
| `css/22-cuadros.css` | Fondo suave y cuadros blancos (`.cj`, `cjCab`) de Hoy, Salud y Parque Futura |
| `js/parque-datos.js`, `js/parque-juntar.js`, `js/parque-compartir.js`, `js/parque-invitado.js`, `parque.html` | Parque Futura para compartir: la otra persona entra solo a esa página, donde mira, edita y sube archivos. La versión que vale es la fila `parque_futura` de `hub_data` (la otra persona puede leer y modificar, no crear ni borrar). `js/parque-juntar.js` junta los cambios de los dos a partir de lo último visto (`hub_pf_base`); `hub_pf` en la fila de Mi agenda queda como respaldo y no pisa |
| `js/parque-contrato.js` | Contratos de 2 años: aviso de vencido o por vencer, "Renovar contrato" (crea una ficha nueva y deja la anterior guardada) y contratos anteriores. También va en `parque.html` |
| `js/mundos.js`, `css/24-mundos.css`, `css/25-mundos-menu.css` | Menú por mundos (Hoy, Agenda, Bienestar, Objetivos, Aprender, Mi plata y, aparte, Parque Futura). Las pantallas nuevas viven en un Shadow DOM (`MU.a` pantallas, `MU.c` hojas y avisos): `24` es de adentro y `25` de afuera |
| `js/rueda.js` | Rueda de la vida (`hub_rueda`, partes editables), objetivos con checklist (`hub_objetivos`: `parte`, `l`, `x`) y Tareas |
| `js/notas-hoja.js` | Notas en papeles: texto, checklist, íconos, fotos (`hub_notas`: `b`, `bf`, `p`, `parte`; mantiene `texto`, `items` y `adj`) |
| `js/habitos-vivos.js` | Hábitos con dibujos que se mueven, mes editable y Bienestar "Todo junto" |
| `js/biblioteca.js` | Biblioteca (`hub_libros`). Resúmenes propios, sin imágenes de tapas |
| `img/meses/`, `img/oso.png` | Foto de cada mes (origen en `CREDITOS.md`) y osito recortado |
| `css/1-base.css` a `css/7-relieve.css` | Estilos originales y capas de tema |
| `css/8-diseno-actual.css` | Diseño actual, `v2` a `v6` |

- **El orden de los archivos en `index.html` importa**: lo último pisa a lo anterior. No reordenar ni usar `defer`, `async` o módulos.
- Los cambios nuevos de diseño van en `css/8-diseno-actual.css` y `js/diseno-actual.js`.
- **Antes de cada subida correr `node herramientas/versiones.mjs`** y subir también `index.html`. Pone la versión (`?v=...`) de cada archivo; sin eso, un dispositivo puede mezclar partes viejas y nuevas, y no aparece el aviso de actualización.
- `node herramientas/unir.mjs > salida.html` arma la app en un solo archivo, como era antes.
- Si una parte no baja, `index.html` recarga la página una única vez.

### Secciones

Se abren con `goSection(nombre)` y el `body` lleva la clase `s-<sección>`:
`midia` = Hoy, `calendario` = Agenda, `tareas` = Objetivos y tareas, `notas`, `fin` = Finanzas,
`casa` = Gastos casa, `parque` = Parque Futura, `objetivo` = Salud, `ingles` = English Academy, `search`.

### Capas: gana la última definición

Muchas funciones se definen varias veces. Hay dos casos muy distintos:

- **Reemplazo**: la nueva no llama a la anterior.
- **Envoltura**: la nueva guarda la anterior (`var _x = x`) y la llama. Las viejas siguen trabajando: **no borrarlas sin revisar la cadena entera**.

Las más enredadas: `renderAll`, `rCalSemana`, `tarFila`.
Hoy ya tiene una sola versión: `rMiDia` (en `js/app.js`) dibuja `v3HoyHTML` (en `js/diseno-actual.js`).
`exportarExcel` y `exportarPDF` hoy no tienen botón, pero se conservan porque son de Finanzas.

Antes de editar una función, buscar todas sus definiciones:

```bash
grep -rn -E "(function NOMBRE\(|NOMBRE *= *function)" js index.html
```

Muchos botones llaman funciones por nombre desde texto (`onclick="..."`): buscar el nombre en `js/` y en `index.html` antes de darla por no usada.

## Datos

- Todo se guarda en `localStorage` con claves `hub_*` y se copia a Supabase, tabla `hub_data`.
- Una fila es de la app personal y otra es de Gastos casa. Cada fila es **un solo JSON** que se baja y se sube entero.
- Para guardar algo nuevo: sumarlo a `SB_SYNC_KEYS`, escribir en `localStorage`, llamar `markUpdated(k)` y después `sbSchedulePush()`.
- Algunas claves se suman a la lista más abajo en el código (`hub_horas`, `hub_casa`, `hub_objetivos`).
- La comparación es por clave completa: gana la versión con fecha más nueva de **toda** esa clave.
- `sbPush` nunca pisa una clave más nueva de la nube: la deja y después la trae (`sbTraerCuandoSePueda`, que espera si se está escribiendo). Solo escribe si la fila no cambió desde que la leyó (`updated_at`).
- `markUpdated(k)` es para cambios de la persona. Si el cambio lo hace la app sola, usar `markUpdated(k,true)` (o `save(true)` en Finanzas), para que nunca le gane a algo cargado de verdad.
- Gastos casa combina ítem por ítem (`merge`), y lo borrado queda marcado con `del: true`.
- `csSync` pregunta primero por `updated_at` y baja todo solo si cambió algo (o cada 10 minutos). Si falla la lectura, no sube nada. Es **el mismo código** en `js/casa.js` y `casa.html`: si cambia uno, cambia el otro, siempre con permiso.
- `csMirror` copia a Finanzas la parte propia de los gastos de casa (`casaId`). Tocar una puede afectar a la otra.
- Archivos en Storage: `hub-adjuntos` (notas) y `casa-docs` (privado, documentos de departamentos).
- `hub_plan` (contenido del plan de Salud): es material pago. **Nunca escribirlo en el repositorio**; se carga desde un archivo privado con "Elegir archivo". `hub_plan_log` guarda lo hecho y `hub_plan_curso` el entrenamiento a medias (solo en el dispositivo).
- `hub_ciclo`: datos íntimos, solo en los datos privados.
- `hub_ojo`: ocultar los montos de Finanzas (solo en el dispositivo).
- `finLoad` abre siempre en el mes real, aunque el año esté cerrado.
- `hub_donde`: último lugar abierto (solo en el dispositivo, no se sincroniza); al volver antes de 4 horas la app abre ahí.
- `hub_guias` (guías extra que se suman desde un archivo en Salud, Comer): contenido privado, **nunca en el repositorio** ni en los mensajes de commit.
- **English Academy**: son tres libros interactivos (Strong Basics, The Road to B1, English for Work). El contenido va en archivos `.libro` privados que se cargan en cada dispositivo: **nunca subirlo al repositorio**, acá solo van títulos y temas de las unidades. El curso importado anterior (clases en JSON) sigue funcionando por dentro: si hay clases importadas se ve esa pantalla, si no hay, la portada de los libros. En el repositorio queda solo la muestra de `ingles/ejemplos/`.
  - `hub_en`: el avance (se sincroniza como el resto). `hub_en_abierta` y `hub_en_programa`: solo en el dispositivo.
  - El contenido va en IndexedDB (`english-academy`) y en una fila propia de `hub_data` (`euge_2026_ingles`), comprimida. Se baja solo si cambió. No sumarlo a `SB_SYNC_KEYS`: pesaría en cada sincronización.
  - **Libro**: el contenido (textos, audios, fotos, PDF) llega en un archivo privado `.libro` y queda en IndexedDB (`english-libros`) de cada dispositivo. **Nunca en el repositorio ni en `SB_SYNC_KEYS`.** `hub_libro` guarda respuestas, marcas y notas (se sincroniza, de a tandas); `lbJunta` une lo de dos dispositivos respuesta por respuesta. Las claves de cada respuesta (`c2-e1-0`) no se renombran.
  - Grabaciones de voz: solo en el dispositivo, nunca se suben.
  - Los juegos son tandas del mismo motor (`EN_JUE`, `EN_T`, `enJuegoArmar`): van dentro de una clase o cierran una semana, no en una sección aparte. `hub_en.jue` guarda récords e historial, y `hub_en.xp` los puntos por día. Los puntos nunca deciden si un tema está dominado (`enDominio`).
  - Cada semana es una unidad. Sin `units` importadas, la unidad se arma sola con las clases de esa semana. Una unidad nunca se da por dominada solo por completar pantallas.
  - Voz: los paquetes de voces van en IndexedDB (`english-voz`), solo en cada dispositivo. Nunca al repositorio ni a la nube. No elegir voces que manden el texto a internet.
  - Si cambia el formato, cambian juntos el validador (`enRevisar`), `ingles/esquema.json`, los ejemplos y la guía. Los `id` no se renombran: son la llave del avance.
- `hub_gym_*` (viejo Gym): no tiene pantalla, la reemplaza el plan, pero **sus datos se conservan** y siguen contando en Progreso.
- `hub_horas` (vieja sección Horas/Toggl): no está en el menú, pero **sus datos se conservan**.
- `?forcepush=1` y `?resync=1` son modos de recuperación: no usarlos sin explicarlo y tener el OK.

### Al probar

Nunca probar contra la base real: abrir la app ya sincroniza y puede escribir.
Usar datos inventados y bloquear o simular las llamadas a Supabase.

## Diseño

- Nombre: "Mi agenda". Letras: **Outfit** (títulos y números grandes) e **Inter** (texto). Nada con serif, salvo la Biblioteca (EB Garamond).
- Tamaños: 32, 20, 16, 14 y 12. En celular, los campos de texto van a 16 px.
- Colores: fondo muy blanco; Fandango `#B53389` (botones y activo); Puce `#CC8799` (detalles); Xanadu `#77957B` (verde y "guardado"); versiones claritas para fondos.
- No usar: gris frío, naranja, salmón, amarillo, degradés ni emojis de colores.
- Redondeo sutil, movimientos cortos y suaves que expliquen algo, nada fuera de los márgenes.
- En Objetivos, Tareas y Notas lo hecho se tacha, porque ella lo pidió. En el resto se resalta suave.
- Cada pantalla: un objetivo claro y una sola acción principal (botón Fandango).
- Grilla de 8 px: 8, 16, 24, 32 y 48.
- Un mismo componente para lo que se repite.
- Cuidar estados vacíos, carga, errores en español simple, textos largos y montos grandes.
- Textos humanos ("Tu día está libre"), nunca de máquina ("0 items").
- Contraste mínimo 4,5:1; zonas para tocar de 44 px o más; uso con una mano.
- Pensar primero en el celular. Probar con casos difíciles, no con ejemplos perfectos.
- Ser crítico antes de mostrar: "¿Esto lo aprobaría Apple?". Si una idea está mal pensada, decirlo y proponer algo mejor.

## Pendientes, después del orden del código

- Modo claro y oscuro con botón (`themeToggle()`). El oscuro lo arma solo `js/oscuro.js` a partir de los colores claros: no escribir reglas aparte para el oscuro. Gastos casa queda igual en los dos.
- Rediseño de Agenda, Finanzas y Parque Futura, sin cambiar cómo funcionan.
- Salud con reloj Garmin: Garmin Connect, Salud del iPhone, Atajo, Supabase, y de ahí a Hoy y Salud.
- Secciones nuevas: Bandeja de entrada, Espacio creativo y Repaso semanal mejorado.
- Gastos casa: hay un aviso de que una parte "se carga mal". No tocar hasta tener un ejemplo.
