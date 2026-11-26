# Rendimiento

Contenido: 1. Objetivos · 2. Reglas generales · 3. Webs pesadas · 4. Snippets · 5. Medir · 6. Antipatrones

## 1. Objetivos

| Métrica | Bueno | Malo |
|---|---|---|
| LCP (pintado del mayor elemento) | ≤ 2.5 s | > 4 s |
| INP (respuesta a la interacción) | ≤ 200 ms | > 500 ms |
| CLS (saltos de layout) | ≤ 0.1 | > 0.25 |

- Se miden en el percentil 75 de usuarios reales, con móvil y escritorio por separado.
- Las métricas de laboratorio (Lighthouse) sirven para diagnosticar. INP solo existe en campo; en laboratorio se aproxima con TBT.
- Presupuesto orientativo para móvil: menos de 170 KB de JS comprimido en la carga inicial, y ninguna tarea de más de 50 ms en el hilo principal. Las webs Escaparate pueden gastar más, pero después del primer pintado.

## 2. Reglas generales

- **Imagen LCP**:
  - `fetchpriority="high"`, nunca `loading="lazy"`, y presente en el HTML inicial, no inyectada por JS.
  - Si es de fondo en CSS, precárgala con `<link rel="preload" as="image" fetchpriority="high">`.
- **Resto de imágenes**:
  - `loading="lazy"` debajo del pliegue, `decoding="async"`, `width`/`height` o `aspect-ratio`.
  - AVIF o WebP, y `srcset` con `sizes`: en `<img loading="lazy">` vale `sizes="auto"` donde esté soportado.
- **Fuentes**:
  - woff2 variable con subset y precarga solo de la crítica.
  - `font-display: swap` u `optional` y un fallback con métricas ajustadas (`sistema.md`).
  - En apps densas, `system-ui` es una opción válida: 0 KB y sin saltos.
- **JS**:
  - El mínimo. En webs de contenido, islas (Astro, `client:visible`/`client:idle`).
  - Divide código por ruta.
  - Trocea las tareas largas con `scheduler.yield()` (con fallback).
  - Carga las librerías pesadas (3D, editores, gráficos) con import dinámico cuando hacen falta.
- **CSS**:
  - `content-visibility: auto` con `contain-intrinsic-size` en secciones largas bajo el pliegue, nunca arriba.
  - Anima solo `transform` y `opacity`.
- **Navegación**:
  - Speculation Rules con `eagerness: "moderate"` para precargar las páginas probables.
  - No uses listeners de `unload` (rompen la caché atrás/adelante); usa `pagehide`.
  - View Transitions entre documentos en vez de convertir la web en SPA.
- **Terceros**: cada script de terceros es una deuda. Cárgalos `async` o `defer`, o tras la interacción.
- **Rendimiento percibido**: skeletons con la forma real, UI optimista donde aplique (`interaccion.md`) y contenido progresivo.

## 3. Webs pesadas

- **Vídeo**:
  - `muted autoplay loop playsinline` (en iOS, `playsinline` es obligatorio), WebM antes que MP4, póster optimizado y `preload="metadata"`.
  - Un hero de 5-10 s, de 1-3 MB como mucho.
  - Si el vídeo es el LCP, su póster lleva `fetchpriority="high"`.
  - Bajo el pliegue, cárgalo al acercarse (IntersectionObserver). Nunca un GIF: un MP4 pesa unas 7 veces menos.
- **Secuencias de imágenes**:
  - De 60 a 150 frames en WebP o AVIF, de 1280-1920 px.
  - Carga progresiva: primero un frame de cada 4.
  - Libera memoria al salir.
  - En móvil, vídeo o póster: 200 frames grandes descomprimidos pueden pasar de 400 MB.
- **WebGL**:
  - DPR limitado a 1.5-2, menos de 100 draw calls como ideal (instancing, geometrías fusionadas), texturas KTX2.
  - `dispose()` al desmontar.
  - Render pausado fuera de pantalla o con la pestaña oculta.
  - Escena cargada después del LCP.
- **Animación ligada al scroll**: prefiere `animation-timeline` en CSS (corre fuera del hilo principal) a callbacks de scroll en JS.
- **Adaptación al dispositivo**:
  - Degrada a imagen o vídeo según `prefers-reduced-motion`, `navigator.hardwareConcurrency`, `navigator.deviceMemory` (solo Chromium: si es `undefined`, trátalo como capaz) y la conexión (`navigator.connection?.saveData`).
- **Preloader**:
  - Solo si un activo pesado es imprescindible para la primera pantalla. Muestra progreso real, dura 2-3 s como mucho y se puede saltar.
  - Lo demás se carga mientras el usuario ya ve algo.

## 4. Snippets

```html
<!-- Imagen LCP -->
<img src="hero-1280.avif" srcset="hero-640.avif 640w, hero-1280.avif 1280w, hero-1920.avif 1920w" sizes="100vw"
     width="1920" height="1080" fetchpriority="high" decoding="async" alt="…">

<!-- Vídeo de fondo -->
<video autoplay muted loop playsinline preload="metadata" poster="hero.avif" width="1920" height="1080" aria-hidden="true">
  <source src="hero.webm" type="video/webm"><source src="hero.mp4" type="video/mp4">
</video>

<!-- Precarga de las páginas probables (Chromium; los demás lo ignoran) -->
<script type="speculationrules">
{"prerender":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}
</script>
```
```js
// Ceder el hilo en tareas largas
const yieldToMain = () => globalThis.scheduler?.yield ? scheduler.yield() : new Promise(r => setTimeout(r));
for (const item of items){ process(item); await yieldToMain(); }

// Cargar lo pesado al acercarse
new IntersectionObserver(async ([e], io) => { if (!e.isIntersecting) return; io.disconnect();
  const { initScene } = await import("./scene.js"); initScene(e.target); }, { rootMargin: "200px" }).observe(el);
```
```css
.section-below{ content-visibility: auto; contain-intrinsic-size: auto 800px; }
```

## 5. Medir

- Lighthouse o PageSpeed Insights para diagnosticar. Si la web está publicada, el informe de campo (CrUX) es el que cuenta.
- El panel Performance de DevTools sirve para las tareas largas y el layout thrashing. La librería `web-vitals` mide en producción.
- Comprobación rápida en local: `npx lighthouse <url> --only-categories=performance,accessibility --view`.

## 6. Antipatrones

- `loading="lazy"` en la imagen LCP; la imagen LCP inyectada por JS.
- `content-visibility` sin `contain-intrinsic-size`, o aplicado arriba del todo.
- Hidratar toda la página cuando bastan islas.
- WebGL que sigue renderizando fuera de pantalla, sin límite de DPR.
- GIF en lugar de vídeo; vídeos de fondo de 20 MB.
- Preloader para tapar una carga lenta.
- Fiarse solo del laboratorio.
- Asumir que `deviceMemory` existe en todos los navegadores.
- Fuentes sin fallback ajustado: saltos de layout.
