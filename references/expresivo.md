# Modo Escaparate

Contenido: 1. Por qué impresionan · 2. Dirección de arte · 3. Estructura de tráiler · 4. Toolkit con recetas · 5. Stack · 6. Salvaguardas · 7. Antipatrones

Inspírate en técnicas; no copies marcas, personajes, logotipos ni imágenes de terceros. Antes de elegir técnica, busca qué se está premiando ahora (`direccion.md`, sección 0): este campo cambia cada pocos meses.

## 1. Por qué impresionan

- **La web de GTA VI (Rockstar, 2025)**:
  - Trata cada sección como un plano de tráiler.
  - Hay arte pintado a sangre por capas, degradados de cielo, máscaras que revelan la imagen y secciones fijadas mientras el usuario hace scroll (GSAP ScrollTrigger más código propio).
  - Poco texto y un contraste de escala enorme.
  - Cada scroll revela algo, así que hacer scroll se siente como avanzar en la película.
  - Las recreaciones de la comunidad la reproducen con máscaras SVG, parallax por capas y GSAP.
  - Su punto débil medido es un loader que se detiene varios segundos y muchos recálculos de layout. No copies eso.
- **Páginas de producto de Apple**: secuencias de imágenes o vídeo ligadas al scroll, tipografía enorme y una idea por pantalla.
- **Webs premiadas** (Awwwards y Codrops; por ejemplo la de Lando Norris, de OFF+BRAND): escena WebGL compartida, cursor reactivo y transiciones fluidas, pero con navegación y contenido claros.

El patrón común: una idea por pantalla, imagen protagonista, una técnica firma muy bien ejecutada y el resto al servicio de esa técnica.

## 2. Dirección de arte

- **Ritmo**: alterna secciones densas con secciones de respiro (color plano y una frase), como un montaje. Cambia escala, lado y color de una sección a otra.
- **Escala**: titulares de 12 a 20 vw junto a microtexto de 12-14 px. Lo que impresiona es el contraste entre tamaños, no solo lo grande.
- **Imagen**: a sangre, recortada con intención, con capas de primer plano y fondo para el parallax. Si no hay imágenes reales, usa tipografía, color, formas o shaders como imagen, nunca fotos de stock genéricas.
- **Color**: paleta restringida y cinematográfica (cielos, neón nocturno, dos tintas de cartel). Degradados interpolados en oklch.
- **Tipografía**: una display con carácter (condensada, expandida o serif extrema) usada como imagen. El texto de lectura, sobrio.
- **Composición**: rompe la retícula a propósito, con solapes, texto que cruza la imagen y elementos que se salen del contenedor. Mantén un eje que dé orden.
- **Firma**: una técnica protagonista y 2 o 3 de apoyo. Diez efectos a la vez no impresionan, cansan.

## 3. Estructura de tráiler

1. **Apertura**: logo o titular enorme sobre imagen, una línea y una indicación sutil de scroll. Si hay intro, se puede saltar.
2. **Planos**: cada sección es una idea (personaje, lugar, característica) con imagen y texto mínimo. Varía su composición.
3. **Respiro**: un color plano y una frase.
4. **Clímax**: la secuencia técnica más ambiciosa.
5. **Cierre**: CTA claro (comprar, reservar, ver, suscribirse) e información práctica en un layout convencional. Aquí la norma vuelve: fechas, precios y formularios tienen que ser fáciles.

La navegación (menú, logo al inicio, CTA principal) queda accesible en todo momento, aunque sea minimalista.

## 4. Toolkit con recetas

Todo el motion va dentro de una guarda de reduced-motion. En CSS se escribe dentro de `@media (prefers-reduced-motion: no-preference)`. En JS se usa `gsap.matchMedia()`:

```js
gsap.registerPlugin(ScrollTrigger);
const mm = gsap.matchMedia();
mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" }, (ctx) => {
  const { motion, desktop } = ctx.conditions;
  if (!motion) return;            // estado final estático, ya visible por CSS
  // … crear timelines; mm revierte todo solo si cambian las condiciones
});
```

| Técnica | Coste | Salvaguarda |
|---|---|---|
| Sección fijada (pinned) con scroll | Medio | En móvil, solo si el contenido cabe en pantalla |
| Reveal con clip-path o máscara | Bajo | Estado final visible sin JS |
| Logo-máscara que se agranda hasta revelar la imagen | Bajo-medio | Sin motion, se ven el logo y la imagen por separado |
| Tipografía gigante con imagen dentro | Nulo | Es texto real; revisa el zoom |
| Texto partido en letras | Medio (muchos nodos) | Solo en titulares, con `aria-label` |
| Secuencia de imágenes con el scroll | Alto (memoria) | De 60 a 150 frames en WebP/AVIF, carga progresiva y un póster en móvil |
| Scroll horizontal | Medio | Vertical en móvil, y alcanzable con teclado |
| Shader o escena WebGL | Alto (GPU) | DPR limitado, pausado fuera de pantalla, imagen de fallback |
| Transición entre páginas | Bajo | Mejora progresiva |
| Cursor propio | Bajo | Solo con `(pointer: fine)` y sin ocultar el nativo en controles |
| Marquesina | Bajo | Pausa en hover y con reduced-motion; copia duplicada con `aria-hidden` |
| Botón magnético | Bajo | 8-12 px como mucho, solo con puntero fino |
| Sonido | — | Solo si el usuario lo activa, y siempre con botón para silenciar |

**Escena fijada con GSAP**
```js
gsap.timeline({ scrollTrigger: { trigger: ".scene", start: "top top", end: "+=200%", pin: true, scrub: 1 } })
  .from(".scene h2", { yPercent: 100, opacity: 0 })
  .to(".scene .bg", { scale: 1.15 }, "<")
  .from(".scene .fg", { yPercent: 30 }, "<");
```

**Escena fijada solo con CSS** (sticky y timeline de vista, sin JS)
```css
.scene{ height: 300vh; view-timeline: --scene block; }
.scene > .stage{ position: sticky; top: 0; height: 100dvh; overflow: clip; }
@media (prefers-reduced-motion: no-preference){
  @supports (animation-timeline: view()){
    .scene .bg{ animation: zoom linear both; animation-timeline: --scene; animation-range: contain 0% contain 100%; }
  }
}
@keyframes zoom{ to{ scale: 1.2 } }
```
`animation-timeline` va después del shorthand `animation`, porque el shorthand lo resetea.

**Reveal con clip-path al entrar en pantalla**
```css
@media (prefers-reduced-motion: no-preference){
  @supports (animation-timeline: view()){
    .reveal{ animation: unclip linear both; animation-timeline: view(); animation-range: entry 10% cover 45%; }
  }
}
@keyframes unclip{ from{ clip-path: inset(18% 18% 18% 18% round 24px) } to{ clip-path: inset(0 round 0) } }
```

**Logo-máscara que se agranda** (patrón del intro tipo tráiler)
```css
@property --m{ syntax: "<length-percentage>"; inherits: false; initial-value: 30%; }
.intro{ height: 250vh; view-timeline: --intro block; }
.intro .stage{ position: sticky; top: 0; height: 100dvh; }
@media (prefers-reduced-motion: no-preference){
  @supports (animation-timeline: view()){
    .intro .art{ -webkit-mask: url(logo.svg) center / var(--m) no-repeat; mask: url(logo.svg) center / var(--m) no-repeat;
      animation: grow linear both; animation-timeline: --intro; animation-range: contain 0% contain 90%; }
  }
}
@keyframes grow{ to{ --m: 4000% } }
```
Sin soporte o con reduced-motion, se ven la imagen y el logo (en `<h1>` con texto alternativo) sin máscara.

Sin `logo.svg`, el mismo efecto con el titular:
- Pon sobre la imagen una capa negra con el titular en blanco y `mix-blend-mode: multiply`. La imagen solo se ve a través de las letras.
- Anima `scale` de esa capa de 1 a 30-60, con `transform-origin` en el hueco de una letra, ligado al scroll igual que arriba.
- Lleva `aria-hidden="true"`; el `<h1>` real queda aparte.

**Tipografía gigante rellena** (de imagen o de degradado)
```css
.mega{ font: 900 clamp(4rem, 18vw, 22rem)/.9 var(--font-display); letter-spacing: -.02em;
  background: url(cielo.avif) center/cover;   /* sin imagen: linear-gradient(in oklch 180deg, oklch(.9 .15 85), oklch(.6 .22 30)) */
  -webkit-background-clip: text; background-clip: text; color: transparent; }
```
Mide el contraste del relleno en su punto más claro contra el fondo. En `forced-colors`, el texto vuelve a ser sólido: `@media (forced-colors: active){ .mega{ color: CanvasText; background: none } }`.

**Texto partido en letras**: con SplitText de GSAP, que es gratis.
```js
const split = SplitText.create(".hero h1", { type: "chars,words", aria: "auto" });
gsap.from(split.chars, { yPercent: 110, opacity: 0, stagger: .02, duration: .8, ease: "expo.out" });
```
Si lo partes a mano: `aria-label` en el padre con la frase completa y `aria-hidden="true"` en los spans.

**Secuencia de imágenes con el scroll** (estilo Apple)
```js
const N = 120, canvas = document.querySelector(".seq canvas"), ctx = canvas.getContext("2d");
const frames = Array.from({ length: N }, (_, i) => { const im = new Image(); im.src = `/seq/${String(i).padStart(3, "0")}.webp`; return im; });
const draw = (i) => { const im = frames[i]; if (im.complete) ctx.drawImage(im, 0, 0, canvas.width, canvas.height); };
frames[0].onload = () => draw(0);
ScrollTrigger.create({ trigger: ".seq", start: "top top", end: "+=300%", pin: true, scrub: true,
  onUpdate: (s) => draw(Math.round(s.progress * (N - 1))) });
```
- Carga primero un frame de cada 4 y rellena después.
- 1280-1920 px de ancho en escritorio.
- En móvil o con reduced-motion, un vídeo corto o un póster.

**Scroll horizontal**
```js
const track = document.querySelector(".h-track");
gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: "none",
  scrollTrigger: { trigger: ".h-section", pin: true, scrub: 1, invalidateOnRefresh: true,
    end: () => "+=" + (track.scrollWidth - innerWidth) } });
```
Solo en escritorio, dentro de la condición `desktop` de `gsap.matchMedia()`. En móvil, lista vertical.

**Smooth scroll con Lenis** (solo en Escaparate)
```js
const lenis = new Lenis({ anchors: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
```
- Las versiones recientes desactivan el suavizado con reduced-motion. En las anteriores, no lo instancies.
- Prueba que funcionan las anclas, el teclado y la búsqueda en página.

**WebGL**: Three.js, React Three Fiber u OGL (más ligero).
```js
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
// Un solo bucle, que se para fuera de pantalla y con la pestaña oculta
let on = false, raf = 0;
const loop = () => { renderer.render(scene, camera); raf = requestAnimationFrame(loop); };
const sync = () => { const run = on && !document.hidden;
  if (run && !raf) raf = requestAnimationFrame(loop);
  if (!run && raf) { cancelAnimationFrame(raf); raf = 0; } };
new IntersectionObserver(([e]) => { on = e.isIntersecting; sync(); }).observe(canvas);
document.addEventListener("visibilitychange", sync);
```
- `<canvas aria-hidden="true">` si es decorativo.
- Una imagen estática de fallback si no hay WebGL o con reduced-motion.
- Texturas en KTX2, geometrías instanciadas y `dispose()` al desmontar.

**Fondo de shader sin librerías** (fuego, humo, aurora, agua). No cargues una escena entera para esto: basta un triángulo que cubre la pantalla y un fragment shader de ruido.
```html
<canvas class="bg" aria-hidden="true"></canvas>  <!-- CSS: position:absolute; inset:0; width:100%; height:100%; y un degradado de fondo como fallback -->
<script>
const c = document.querySelector(".bg"), gl = c.getContext("webgl");
if (gl) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }"));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision mediump float;
    uniform vec2 r; uniform float t;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
      return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
    float fbm(vec2 p){ float v = 0., a = .5; for (int k = 0; k < 5; k++){ v += a*n(p); p *= 2.; a *= .5; } return v; }
    void main(){
      vec2 uv = gl_FragCoord.xy / r;
      float f = fbm(vec2(uv.x*3., uv.y*2. - t*.15) + fbm(uv*4. + t*.05)) * (1.25 - uv.y);
      vec3 col = mix(vec3(.08,.02,.03), vec3(.9,.3,.05), smoothstep(.3, .7, f));   // paleta: cámbiala por la del brief
      col = mix(col, vec3(1.,.8,.3), smoothstep(.65, .9, f));
      gl_FragColor = vec4(col, 1.);
    }`));
  gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const ur = gl.getUniformLocation(p, "r"), ut = gl.getUniformLocation(p, "t");
  const draw = (ms) => { gl.uniform1f(ut, ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const fit = () => { const d = Math.min(devicePixelRatio, 1.5);
    c.width = c.clientWidth * d; c.height = c.clientHeight * d;
    gl.viewport(0, 0, c.width, c.height); gl.uniform2f(ur, c.width, c.height); draw(performance.now()); };
  addEventListener("resize", fit); fit();          // con reduced-motion se queda en este fotograma
  if (!reduce) {
    let on = false, raf = 0;
    const loop = (ms) => { draw(ms); raf = requestAnimationFrame(loop); };
    const sync = () => { const run = on && !document.hidden;
      if (run && !raf) raf = requestAnimationFrame(loop);
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; } };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; sync(); }).observe(c);
    document.addEventListener("visibilitychange", sync);
  }
}
</script>
```
- Probado en Chromium.
- Para reaccionar al scroll, añade un `uniform float s` con el progreso de la sección.
- Cambia la paleta y la dirección del ruido según el sujeto: para humo, ruido lento y gris; para agua, `uv.x` desplazado con `sin`; para aurora, bandas horizontales.

**Transiciones entre páginas**
```css
@view-transition{ navigation: auto; }
.hero-img{ view-transition-name: hero; }   /* nombres únicos por página */
```
Si el navegador no las soporta, la navegación funciona igual. En una SPA: `document.startViewTransition?.(update) ?? update()`.

**Cursor propio**
```css
@media (pointer: fine) and (prefers-reduced-motion: no-preference){ .cursor{ position: fixed; pointer-events: none; … } }
```
Mantén el cursor nativo en enlaces y botones, y ponle `aria-hidden` al cursor decorativo.

**Grano**: receta en `direccion.md`. Que sea estático y no vaya sobre texto pequeño.

## 5. Stack

| Necesidad | Herramienta | Nota |
|---|---|---|
| Reveals, parallax y progreso sencillos | CSS nativo (`animation-timeline`, `@starting-style`, view transitions) | Fuera del hilo principal; usa `@supports` como guarda |
| Coreografía de scroll, timelines, texto partido | GSAP + ScrollTrigger + SplitText | Gratis con uso comercial desde 2025 (licencia propia, no open source); `npm i gsap` |
| Animación en React | Motion (`motion/react`, antes Framer Motion) | MIT |
| Smooth scroll | Lenis | Solo en Escaparate |
| 3D | Three.js, React Three Fiber; OGL si buscas ligereza | MIT |
| Animación interactiva con estados | Rive | Archivos pequeños; mide con tu asset |
| Animación lineal de diseño | Lottie / dotLottie | — |

Antes de añadir una librería, comprueba su versión y licencia actuales.

## 6. Salvaguardas

- **Sin JS** el contenido es legible: el estado final es el estilo por defecto y la animación parte de él.
- **Reduced-motion**: sin parallax, pin largo, scroll horizontal, autoplay ni smooth scroll. Las transiciones de opacidad y color sí se mantienen.
- **Altura de las escenas fijadas**: la altura extra que da recorrido a una escena fijada (`height: 250vh`, el `end: "+=200%"` de un pin) va solo dentro de la condición de motion. Sin motion, la sección mide `100dvh` o su contenido; si no, queda un hueco vacío enorme.
- **Header fijo legible**: un header transparente sobre el hero necesita fondo, sólido o con blur, en cuanto hay contenido debajo. Usa un `IntersectionObserver` sobre un centinela al final del hero, o, como mejora progresiva, `html{ container-type: scroll-state }` con `@container scroll-state(scrollable: top){ header{ … } }`, que se activa cuando ya se ha bajado. Comprueba en las capturas `--motion` que la navegación nunca queda encima de un titular.
- **Indicador de scroll**: no se solapa con los CTA en pantallas bajas (1366×768, 1440×800). Escóndelo con `@media (max-height: …)` o colócalo en el flujo, no con `position: absolute; bottom`.
- **Preloader**: solo si hay un activo pesado imprescindible para la primera pantalla. Dura como mucho 2-3 s, muestra progreso real y tiene "Saltar". Nunca para tapar un LCP lento.
- **Vídeo**: `muted autoplay loop playsinline`, póster y un botón visible de pausa (WCAG 2.2.2). Sin audio automático.
- **Destellos**: nada que parpadee más de 3 veces por segundo (WCAG 2.3.1). Cuidado con shaders y efectos glitch.
- **Móvil**:
  - Escena simplificada, DPR limitado y sin secuencias de cientos de MB.
  - Detecta dispositivos limitados con `navigator.hardwareConcurrency` y `navigator.deviceMemory` (solo Chromium: si es `undefined`, trátalo como capaz).
- **Texto**: el texto esencial va en HTML, nunca solo en canvas o imagen. El titular animado es un `<h1>` real.
- **Contraste**: si hay texto sobre imagen o vídeo, mide el peor punto y añade un velo.
- **Presupuesto**: el LCP debe seguir por debajo de 2.5 s. La escena pesada se carga después del primer pintado (`requestIdleCallback`, `IntersectionObserver` o import dinámico).

## 7. Antipatrones

- Scroll secuestrado que cambia la velocidad o la dirección, o que impide parar.
- Loader largo, o uno que no deja hacer nada.
- Contenido que solo aparece tras una animación.
- Sonido automático.
- Cursor propio en táctil, o que oculta el cursor nativo en los controles.
- Secuencias o vídeos de cientos de MB en móvil.
- Diez técnicas compitiendo, sin una protagonista.
- Navegación escondida sin forma evidente de recuperarla.
- Ilustración figurativa (barcos, personas, animales, edificios) dibujada a mano con polígonos SVG cuando no hay assets. Queda amateur y abarata todo lo demás. En su lugar:
  - Tipografía como imagen.
  - Formas abstractas o geométricas que sugieren el sujeto (horizonte, olas, siluetas lejanas muy simples).
  - Shader de ruido o grano.
  - Un hueco de imagen marcado como tal ("Arte clave") para que el usuario ponga la suya.
  - Si hace falta ilustración real, dilo en la entrega.
- Datos prácticos (precio, fecha, cómo comprar) enterrados en la experiencia.
