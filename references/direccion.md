# Dirección visual

Contenido: 0. Investigar lo actual · 1. Base 2026 · 2. Herramienta moderna · 3. Tendencias y dónde encajan · 4. Catálogo de direcciones · 5. Recetas de estilo · 6. Lista anti-slop · 7. Variar entre generaciones

## 0. Investigar lo actual

Las secciones 1 y 2 son una foto de finales de 2026. Sirven de base, no de verdad fija. En cada UI nueva, actualízalas con una búsqueda corta, usando el año de la fecha actual.

Consultas (cambia `<año>` y el sector):
- `<sector> website design <año>` y `best <sector> websites <año> awwwards`
- `web design trends <año>`, y también `<año+1>` si estás a final de año
- `<tipo de app> UX patterns <año>` para Herramienta
- `site of the day <sector>`
- `codrops <técnica>` para técnicas de Escaparate
- `css <característica> browser support` para el CSS nuevo

Fuentes por fiabilidad:
- **Ejemplos reales premiados**: Awwwards (SOTD, SOTM, SOTY), FWA, CSS Design Awards, Godly, Siteinspire, Land-book, Codrops (incluye tutoriales). Para apps: Mobbin y los changelogs de Linear, Vercel y Figma.
- **Criterio de usabilidad**: Nielsen Norman Group, Baymard, Smashing Magazine y los sistemas de diseño de Material, Apple HIG, GOV.UK y Carbon. Dicen cómo debe funcionar una app, no cómo debe verse: copiar su aspecto (Carbon, Polaris, Atlassian, GOV.UK) da un look enterprise.
- **Plataforma**: web.dev (Baseline y "New to the web platform" mensual), MDN, webstatus.dev, WebKit blog y Chrome for Developers.
- **Listas de "tendencias" de agencias o vendors**: solo direccionales. Cree lo que se repita en varias, y sobre todo lo que se vea en webs premiadas reales.

Los buscadores devuelven sobre todo listas genéricas de agencias. Si pasa, abre las galerías directamente con WebFetch:

| Para | URLs (comprobadas en noviembre de 2026) |
|---|---|
| Portfolio | `https://www.awwwards.com/websites/portfolio/` · `https://onepagelove.com/gallery/portfolio`. Busca también portfolios de la disciplina concreta ("photographer portfolio", "architect portfolio") |
| Escaparate y Producto | `https://www.awwwards.com/websites/sites_of_the_day/` · `https://www.awwwards.com/websites/` · `https://godly.website/` · `https://thefwa.com/` · `https://www.cssdesignawards.com/` · `https://onepagelove.com/` · `https://refero.design/` |
| Herramienta: aspecto | `https://nicelydone.club/` (pantallas de apps web) · `https://saasframe.io/` · `https://mobbin.com/` (sin cuenta se ve poco) · `https://linear.app/changelog` · `https://www.attio.com/changelog` · `https://vercel.com/geist/introduction` · `https://linear.app/now/how-we-redesigned-the-linear-ui` · `https://linear.app/now/behind-the-latest-design-refresh` |
| Herramienta: patrones | `https://polaris-react.shopify.com/` (admin de comercio) · `https://carbondesignsystem.com/patterns/overview/` · `https://atlassian.design/` · `https://primer.style/` · `https://design-system.service.gov.uk/patterns/` · `https://baymard.com/blog` · `https://www.nngroup.com/articles/` |

- Siteinspire, Land-book y Codrops suelen bloquear a los lectores automáticos. Para ellos, usa WebSearch con `site:tympanus.net/codrops <técnica>`.
- De una galería, abre 2 o 3 fichas del sector y apunta lo concreto: tipografía, paleta, layout de la primera pantalla y técnica.

Qué sacar de la búsqueda:
- 2 o 3 decisiones concretas: un tratamiento tipográfico, una paleta o un uso del color, un layout, una técnica.
- Qué está ya gastado y conviene evitar.
- Anota en el brief lo que adoptas y su fuente.

Si una tendencia nueva choca con una regla de usabilidad, accesibilidad o rendimiento, gana la regla. La moda cambia; la legibilidad, el teclado y el tiempo de carga no.

## 1. Base 2026

La IA ha convertido la interfaz pulida en commodity: un acabado limpio ya no basta. En 2026 gana lo que es propio, humano, táctil y algo imperfecto, y pierde la estética media que produce cualquier generador. Las señales del año son:

- Reacción a la uniformidad de la IA: identidad propia por encima del pulido genérico.
- Tipografía enorme como imagen, a menudo cinética o variable, limitada al hero.
- Textura y materia: grano, papel, metal, relieve, "maximalismo táctil".
- Color de dopamina, saturado, con guiños Y2K en marcas jóvenes.
- Glow y shaders animados, herederos del aurora/mesh gradient de 2023-2024.
- 3D y WebGL en crecimiento, y scrollytelling cinematográfico, cuyo referente es la web de GTA VI.
- Liquid Glass de Apple (2025): refracción y controles flotantes. NN/g criticó su legibilidad y Apple añadió la variante "Tinted", más opaca. Lección: el vidrio va en el chrome (barras, menús), nunca debajo del texto de contenido.
- Material 3 Expressive de Google (2025): formas que se transforman, motion con muelles (springs), botones grandes y color vibrante. Es la versión cálida de esta etapa.
- Motion por defecto en todo, desde que GSAP es gratis (2025) y el CSS nativo anima ligado al scroll.
- Interfaces de IA: el chat se usa para expresar la intención y los componentes para decidir y actuar (botones, formularios, diffs dentro de la conversación).

## 2. Herramienta moderna

Las apps de referencia de 2024-2026 (Linear, Vercel, Attio, Notion, Raycast, Granola) comparten un lenguaje. En modo Herramienta es la base, como lo son las convenciones; la dirección del brief solo lo tiñe. Linear resumió su rediseño de 2024 así: menos ruido visual, alineación cuidada, más jerarquía y densidad en la navegación, y un aspecto neutro y atemporal conseguido limitando el color del cromo. Su refresh de marzo de 2026 fue más allá:
- Lo que no se ha ganado la atención no compite por ella: la barra lateral, unos puntos más apagada que el contenido.
- Pestañas compactas y redondeadas, y menos iconos y más pequeños.
- La estructura se siente, no se ve: menos separadores y bordes de menos contraste.

Comprueba en las galerías de §0 si ha cambiado.

- **L invertida y panel**:
  - La barra lateral y la superior van sobre el fondo, sin líneas divisorias.
  - El contenido va en un panel con borde fino, radio de 8-12 px y, en claro, una sombra mínima.
  - Así el cromo se retira y manda el contenido.
- **Neutros casi sin croma** (OKLCH con croma de .01 o menos). En 2026 tienden a un gris apenas cálido: Linear dejó su gris azulado por uno algo más cálido y menos saturado, sin llegar a parecer sucio.
  - La jerarquía va por luminosidad: fondo, panel, superficie elevada.
  - Los bordes son el color del texto con un 6-10 % de alfa, no grises opacos.
- **Color**:
  - El acento va solo en marcas pequeñas: foco, selección, estado, un número.
  - El botón primario puede ser neutro: casi negro en claro, casi blanco en oscuro.
  - Un color de marca en cada botón y enlace es cromo, no contenido.
- **Tipografía**:
  - Una grotesca de interfaz (Geist; Inter con su corte Display en los títulos; Mona Sans) a 13-14 px.
  - Pesos 400 y 500, y 600 solo en títulos, que llevan tracking negativo (-0.01 a -0.02em).
  - Las filas de una lista nunca van en negrita.
- **Densidad**: controles de 28-32 px, filas de 36-44 px e iconos de 16 px con trazo de 1.5.
- **Navegación dentro de la vista**:
  - Pestañas en pastilla o como texto, sin el subrayado de formulario.
  - Filtros con un botón "Filtro" que añade chips, más una búsqueda con icono y placeholder.
  - Sin etiquetas a la izquierda ("Filtrar:", "Mostrar:").
  - Dos niveles como mucho: pestañas y una barra de filtros.
- **Listas y tablas abiertas**:
  - Sin caja exterior ni cabecera rellena; la cabecera en texto pequeño y apagado.
  - Separadores finos o ninguno, y hover de fila.
  - Las propiedades como icono con texto o como avatar.
  - Los valores vacíos como placeholder tenue (con contraste AA si es texto) que se activa al pasar o al enfocar, no como enlaces subrayados.
- **Entidades en la barra lateral** (proyectos, equipos, espacios):
  - Nada de cuadrado con la inicial al lado del nombre: repite la primera letra y no ayuda a distinguir.
  - Usa un icono SVG del set de la app, que el usuario pueda elegir de ese set, y un color, o una imagen (`<img>`) que suba el usuario, como un logo. Por defecto, un icono genérico o un punto. También vale solo el texto.
  - Nunca emojis, tampoco elegidos por el usuario: rompen el set, cambian según el sistema operativo y no siguen el tema ni el color del texto.
  - Así lo hacen Linear (iconos de su set; su refresh de marzo de 2026 quitó incluso los fondos de color de los iconos de equipo) y los bloques de sidebar de shadcn/ui (un icono por proyecto y un logo por equipo).
  - Las iniciales solo valen como sustituto de una foto o un logo que falta: el avatar de una persona, o el logo de un workspace u organización en su selector, como hacen Slack o Discord.
  - Comprobado en noviembre de 2026.
- **Elevación con sentido**: solo lo que flota (menús, paleta, popovers, modales) lleva sombra. Lo demás se separa con espacio y una línea.
- **Un solo "crear" a la vista**: si la vista tiene el suyo, el global no compite con él. Las migas no repiten lo que ya marca la barra lateral.

**Señales de ERP o backoffice** (Odoo, SAP, Dynamics, Jira antiguo). Con tres o más juntas, la app parece de 2012 aunque el código sea nuevo:
- Panel de control apilado: migas, título, botones de crear, fila de búsqueda y filtros, y la tabla debajo.
- Más de dos niveles de navegación dentro del contenido: pestañas, subpestañas o chips, y además un desplegable de estado.
- Filtros como formulario, con la etiqueta a la izquierda y un `<select>` nativo como control principal.
- Tabla metida en una caja con borde y cabecera rellena, con las filas en negrita.
- Enlaces subrayados como acciones dentro de las celdas ("Asignar", "Poner fecha").
- Primario violeta, lavanda o azul corporativo en todos los botones, y varios botones de crear a la vista.
- Fuente de oficina en todo: IBM Plex, Open Sans, Roboto, Segoe, Source Sans.
- Bordes opacos en cada caja, barra superior a todo el ancho con línea inferior y raíl con línea a la derecha.
- Estados vacíos en cajas de borde discontinuo.

Cómo arreglarlo, de más a menos impacto:
1. Neutros, tipografía y primario: cambia los tokens.
2. Panel inset, bordes con alfa, tablas abiertas, pestañas en pastilla: es solo CSS.
3. Fusiona los niveles de navegación, cambia el formulario de filtros por chips y deja un solo "crear": es estructura.

## 3. Tendencias y dónde encajan

| Tendencia | Cómo se reconoce | Estado 2026 | Encaja en | Riesgo |
|---|---|---|---|---|
| Bento grid | Tarjetas modulares de tamaños distintos, radios grandes | Vivo, pero es ya el default de "features" | Landing (features), overview de dashboard | Look genérico; mal orden en móvil |
| Tipografía gigante o cinética | Titular a 10-20 vw, pesos variables animados | Muy vivo | Escaparate, hero de Producto | Zoom, reflow, texto partido en letras |
| Grano y texturas | Ruido fino, papel, metal | Vivo | Marca, portfolio, editorial | Grano animado a pantalla completa es caro |
| Dopamina / maximalismo | 3-4 colores saturados, stickers, rotaciones de 1-3° | Vivo en marca | Consumo, eventos, marcas jóvenes | Fatiga: hace falta una zona de calma |
| Shaders y glow | Gradientes vivos en WebGL, halos | Vivo | Hero de Producto o Escaparate | GPU, batería, contraste del texto |
| Scrollytelling | Secciones fijadas, máscaras, vídeo ligado al scroll | Vivo | Escaparate | Scroll secuestrado, peso |
| 3D / WebGL | Objetos, escenas, cámara que se mueve con el scroll | Creciendo | Producto físico, juegos, marca | Rendimiento en móvil |
| Liquid Glass / glass | Translucidez con blur, borde con brillo | Vivo, solo en chrome | Barras, menús, popovers | Legibilidad; Safari no hace la refracción |
| M3 Expressive | Formas grandes, springs, color tonal | Vivo | Apps de consumo, Android | Puede parecer infantil en B2B |
| Modo oscuro de primera | Ambos temas igual de cuidados | Estándar | Apps, dev tools, entretenimiento | Mal contraste en estados |
| Neo-brutalismo | Bordes negros gruesos, sombras duras sin blur | Nicho | Dev tools, marcas jóvenes | Pierde jerarquía si todo lleva borde |
| Anti-design / anti-grid | Retícula rota, solapes, tipografía torcida | Apuesta de marca | Portfolio, moda, arte | Usabilidad; no en flujos de tareas |
| Formas orgánicas / blobs | Manchas fluidas | Raro en producción | Landings lúdicas | Infantil, genérico |
| Aurora / mesh gradient, degradado morado, glass por todas partes | El look SaaS 2023-2024 | Huele a viejo y a IA | — | — |

Guía por producto:
- **App o SaaS de trabajo**:
  - Tokens sólidos, dos temas, glass solo en la navegación y los overlays, motion funcional y bento solo en el overview.
  - Nada de blobs, maximalismo ni tipografía cinética fuera del marketing.
- **Dashboard**:
  - Densidad con jerarquía, dos temas y gráficos limpios (skill dataviz).
  - Ni glass ni grano sobre los datos.
- **Landing de producto**:
  - Hero con tipografía de carácter, una pieza 3D o un shader puntual, bento para las features (rompe su simetría), grano suave.
- **Marca o entretenimiento**:
  - Scrollytelling, tipografía gigante, paleta saturada o cinematográfica, WebGL.
  - Presupuesto de rendimiento estricto y fallback accesible.
- **Portfolio**:
  - Es donde más se tolera romper la norma: anti-grid, tipografía cinética, cursor propio, 3D.
  - La obra es la protagonista, y la dirección sale de la persona: su disciplina, sus materiales, su obra, su ciudad, sus referencias. Un fotógrafo, una desarrolladora y un ilustrador no comparten dirección.
  - Es el encargo donde más converge el modelo. Sortea siempre la dirección (§7), y si no sabes nada de la persona, pregunta con 3 candidatas.
- **E-commerce**:
  - Bento moderado, 3D solo en el visor o configurador de producto.
  - Checkout convencional y sin motion pesado.

## 4. Catálogo de direcciones

Deriva la dirección del sujeto: los materiales del producto, su época, su lugar, la subcultura de su público. Esta lista sirve de arranque, no de menú cerrado. Mezclar dos direcciones con una regla clara ("suizo + neón") suele dar algo propio.

La familia agrupa direcciones que se parecen demasiado para contar como variedad: un cartel serigrafiado y un fanzine son la misma apuesta. El sorteo (§7) usa estas familias: `impreso`, `editorial`, `reticular`, `tecnico`, `cine`, `juguete`, `material`, `sobrio`, `epoca`, `artesanal` y `experimental`.

| Dirección | Familia | Paleta | Tipografía | Firma típica | Para |
|---|---|---|---|---|---|
| Tráiler cinematográfico | cine | Cielos de atardecer, rosa-naranja-turquesa o noche azul | Sans condensada enorme, en mayúsculas | Imagen a sangre, máscaras, letterbox, planos al hacer scroll | Juegos, cine, música, lanzamientos |
| Nocturno neón | cine | Fondo profundo tintado, 1-2 neones | Display condensada o expandida | Glow, rótulo encendido | Gaming, electrónica (evita el cliché "dashboard hacker") |
| Hoja de contactos | cine | Negro de negativo, papel fotográfico, rojo de cuarto oscuro | Mono para los números de fotograma, con grotesca | Rejilla de fotogramas, marcas de lápiz graso, lupa al pasar | Fotografía, cine, dirección de arte |
| Cartel tipográfico | impreso | 2-3 tintas planas de alto contraste | Display pesada o condensada a toda la pantalla | El tipo es la imagen | Eventos, campañas, festivales |
| Packaging y etiqueta | impreso | Colores planos de marca sobre blanco de etiqueta | Grotesca de envase con tabla informativa | Código de barras, la "tabla nutricional" del proyecto, sellos | Branding, diseño gráfico, producto |
| Fanzine risográfico | impreso | Rosa fluorescente, azul y amarillo sobre papel | Display torcida, máquina de escribir | Misregistro, grano, fotocopia | Solo si el sujeto es autoedición, ilustración DIY o un sello independiente: es la dirección a la que los modelos vuelven por defecto en portfolios |
| Editorial de revista | editorial | Papel cálido, tinta, un acento | Serif display de alto contraste con sans o serif de texto | Capitulares, columnas, fotos grandes con pie | Cultura, medios, marcas premium |
| Catálogo razonado | editorial | Papel, tinta y un color de inventario | Serif de texto con mono para las referencias | Fichas de obra numeradas, índice, filtros como en un archivo | Artistas, arquitectos, estudios con mucha obra |
| Specimen tipográfico | editorial | Blanco y negro con un color | La propia letra en todos sus pesos | Glifos gigantes, probador de texto editable | Diseño tipográfico, branding |
| Suizo internacional | reticular | Blanco, negro y un rojo o un primario | Grotesca, retícula estricta asimétrica | Números grandes, alineación férrea | Estudios, arquitectura, herramientas |
| Bauhaus geométrico | reticular | Rojo, amarillo, azul, negro | Geométrica | Círculos, cuadrados y diagonales como estructura | Educación, arte, cultura |
| Señalética | reticular | Colores de línea de metro o de aeropuerto sobre neutro | Grotesca de señalización, tipo DIN | Flechas, pictogramas y numeración de andenes como navegación | Arquitectura, urbanismo, diseño de información |
| Instrumental técnico | tecnico | Neutros fríos y un acento señal (ámbar, verde, cian) | Mono con grotesca | Líneas finas, etiquetas, datos como decoración | Dev tools, hardware, dashboards |
| Industrial utilitario | tecnico | Amarillo de seguridad, gris, negro | Condensada con mono | Etiquetas, códigos, rayas de advertencia | Logística, construcción, herramientas |
| Cartografía / atlas | tecnico | Papel, curvas de nivel, tinta | Serif de texto con mono para coordenadas | Líneas topográficas, coordenadas | Viajes, outdoor, datos geográficos |
| Plano en cianotipia | tecnico | Azul de cianotipia y blanco, o papel vegetal | Mono o técnica estrecha | Líneas de cota, rejilla de plano, cajetín | Arquitectura, ingeniería, diseño industrial |
| Dopamina juguetona | juguete | Saturados con un neutro | Sans redonda gruesa o display con carácter | Formas, stickers, springs con rebote | Consumo, social, infantil |
| Menú de videojuego | juguete | La del género del juego | Display de HUD o pixel, con sans de texto | Selección de personaje o de nivel como navegación, foco de mando | Desarrollo de videojuegos, game art |
| Táctil / material | material | Metal, plástico o cerámica, con luz | Grotesca neutra | Grano, relieve, render 3D suave | Producto físico, audio, hardware |
| Lujo sobrio | sobrio | Neutros cálidos, negro profundo | Serif fina o sans ligera, mucho tracking | Aire enorme, foto de producto | Moda, hostelería, joyería |
| Calma nórdica | sobrio | Neutros claros, verdes y azules apagados | Humanista | Fotografía luminosa, mucho aire | Salud, finanzas personales, hogar |
| Galería white cube | sobrio | Blanco de sala, gris de pared, negro | Sans pequeña, cartelas como en un museo | La obra a gran tamaño y una cartela con técnica y año | Artistas, fotógrafos, ilustradores |
| Retro-futuro / Y2K | epoca | Cromo, holográfico, azul eléctrico | Display tecnológica o expandida | Reflejos, cromados, marcos de interfaz retro | Música, moda, cultura digital |
| Art déco | epoca | Oro, negro, verde o azul profundo | Display geométrica de alto contraste | Marcos escalonados, simetría, rayos | Hostelería, eventos, marcas con historia |
| Marquesina de teatro | epoca | Negro, bombillas cálidas, rojo terciopelo | Letras de cartelera, display condensada | Titular que se enciende letra a letra, créditos | Actores, música en directo, teatro |
| Orgánico artesanal | artesanal | Tierra, verdes, papel | Serif suave o humanista | Textura de papel, ilustración a mano | Comida, bienestar, artesanía |
| Cuaderno de proceso | artesanal | Papel cuadriculado o kraft, grafito, un rotulador | Manuscrita solo en las anotaciones, sans de texto | Bocetos, notas al margen, piezas que se pueden mover | Diseño de producto, ilustración, arquitectura, UX |
| Neo-brutalista | experimental | Primarios planos y negro | Grotesca pesada | Bordes de 2-3 px y sombra dura desplazada | Dev tools, marcas jóvenes |
| Anti-grid | experimental | Contraste fuerte, a menudo monocromo | Mezcla deliberada de tamaños y familias | Solapes, retícula rota, tipografía girada | Moda, arte, estudios creativos |
| Generativo | experimental | Derivada de la obra o del código | Mono o grotesca neutra | Una forma generada por código que cambia en cada visita (canvas o shader) | Creative coding, arte digital, música |

## 5. Recetas de estilo

Los valores son orientativos. Ajústalos al brief y comprueba el contraste.

**Glass funcional** (navegación, modal, popover; nunca bajo texto de contenido)
```css
.glass{
  background: oklch(from var(--surface) l c h / .72);
  backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid oklch(100% 0 0 / .18);
  box-shadow: inset 0 1px 0 oklch(100% 0 0 / .25), 0 8px 32px oklch(0% 0 0 / .18);
}
@supports not (backdrop-filter: blur(1px)){ .glass{ background: var(--surface) } }
@media (prefers-reduced-transparency: reduce){ .glass{ backdrop-filter:none; background: var(--surface) } }
```
Mantén una opacidad de .7 o más si hay texto encima. La refracción de Liquid Glass con SVG `feDisplacementMap` solo funciona en Chromium, y `@supports` no detecta el fallo en Safari: úsala solo como mejora decorativa.

**Bento**
```css
.bento{ display:grid; gap: var(--space-4); grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(10rem, auto) }
.bento > .hero-tile{ grid-column: span 2; grid-row: span 2 }
@media (max-width: 48rem){ .bento{ grid-template-columns: 1fr } .bento > *{ grid-column: auto; grid-row: auto } }
```
Pon un solo tile protagonista por sección, rompe la simetría con contenido distinto en cada tile (dato, imagen, interacción) y define a propósito el orden de lectura en móvil.

**Neo-brutalismo**: `border: 2px solid #000; box-shadow: 4px 4px 0 #000; border-radius: 0-8px`. En hover desplaza la sombra a `2px 2px` y el elemento 2 px hacia ella.

**Grano**: overlay estático, mejor que animado.
```css
body::after{ content:""; position:fixed; inset:0; pointer-events:none; z-index:9999; opacity:.06;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E") }
```

**M3 Expressive**:
- Radios de 28 px hasta pastilla, contenedores en color tonal y botones grandes.
- En press, cambia la forma (por ejemplo, el radio de pastilla a 12 px).
- Motion con spring (`linear()`, en `sistema.md`).
- Ofrece una variante de menos croma.

**Tipografía cinética**:
- `font-size: clamp(4rem, 14vw, 16rem)`.
- Anima `font-variation-settings` o `font-weight` con el scroll.
- Parte en letras solo el hero y deja el texto completo en `aria-label` (`expresivo.md`).

**Dopamina**:
- Paleta de 3-4 saturados con un neutro, rotaciones de 1-3°, stickers y marquesinas.
- Deja siempre una zona de calma con texto limpio.

**UI de IA**:
- El chat sirve para la intención.
- Las decisiones se toman con componentes en la conversación: opciones como botones, preguntas como formulario, confirmaciones con el diff real.
- Ver `apps.md`.

## 6. Lista anti-slop

Revisa el brief y cada captura con esta lista. Una señal aislada puede ser legítima; varias juntas y sin justificar son el aspecto "hecho por IA".

| Señal | Alternativa |
|---|---|
| Inter, Roboto, Arial o system-ui por defecto; Space Grotesk como "toque distintivo" | 1-2 familias elegidas por el sujeto (catálogo en `sistema.md`). En una app utilitaria, Inter o system-ui pueden ser una decisión consciente |
| Degradado morado o índigo-azul, sobre todo en el texto del titular | Paleta propia con roles y sin gradient text |
| Estructura de stock: hero centrado, badge en pastilla, 2 botones, fila de logos, 3 tarjetas de features, precios, CTA | Abre con lo más característico del sujeto y ordena según su historia |
| Todo con el mismo radio de 8-16 px y la misma sombra suave, tarjetas dentro de tarjetas | Radio y elevación por rol; filas y tablas para datos; espacio y divisores en vez de cajas |
| Glass y glows sin función | Quítalos o deja uno donde la profundidad signifique algo |
| Casi negro con acento neón o cian ("dashboard hacker") | Oscuros tintados y el acento de la marca |
| Primario violeta o lavanda en todos los botones (el de Odoo y el de tantos kits por defecto) | Primario neutro, o el color propio de la marca usado con moderación |
| App con aspecto de ERP: control panel apilado, filtros con etiqueta, tabla en caja, enlaces subrayados en celdas, fuente de oficina | La receta de herramienta moderna (§2) |
| Negro y blanco puros, texto gris sobre fondo de color | Neutros tintados y contraste medido |
| Métrica heroica (número enorme y fila de stats) y sparklines decorativas | Datos con contexto (comparación, tendencia) o fuera |
| Todo centrado y el mismo padding en todas partes | Alineación a la izquierda, asimetría deliberada y ritmo de espaciado variable |
| Un icono sobre cada titular, emojis como iconos | Iconos SVG de un set solo donde ayuden a reconocer |
| Cuadrado con la inicial junto al nombre de proyectos, equipos o espacios | Icono SVG del set y color elegibles por el usuario, imagen subida (logo), un punto o solo el texto. Nunca emojis. Las iniciales solo sustituyen a una foto o un logo que falta (§2) |
| Todos los botones primarios | Una acción primaria por vista |
| Fade-up en cada sección, rebotes, contadores animados | Un momento orquestado y el resto quieto o sutil; nunca `transition: all` |
| "Get Started" o "Learn more" repetidos, métricas inventadas, lorem ipsum | Etiquetas con la acción real y contenido verosímil marcado como ejemplo |
| Tics tipográficos: una palabra del titular en cursiva o en color, eyebrow en mayúsculas sobre cada sección, 01/02/03 sin secuencia real, flechas en todos los enlaces | Énfasis solo donde el contenido lo pide |
| Segunda ola (lo que sale al pedir "menos IA"): crema con serif y terracota, casi negro con acento ácido, falso periódico | Deriva el color de los materiales del sujeto; usa lo editorial solo si el contenido es editorial |
| Tercera ola, la de los portfolios y webs "creativas": fanzine risográfico (grano, tintas fluorescentes, misregistro), portfolio como terminal o como escritorio de un sistema operativo | Deriva la dirección de la disciplina y la obra de la persona, y sortéala entre familias distintas (§7) |

Regla clave: no cambies un default por otro.

## 7. Variar entre generaciones

Cada sesión empieza sin memoria, y un modelo que "elige al azar" elige siempre lo mismo. Por eso dos portfolios pedidos en días distintos acaban con la misma dirección. La variedad necesita azar real y un historial, y eso lo pone un script.

- **Cuándo**: siempre que la dirección no venga dada por el usuario, por el proyecto o por una marca existente. En un proyecto con sistema propio no se sortea nada.
- **Candidatas**: de 4 a 6 direcciones que encajen con el sujeto, de al menos 3 familias distintas del catálogo (§4), o propias con la familia que más se les parezca. Salen del sujeto: mezcla filas del catálogo con direcciones nuevas, y no repitas siempre las mismas filas, o el catálogo se convierte en el nuevo default. Todas tienen que ser defendibles: el sorteo elige entre buenas, no arregla malas.
- **Sorteo**:
  ```bash
  node <ruta de esta skill>/scripts/sorteo.cjs --tipo=<portfolio|landing|marca|…> "<dirección 1> | <familia>" "<dirección 2> | <familia>" … "<dirección 6> | <familia>"
  ```
  - Descarta las familias usadas en los 3 últimos encargos del mismo tipo, las candidatas que comparten palabras con las últimas elegidas y las direcciones gastadas de la tercera ola (§6). Elige al azar entre el resto y la guarda en `~/.cache/frontend-maestro/historial.jsonl`.
  - Si todas repiten, termina con código 1: propón candidatas de otras familias y vuelve a sortear.
  - `--n=3` devuelve 3 de familias distintas para la pregunta del brief, sin guardar. La que elija el usuario se guarda con `--guardar="Dirección | familia"`.
  - `--permitir-gastadas`, solo si el sujeto o el usuario piden una de ellas. `--historial` muestra los últimos encargos.
- **Lo demás también rota**: el tema (claro u oscuro), la familia tipográfica y la estructura de la primera pantalla. Elige la fuente por el brief (personalidad, idioma, pesos, glifos), no por ser "la más distinta". Si dudas entre 3 válidas, sortéalas también, sin familia: `sorteo.cjs --tipo=fuente "Fraunces" "Newsreader" "Instrument Serif"`.
- **Variantes**: si el usuario pide varias, que difieran en la familia de la dirección, no solo en el color.
