---
name: frontend-maestro
description: 'Diseña y construye interfaces de primer nivel, web o nativas. Cubre apps y dashboards potentes para expertos y fáciles para novatos, landings de producto y webs de marca, entretenimiento o portfolio muy llamativas que rompen la norma (scrollytelling, tipografía gigante, WebGL, estilo tráiler). Todo accesible y rápido, con una estética actual que investiga en internet en cada encargo, y sin el aspecto genérico de IA. Úsala siempre que vayas a crear, rediseñar, maquetar o pulir cualquier UI: web, landing, app, pantalla, componente, formulario, dashboard, panel de admin, portfolio, prototipo o artefacto HTML, en cualquier stack (HTML/CSS, React, Vue, Svelte, Astro, Tailwind, Electron, SwiftUI, Jetpack Compose, Flutter, React Native, WinUI, WPF, terminal). Aplica aunque el usuario no diga "diseño" ni "frontend", y también cuando algo "se ve feo", "genérico", "anticuado" o "poco profesional". No la uses para backend sin UI. Para el gráfico en sí usa dataviz; esta skill se ocupa de lo que lo rodea.'
---

# Frontend maestro

Objetivo: que cada interfaz parezca hecha hoy por un equipo de producto de primer nivel. Debe ser clara para quien llega por primera vez, rápida para quien la usa a diario, accesible, ligera y con identidad propia, no la media de internet. Cuando el encargo lo pide, debe ser espectacular: una web que se salta la norma para emocionar, como un tráiler.

Los modelos tienden a la media: Inter, degradado morado, hero centrado con tres tarjetas, emojis como iconos. Esta skill existe para sustituir los defaults por decisiones deliberadas. Ante cualquier elección visual, pregúntate si la tomas por el sujeto del encargo o por inercia.

## Cómo usarla

Escala el proceso al tamaño del encargo:

| Encargo | Qué haces |
|---|---|
| Retoque (color, espaciado, un botón) | Aplica el "Suelo de calidad" del paso 5 con los tokens del proyecto. Sin brief ni investigación. |
| Componente o pantalla en un proyecto con sistema propio | Lee sus tokens, componentes y tono, y haz los pasos 4 a 7 con ellos. No inventes un estilo nuevo. |
| Página, app o web nueva | Todos los pasos. |
| "Mejora esto" o "se ve genérico" | Pasos 1 a 3 sobre lo que existe, la lista anti-slop de `direccion.md` y el paso 7. |

- En un proyecto existente manda su sistema: tokens, componentes, iconos y tono. Reutiliza antes de crear y rediseña solo si te lo piden.
- Fuera del navegador (app nativa, de escritorio o de terminal), lee antes `nativo.md`: la base es la plataforma, no la receta web, y cambian los tokens, la accesibilidad y las capturas.
- Si está activa la skill desarrollo-bugless, ella lleva el proceso. Esta aporta el criterio de UI a `diseno.md`, a las pantallas y a la revisión visual.

Referencias. Lee solo las que toque, cuando toque:

| Fichero | Cuándo |
|---|---|
| [references/direccion.md](references/direccion.md) | UI nueva o rediseño: cómo investigar lo actual, base de 2026, catálogo de direcciones estéticas, recetas de estilo, lista anti-slop |
| [references/sistema.md](references/sistema.md) | Al crear tokens: color OKLCH, tipografía y carga de fuentes, espaciado, radios, sombras, motion |
| [references/expresivo.md](references/expresivo.md) | Modo Escaparate, o un hero ambicioso en modo Producto |
| [references/apps.md](references/apps.md) | Modo Herramienta: capas para novatos y expertos, paleta de comandos, atajos, tablas, móvil, UI de IA |
| [references/interaccion.md](references/interaccion.md) | Formularios, estados (vacío, carga, error…), notificaciones, deshacer, microcopy |
| [references/css.md](references/css.md) | Layout y responsive; qué CSS y HTML nativo usar ya en 2026 y qué no |
| [references/rendimiento.md](references/rendimiento.md) | Imágenes, fuentes, vídeo, WebGL, Core Web Vitals |
| [references/accesibilidad.md](references/accesibilidad.md) | Componentes interactivos, animación, contraste, dudas de WCAG 2.2 |
| [references/normas.md](references/normas.md) | Proyecto que va a durar: tokens como datos (DTCG, Style Dictionary), linters que rechazan valores sueltos (Stylelint, Tailwind, ESLint, TypeScript), axe y regresión visual en CI |
| [references/nativo.md](references/nativo.md) | UI fuera del navegador: SwiftUI, Compose, Flutter, React Native, WinUI o WPF, Qt, terminal, y apps de escritorio con webview. Qué se transfiere, convenciones de cada plataforma, tokens nativos, accesibilidad y capturas |
| [references/revision.md](references/revision.md) | Paso 7, siempre antes de entregar |

## 1. Elige el modo

Cada encargo cae en un punto de este dial. El modo decide cuánto puedes romper la norma.

| | Herramienta | Producto | Escaparate |
|---|---|---|---|
| Ejemplos | app, dashboard, admin, editor, CRM, ajustes, flujo interno | landing SaaS, e-commerce, docs, blog, web corporativa | marca, videojuego, película, música, moda, evento, campaña, lanzamiento, portfolio creativo |
| Manda | completar tareas rápido y sin errores | entender, confiar y convertir | emocionar y ser recordada |
| Convenciones | se respetan: navegación, controles, atajos | se respetan en navegación, formularios y checkout | se pueden romper la retícula, el ritmo, la tipografía y el scroll |
| Expresión | sobria, sobre la base de herramienta moderna (`direccion.md` §2). La personalidad va en el acento, las microinteracciones y los estados vacíos | media-alta: hero con carácter, secciones con ritmo, una firma | máxima: la experiencia es el producto |
| Motion | funcional, menos de 300 ms | un momento orquestado en el hero y reveals discretos | coreografía de scroll, transiciones de página, WebGL |

Señales del prompt:
- Lleva a Herramienta: "app", "panel", "gestionar", "interno", "herramienta", "CRUD".
- Lleva a Escaparate: "llamativo", "impactante", "épico", "rompedor", "que impresione", "tipo Apple", "tipo GTA", "de Awwwards".
- Si dudas entre dos modos, elige el más sobrio cuando hay tareas que completar y el más expresivo cuando el objetivo es la marca.
- Una misma web puede mezclar modos: home en Escaparate y checkout en Herramienta.

**Suelo de todos los modos.** Romper la norma nunca rompe esto:
- El texto que hay que leer tiene contraste AA.
- Todo funciona con teclado y el foco se ve.
- Se respeta `prefers-reduced-motion`.
- Carga rápido.
- Siempre hay una salida visible: navegación, saltar la intro, pausar el vídeo.
- El contenido es HTML real, no imagen ni canvas.

## 2. Investiga lo de ahora

La estética caduca rápido, y lo que esta skill cuenta como actual es solo la base de 2026 (`direccion.md`). En cada UI nueva o rediseño, busca en internet qué se hace hoy para este tipo de producto, usando el año de la fecha actual y no el de la skill:

| Modo | Búsquedas | Qué buscar |
|---|---|---|
| Herramienta | 1-2 | Patrones actuales del tipo de app ("<tipo de app> UX patterns <año>") y cómo se ven hoy las apps de referencia (galerías y changelogs de `direccion.md`). Los sistemas de diseño enterprise enseñan comportamiento, no estética |
| Producto | 1-2 | Tendencias del sector y landings premiadas recientes del mismo tipo de producto |
| Escaparate | 2-4 | Webs premiadas este año y del sector (Awwwards, FWA, Codrops); técnicas y librerías nuevas |

- Saca decisiones concretas (paleta, tipografía, layout, técnica), no inspiración genérica. Anota en el brief lo que adoptas y de dónde sale.
- Si algo choca con la base de 2026, gana lo nuevo cuando lo respaldan varias fuentes fiables. Las reglas de usabilidad, accesibilidad y rendimiento no caducan con la moda.
- Comprueba también el soporte del CSS nuevo que pienses usar, porque cambia cada pocos meses (webstatus.dev, MDN).
- Fuentes, consultas y URLs de galerías en `direccion.md`. Los buscadores devuelven sobre todo listas genéricas de agencias; si pasa, abre directamente las galerías con WebFetch.
- Sin acceso a internet, usa la base y dilo en la entrega.

## 3. Escribe el brief antes del código

Unas diez líneas. Escríbelas enteras como comentario en la cabecera del fichero de tokens, para que la dirección sobreviva a la compactación del contexto. En el chat, antes de construir, basta con anunciar la dirección y la firma en una o dos líneas. Son lo que separa un diseño de la media:

1. **Sujeto**: qué es, para quién y cuál es la tarea o la emoción principal.
2. **Modo**.
3. **Dirección**: un nombre concreto y evocador sacado del sujeto: su material, su época, su subcultura, su lugar. Por ejemplo "cartel de boxeo de los 70", "instrumental suizo de laboratorio", "atardecer de Miami con neón", "catálogo botánico japonés". Un adjetivo genérico como "moderno y limpio" no vale. Hay un catálogo en `direccion.md`.
   - En Herramienta la base es el género, la herramienta moderna (`direccion.md` §2), y la dirección solo tiñe el acento, la firma y los estados vacíos.
   - Nunca conviertas en estética el artefacto burocrático del sujeto (libro de registro, ficha, formulario de oficina): sale un ERP.
   - Si la dirección no viene dada, propón de 4 a 6 candidatas de al menos 3 familias del catálogo y elige con `scripts/sorteo.cjs` (`direccion.md` §7). Sin azar real ni historial, el modelo repite la misma dirección en cada encargo.
   - En un portfolio, la dirección sale de la persona (disciplina, obra, referencias), no del género "portfolio creativo".
4. **Paleta**: de 4 a 6 colores con rol (fondo, superficie, texto, acento, apoyo), en OKLCH. Un color dominante con acentos nítidos rinde más que una paleta tímida repartida a partes iguales.
5. **Tipografía**: una display y una de texto, más una mono si hay datos o código, cada una con su porqué. No elijas Inter, Roboto o Space Grotesk por inercia. En Herramienta, una grotesca de interfaz actual (`sistema.md`). Las fuentes de oficina (IBM Plex, Open Sans, Roboto, Segoe, Source Sans) leen como software corporativo.
6. **Firma**: un único elemento memorable. Puede ser un titular gigante recortado con la imagen, una textura, una transición, un cursor, una ilustración o un uso del color. Uno solo, no diez.
7. **Motion**: el nivel y el momento principal.
8. **Layout**: boceto ASCII de la primera pantalla. Va en el comentario del brief; al usuario solo se lo enseñas si le haces la pregunta de abajo.

Contrasta el brief con la lista anti-slop de `direccion.md`. Si coincide con un cliché, cámbialo, pero no por el cliché de la segunda ola: crema con serif y terracota, o casi negro con un acento verde ácido.

Pregunta al usuario solo si se cumplen tres condiciones: la UI es nueva, no se deduce ni el modo ni la dirección, y el proyecto no tiene diseño propio. En ese caso haz una única pregunta con las 3 direcciones que da `sorteo.cjs --n=3`, cada una con un boceto ASCII que dibujas tú (campo `preview`), y guarda la elegida con `--guardar`. Un portfolio del que no sabes la disciplina ni la obra de la persona cuenta como dirección no deducible. En cualquier otro caso, decide y anuncia la dirección en una línea para que el usuario pueda corregirla.

Si generas varias UIs, varía entre ellas el tema claro u oscuro, la familia tipográfica y la estructura de página. Cambiar el default de siempre por un "alternativo favorito" fijo es otro default.

## 4. Monta el sistema

Todos los tokens van en un solo sitio: variables CSS en `:root`, o `@theme` en Tailwind v4. Ningún valor visual queda suelto fuera de ellos. Eso mantiene la UI coherente y permite cambiarla de golpe. Valores y snippets en `sistema.md`.

- **Color**: dos capas, primitivos y semánticos (`--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--border`, `--accent`, `--accent-fg`, `--success`, `--warning`, `--danger`, `--info`). Escríbelos en OKLCH, con los neutros tintados del matiz de marca. Si hay tema claro y oscuro, usa `light-dark()`.
- **Tipografía**: escala modular de ratio 1.2 en apps, 1.25-1.333 en editorial y 1.5 o más en display. Tamaños en `rem`, y `clamp()` solo en titulares.
- **Espacio**: escala de 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Radios y sombras**: por rol (control, tarjeta, overlay), no uno para todo, y dentro de una sola familia (afilada, suave o redonda).
- **Motion**: duraciones y curvas con nombre.
- **Iconos**: un solo set SVG (Lucide, Phosphor o Tabler) con un solo grosor. Para logos o imágenes del usuario, `<img>`. Nunca emojis, ni como iconos ni como marca de proyectos, equipos o espacios, aunque los elija el usuario.
- **Que se cumpla solo**: en un proyecto que va a durar, haz que una máquina rechace lo que no sale de los tokens: Stylelint, el tema de Tailwind cerrado, ESLint y props tipadas (`normas.md`). En un proyecto existente, propónlo en vez de imponerlo.
- **Nativo**: los mismos tokens en DTCG, generados a Swift, Kotlin, Dart o XAML, y montados en el tema de la plataforma (`nativo.md` §10).

## 5. Construye

Construye de dentro afuera, para que el efecto no tape una estructura floja:
1. Contenido real y HTML semántico.
2. Layout.
3. Tokens.
4. Estados.
5. Interacción y motion.
6. Pulido.

**Stack**: el del proyecto. En un proyecto nuevo:

| Caso | Stack |
|---|---|
| Página única, artefacto o prototipo | HTML, CSS y el JS mínimo, en un solo fichero |
| Web de contenido o de marca con varias páginas | Astro (islas) con CSS propio |
| App React | Tailwind v4 con shadcn/ui re-tematizado (tokens, radios y fuente propios; sin re-tematizar sale el look genérico). React Aria si hay formularios o fechas complejos |
| App nativa o de escritorio | La que pida el usuario o la nativa de cada plataforma, con sus componentes de sistema (`nativo.md`) |
| Motion de Escaparate | CSS nativo primero. GSAP con ScrollTrigger para coreografías (gratis desde 2025, plugins incluidos). Lenis solo en Escaparate. Three.js o React Three Fiber para 3D |

Usa lo nativo antes que una librería: `<dialog>`, `popover`, `<details name>`, `command`/`commandfor`, `@starting-style`, animaciones ligadas al scroll, anchor positioning. `css.md` dice qué está listo para usarse.

### Suelo de calidad

Aplica en todos los modos. Detalle en las referencias.

**Claridad, jerarquía y carga cognitiva**
- Cada contexto (vista, panel de detalle, modal, barra de lote) tiene una acción principal, la más visible, y un solo botón primario. Si dos contextos están abiertos a la vez, el primario de cada uno vive en su zona y no compiten. Las acciones secundarias llevan menos peso.
- Construye la jerarquía con tamaño, peso y espacio antes que con color o cajas. Agrupa por proximidad: el espacio dentro de un grupo es la mitad o un tercio del espacio entre grupos.
- Muestra lo frecuente. Lo raro va detrás de una revelación progresiva de 2 niveles como mucho: oculto, nunca eliminado. Con defaults sensatos, el camino feliz no requiere tocar nada.
- Prueba de los 5 segundos: ¿se entiende qué es esto y qué hay que hacer?

**Consistencia y familiaridad**
- La misma acción usa el mismo componente, el mismo texto y el mismo sitio en toda la UI.
- En Herramienta y Producto, respeta las convenciones: el logo arriba a la izquierda lleva al inicio, los enlaces parecen enlaces, Esc cierra, Ctrl/⌘+Z deshace, Ctrl/⌘+K busca. En Escaparate, rompe la retícula pero no los gestos básicos.

**Affordance**
- Lo pulsable parece pulsable: tiene forma, `cursor: pointer`, hover y active. Nada clicable parece texto plano y ningún texto plano parece botón.
- Cada control tiene sus estados: default, hover, active, focus-visible, disabled y loading, y selected o checked cuando aplica.

**Feedback**
- Toda acción responde en menos de 100 ms, aunque sea con el estado pressed. Si tarda más de 1 s, muestra un indicador. Si tarda más de 10 s, muestra progreso y una forma de cancelar.
- Comunica el resultado donde mira el usuario, inline. Los toasts son solo para confirmaciones no críticas.

**Prevención de errores y control del usuario**
- Orden de preferencia: prevenir, luego deshacer, luego confirmar.
  - Lo reversible se deshace con un toast con "Deshacer" de 5 a 10 s.
  - La confirmación queda para lo irreversible. Nombra el objeto y la consecuencia, y usa un botón con verbo y objeto.
- Valida al salir del campo y al enviar. El mensaje va junto al campo y nunca se borra lo escrito.
- Todo proceso largo se puede cancelar, y todo overlay se cierra con Esc y con un botón visible.

**Estados vacíos y de carga.** Cada vista con datos tiene estos estados:
- Vacío por primera vez: explica para qué es y da la primera acción.
- Sin resultados: repite el filtro y ofrece cómo salir.
- Cargando: skeleton con la forma real del contenido.
- Error: qué pasó y "Reintentar", sin perder datos.
- Sin permiso.
- Éxito.
- Contenido extremo: textos muy largos y 0, 1 o 10 000 elementos.

**Microcopy**
- Los botones llevan verbo y objeto ("Crear proyecto"), no "Enviar" ni "OK".
- Los errores dicen qué pasó y cómo seguir, sin culpar ni usar jerga ("¡Ups!", "Error 500", "inválido").
- Un término por concepto, y un solo tratamiento (tú o usted).
- Texto real: nunca lorem ipsum ni cifras inventadas que pasen por reales.

**Legibilidad**
- Cuerpo de 16 px o más; en apps densas, 14 px como mínimo.
- De 45 a 75 caracteres por línea.
- Interlineado de 1.5 en el cuerpo y de 1.05 a 1.2 en titulares, con tracking negativo en display grande.
- `tabular-nums` en cifras y `text-wrap: balance` en titulares.
- Contraste WCAG 2: 4.5:1 en texto, 3:1 en texto grande, iconos y bordes de controles. Para texto sobre imagen o vídeo, pon un velo o un degradado y mide el peor punto.

**Color**
- Un color dominante, un acento, neutros tintados y los semánticos.
- El estado nunca se transmite solo con color: añade icono o texto.
- En modo oscuro, ni negro puro ni blanco puro, y la elevación se marca con luminosidad.

**Espaciado y alineación**
- Todo espacio, margen y radio sale de la escala de 4 px: nada de 13 o 22 px. Los tamaños de letra salen de la escala tipográfica, aunque den valores como .83rem.
- Alinea a una retícula, con los bordes del texto alineados entre bloques.
- Espacio en blanco antes que bordes y cajas, y no anides tarjetas.

**Navegación**
- El usuario sabe dónde está (estado activo), cómo volver y cómo llegar a lo importante.
- En apps móviles, navegación inferior de 3 a 5 destinos.
- Los filtros, las pestañas y la paginación quedan en la URL.

**Responsive**
- Móvil primero, con breakpoints según el contenido, container queries para componentes y layout intrínseco (`grid` con `auto-fit`/`minmax`, `clamp()`).
- Prueba a 375, 768 y 1440 px, y con zoom al 200 %.
- Objetivos táctiles de 44 px (el mínimo legal es 24).
- Usa `dvh` en lugar de `vh`, y aplica el hover solo dentro de `@media (hover: hover)`.

**Accesibilidad**
- Primero HTML semántico: `button`, `a`, `label`, `dialog`, `nav`, `main` y `h1`-`h6` en orden. ARIA solo para lo que el HTML no da, y completa: un ARIA mal puesto empeora las cosas.
- Foco siempre visible, skip link, `lang`, `alt` y labels visibles.
- Los overlays se cierran con Esc y devuelven el foco al cerrar. Detalle en `accesibilidad.md`.

**Rendimiento**
- La imagen principal va con `fetchpriority="high"` y sin lazy. El resto va con `loading="lazy"`, `width` y `height`.
- Imágenes en AVIF o WebP, fuentes variables woff2 con fallback ajustado y el mínimo JS.
- Anima solo `transform` y `opacity` (`filter` y `clip-path`, con cuidado).
- Objetivos: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

**Eficiencia para expertos.** En Herramienta:
- Paleta de comandos con Ctrl/⌘+K.
- Atajos visibles en tooltips y menús, con la lista completa bajo `?`.
- Navegación por teclado.
- Selección múltiple con acciones en lote y edición inline.
- Vistas guardadas y densidad ajustable.

Detalle en `apps.md`.

**Estética coherente con la marca**
- La dirección del brief decide cada detalle. Si hay marca, deriva de ella. Si no la hay, inventa una identidad coherente con el sujeto.

## 6. Modo Escaparate: romper la norma con cabeza

Las recetas están en `expresivo.md`. Inspírate en técnicas, no copies marcas, personajes ni assets de terceros.

- **Trata la web como un tráiler**: cada scroll revela un plano.
  - Una idea por pantalla.
  - Ritmo que alterna secciones densas y vacías.
  - Contraste extremo de escala: titulares de 12 a 20 vw frente a microtexto.
  - Imagen a sangre como protagonista.
- **Técnicas**: secciones fijadas mientras dura el scroll (pinned), reveals con `clip-path` y máscaras, tipografía gigante recortada sobre imagen, secuencias de imagen o vídeo ligadas al scroll, scroll horizontal, shaders WebGL, transiciones entre páginas y grano. Elige una técnica firma y 2 o 3 de apoyo.
- **Salvaguardas**:
  - El contenido se lee sin JS.
  - Con reduced-motion, se muestra el estado final estático.
  - Preloader solo si hay un activo pesado imprescindible: 3 s como mucho y con "Saltar".
  - Sonido solo si el usuario lo activa.
  - La navegación siempre está a mano y el vídeo se puede pausar.
  - En móvil, una versión simplificada, no la misma con cientos de MB.
- **Lo que convierte lo rompedor en molesto**: scroll secuestrado que cambia velocidad o dirección, loaders largos (el punto débil medido del sitio de GTA VI), texto esencial dentro de un canvas, cursor propio en pantallas táctiles, diez efectos a la vez.

## 7. Comprueba y corrige

No entregues sin mirar. El procedimiento completo está en `revision.md`:

1. Haz capturas a 1440, 768 y 375 px, en claro y en oscuro si hay los dos temas, con `node <ruta de esta skill>/scripts/capturas.cjs <url|fichero> <carpeta> [--dark] [--motion] [--tokens] [--acciones=fichero.cjs]`. El script también avisa de desbordes, scroll interno, errores de consola y fallos de axe. Con `--tokens`, también de los valores renderizados que no salen de los tokens. En Escaparate usa `--motion`. En apps usa `--acciones` para ver selección, modales, paleta y estados. La instalación única y las alternativas están en `revision.md`. Fuera del navegador, capturas del simulador, el emulador o la ventana, y los tests de captura de la plataforma (`nativo.md` §11).
2. Mira cada captura como un director de arte exigente:
   - Jerarquía, alineación, desbordes, espaciado y contraste.
   - ¿Parece hecho por IA?
   - ¿Se nota la firma?
3. Recórrela con teclado, con reduced-motion y con zoom al 200 %.
4. Pasa la checklist de `revision.md`.
5. Corrige y repite; 2 o 3 vueltas suelen bastar. Antes de terminar, quita un elemento que no aporte.

## Al terminar, en el chat

- Cómo abrirla o arrancarla.
- La dirección elegida en una línea, y las 3 a 5 decisiones de diseño que más cambian el resultado, para que el usuario corrija las que no encajen.
- Lo que no se pudo comprobar.
