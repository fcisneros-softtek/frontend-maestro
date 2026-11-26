# Sistema: tokens

Contenido: 1. Plantilla de tokens · 2. Color · 3. Tipografía · 4. Fuentes: catálogo y carga · 5. Espacio, radios, sombras · 6. Motion · 7. Iconos

## 1. Plantilla de tokens

Es un punto de partida: cambia el matiz, la paleta y las fuentes según el brief. Para un solo tema, quita `light-dark()` y deja un valor. Con `color-scheme: light dark` se sigue al sistema; para forzar un tema, añade `[data-theme="dark"]{color-scheme:dark}` y `[data-theme="light"]{color-scheme:light}`.

```css
/* BRIEF: <sujeto> · <modo> · <dirección> · firma: <…> */
:root{
  color-scheme: light dark;
  --hue: 265;                                   /* matiz de marca: tiñe los neutros */
  /* Color semántico */
  --bg:         light-dark(oklch(.985 .005 var(--hue)), oklch(.17 .012 var(--hue)));
  --surface:    light-dark(oklch(1 0 0),                oklch(.21 .014 var(--hue)));
  --surface-2:  light-dark(oklch(.96 .008 var(--hue)),  oklch(.25 .016 var(--hue)));
  --border:     light-dark(oklch(.90 .01 var(--hue)),   oklch(.32 .018 var(--hue)));
  --text:       light-dark(oklch(.22 .02 var(--hue)),   oklch(.95 .008 var(--hue)));
  --text-muted: light-dark(oklch(.45 .02 var(--hue)),   oklch(.74 .015 var(--hue)));
  --accent:     light-dark(oklch(.55 .21 var(--hue)),   oklch(.72 .16 var(--hue)));
  --accent-fg:  light-dark(oklch(.99 0 0),              oklch(.18 .02 var(--hue)));
  --accent-hover: oklch(from var(--accent) calc(l - .06) c h);
  --success: light-dark(oklch(.52 .14 150), oklch(.75 .15 150));
  --warning: light-dark(oklch(.60 .14 80),  oklch(.82 .14 85));
  --danger:  light-dark(oklch(.55 .21 25),  oklch(.72 .17 25));
  --info:    light-dark(oklch(.55 .15 240), oklch(.75 .12 240));
  --focus: var(--accent);
  /* Tipo */
  --font-display: "Display Elegida", "Display Fallback", system-ui, sans-serif;
  --font-text: "Texto Elegida", "Texto Fallback", system-ui, sans-serif;
  --font-mono: "Mono Elegida", ui-monospace, monospace;
  /* Escala fluida para webs. En Herramienta usa una fija:
     --step--1: .8125rem; --step-0: .875rem; --step-1: 1rem; --step-2: 1.25rem; --step-3: 1.5rem; --step-4: 2rem (13/14/16/20/24/32 px) */
  --step--1: clamp(.83rem, .8rem + .15vw, .9rem);
  --step-0:  clamp(1rem, .96rem + .2vw, 1.125rem);
  --step-1:  clamp(1.25rem, 1.15rem + .5vw, 1.55rem);
  --step-2:  clamp(1.56rem, 1.35rem + 1vw, 2.15rem);
  --step-3:  clamp(1.95rem, 1.5rem + 2.2vw, 3rem);
  --step-4:  clamp(2.44rem, 1.6rem + 4vw, 4.5rem);
  --step-5:  clamp(3rem, 1.8rem + 6vw, 7rem);
  /* Espacio (base 4 px) */
  --space-1:.25rem; --space-2:.5rem; --space-3:.75rem; --space-4:1rem; --space-5:1.5rem;
  --space-6:2rem; --space-7:3rem; --space-8:4rem; --space-9:6rem; --space-10:8rem;
  /* Forma */
  --radius-control: 8px; --radius-card: 14px; --radius-overlay: 20px;
  --shadow-1: 0 1px 2px oklch(.2 .02 var(--hue) / .08), 0 1px 1px oklch(.2 .02 var(--hue) / .04);
  --shadow-2: 0 4px 12px oklch(.2 .02 var(--hue) / .10), 0 2px 4px oklch(.2 .02 var(--hue) / .06);
  --shadow-3: 0 16px 40px oklch(.2 .02 var(--hue) / .16), 0 4px 12px oklch(.2 .02 var(--hue) / .08);
  /* Motion */
  --ease-out: cubic-bezier(.23, 1, .32, 1);
  --ease-in-out: cubic-bezier(.77, 0, .175, 1);
  --ease-drawer: cubic-bezier(.32, .72, 0, 1);
  --ease-brand: cubic-bezier(.16, 1, .3, 1);
  --dur-press: 140ms; --dur-hover: 180ms; --dur-pop: 200ms; --dur-modal: 300ms; --dur-page: 400ms;
  /* Capas */
  --z-dropdown: 10; --z-sticky: 20; --z-overlay: 30; --z-modal: 40; --z-toast: 50;
}
```

## 2. Color

- **Todo en OKLCH**. Su luminosidad es perceptual: dos colores con la misma L se ven igual de claros, cosa que HSL no garantiza. `oklch()` y la sintaxis relativa (`oklch(from var(--x) calc(l - .1) c h)`) funcionan en todos los navegadores desde 2024. Dentro de `calc()`, escribe `.1`, no `10%`.
- **Dos capas de tokens**:
  - Primitivos: `--blue-1` a `--blue-12`.
  - Semánticos: `--bg`, `--text`, `--accent`, etc.
  - Los componentes usan solo los semánticos, así un tema nuevo solo toca la segunda capa.
- **Escala de 12 pasos (modelo Radix)**:

  | Pasos | Uso |
  |---|---|
  | 1-2 | Fondos |
  | 3-5 | Componente normal, hover y pressed |
  | 6-8 | Bordes (el 8 también sirve de anillo de foco) |
  | 9-10 | Sólido y su hover |
  | 11-12 | Texto |

  Tailwind v4 usa 11 pasos (50-950), también en OKLCH.
- **Neutros tintados**: chroma de .005 a .02 con el matiz de marca. El gris puro queda muerto junto a un acento con color.
- **Proporción**: 60 % neutro, 30 % superficies o color secundario, 10 % acento. En Escaparate puedes inundar la pantalla de un color saturado, pero mantén un solo acento dominante.
- **Semánticos**: matiz aproximado 150 para éxito, 85 para aviso, 25 para error y 240 para info, con L y C parecidas a las del acento para que parezcan de la misma familia. Acompáñalos siempre de icono o texto (WCAG 1.4.1).
- **Modo oscuro**:
  - Fondo con L de .14 a .20, nunca `#000`. Texto con L de .92 a .96, nunca blanco puro.
  - Cada nivel de elevación sube L entre .02 y .04. Prefiere bordes sutiles y luminosidad a sombras.
  - Baja la chroma del acento un 10-20 % y sube su L.
- **Degradados**: usa `linear-gradient(in oklch, …)` o `in oklab`, que evitan la zona gris del medio de sRGB. Para un arcoíris, `in oklch longer hue`.
- **P3**: los colores fuera de sRGB solo se ven en pantallas compatibles. Declara antes un valor sRGB y pon el vivo dentro de `@media (color-gamut: p3)`. No subas la chroma sin control, porque al recortarla cambia el tono.
- **Contraste**:
  - El suelo legal es WCAG 2: 4.5:1 en texto, 3:1 en texto de 24 px o más (o 18.66 px en negrita) y 3:1 en iconos y bordes de controles.
  - APCA (Lc 75 para cuerpo, 90 preferido, 60 para texto grande) sirve como segunda opinión, sobre todo en modo oscuro y texto fino. WCAG 3 sigue en borrador, así que APCA no sustituye a WCAG 2.

## 3. Tipografía

- **Escala por modo**:

  | Modo | Ratio | Tamaños |
  |---|---|---|
  | App densa | 1.125-1.2 | Cuerpo de 14-16 px, títulos de 20-28 px |
  | Editorial | 1.25-1.333 | — |
  | Display | 1.5-1.618 o más | Un único titular de 4 a 9 rem, o de 10 a 20 vw en Escaparate |

- **Unidades**: `rem` siempre. Usa `clamp()` con un componente en rem y una pendiente moderada en vw. Un clamp solo con vw rompe el zoom (WCAG 1.4.4). El máximo no debe pasar de unas 2.5 veces el mínimo, y en apps el cuerpo puede ser fijo en 1rem.
- **Interlineado y tracking**:

  | Texto | line-height | letter-spacing |
  |---|---|---|
  | Display de 40 px o más | .95-1.1 | -.02 a -.05em |
  | Display en mayúsculas apiladas (condensadas tipo Anton) | .85-.95 | 0 a -.02em |
  | h2-h3 | 1.15-1.3 | -.01 a -.02em |
  | Cuerpo | 1.5-1.6 | 0 |
  | UI densa (13-14 px) | 1.4 | 0 a .01em |
  | Mayúsculas pequeñas | 1.2 | +.05 a +.1em |

- **Titulares apilados**: con interlineado por debajo de 1, comprueba en la captura que las tildes (Á, É) y las colas (Q, J) no tocan la línea vecina. Si tocan, sube a .9-.95 o separa las líneas en bloques con `margin-block`.
- **Medida**: el cuerpo lleva `max-width: 65ch` (rango de 45 a 75) y los titulares de 12 a 20ch.
- **`text-wrap`**: `balance` en titulares, captions y citas (Chromium no actúa a partir de 6 líneas). `pretty` en párrafos, para evitar huérfanas.
- **Cifras**: `font-variant-numeric: tabular-nums` en tablas, precios y contadores. `slashed-zero` en código.
- **Límites**: 2 familias como mucho (una variable puede bastar), con 3-4 pesos y una mono opcional. El contraste se consigue con peso y tamaño, no con más familias.

## 4. Fuentes: catálogo y carga

Elige por personalidad, idioma (acentos, ñ, ¿), pesos y glifos. Las de Google Fonts y Fontshare son gratuitas, pero comprueba licencia y disponibilidad.

| Personalidad | Display | Texto | Mono |
|---|---|---|---|
| Editorial, serif moderna | Fraunces, Newsreader, Instrument Serif, Bodoni Moda | Source Serif 4, Literata, Instrument Sans | — |
| Interfaz de app (Herramienta) | Geist, Inter Display, Mona Sans | Geist, Inter (variable, con `opsz`), Mona Sans | Geist Mono, JetBrains Mono |
| Técnica / SaaS (web) | Geist, Mona Sans, IBM Plex Sans | Geist, IBM Plex Sans | Geist Mono, JetBrains Mono, IBM Plex Mono |
| Grotesca neutra con carácter | Schibsted Grotesk, Hanken Grotesk, Switzer | Instrument Sans, Switzer | Commit Mono |
| Display expresiva | Bricolage Grotesque, Familjen Grotesk, Clash Display, Cabinet Grotesk, Syne, Unbounded | General Sans, Instrument Sans | Martian Mono |
| Condensada de cartel o tráiler | Anton, Big Shoulders Display, Archivo (eje de anchura), Barlow Condensed | Archivo, Barlow | — |
| Humanista cálida | Gambetta, Erode | Switzer, Source Sans 3 | — |
| Clásica de lujo | Cormorant, EB Garamond, Libre Caslon | EB Garamond, Hanken Grotesk | — |
| Retro / pixel | Departure Mono, Silkscreen | Space Mono con moderación | Departure Mono |

Fuentes delatoras por sobreuso:
- Inter como única fuente.
- Space Grotesk como toque "distintivo".
- Poppins, Montserrat, Open Sans, Roboto, Lato, Plus Jakarta Sans y Outfit en webs de marca.
- Playfair Display como "serif elegante" automática.

Si usas una de ellas, que sea una decisión consciente: Inter o `system-ui` encajan bien en una app utilitaria densa, donde no añaden peso y la carga no provoca saltos de layout.

En una app, IBM Plex Sans, Open Sans, Roboto, Segoe UI, Source Sans, Lato y Noto Sans leen como software corporativo o de oficina. Si el sujeto es burocrático (actas, facturas, nóminas), eso es justo lo que conviene evitar.

**Carga sin saltos de layout**
```html
<link rel="preload" as="font" type="font/woff2" href="/f/display-var.woff2" crossorigin>
```
```css
@font-face{ font-family:"Display Elegida"; src:url("/f/display-var.woff2") format("woff2");
  font-weight:100 900; font-display:swap; }
@font-face{ font-family:"Display Fallback"; src:local("Arial");
  size-adjust:104%; ascent-override:92%; descent-override:24%; line-gap-override:0%; }
```
- Usa woff2 variable, con un solo fichero para todos los pesos y subset latin + latin-ext.
- Precarga solo la fuente de lo primero que se pinta, uno o dos ficheros.
- Los valores del fallback son de ejemplo: calcúlalos para la fuente concreta con Fontaine, `next/font` o `@nuxt/fonts`.
- Con Google Fonts en un prototipo, `<link>` con `display=swap` y `preconnect` a `fonts.gstatic.com`. En producción, mejor self-host.

## 5. Espacio, radios, sombras

- **Espacio**:
  - Escala de 4 px; 8 px es la unidad de componente y 4 px queda para ajustes finos, como entre icono y texto.
  - Dentro de un grupo, entre la mitad y un tercio del espacio entre grupos.
  - Padding horizontal de 16 px en móvil y de 24 a 32 px en escritorio.
  - Secciones de Producto y Escaparate con 96-160 px de separación vertical en escritorio.
- **Densidad**: con `--density` (compacta 8, normal 12, cómoda 16 px de padding de fila), el usuario puede elegirla en apps de datos.
- **Radios**: una familia para todo el producto.

  | Familia | Control | Tarjeta | Overlay |
  |---|---|---|---|
  | Afilada | 0-2 px | 0-4 px | 4 px |
  | Suave | 6-8 px | 12-14 px | 16-20 px |
  | Redonda | Pastilla | 20-28 px | 28 px |

  Radios anidados: radio interior = radio exterior − padding. Si no, las esquinas se ven torcidas.
- **Sombras**:
  - Dos capas (una corta y definida, otra larga y difusa), tintadas con el matiz y con poca opacidad.
  - La elevación sube con la importancia: control, tarjeta, popover, modal.
  - En oscuro casi no se ven: usa luminosidad de superficie y un borde de `oklch(100% 0 0 / .06)`.
- **Bordes**: 1 px con `--border`, solo donde el espacio no basta para separar.

## 6. Motion

| Caso | Duración | Curva |
|---|---|---|
| Press de botón (`:active`, `scale(.97)`) | 100-160 ms | `--ease-out` |
| Hover de color o fondo | 120-200 ms | `ease` |
| Tooltip o popover pequeño | 125-200 ms | `--ease-out`, crece desde el disparador |
| Dropdown o select | 150-250 ms | `--ease-out` |
| Toggle, checkbox, like | 150-250 ms | spring con rebote leve |
| Modal | 200-300 ms | `--ease-out`, desde el centro |
| Drawer o sheet | 300-500 ms | `--ease-drawer` |
| Salida de cualquier elemento | 60-75 % de la entrada | `--ease-out` |
| Mover o transformar en pantalla | 200-400 ms | `--ease-in-out` |
| Transición de página | 250-400 ms | `--ease-out` |
| Escalonado de lista | 30-80 ms por elemento, 400 ms en total como mucho | — |
| Hero de marca | 600-1200 ms | `--ease-brand` |
| Spinner o progreso | continuo | `linear` |

- Toda animación cumple una función: dar feedback, orientar, dar continuidad, marcar jerarquía o aportar personalidad. Si no cumple ninguna, quítala.
- No animes lo que se repite cien veces al día, como la paleta de comandos o la navegación por teclado: la animación se vuelve espera.
- La entrada parte de `opacity: 0` con `translateY(8-16px)` o `scale(.95-.97)`. Nunca de `scale(0)`.
- En UI no uses `ease-in`, que hace sentir la interfaz lenta. La salida es más corta que la entrada.
- Para animaciones que se disparan rápido, usa transitions, que se pueden interrumpir, antes que keyframes.
- Usa springs para lo gestual e interrumpible (arrastrar, sheets, toggles). En CSS se hacen con `linear()`:
```css
.pop{ transition: transform .5s cubic-bezier(.34,1.56,.64,1); }  /* fallback */
.pop{ transition: transform .6s linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1); }
```
  Genera curvas propias con el Linear easing generator. En Motion (React), equivale a `{type:"spring", duration:.5, bounce:.2}`.
- Usa rebote (bounce de .1 a .3) solo en momentos de personalidad. En UI densa, amortiguación de .9 o más.

## 7. Iconos

- **Un solo set**: Lucide (seguro, el de shadcn), Phosphor (seis pesos, más personalidad) o Tabler (cobertura enorme).
- **Tamaño**: el grosor del trazo es igual en todo el producto, y el icono mide como la altura de línea del texto que acompaña: 16-20 px en UI y 24 px en navegación.
- **Accesibilidad**: un icono decorativo lleva `aria-hidden="true"`. Un botón con solo icono necesita nombre accesible y tooltip.
- **Sin emojis, nunca**: ni como iconos de interfaz ni como marca de proyectos, equipos o espacios, aunque los elija el usuario. Si la app deja personalizar, ofrece un selector con iconos del set y una paleta de colores, y la opción de subir una imagen (logo) que se muestre con `<img>`, recortada al mismo tamaño y radio que los iconos.
