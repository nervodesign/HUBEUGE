# English Academy: formato de importación 1.1

Este documento explica cómo armar el contenido de un curso de inglés para importarlo en la app.
Está pensado para pegarlo entero en ChatGPT. El esquema formal está en `ingles/esquema.json` y hay un archivo de ejemplo por tipo en `ingles/ejemplos/`.

## Instrucciones para ChatGPT

1. Entregá **solo JSON válido**: comillas dobles rectas, sin comentarios, sin comas al final y sin texto antes o después. Si es largo, dalo como archivo `.json` para descargar.
2. Cada archivo lleva este sobre:

```json
{"schema": "hubeuge-english", "version": "1.1", "kind": "lesson", "items": []}
```

3. Para mandar varios tipos juntos usá `"kind": "bundle"` y en `items` un objeto con una lista por tipo. **Lo más cómodo es un bundle por semana**: sus 5 clases, sus temas, su vocabulario, sus juegos y su evaluación.

```json
{"schema": "hubeuge-english", "version": "1.1", "kind": "bundle", "items": {"lesson": [], "grammar": [], "vocabulary": [], "games": [], "assessments": []}}
```

   En un bundle poné solo los tipos que traigan algo: una lista vacía se marca como error.
4. Las explicaciones van en español; los ejemplos y ejercicios, en inglés. Nada de textos provisorios ni campos vacíos: si un campo opcional no aplica, no lo pongas.
5. **Los `id` no se cambian nunca.** Son la llave del avance: si volvés a mandar algo con el mismo `id`, lo reemplaza entero y el progreso se conserva. Si cambiás el `id`, se cuenta como algo nuevo.
   - Solo letras sin acento, números, `-`, `_`, `.` y `:`, de 2 a 80 caracteres.
   - Los ejercicios tienen `id` único en todo el curso, no solo en la clase. Ejemplo: `w03d2-e4`.
6. No incluyas datos personales, nombres de clientes ni información confidencial.

## Tipos (`kind`)

| `kind` | Qué es | Si se repite el `id` |
|---|---|---|
| `units` | Unidades: objetivos, vocabulario y Study Book de cada semana | Reemplaza |
| `lesson` | Clases completas | Reemplaza |
| `grammar` | Temas de la biblioteca de gramática | Reemplaza |
| `vocabulary` | Palabras | Reemplaza y junta las categorías. La misma palabra con otro `id` no se duplica |
| `exercises` | Ejercicios sueltos, que se suman a su tema | Reemplaza |
| `verbs` | Verbos irregulares | Reemplaza |
| `phrases` | Frases de trabajo por situación | Reemplaza |
| `games` | Juegos de cada clase y de cierre de semana | Reemplaza. El récord queda |
| `practice` | Prácticas de speaking y listening | Reemplaza |
| `assessments` | Diagnóstico y evaluaciones | Reemplaza. Los resultados anteriores quedan |
| `notes` | Notas de clase | Reemplaza |
| `mistakes` | Errores reales de la alumna | Actualiza la explicación y conserva el seguimiento |
| `results` | Notas puestas por el profesor | Reemplaza |
| `program` | Título, temas y clases de cada semana | Reemplaza esa semana |
| `categories` | Categorías nuevas de vocabulario | Reemplaza |
| `bundle` | Varios tipos juntos | Según cada uno |

## La unidad completa (nuevo en 1.1)

El curso es una academia, no una serie de juegos. **Cada semana es una unidad** que desarrolla una capacidad comunicativa concreta, con cinco clases relacionadas. Mandala como un `bundle` con: 1 `units`, 5 `lesson`, sus `grammar`, su `vocabulary`, sus `games` y su `assessments`.

Todo lo de la versión 1.0 sigue valiendo. Los campos de abajo son nuevos y se suman: para mejorar una clase que ya existe, mandala de nuevo entera **con el mismo `id`** y los mismos `id` de ejercicios que conserves.

Lo que hace la app con esto:

| Parte | Qué muestra |
|---|---|
| Unidad | Qué se logra, gramática, conocimientos previos, clases, juegos de cierre y evaluación |
| Gramática | Los temas de la unidad, su estado, práctica de a 10 y los errores de la alumna |
| Textos | Escribir, hablar, leer y escuchar, con cada corrección guardada. También textos propios |
| Repaso | Junta solo lo que falló o vence: palabras, errores y ejercicios de la unidad |
| Vocabulario | Essential, Extended y Review; por tema o por tipo; tarjetas, traducción, dictado, completar, clasificar y construir frases. **Las actividades las arma la app con `example`**: no hace falta mandarlas |
| Study Book | Toda la teoría, tablas, ejemplos, vocabulario, ejercicios y solucionario aparte. Siempre abierto y para imprimir en A4 |
| Progreso | Contenido, gramática al reconocer, aplicación, vocabulario, escritura, oral, errores que se repiten y evaluación, por separado |

Reglas para que la unidad funcione:

0. **Es un intensivo.** Pensalo como un curso completo de academia: mucha gramática bien explicada, producción en todas las clases y correcciones. Cada unidad lleva, como mínimo: 5 miniclases, 2 lecturas, 2 audios, 3 textos para escribir, 3 prácticas orales, 1 clase de pronunciación y 12 ejercicios por tema nuevo.
1. **Integración.** La gramática y las palabras Essential de la unidad tienen que aparecer en sus lecturas, audios, conversaciones y consignas de escritura. Nada aislado.
2. **Sin repetir.** La misma pregunta no puede estar en dos etapas (repaso, miniclase, práctica, juegos, lectura, evaluación). Para repetir un concepto, usá otra situación y otra oración. La app avisa si encuentra repetidas.
3. **Duración real.** 40 o 20 minutos de verdad. Para calcular: opción múltiple 25 segundos, completar 35, corregir o traducir 50, Speaking 3 a 4 minutos, Writing 7. La app avisa si te pasás.
4. **Vocabulario.** Entre 12 y 20 Essential por unidad, las que hacen falta para comunicarse; 6 a 12 Extended. `review`: palabras de unidades anteriores. La app agrega sola las que a la alumna le cuestan.
5. **`example` de cada palabra:** una oración natural, de 4 a 10 palabras, que incluya la palabra escrita igual que en `en` (sin contar _to, a, an, the_).
6. **Tipos de ejercicio.** Mezclá reconocer (`multiple_choice`, `true_false`, `match_pairs`, `classify`) y producir (`fill_blank`, `error_correction`, `translation`, `sentence_order`): el progreso los mide aparte. Mínimo 5 de cada uno por unidad.
7. **Writing y Speaking.** La app solo revisa cosas simples (largo, mayúsculas, palabras usadas) y ofrece un pedido listo para que vos corrijas. Cuando te lo pasen, devolvé el texto corregido, el porqué y los errores como `mistakes`.

### `units`

Obligatorios: `id`, `title` y `week` (o `lessons`, si no es una semana del curso).

| Campo | Qué es |
|---|---|
| `week` | Número de semana. Toma sola las clases `w01d1` a `w01d5` |
| `can_do` | La capacidad comunicativa, en una oración: “Vas a poder…” |
| `intro`, `why` | De qué trata y para qué sirve |
| `connects` | Cómo se relaciona con lo anterior y con lo que sigue |
| `goals`, `grammar_goals` | Objetivos comunicativos y gramaticales, 2 a 5 de cada uno |
| `needs` | Conocimientos previos: `id` de un tema o un texto corto |
| `topics` | Temas de gramática **nuevos** de la unidad |
| `vocabulary` | `essential`, `extended` y `review`: listas de `id`. `groups`: `[{"title": "…", "words": ["id"]}]`, por tema |
| `book` | Capítulos extra del Study Book: `[{"title": "…", "blocks": […]}]` |
| `assessment` | `id` de su evaluación. Si falta, toma la semanal |

```json
{
 "id": "demo-unit",
 "title": "My routine",
 "can_do": "Vas a poder contar cómo es tu día y preguntarle a otra persona por el suyo.",
 "intro": "Es una unidad de muestra: tiene poco contenido y sirve para ver cómo funciona cada parte.",
 "why": "Es de lo primero que se charla con alguien nuevo.",
 "goals": [
  "Contar tu día en orden",
  "Decir con qué frecuencia hacés algo"
 ],
 "grammar_goals": [
  "Presente simple para rutinas",
  "La s de he, she, it"
 ],
 "needs": [
  "El verbo _to be_"
 ],
 "connects": "Usa el orden de la oración que ya conocés y prepara las preguntas.",
 "topics": [
  "demo-routine"
 ],
 "lessons": [
  "demo-d1",
  "demo-d2"
 ],
 "vocabulary": {
  "essential": [
   "demo-get-up",
   "demo-leave",
   "demo-usually",
   "demo-early",
   "demo-busy",
   "demo-commute"
  ],
  "extended": [
   "demo-schedule",
   "demo-wind-down"
  ],
  "review": [
   "demo-home"
  ],
  "groups": [
   {
    "title": "Moverse durante el día",
    "words": [
     "demo-get-up",
     "demo-leave",
     "demo-commute"
    ]
   },
   {
    "title": "Cuándo y cómo",
    "words": [
     "demo-usually",
     "demo-early",
     "demo-busy"
    ]
   }
  ]
 },
 "book": [
  {
   "title": "Expresiones para contar tu día",
   "blocks": [
    {
     "table": {
      "head": [
       "English",
       "Español"
      ],
      "rows": [
       [
        "First,",
        "Primero,"
       ],
       [
        "After that,",
        "Después de eso,"
       ],
       [
        "At the end of the day,",
        "Al final del día,"
       ]
      ]
     }
    }
   ]
  }
 ],
 "assessment": "demo-test"
}
```

### Campos nuevos de `lesson`

**`miniclass`**: una clase guiada, como un video interactivo. La app muestra cada pantalla, la relata con voz y frena en las preguntas. De 4 a 8 pantallas y 3 a 5 minutos.

- `slides[].title` (obligatorio) y `blocks`: lo que se ve. Poco texto: una idea por pantalla.
- `slides[].lines`: el guion. `["es", "…"]` se lee en español y `["en", "…"]` en inglés; para un diálogo, poné el nombre de quien habla. Frases cortas, como las diría una profesora. No leas la pantalla palabra por palabra.
- `slides[].ask`: un ejercicio que pueda corregir la app (no `writing` ni `speaking`). Cada dos o tres pantallas.
- `slides[].image`: un SVG o `data:image`. Opcional; nunca un enlace.

**`pronunciation`**: `title`, `focus` (la idea en una o dos oraciones), `blocks`, `words` `[["think", "/θɪŋk/", "consejo"]]`, `pairs` `[["ship", "sheep"]]` y `sentences` `[["English", "Español"]]`.

**`coach`**: qué dice el profesor antes de cada etapa: qué se practica y por qué. Claves: `review`, `vocabulary`, `pronunciation`, `practice`, `reading`, `listening`, `speaking`, `writing` y `quiz`. Una o dos oraciones.

```json
{
 "miniclass": {
  "title": "La rutina en dos ideas",
  "slides": [
   {
    "title": "Quién y qué hace",
    "blocks": [
     {
      "parts": [
       [
        [
         [
          "s",
          "I"
         ],
         [
          "v",
          "leave"
         ],
         [
          "c",
          "home early"
         ]
        ],
        "Salgo de casa temprano."
       ]
      ]
     }
    ],
    "lines": [
     [
      "es",
      "Para contar una rutina, primero decimos quién, y después qué hace."
     ],
     [
      "en",
      "I leave home early."
     ]
    ]
   },
   {
    "title": "Con he y she, el verbo cambia",
    "blocks": [
     {
      "table": {
       "head": [
        "I / you / we / they",
        "he / she / it"
       ],
       "rows": [
        [
         "work",
         "works"
        ],
        [
         "get up",
         "gets up"
        ]
       ]
      }
     }
    ],
    "lines": [
     [
      "es",
      "Con he, she o it, el verbo suma una ese."
     ],
     [
      "en",
      "She gets up at seven."
     ],
     [
      "es",
      "Ahora probá vos."
     ]
    ],
    "ask": {
     "id": "demo-m1",
     "type": "multiple_choice",
     "topic": "demo-routine",
     "question": "My sister ____ at nine.",
     "options": [
      "start",
      "starts"
     ],
     "answer": 1,
     "why": "_My sister_ es _she_: el verbo lleva _s_.",
     "wrong": {
      "0": "Falta la _s_ de tercera persona."
     }
    }
   },
   {
    "title": "Con qué frecuencia",
    "blocks": [
     {
      "formula": "Sujeto + usually + verbo"
     },
     {
      "tip": "La palabra de frecuencia va antes del verbo."
     }
    ],
    "lines": [
     [
      "es",
      "Si querés decir generalmente, usually va antes del verbo."
     ],
     [
      "en",
      "I usually have breakfast at home."
     ]
    ]
   }
  ]
 },
 "pronunciation": {
  "title": "La s del final",
  "focus": "La _s_ de _he, she, it_ no suena siempre igual.",
  "words": [
   [
    "works",
    "/wɜːrks/",
    "suena como s"
   ],
   [
    "leaves",
    "/liːvz/",
    "suena como un zumbido"
   ],
   [
    "watches",
    "/ˈwɑːtʃɪz/",
    "suma una sílaba"
   ]
  ],
  "pairs": [
   [
    "leave",
    "live"
   ],
   [
    "work",
    "works"
   ]
  ],
  "sentences": [
   [
    "She leaves early.",
    "Sale temprano."
   ]
  ]
 },
 "coach": {
  "practice": "Practicás la forma del verbo. Es lo que hace que una rutina suene bien.",
  "writing": "Escribís sobre vos, con las palabras de hoy."
 }
}
```

### Campos nuevos de `vocabulary`

| Campo | Formato |
|---|---|
| `ipa_us`, `ipa_uk` | Pronunciación en cada variante |
| `us`, `uk` | Cómo se escribe en cada una, si cambia |
| `register` | `formal`, `informal`, `professional` o `neutral` |
| `meanings` | `[{"es": "…", "example": "…", "example_es": "…"}]` |
| `examples`, `phrasals` | `[["English", "Español"]]` |
| `forms` | Conjugaciones: `[["Past simple", "went"]]` |
| `synonyms`, `antonyms` | Listas de palabras |
| `family` | `[["decision", "sustantivo", "decisión"]]` |
| `usage` | Diferencias de uso: texto o bloques |
| `mistakes` | `[["mal", "bien", "por qué"]]` |

Poné solo lo que aplique y sea correcto. Un campo que no corresponde se deja afuera.

```json
{
 "id": "demo-get-up",
 "en": "get up",
 "es": "levantarse",
 "type": "phrasal verb",
 "ipa": "/ɡet ʌp/",
 "level": "A2",
 "categories": [
  "routine"
 ],
 "example": "I get up at seven.",
 "example_es": "Me levanto a las siete.",
 "ipa_us": "/ɡet ˈʌp/",
 "ipa_uk": "/ɡet ˈʌp/",
 "register": "neutral",
 "meanings": [
  {
   "es": "levantarse de la cama",
   "example": "I get up early.",
   "example_es": "Me levanto temprano."
  },
  {
   "es": "ponerse de pie",
   "example": "She gets up from the chair.",
   "example_es": "Se levanta de la silla."
  }
 ],
 "examples": [
  [
   "They get up late on Sundays.",
   "Se levantan tarde los domingos."
  ]
 ],
 "forms": [
  [
   "Presente (he, she, it)",
   "gets up"
  ],
  [
   "Past simple",
   "got up"
  ],
  [
   "Past participle",
   "gotten up / got up"
  ],
  [
   "-ing",
   "getting up"
  ]
 ],
 "synonyms": [
  "rise"
 ],
 "antonyms": [
  "go to bed"
 ],
 "phrasals": [
  [
   "get back",
   "volver"
  ],
  [
   "get in",
   "entrar"
  ]
 ],
 "collocations": [
  "get up early",
  "get up late"
 ],
 "usage": [
  "_Wake up_ es despertarse; _get up_ es salir de la cama."
 ],
 "mistakes": [
  [
   "I get up me at seven.",
   "I get up at seven.",
   "En inglés no lleva _me_."
  ]
 ]
}
```

### Campo nuevo de los ejercicios

`more`: `[["English", "Español"]]`, dos o tres ejemplos nuevos que se abren desde la corrección.

## Semanas y clases

Las clases van de lunes a viernes: lunes, miércoles y viernes de 40 minutos; martes y jueves de 20.
El `id` de la clase la ubica sola en el calendario: `w` + semana con dos cifras + `d` + día (1 a 5). Una clase con otro `id` aparece aparte, en “Clases importadas”.

| Semana | Tema | `id` de las clases |
|---|---|---|
| 1 | Sentence Structure | `w01d1` a `w01d5` |
| 2 | Present Tenses | `w02d1` a `w02d5` |
| 3 | Past Tenses | `w03d1` a `w03d5` |
| 4 | Present Perfect | `w04d1` a `w04d5` |
| 5 | Future Tenses | `w05d1` a `w05d5` |
| 6 | Questions & Modal Verbs | `w06d1` a `w06d5` |
| 7 | Prepositions & Pronouns | `w07d1` a `w07d5` |
| 8 | Conditionals | `w08d1` a `w08d5` |
| 9 | Connecting Ideas | `w09d1` a `w09d5` |
| 10 | Business English | `w10d1` a `w10d5` |
| 11 | Real-life Communication | `w11d1` a `w11d5` |
| 12 | Consolidation | `w12d1` a `w12d5` |

Para cambiar los nombres o sumar semanas, usá `program`.

## Texto y bloques

En los textos en español sirven `**negrita**`, `_inglés en itálica_` y `\n` para saltar de línea. No uses HTML.

`explain[].blocks`, `notes.content` y casi todos los campos de `grammar` aceptan un texto o una lista de estos bloques:

| Bloque | Para qué |
|---|---|
| `"Un texto"` | Párrafo |
| `{"h": "Subtítulo"}` | Subtítulo |
| `{"list": ["a", "b"]}` | Lista |
| `{"formula": "Sujeto + verbo"}` | Fórmula destacada |
| `{"table": {"head": ["A", "B"], "rows": [["1", "2"]]}}` | Tabla: cada fila con las mismas columnas que `head` |
| `{"parts": [[[["s","I"],["v","work"]], "Trabajo."]]}` | Oración con colores. Claves: `s` sujeto, `x` auxiliar, `v` verbo, `c` complemento, `n` negación, `q` palabra de pregunta |
| `{"vs": [["mal", "bien", "por qué"]]}` | Incorrecto y correcto |
| `{"examples": [["English", "Español"]]}` | Ejemplos con audio |
| `{"timeline": {"points": [[20, "yesterday"]], "spans": [[30, 70, "now"]], "caption": "…", "alt": "…"}}` | Línea de tiempo: 0 es pasado, 50 es ahora y 100 es futuro. `alt` la describe para quien no la ve |
| `{"tip": "…"}` | Recuadro “Por qué” |

Dentro de `grammar`, una lista de solo textos se muestra como puntos.

## Ejercicios

El mismo formato sirve en clases, temas, evaluaciones y ejercicios sueltos.

| `type` | Campos propios |
|---|---|
| `multiple_choice`, `choose_tense` | `question`, `options` (2 o más), `answer`: posición de la correcta, **desde 0** |
| `true_false` | `question`, `answer`: `true` o `false` |
| `fill_blank`, `verb_conjugation` | `question` con `____`, `answer`: lista de lo que va en el espacio |
| `error_correction` | `question`: la oración con error, `answer`: lista de oraciones correctas |
| `translation` | `question` en español, `answer`: lista de traducciones válidas |
| `sentence_order` | `words`: partes desordenadas, `answer`: lista de oraciones válidas. Tienen que usar exactamente esas partes |
| `match_pairs` | `pairs`: `[["house", "casa"]]`, 2 o más |
| `dictation` | `answer`: lista con lo que se dicta. `say` si el audio es distinto |
| `spot_error` | `question`: la oración con error, `error`: la parte equivocada, copiada igual, `answer`: lista de lo que va en su lugar. `options` si preferís que elija en vez de escribir |
| `word_guess` | `question`: la pista, `answer`: la palabra. `letters` muestra algunas letras: `"l__p"` |
| `classify` | `groups` (2 a 4) y `cards`: `[["went", 1]]`, con la posición del grupo desde 0 |
| `memory` | `pairs` de tarjetas, de 2 a 8, sin repetir. Un lado puede ser una imagen |
| `conversation` | `steps`: ver “Conversaciones” |
| `writing`, `speaking` | `question`, `model` (respuesta modelo), `model_es`, `check` (lista para autoevaluarse), `useful`, `words_target` |

Comprensión lectora y auditiva: van en `reading` o `listening` de la clase, o en `passage` / `audio` de una evaluación, con cualquiera de los tipos de arriba.

Campos para todos:

- `why` (**obligatorio**, salvo en `writing`, `speaking`, `memory` y `conversation`): por qué la respuesta es correcta.
- `rule`: la regla. `example`: `["English", "Español"]`, un ejemplo más.
- `wrong`: por qué está mal cada error probable. En opciones, la clave es la posición (`{"0": "…"}`); en verdadero o falso, lo que se eligió (`{"true": "…"}`); en respuestas escritas, el texto equivocado.
- `topic`: `id` del tema de gramática. Con eso se arman la precisión por tema y Mis errores: ponelo siempre.
- `skill`: `grammar`, `vocabulary`, `reading`, `listening`, `writing` o `speaking`. Si falta, se deduce.
- `es`: la traducción de la respuesta. `level`: 1 fácil, 2 intermedio, 3 difícil.
- `parts`: la oración correcta con sus partes, `[["s","She"],["v","works"]]`, para mostrar sujeto, auxiliar, verbo y complemento. `timeline`: una línea de tiempo. Las dos aparecen en la corrección.
- `us` y `uk`: cómo se dice en cada variante. `mistake`: `id` de un error de `mistakes`; la respuesta actualiza su seguimiento.
- `context` y `hint`: se ven antes de responder, así que no pongas ahí la solución.

La corrección no distingue mayúsculas, puntuación ni contracciones (`it's` vale igual que `it is`). En `answer` poné **todas las variantes válidas**; la primera es la que se muestra.

## Un ejemplo de cada tipo

Cada ejemplo es un elemento de `items`. Son ejemplos de formato, no contenido del curso.

### `lesson`

**Portada e introducción (opcionales).** `intro`: dos o tres oraciones simples en español que cuentan qué se va a ver y para qué sirve; aparecen al abrir la clase, antes de los ejercicios. `cover`: la foto de portada, elegida entre `escribir`, `lampara`, `personas`, `manana`, `ciudad`, `escritorio`, `escuchar`, `equipo`, `charla`, `agenda`, `libros`, `musica`, `noche`, `telefono`, `historias`, `viaje`, `lista`, `recuerdos`, `reloj` y `festejo`. Conviene no repetir preguntas entre etapas.

Obligatorios: `id`, `title`, `goal`, `minutes`, `explain` y `exercises`. Una clase completa lleva además `review`, `examples`, `vocabulary` (ids de palabras), `reading`, `listening`, `speaking`, `writing`, `summary`, `quiz` y `homework`. Las etapas son: Review, Learn, Vocabulary, Practice, Play & Learn (sus `games`), Reading, Listening, Speaking, Writing, Assessment (`quiz`) y Class Notes (`summary`, con versión para imprimir). Cada parte que está suma un paso.
El ejemplo usa todos los tipos de bloque y de ejercicio.

```json
{
 "id": "w01d1",
 "title": "Clase de prueba",
 "minutes": 5,
 "goal": "Probar cómo funciona una clase. Se reemplaza por la definitiva.",
 "goals": [
  "Recorrer todos los pasos"
 ],
 "topics": [
  "sentence-structure"
 ],
 "review": {
  "intro": "Un repaso corto.",
  "exercises": [
   {
    "id": "w01d1-r1",
    "type": "fill_blank",
    "question": "My name ____ Ana.",
    "answer": [
     "is"
    ],
    "why": "_My name_ es singular.",
    "topic": "sentence-structure"
   }
  ]
 },
 "explain": [
  {
   "title": "Todos los bloques posibles",
   "blocks": [
    "Un párrafo común, con **negrita** e _inglés en itálica_.",
    {
     "h": "Un subtítulo"
    },
    {
     "formula": "Sujeto + verbo + complemento"
    },
    {
     "parts": [
      [
       [
        [
         "s",
         "I"
        ],
        [
         "v",
         "drink"
        ],
        [
         "c",
         "coffee"
        ]
       ],
       "Tomo café."
      ],
      [
       [
        [
         "x",
         "Do"
        ],
        [
         "s",
         "you"
        ],
        [
         "v",
         "drink"
        ],
        [
         "c",
         "coffee"
        ]
       ],
       "¿Tomás café?"
      ]
     ]
    },
    {
     "list": [
      "Primer punto",
      "Segundo punto"
     ]
    },
    {
     "table": {
      "head": [
       "Español",
       "English"
      ],
      "rows": [
       [
        "Es tarde.",
        "It is late."
       ]
      ]
     }
    },
    {
     "vs": [
      [
       "Is late.",
       "It is late.",
       "Falta el sujeto."
      ]
     ]
    },
    {
     "examples": [
      [
       "I drink tea.",
       "Tomo té."
      ]
     ]
    },
    {
     "timeline": {
      "points": [
       [
        20,
        "yesterday"
       ]
      ],
      "spans": [
       [
        35,
        65,
        "now"
       ]
      ],
      "caption": "0 es pasado, 50 es ahora y 100 es futuro.",
      "alt": "Un punto en el pasado y un tramo alrededor de ahora"
     }
    },
    {
     "tip": "Acá va el porqué de una regla."
    }
   ]
  }
 ],
 "examples": [
  [
   "I live here.",
   "Vivo acá."
  ],
  [
   "We need a table.",
   "Necesitamos una mesa."
  ]
 ],
 "vocabulary": [
  "lamp",
  "deadline"
 ],
 "exercises": [
  {
   "id": "w01d1-e1",
   "type": "multiple_choice",
   "question": "Which sentence is correct?",
   "options": [
    "Is a test.",
    "It is a test.",
    "It a test."
   ],
   "answer": 1,
   "why": "Toda oración necesita sujeto y verbo.",
   "rule": "Sujeto + verbo + complemento.",
   "wrong": {
    "0": "Falta el sujeto.",
    "2": "Falta el verbo."
   },
   "example": [
    "It is a book.",
    "Es un libro."
   ],
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e2",
   "type": "choose_tense",
   "question": "I ____ here every day.",
   "options": [
    "work",
    "worked",
    "am working"
   ],
   "answer": 0,
   "why": "“Every day” indica una rutina.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e3",
   "type": "fill_blank",
   "question": "She ____ a teacher.",
   "answer": [
    "is",
    "'s"
   ],
   "hint": "Verbo to be.",
   "why": "Con _she_ se usa _is_.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e4",
   "type": "verb_conjugation",
   "question": "go → ____ (past simple)",
   "answer": [
    "went"
   ],
   "why": "_Go_ es irregular.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e5",
   "type": "true_false",
   "question": "In English, the subject is optional.",
   "answer": false,
   "why": "El sujeto es obligatorio.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e6",
   "type": "match_pairs",
   "pairs": [
    [
     "house",
     "casa"
    ],
    [
     "table",
     "mesa"
    ],
    [
     "lamp",
     "lámpara"
    ]
   ],
   "why": "Son sus traducciones.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e7",
   "type": "sentence_order",
   "words": [
    "coffee",
    "I",
    "drink"
   ],
   "answer": [
    "I drink coffee"
   ],
   "why": "Sujeto, verbo y complemento.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e8",
   "type": "error_correction",
   "question": "Is late.",
   "answer": [
    "It is late."
   ],
   "wrong": {
    "He is late.": "Hablamos de la hora, no de una persona."
   },
   "why": "Falta el sujeto _it_.",
   "rule": "El sujeto no se omite.",
   "example": [
    "It is early.",
    "Es temprano."
   ],
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e9",
   "type": "translation",
   "question": "Necesito ayuda.",
   "answer": [
    "I need help.",
    "I need some help."
   ],
   "why": "_Necesito_ incluye el _yo_: en inglés se dice.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-e10",
   "type": "dictation",
   "answer": [
    "This is a test."
   ],
   "why": "Las palabras se unen al hablar: _this‿is‿a_.",
   "topic": "sentence-structure"
  }
 ],
 "reading": {
  "title": "A short text",
  "text": "Tom has a lamp. The lamp is blue.\n\nHe likes it.",
  "translation": "Tom tiene una lámpara. La lámpara es azul.\n\nLe gusta.",
  "questions": [
   {
    "id": "w01d1-l1",
    "type": "multiple_choice",
    "question": "What color is the lamp?",
    "options": [
     "Red",
     "Blue"
    ],
    "answer": 1,
    "why": "El texto dice _The lamp is blue._"
   }
  ]
 },
 "listening": {
  "title": "A short dialogue",
  "intro": "Escuchalo dos veces.",
  "lines": [
   [
    "Ana",
    "Hi, are you ready?",
    "Hola, ¿estás lista?"
   ],
   [
    "Ben",
    "Yes, I am.",
    "Sí."
   ]
  ],
  "questions": [
   {
    "id": "w01d1-a1",
    "type": "true_false",
    "question": "Ben is ready.",
    "answer": true,
    "why": "Dice _Yes, I am._"
   }
  ]
 },
 "speaking": {
  "question": "Introduce yourself.",
  "context": "Conocés a alguien nuevo.",
  "useful": [
   [
    "Nice to meet you.",
    "Mucho gusto."
   ]
  ],
  "model": "Hi, I'm Ana. Nice to meet you.",
  "model_es": "Hola, soy Ana. Mucho gusto.",
  "check": [
   "¿Dijiste el sujeto?"
  ],
  "topic": "sentence-structure"
 },
 "writing": {
  "question": "Write two sentences about your day.",
  "model": "I work in the morning. I read at night.",
  "model_es": "Trabajo a la mañana. Leo a la noche.",
  "check": [
   "¿Cada oración tiene sujeto?"
  ],
  "words_target": 15,
  "topic": "sentence-structure"
 },
 "summary": [
  "El sujeto va siempre."
 ],
 "quiz": [
  {
   "id": "w01d1-q1",
   "type": "error_correction",
   "question": "Is cold.",
   "answer": [
    "It is cold."
   ],
   "why": "Falta _it_.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-q2",
   "type": "multiple_choice",
   "question": "____ is my friend.",
   "options": [
    "She",
    "Her"
   ],
   "answer": 0,
   "why": "El sujeto es _she_.",
   "topic": "sentence-structure"
  }
 ],
 "homework": "Escribí una oración sobre tu mañana."
}
```

### `grammar`

Obligatorios: `id`, `title`, `category`, `what` y `examples` (10 o más). Un tema completo usa todos los campos.
`category`: `sentences`, `tenses`, `verbs`, `auxiliaries`, `modals`, `articles`, `nouns`, `adjectives`, `adverbs`, `pronouns`, `prepositions`, `connectors`, `questions`, `conditionals`, `comparatives`, `gerunds`, `passive`, `reported`.
`formulas`: `[forma, fórmula, ejemplo]`. `errors`: `[mal, bien, por qué]`.

```json
{
 "id": "sentence-structure",
 "title": "Tema de prueba: orden de la oración",
 "category": "sentences",
 "level": "A2",
 "keywords": "orden sujeto verbo",
 "what": [
  "El orden básico de una oración."
 ],
 "purpose": [
  "Para que se entienda quién hace qué."
 ],
 "use": [
  "En afirmaciones."
 ],
 "not_use": [
  "En preguntas el orden cambia."
 ],
 "timeline": {
  "spans": [
   [
    10,
    90,
    "every day"
   ]
  ],
  "caption": "Una rutina."
 },
 "structure": [
  {
   "formula": "Sujeto + verbo + complemento"
  }
 ],
 "formulas": [
  [
   "Afirmativa",
   "S + V + C",
   "I drink tea."
  ],
  [
   "Negativa",
   "S + don't + V",
   "I don't drink tea."
  ],
  [
   "Pregunta",
   "Do + S + V?",
   "Do you drink tea?"
  ]
 ],
 "affirmative": [
  "_I drink tea._"
 ],
 "negative": [
  "_I don't drink tea._"
 ],
 "question": [
  "_Do you drink tea?_"
 ],
 "short_answers": [
  "_Yes, I do._"
 ],
 "rules": [
  "El sujeto va siempre, porque el verbo solo no dice quién."
 ],
 "exceptions": [
  "En órdenes no va: _Sit down._"
 ],
 "signals": [
  "every day"
 ],
 "comparison": [
  {
   "table": {
    "head": [
     "Español",
     "English"
    ],
    "rows": [
     [
      "Trabajo.",
      "I work."
     ]
    ]
   }
  }
 ],
 "errors": [
  [
   "Is good.",
   "It is good.",
   "Falta el sujeto."
  ]
 ],
 "examples": [
  [
   "I need water.",
   "Necesito agua."
  ],
  [
   "I need time.",
   "Necesito tiempo."
  ],
  [
   "I need help.",
   "Necesito ayuda."
  ],
  [
   "I need a pen.",
   "Necesito una lapicera."
  ],
  [
   "I need a chair.",
   "Necesito una silla."
  ],
  [
   "I need more light.",
   "Necesito más luz."
  ],
  [
   "I need a break.",
   "Necesito un descanso."
  ],
  [
   "I need a table.",
   "Necesito una mesa."
  ],
  [
   "I need an idea.",
   "Necesito una idea."
  ],
  [
   "I need coffee.",
   "Necesito café."
  ]
 ],
 "summary": [
  "Sujeto, verbo y complemento."
 ],
 "exercises": [
  {
   "id": "ss-1",
   "type": "sentence_order",
   "words": [
    "tea",
    "likes",
    "Ana"
   ],
   "answer": [
    "Ana likes tea"
   ],
   "why": "Primero quién, después qué hace.",
   "topic": "sentence-structure"
  }
 ]
}
```

### `vocabulary`

Obligatorios: `id`, `en`, `es`, `categories`, `example` y `example_es`. No repitas palabras: si sirve para varias categorías, ponelas todas.

```json
{
 "id": "lamp",
 "en": "lamp",
 "es": "lámpara",
 "type": "sustantivo",
 "ipa": "/læmp/",
 "level": "A1",
 "categories": [
  "lighting",
  "furniture"
 ],
 "example": "The lamp is on the table.",
 "example_es": "La lámpara está en la mesa.",
 "collocations": [
  "table lamp",
  "turn on the lamp"
 ],
 "note": "Nota opcional."
}
```

Categorías disponibles:

- **Personal & Daily Life**: `family` (Familia y relaciones), `personality` (Personalidad), `emotions` (Emociones), `routine` (Rutina diaria), `home` (Casa y habitaciones), `furniture` (Muebles y objetos), `clothes` (Ropa), `food` (Comidas y bebidas), `cooking` (Cocina), `shopping` (Compras), `health` (Salud), `sports` (Deportes y gimnasio), `travel` (Viajes y transporte), `weather` (Tiempo y clima), `money` (Dinero y finanzas), `leisure` (Ocio), `organization` (Organización personal)
- **Professional English**: `jobs` (Trabajo y profesiones), `meetings` (Reuniones), `projects` (Project management), `tasks` (Task management), `software` (Tecnología y software), `appdev` (Desarrollo de aplicaciones), `crm` (CRM), `automation` (Automatizaciones), `support` (Atención al cliente), `marketing` (Marketing), `ecommerce` (E-commerce), `sales` (Ventas), `email` (Email communication), `presentations` (Presentaciones), `negotiation` (Negociaciones), `feedback` (Feedback), `problems` (Resolución de problemas), `goals` (Objetivos y planificación)
- **Lighting & Interior Design**: `lighting` (Iluminación), `materials` (Materiales), `textures` (Texturas), `dimensions` (Dimensiones), `colors` (Colores), `decor` (Decoración de interiores), `production` (Producción), `inventory` (Inventario), `shipping` (Envíos), `wholesale` (Ventas minoristas y mayoristas), `clients` (Atención al cliente en diseño)
- **English Building Blocks**: `verbs` (Verbos frecuentes), `irregular` (Verbos irregulares), `phrasal` (Phrasal verbs), `adjectives` (Adjetivos), `adverbs` (Adverbios), `nouns` (Sustantivos), `connectors` (Conectores), `collocations` (Collocations), `everyday` (Expresiones cotidianas), `professional` (Expresiones profesionales), `synonyms` (Sinónimos y antónimos), `families` (Word families), `falsefriends` (False friends), `similar` (Palabras que se confunden)

### `exercises`

```json
{
 "id": "ss-extra-1",
 "type": "translation",
 "question": "Trabajo acá.",
 "answer": [
  "I work here."
 ],
 "why": "El sujeto no se omite.",
 "topic": "sentence-structure"
}
```

### `verbs`

`group` es el patrón, por ejemplo “Las tres formas iguales”. `rank` ordena por frecuencia: 1 es el más usado. `examples`: primero en pasado, después con participio.

```json
{
 "id": "go",
 "en": "go",
 "past": "went",
 "pp": "gone",
 "es": "ir",
 "ipa": [
  "/ɡoʊ/",
  "/went/",
  "/ɡɔːn/"
 ],
 "group": "Los tres distintos",
 "rank": 1,
 "examples": [
  [
   "I went home.",
   "Fui a casa."
  ],
  [
   "She has gone home.",
   "Se fue a su casa."
  ]
 ]
}
```

### `phrases`

Cada frase va `[versión simple, versión natural, español]`.

```json
{
 "id": "start-meeting",
 "title": "Empezar una reunión",
 "items": [
  [
   "Let's start.",
   "Shall we get started?",
   "¿Empezamos?"
  ]
 ]
}
```

### `practice`

De speaking:

```json
{
 "id": "sp-hello",
 "kind": "speaking",
 "group": "Daily conversations",
 "question": "Say hello to a neighbor.",
 "context": "Lo cruzás en la puerta.",
 "useful": [
  [
   "How are you?",
   "¿Cómo estás?"
  ]
 ],
 "model": "Hi! How are you?",
 "model_es": "¡Hola! ¿Cómo estás?",
 "check": [
  "¿Hiciste una pregunta?"
 ]
}
```

De listening. Cada línea va `[quién, inglés, español]`; las voces se alternan por persona. No hacen falta archivos de audio: lee el navegador.

```json
{
 "id": "li-cafe",
 "kind": "listening",
 "group": "Vida diaria",
 "level": "A2",
 "title": "At the café",
 "intro": "Escuchá qué pide.",
 "lines": [
  [
   "Waiter",
   "What would you like?",
   "¿Qué te gustaría?"
  ],
  [
   "Customer",
   "A coffee, please.",
   "Un café, por favor."
  ]
 ],
 "questions": [
  {
   "id": "li-cafe-1",
   "type": "multiple_choice",
   "question": "What does the customer want?",
   "options": [
    "Tea",
    "Coffee"
   ],
   "answer": 1,
   "why": "Dice _A coffee, please._"
  }
 ]
}
```

Grupos de speaking sugeridos: Daily conversations, Work meetings, Daily updates, Job interviews, Explaining projects, Giving opinions, Problem solving, Client communication.

### `games`

Los juegos son parte de la clase: aparecen en la etapa Play & Learn, después de la práctica. Los de semana cierran las 5 clases.

- Obligatorios: `id`, `game`, `title`, y `lesson` (id de la clase) o `week` (número de semana).
- Contenido: `items` (ejercicios con el formato de arriba), `source` (la app arma las preguntas con lo que ya importaste, sin repetirlo) o los dos.
- `source`: `grammar`, `lessons`, `exercises`, `vocabulary`, `categories` y `verbs` son listas de ids (`verbs` puede ser `true`: todos). `mistakes: true` usa los errores reales de la alumna. `max` es la cantidad máxima que sale de ahí. Primero salen los que toca repasar y los que falló, y la dificultad sube con sus resultados.
- Opcionales: `instructions`, `topics` (ids de gramática; el primero vale para los `items` que no traen `topic`), `order`, `level` (1 a 3), `time_limit` (segundos del modo con tiempo, que es optativo), `scoring` (`first`: puntos a la primera; `retry`: después de practicar; `time_bonus`) y `review` (`false` para que no vuelvan en los repasos).

| `game` | Para qué | `type` que mejor le van |
|---|---|---|
| `sentence_builder` | Armar oraciones | `sentence_order` con `parts` |
| `error_detective` | Encontrar y corregir errores | `spot_error`, `error_correction` |
| `tense_challenge` | Elegir y conjugar tiempos | `choose_tense`, `verb_conjugation`, con `timeline` |
| `memory_match` | Pares: traducción, imagen, conjugación o significado | `memory` |
| `word_challenge` | Descubrir palabras, sinónimos, familias, contexto | `word_guess`, `match_pairs`, `fill_blank` |
| `verb_master` | Verbos regulares e irregulares | `verb_conjugation`, `classify` |
| `listen_guess` | Entender y escribir lo que se oye | `dictation`, o cualquiera con `say` |
| `american_british` | Diferencias entre EE. UU. y Reino Unido | `multiple_choice`, `match_pairs`, con `us` y `uk` |
| `conversation` | Charlas cotidianas | `conversation` |
| `meeting` | Reuniones de trabajo | `conversation` |
| `beat_mistakes` | Superar errores propios | Solo `source: {"mistakes": true}`; `items` con `mistake` si querés sumar |
| `mixed` | Integrador de fin de semana | Cualquiera, o `source.lessons` con las 5 clases |

Elegí **1 a 3 juegos por clase**, según el tema: oraciones, `sentence_builder` y `error_detective`; tiempos, `tense_challenge` y `verb_master`; vocabulario, `memory_match` y `word_challenge`; condicionales, `conversation`; negocios, `meeting`. Y **al menos un integrador por semana**. Entre 5 y 10 `items` por juego. Si una semana no trae integrador, la app arma uno con sus clases.
En cada `item` completá `why`, `rule`, `example`, `es` y `wrong`: eso es lo que se lee después de cada respuesta.

```json
{
 "id": "w01d1-g1",
 "game": "sentence_builder",
 "title": "Armá la oración",
 "items": [
  {
   "id": "w01d1-g1-1",
   "type": "sentence_order",
   "words": [
    "she",
    "works",
    "here"
   ],
   "answer": [
    "She works here"
   ],
   "es": "Trabaja acá.",
   "parts": [
    [
     "s",
     "She"
    ],
    [
     "v",
     "works"
    ],
    [
     "c",
     "here"
    ]
   ],
   "rule": "Sujeto + verbo + complemento.",
   "example": [
    "He lives here.",
    "Vive acá."
   ],
   "why": "Explicación de prueba.",
   "topic": "sentence-structure"
  },
  {
   "id": "w01d1-g1-2",
   "type": "sentence_order",
   "words": [
    "you",
    "do",
    "here?",
    "work"
   ],
   "context": "Armá una pregunta.",
   "answer": [
    "Do you work here?"
   ],
   "es": "¿Trabajás acá?",
   "parts": [
    [
     "x",
     "Do"
    ],
    [
     "s",
     "you"
    ],
    [
     "v",
     "work"
    ],
    [
     "c",
     "here?"
    ]
   ],
   "why": "Explicación de prueba.",
   "topic": "sentence-structure"
  }
 ],
 "lesson": "w01d1",
 "order": 1,
 "topics": [
  "sentence-structure"
 ],
 "level": 1,
 "instructions": "Ordená las palabras. Después vas a ver qué función cumple cada una.",
 "source": {
  "grammar": [
   "sentence-structure"
  ],
  "max": 2
 }
}
```

**Conversaciones.** En `steps`, cada momento tiene `who`, `says`, `es` y `choices`. En cada opción: `quality` es `best` (la más natural), `ok` (correcta, con una mejor) u `off` (no encaja), `why` lo explica y `register` puede ser `formal`, `informal`, `professional` o `neutral`. Siempre hace falta una `best`. `next` lleva a otro momento por su `id`, o a `"end"`; sin `next`, sigue el siguiente. Un momento sin `choices` cierra la charla.

```json
{
 "id": "s1-reunion",
 "game": "meeting",
 "title": "Reunión de avance",
 "items": [
  {
   "id": "s1-reunion-1",
   "type": "conversation",
   "context": "Reunión semanal del proyecto.",
   "steps": [
    {
     "id": "start",
     "who": "Manager",
     "says": "Can you give us a quick update?",
     "es": "¿Nos das una actualización rápida?",
     "choices": [
      {
       "text": "Sure. We finished the design, and we're testing it now.",
       "es": "Claro. Terminamos el diseño y lo estamos probando.",
       "quality": "best",
       "register": "professional",
       "why": "Dice qué está hecho y qué sigue.",
       "next": "dates"
      },
      {
       "text": "Could you give me a minute to check?",
       "es": "¿Me das un minuto para revisar?",
       "quality": "ok",
       "register": "professional",
       "why": "Es correcto pedir tiempo, aunque conviene llegar con el dato.",
       "next": "dates"
      },
      {
       "text": "I no have updates.",
       "quality": "off",
       "why": "Falta el auxiliar: _I don't have any updates._"
      }
     ]
    },
    {
     "id": "dates",
     "who": "Client",
     "says": "What if we miss the deadline?",
     "es": "¿Y si no llegamos a la fecha?",
     "choices": [
      {
       "text": "Good question. I'd suggest moving the launch to Friday.",
       "es": "Buena pregunta. Sugeriría pasar el lanzamiento al viernes.",
       "quality": "best",
       "register": "professional",
       "why": "_I'd suggest_ propone sin imponer.",
       "next": "end"
      },
      {
       "text": "It is not my problem.",
       "quality": "off",
       "register": "informal",
       "why": "Suena cortante en una reunión."
      }
     ]
    }
   ]
  }
 ],
 "week": 1,
 "order": 8
}
```

**Imágenes.** En `memory` y en `vocabulary.image`: un dibujo `<svg …>…</svg>` simple con `xmlns`, o `data:image/png;base64,…` de hasta 200 KB. Los enlaces a internet no funcionan.

### `assessments`

`kind`: `diagnostic` (inicial), `weekly` (con `week`) o `integrative` (semanas 4, 8 y 12). Writing y speaking se autoevalúan y se muestran aparte de lo que corrige la app.

```json
{
 "id": "week-1",
 "kind": "weekly",
 "week": 1,
 "title": "Evaluación de prueba",
 "description": "Dos minutos",
 "intro": "Para probar el motor de evaluaciones.",
 "minutes": 2,
 "parts": [
  {
   "skill": "grammar",
   "exercises": [
    {
     "id": "week-1-g1",
     "type": "error_correction",
     "question": "Is my house.",
     "answer": [
      "It is my house."
     ],
     "why": "Falta el sujeto.",
     "topic": "sentence-structure"
    }
   ]
  },
  {
   "skill": "reading",
   "passage": {
    "title": "A note",
    "text": "The meeting is at ten."
   },
   "exercises": [
    {
     "id": "week-1-r1",
     "type": "multiple_choice",
     "question": "What time is the meeting?",
     "options": [
      "9:00",
      "10:00"
     ],
     "answer": 1,
     "why": "_At ten._"
    }
   ]
  },
  {
   "skill": "listening",
   "audio": {
    "lines": [
     [
      "Ana",
      "The box is red.",
      "La caja es roja."
     ]
    ]
   },
   "exercises": [
    {
     "id": "week-1-l1",
     "type": "dictation",
     "answer": [
      "The box is red."
     ],
     "why": "Se escucha completo."
    }
   ]
  },
  {
   "skill": "writing",
   "exercises": [
    {
     "id": "week-1-w1",
     "type": "writing",
     "question": "Write one sentence about your home.",
     "model": "My home is small.",
     "model_es": "Mi casa es chica.",
     "check": [
      "¿Tiene verbo?"
     ],
     "words_target": 6
    }
   ]
  },
  {
   "skill": "speaking",
   "exercises": [
    {
     "id": "week-1-s1",
     "type": "speaking",
     "question": "Say your name and your city.",
     "model": "I'm Ana, and I live in Rosario.",
     "check": [
      "¿Usaste _I_?"
     ]
    }
   ]
  }
 ]
}
```

### `notes`

```json
{
 "id": "nota-1",
 "title": "Nota de prueba",
 "content": [
  "Un párrafo.",
  {
   "tip": "Acepta los mismos bloques que las explicaciones."
  }
 ]
}
```

### `mistakes`

```json
{
 "id": "err-agree",
 "wrong": "I am agree.",
 "right": "I agree.",
 "explanation": "_Agree_ ya es un verbo.",
 "topic": "sentence-structure",
 "lesson": "w01d1",
 "count": 2,
 "examples": [
  [
   "We agree.",
   "Estamos de acuerdo."
  ]
 ]
}
```

### `results`

Notas que pone el profesor, por ejemplo después de una charla. Se muestran aparte, como “Evaluado por tu profesor”.

```json
{
 "id": "speaking-sample",
 "title": "Charla de prueba",
 "date": "2027-01-04",
 "skills": {
  "speaking": {
   "score": 6,
   "max": 10
  },
  "writing": {
   "score": 7,
   "max": 10
  }
 },
 "feedback": "Comentario del profesor."
}
```

### `program`

```json
{
 "id": "week-01",
 "week": 1,
 "title": "Sentence Structure",
 "topics": [
  "Sujeto, verbo y complemento",
  "Verbo to be"
 ],
 "lessons": [
  {
   "id": "w01d1",
   "title": "Clase 1",
   "minutes": 40
  },
  {
   "id": "w01d2",
   "title": "Clase 2",
   "minutes": 20
  },
  {
   "id": "w01d3",
   "title": "Clase 3",
   "minutes": 40
  },
  {
   "id": "w01d4",
   "title": "Clase 4",
   "minutes": 20
  },
  {
   "id": "w01d5",
   "title": "Clase 5",
   "minutes": 40
  }
 ]
}
```

### `categories`

```json
{
 "id": "garden",
 "name": "Jardín",
 "group": "Personal & Daily Life"
}
```

## Lo que la app le devuelve a ChatGPT

Desde Mi progreso, “Compartir avance con ChatGPT” genera un JSON con `"kind": "progress"`: clases hechas, próxima clase, precisión por tema (`first_try_accuracy`, en porcentaje, con `status` y días de práctica), resultados de los juegos (a la primera y después de practicar), errores pendientes, vocabulario difícil y evaluaciones separadas en `auto_corrected`, `self_assessed` y `teacher_assessed`. Los textos de writing van solo si la alumna lo elige. Sirve para personalizar las clases siguientes; no se importa.

## Qué pasa al importar

1. La app revisa cada elemento y muestra qué es nuevo, qué se actualiza y qué ya estaba igual.
2. Lo que tiene errores queda afuera, con el motivo, y el resto se puede importar igual.
3. Se pueden elegir varios archivos a la vez, hasta 30 MB en total.
4. La última importación se puede deshacer.
5. Con `"sample": true` en el sobre, el contenido queda marcado como muestra. Al importar el definitivo con el mismo `id` se reemplaza, y lo practicado con la muestra no cuenta.

## Versiones

`version` es `mayor.menor`. La app acepta cualquier `1.x`. Un cambio que rompa el formato pasaría a `2.0`.
