# CSS y HTML nativo, layout y responsive

Contenido: 1. Qué usar ya · 2. Snippets · 3. HTML que ahorra JS · 4. Layout, espaciado y responsive · 5. Antipatrones

## 1. Qué usar ya

Foto de noviembre de 2026, según web.dev, MDN y los blogs de WebKit y Chrome. El soporte cambia cada pocos meses: ante la duda, o antes de depender de algo marcado como "Con guarda" o "Esperar", comprueba webstatus.dev o MDN.

Leyenda:
- **Usar ya**: soportado en todos los navegadores principales.
- **Con guarda**: úsalo como mejora, con `@supports` o detección, y que funcione igual sin él.
- **Esperar**: no hagas depender nada de ello.

| Característica | Decisión | Sustituye a |
|---|---|---|
| `:has()`, nesting `&`, subgrid, `@layer`, container size queries | Usar ya | JS de "selector padre", Sass, alineado manual, media queries por componente |
| `light-dark()`, `color-mix()`, `oklch()` y color relativo | Usar ya | CSS duplicado por tema, preprocesadores |
| Unidades `dvh`/`svh`/`lvh`, propiedades lógicas, `scrollbar-gutter`, `accent-color` | Usar ya | Trucos de `100vh` en móvil, overrides RTL |
| `text-wrap: balance` | Usar ya | balance-text JS |
| `text-wrap: pretty` | Usar ya (mejora progresiva) | Viudas a mano |
| Popover API (`popover`, `popovertarget`), `<dialog>` modal, `inert` | Usar ya | Overlays en JS, trampas de foco a mano |
| `<details name>` (acordeón exclusivo), `<search>`, `:open` | Usar ya | Acordeones en JS, `role="search"` |
| `@starting-style` y `transition-behavior: allow-discrete` | Usar ya | Trucos con `requestAnimationFrame` para animar entradas |
| View Transitions en el mismo documento | Usar ya, detectando `document.startViewTransition` | Librerías de transición de estado |
| `command` / `commandfor` | Usar ya | `onclick` para abrir y cerrar dialog o popover |
| `field-sizing: content` | Usar ya | Autoajuste de textarea en JS |
| Scroll-driven animations (`animation-timeline`) | Usar ya, con `@supports`: Firefox es el último en llegar (2026) | Listeners de scroll, IntersectionObserver para reveals |
| Anchor positioning | Usar ya, con `@supports (anchor-name: --a)` y fallback simple | Popper o Floating UI en tooltips y menús sencillos |
| `@scope`, container style queries, `sibling-index()` | Usar ya, con degradación aceptable | BEM, clases modificadoras, `--i` en línea para escalonar |
| `contrast-color()` | Con guarda | Cálculo de contraste en JS |
| View Transitions entre documentos (`@view-transition`) | Con guarda (no está en todos los navegadores) | Convertir la web en SPA solo para animar |
| `<dialog closedby>`, `popover="hint"` | Con guarda | Clic fuera en JS (fallback: listener en `::backdrop`) |
| Select personalizable (`appearance: base-select`) | Con guarda; sin él queda el select nativo | Selects en JS |
| `interpolate-size` / `calc-size()` | Con guarda (solo es decoración) | Medir alturas con JS para animar a `auto` |
| Scroll-state queries (`stuck`, `scrolled`) | Con guarda | JS de "header fijado" |
| Grid lanes / masonry | Con guarda (`@supports (display: grid-lanes)`) sobre un grid normal | Masonry.js |
| CSS `if()`, `interestfor`, `reading-flow` | Esperar | — |

## 2. Snippets

```css
/* Base sensata */
*,*::before,*::after{ box-sizing: border-box }
html{ -webkit-text-size-adjust: 100%; text-size-adjust: 100%; scroll-padding-top: 5rem; }
body{ margin: 0; min-height: 100dvh; font: var(--step-0)/1.55 var(--font-text); color: var(--text); background: var(--bg); }
img, video, svg, canvas{ display: block; max-width: 100%; height: auto }
h1, h2, h3{ text-wrap: balance } p{ text-wrap: pretty }
@media (prefers-reduced-motion: no-preference){ html{ scroll-behavior: smooth } }

/* Componente que se adapta a su contenedor */
.cards{ container-type: inline-size }
.card{ display: grid; gap: var(--space-3) }
@container (inline-size > 36rem){ .card{ grid-template-columns: 12rem 1fr } }

/* Rejilla intrínseca sin media queries */
.grid{ display: grid; gap: var(--space-5); grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)) }

/* Subgrid: alinear partes de tarjetas hermanas */
.list{ display: grid; grid-template-columns: repeat(3, 1fr) }
.list > .card{ display: grid; grid-row: span 3; grid-template-rows: subgrid }

/* Estado del padre según el hijo */
.field:has(input:user-invalid){ --field-border: var(--danger) }

/* Dialog con entrada y salida, sin JS de animación */
dialog{ opacity: 0; translate: 0 12px;
  transition: opacity .2s var(--ease-out), translate .2s var(--ease-out), display .2s allow-discrete, overlay .2s allow-discrete; }
dialog[open]{ opacity: 1; translate: 0 0 }
@starting-style{ dialog[open]{ opacity: 0; translate: 0 12px } }
dialog::backdrop{ background: oklch(0% 0 0 / .4) }

/* Tooltip anclado */
@supports (anchor-name: --a){
  .has-tip{ anchor-name: --tip }
  .tip{ position: absolute; position-anchor: --tip; position-area: top; position-try-fallbacks: flip-block; margin: var(--space-2) }
}

/* Textarea que crece */
textarea{ field-sizing: content; min-block-size: 3lh; max-block-size: 12lh }

/* Escalonado sin variables en línea */
.stagger > *{ transition-delay: calc(sibling-index() * 40ms) }
```
`@starting-style` va después de la regla del estado abierto; en un popover, después de `:popover-open`.

## 3. HTML que ahorra JS

```html
<button commandfor="dlg" command="show-modal">Nuevo proyecto</button>
<dialog id="dlg" aria-labelledby="dlg-t">
  <h2 id="dlg-t">Nuevo proyecto</h2>
  <form method="dialog"> … <button value="ok">Crear proyecto</button> <button value="cancel" formnovalidate>Cancelar</button></form>
</dialog>

<button popovertarget="menu" aria-haspopup="true">Opciones</button>
<div id="menu" popover> … </div>            <!-- cierra con Esc y al pulsar fuera -->

<details name="faq"><summary>¿Puedo cancelar?</summary> … </details>   <!-- solo uno abierto -->

<search><form role="search"> <label for="q">Buscar</label> <input id="q" type="search"> </form></search>

<input type="email" autocomplete="email" spellcheck="false">
<input type="text" inputmode="numeric" autocomplete="one-time-code">
<input type="date">  <input type="color">  <input list="paises"><datalist id="paises">…</datalist>
```
- `<dialog>` con `showModal()` atrapa el foco, cierra con Esc, vuelve inerte el fondo y se coloca en la capa superior. No reimplementes nada de eso.
- `popover` no atrapa el foco. Úsalo para menús, tooltips y paneles no modales.

## 4. Layout, espaciado y responsive

- **Escala**: escala de 4 px en `rem`, sin valores sueltos. El ritmo vertical sale de la misma escala.
- **Proximidad**: el espacio dentro de un grupo es entre la mitad y un tercio del espacio entre grupos. `gap` en grid y flex en vez de márgenes sueltos.
- **Medida**: 65ch como máximo en el cuerpo. Contenedor de página de 1200-1440 px con padding lateral de 16 px en móvil y de 24-32 px en escritorio, o `padding-inline: max(1rem, 5vw)`.
- **Layout**:
  - Intrínseco primero: `auto-fit`/`minmax`, `clamp()`, `fr`, `ch`.
  - Breakpoints según el contenido, cuando el diseño se rompe, no por dispositivo.
  - Container queries para componentes; media queries para el layout de página y las preferencias (`hover`, `pointer`, `prefers-*`).
- **Retícula de 12 columnas** solo si hay que alinear contenido heterogéneo entre secciones. Para listas de tarjetas, rejilla intrínseca.
- **Pantalla completa en móvil**: `100dvh`, o `svh` si no debe saltar con la barra del navegador. Barras fijas con `env(safe-area-inset-*)` y `viewport-fit=cover`.
- **Táctil y hover**: objetivos de 44 px (mínimo 24) con 8 px de separación. El hover, dentro de `@media (hover: hover) and (pointer: fine)`.
- **Orden**: el del DOM es el orden lógico de lectura y de tabulación. No reordenes con `order` ni con `grid-area` sin revisar el Tab.
- **Imágenes y vídeos**: `aspect-ratio` o `width`/`height` para reservar el espacio.
- **Anchos para probar**: 320, 375, 768, 1024, 1440 y 1920 px, y zoom al 200 % (equivale a unos 640 px).

## 5. Antipatrones

- JS para lo que ya hace el CSS: reveals con listeners de scroll, medir alturas de acordeón, modales a mano, autoajuste de textarea.
- Floating UI para un tooltip simple.
- `100vh` en móvil.
- Breakpoints de dispositivo (768/1024) en componentes que deberían usar container queries.
- Funcionalidad que depende de algo marcado "Con guarda" o "Esperar".
- `user-scalable=no` o `maximum-scale=1`.
- `!important` y selectores profundos en lugar de `@layer`.
- `<div onclick>` en lugar de `<button>` o `<a>`.
- Márgenes de 13 o 22 px fuera de la escala.
- Animar `width`, `height`, `top` o `left`; `transition: all`.
