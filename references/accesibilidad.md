# Accesibilidad

Contenido: 1. Contexto · 2. Checklist · 3. Snippets · 4. Webs expresivas · 5. Errores típicos de un generador

## 1. Contexto

- **Objetivo**: WCAG 2.2 AA.
  - La Ley Europea de Accesibilidad está en vigor desde junio de 2025 y se apoya en EN 301 549, que incorpora WCAG 2.1 AA. Apuntar a 2.2 AA cubre ambas.
  - WCAG 3 sigue en borrador y no sustituye a WCAG 2.
- **Situación real** (WebAIM Million, 2026): el 96 % de las home pages tiene fallos detectables. Los seis más comunes son el 96 % de todos los errores:
  - Contraste bajo (84 % de las páginas).
  - Imágenes sin `alt` (53 %).
  - Inputs sin etiqueta (51 %).
  - Enlaces vacíos (46 %).
  - Botones vacíos (31 %).
  - Sin `lang` (14 %).
- **ARIA**: las páginas con ARIA tienen más errores que las que no la usan. Un ARIA mal puesto empeora las cosas; primero el HTML nativo.

## 2. Checklist

**Base**
- `<html lang="es">` (o el idioma real) y un `<title>` por página.
- Landmarks: `<header>`, `<nav aria-label>`, `<main id="main">` (uno solo) y `<footer>`. Un único `<h1>` y encabezados sin saltos de nivel.
- Skip link "Saltar al contenido" como primer elemento enfocable.
- `<a href>` para navegar y `<button type="button">` para actuar. Nunca `<div onclick>`.
- **Imágenes**:
  - Informativa: `alt` con su función.
  - Decorativa: `alt=""`.
  - SVG decorativo: `aria-hidden="true"`.
  - SVG informativo: `role="img"` con `aria-label`.
- **Nombre accesible**: todo botón y enlace tiene uno. Los de solo icono, con `aria-label` o texto `.visually-hidden`. Nada de "Leer más" repetido sin contexto.
- **Etiquetas**: cada input tiene `<label for>` visible y el `autocomplete` correcto.

**Contraste y color**
- 4.5:1 en texto normal. 3:1 en texto grande (24 px, o 18.66 px en negrita), iconos, bordes de controles y anillo de foco.
- Comprueba también los estados hover, el placeholder y el texto sobre imagen, vídeo o degradado en su peor punto.
- La información nunca va solo con color: errores con icono y texto, gráficos con etiquetas o patrones.

**Teclado y foco**
- Todo se opera con teclado.
  - El orden de tabulación coincide con el visual y con el DOM.
  - `tabindex` positivo nunca; `0` solo en widgets propios; `-1` para el foco programático.
- **Foco visible**:
  - Anillo de 2 px o más, con 3:1 de contraste frente al fondo.
  - Nunca `outline: none` sin sustituto.
  - Doble anillo si los fondos varían.
- **Foco tapado** (2.4.11): un header fijo o un banner no pueden tapar el elemento con foco. Usa `scroll-padding-top` igual a la altura del header.
- **Modales**:
  - `<dialog>` con `showModal()`, cierre con Esc y foco devuelto al disparador.
  - `aria-labelledby` apuntando al título.
  - Para el fondo, `inert` en vez de `aria-hidden`.
- **Cambio de ruta en una SPA**: mueve el foco al `<h1>` o a `<main tabindex="-1">`, actualiza `document.title` y anuncia la página.
- **Componentes**: sigue el patrón completo de las ARIA Authoring Practices, teclas incluidas:
  - Pestañas: roving tabindex, flechas, Home y End.
  - Combobox: `aria-expanded`, `aria-controls`, `aria-activedescendant`.
  - Botón de menú: flechas, y Esc devuelve el foco.
  - Si no vas a implementarlo entero, usa el elemento nativo. La navegación del sitio es una lista de enlaces dentro de `<nav>`, con `<button aria-expanded>` para los desplegables, nunca `role="menu"`.
- **Tooltips**: aparecen con hover y con foco, se cierran con Esc y se puede pasar el ratón por encima (1.4.13). Nunca guardan contenido esencial.

**Formularios y mensajes**
- Errores en texto junto al campo, con `aria-describedby` y `aria-invalid="true"`. Al enviar, foco al resumen de errores (`interaccion.md`).
- Se puede pegar en todo, también en contraseñas. Nada de CAPTCHA cognitivo sin alternativa (3.3.8). No se pide dos veces el mismo dato (3.3.7).
- Mensajes de estado en `role="status"`, y en `role="alert"` solo lo urgente. La región existe antes de meter el texto.
- Nada desaparece en menos de 5 s sin forma de pausarlo o recuperarlo.

**Tamaño, zoom y reflow**
- Objetivos de 24 × 24 px como mínimo (2.5.8); 44 px recomendado en táctil.
- Todo arrastre tiene una alternativa con un solo clic o con botones (2.5.7).
- Reflow a 320 px sin scroll horizontal (1.4.10), salvo tablas, mapas o gráficos.
- Texto en `rem` y contenedores con `min-height`, no con alturas fijas que corten al aumentar el espaciado (1.4.12).
- Nunca `user-scalable=no`. Sin bloqueo de orientación.

**Movimiento y medios**
- **Movimiento automático**: lo que se mueve solo más de 5 s (carrusel, vídeo, marquesina) tiene control visible de pausa (2.2.2).
- **Audio**: nunca automático. Si lo hubiera, se para en menos de 3 s o tiene control.
- **Destellos**: nada parpadea más de 3 veces por segundo (2.3.1).
- **Vídeo informativo**: con subtítulos y transcripción.

**Preferencias del usuario**
- `prefers-reduced-motion`: el motion es opcional. Con reduce se mantienen las transiciones de opacidad y color, pero no los desplazamientos, parallax, zooms grandes, autoplay ni smooth scroll.
- `prefers-contrast: more` y `forced-colors: active`: bordes visibles, iconos con `currentColor` y nada que dependa solo de sombras o fondos.
- `prefers-reduced-transparency`: fondo sólido en lugar de glass. Úsalo como mejora progresiva, porque el soporte es parcial.

## 3. Snippets

```css
:focus-visible{ outline: 2px solid var(--focus); outline-offset: 2px; border-radius: inherit; }
.on-media :focus-visible{ outline: 2px solid #fff; box-shadow: 0 0 0 4px #000; }   /* doble anillo */

.skip-link{ position: absolute; left: -9999px; }
.skip-link:focus{ left: 1rem; top: 1rem; z-index: 1000; padding: .75rem 1rem; background: var(--text); color: var(--bg); }

.visually-hidden{ position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (forced-colors: active){ .btn{ border: 1px solid ButtonText } svg{ fill: currentColor } }

/* Red de seguridad para animaciones de terceros; las propias se escriben opt-in con no-preference */
@media (prefers-reduced-motion: reduce){
  *, *::before, *::after{ animation-duration: .01ms !important; animation-iteration-count: 1 !important;
    transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```
Se usa `.01ms` y no `0s` para que `transitionend` y `animationend` sigan disparándose. Efecto secundario: todas las propiedades pasan a transicionar durante .01ms, así que un JS que lea `getComputedStyle` justo después de cambiar un estilo obtiene el valor anterior. Si eso molesta, espera un frame antes de medir.
```html
<a class="skip-link" href="#main">Saltar al contenido</a>
<div role="status" aria-live="polite" class="visually-hidden" id="anuncios"></div>
<script>
  const dlg = document.getElementById("dlg"), opener = document.getElementById("abrir");
  opener.addEventListener("click", () => dlg.showModal());
  dlg.addEventListener("close", () => opener.focus());
</script>
```

## 4. Webs expresivas

- **Motion opcional**: en CSS, dentro de `prefers-reduced-motion: no-preference`; en JS, `matchMedia` o `gsap.matchMedia()`. Sin motion, se ve el estado final.
- **Smooth scroll**:
  - No secuestra el scroll: las flechas, Re Pág/Av Pág, espacio, Inicio/Fin, buscar en página, las anclas y el scroll táctil funcionan.
  - Se desactiva con reduced-motion.
- **Scroll horizontal fijado**: todo su contenido se alcanza con Tab, y el foco hace scroll hasta el elemento. En móvil, vertical.
- **Canvas y WebGL**:
  - El contenido informativo vive en el DOM.
  - El canvas decorativo lleva `aria-hidden="true"`.
  - Si es interactivo (visor 3D, juego): `role="img"` con descripción, controles de teclado y botones nativos.
  - Imagen de fallback.
- **Texto animado**:
  - Los titulares son HTML real (`<h1>`), aunque se animen letra a letra.
  - La frase completa va en `aria-label` del padre, y los spans con `aria-hidden`.
- **Vídeo de fondo**: botón Pausa/Reproducir visible, de 24 px o más y accesible por teclado. Con reduced-motion, solo el póster.
- **Cursor propio**: decorativo (`pointer-events: none`, `aria-hidden`), sin ocultar el nativo en los controles, y desactivado con `pointer: coarse` y con reduced-motion.
- **Glass, blur y degradados**: contraste medido en el peor punto. Con `prefers-reduced-transparency` o `forced-colors`, fondo sólido.
- **Hover**: todo lo que se revela con hover existe también con foco y con toque.

## 5. Errores típicos de un generador

1. Texto gris claro sobre blanco o sobre imagen, y el placeholder como única etiqueta.
2. `outline: none` sin sustituto.
3. `<div>` o `<span>` clicables, y botones de icono sin nombre.
4. ARIA de adorno: `role="menu"` en la navegación, `aria-label` en divs sin rol, `aria-hidden` sobre elementos enfocables.
5. Falta de `lang`, de `<main>` o del skip link; encabezados elegidos por tamaño y no por jerarquía.
6. Modales de `div` con z-index: sin trampa de foco, sin Esc y sin devolver el foco.
7. Animaciones sin la guarda de reduced-motion; carruseles y vídeos sin pausa.
8. Alturas fijas y `overflow: hidden` que cortan el texto al hacer zoom.
9. Un header fijo que tapa el foco; iconos táctiles de 16 px sin área extra.
10. Estado solo con color; toasts que desaparecen en 2-3 s.
11. El titular del hero dentro de una imagen o un canvas.
12. Dar algo por accesible porque Lighthouse da 100: las pruebas automáticas cubren solo una parte.
