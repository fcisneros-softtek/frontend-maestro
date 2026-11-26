# Revisión antes de entregar

Contenido: 1. Capturas · 2. Mirada de director de arte · 3. Checklist · 4. Pruebas manuales · 5. Cierre

## 1. Capturas

Opción preferida: el script de la skill. Hace capturas a 375, 768 y 1440 px y avisa de:
- Desbordes horizontales.
- Scroll interno que la captura no ve.
- Errores de consola.
- Fallos de axe a 375 y a 1440 px.

```bash
# una vez por máquina
npm i --prefix ~/.cache/frontend-maestro playwright axe-core
# cada revisión (url o fichero .html)
node ~/.claude/skills/frontend-maestro/scripts/capturas.cjs <url|index.html> <carpeta> [--dark] [--motion] [--acciones=fichero.cjs]
```
En PowerShell, cambia `~` por `$HOME` y entrecomilla la ruta: `node "$HOME/.claude/skills/frontend-maestro/scripts/capturas.cjs" …`.

- **Sin flags**: página completa con reduced-motion, que muestra el estado final y sirve para revisar el layout. Con animaciones activas, una captura de página completa mostraría a medio animar todo lo que está bajo el pliegue.
  - Un hueco vacío de varias pantallas en esta captura suele ser la altura de una escena fijada que no se anula sin motion (`expresivo.md`, salvaguardas).
- **`--motion`**: además, capturas a 0, 25, 50, 75 y 100 % del scroll con las animaciones activas, para revisar la coreografía de una web Escaparate. Mira en ellas que el header fijo nunca tape un titular.
- **`--dark`**: también el tema oscuro.
- **`--tokens`**: a 1440 px, avisa de los tamaños de letra, colores, fondos y radios que no son un token, y de los espacios que no son un token ni múltiplo de 4 px. Corrige el código o, si el valor es legítimo, conviértelo en token. Detalles en `normas.md`.
- **`--acciones=fichero.cjs`**: imprescindible en apps. La captura de página completa no ve los estados interactivos (selección, barra de lote, detalle, paleta, modal, toast, vacío, error) ni lo que queda bajo un scroll interno.
  - Escribe un módulo corto que los recorra; se ejecuta a 375 y a 1440 px.
  ```js
  module.exports = async ({ page, shot, width }) => {
    await page.getByRole("checkbox").nth(1).check();            await shot("seleccion");
    await page.keyboard.press("Control+K");                     await shot("paleta");
    await page.keyboard.press("Escape");
    await page.getByRole("searchbox").fill("zzzz");             await shot("sin-resultados");
    await page.locator("#scroll").evaluate(el => el.scrollTo(0, el.scrollHeight)); await shot("final-lista");
  };
  ```
- **Errores**: el script termina con código 1 si hay avisos. Léelos todos.
- **Dónde guardar las capturas**: donde diga el usuario o la tarea. Si nadie lo dice, en la carpeta temporal de la sesión, no en el proyecto.
- **Alternativas**:
  - La skill de navegador disponible (cárgala antes).
  - `npx playwright screenshot --channel chrome --viewport-size "375,812" --full-page <url> m.png`, que no emula reduced-motion.
  - Fuera del navegador (app nativa, de escritorio o de terminal): simulador, emulador, captura de ventana y tests de captura de cada plataforma, en `nativo.md` §11.

Abre las capturas con Read para verlas.

## 2. Mirada de director de arte

Mira cada captura como alguien que tiene que firmarla:

- ¿Se entiende en 5 segundos qué es y qué hacer? ¿Lo más importante es lo más visible?
- ¿Se reconoce la dirección del brief? ¿Se nota la firma? ¿Podría ser de cualquier otra marca?
- Pasa la lista anti-slop de `direccion.md`: fuente por defecto, degradado morado, tres tarjetas, todo centrado, emojis, mismo radio en todo, motion en todo.
- ¿Hay algo desalineado, cortado, desbordado, con un espaciado fuera de ritmo o con huérfanas feas en los titulares?
- ¿El contraste aguanta, también sobre las imágenes? ¿El header fijo tapa algún titular al hacer scroll?
- ¿Hay alguna ilustración hecha a mano con formas SVG que parezca de aficionado? Quítala o cámbiala por tipografía, formas abstractas o un hueco de imagen (`expresivo.md`, antipatrones).
- ¿Los titulares apilados se tocan (tildes, colas de la Q y la J)?
- En una app, ¿parece un ERP o un backoffice (Odoo, SAP, Jira antiguo)? Cuenta las señales de `direccion.md` §2; con tres o más, rehaz el aspecto.
- En móvil, ¿la jerarquía sigue clara o es el escritorio encogido?
- ¿Sobra algo?

## 3. Checklist

Salta lo que no aplique.

Claridad y jerarquía
- [ ] Una acción principal por vista, y un solo botón primario.
- [ ] La jerarquía se lee con tamaño, peso y espacio; la proximidad agrupa bien.
- [ ] Lo avanzado está detrás de una revelación progresiva de 2 niveles como mucho.

Consistencia y familiaridad
- [ ] La misma acción usa el mismo componente y el mismo texto en todas partes. Ningún valor visual fuera de los tokens.
- [ ] Se respetan las convenciones del modo: logo que lleva al inicio, enlaces reconocibles, Esc, ⌘/Ctrl+Z.

Affordance y feedback
- [ ] Lo clicable lo parece, y cada control tiene sus estados: hover, active, focus-visible, disabled y loading.
- [ ] Toda acción responde en menos de 100 ms; hay indicador a partir de 1 s, y progreso y "Cancelar" a partir de 10 s.

Errores y control
- [ ] Validación al salir del campo y al enviar, junto al campo, sin borrar lo escrito, y con resumen y foco al enviar.
- [ ] "Deshacer" en lo reversible; confirmación con verbo y objeto solo en lo irreversible.
- [ ] Los overlays se cierran con Esc y con un botón; lo largo se puede cancelar.

Estados
- [ ] Vacío (explica y da una acción), sin resultados, cargando (skeleton con la forma real), error con "Reintentar", sin permiso y éxito.
- [ ] Probado con textos largos y con 0, 1 y muchos elementos.

Textos
- [ ] Botones con verbo y objeto; errores que dicen qué pasó y cómo seguir; un término por concepto; un tratamiento y un idioma.
- [ ] Sin lorem ipsum ni cifras inventadas que pasen por reales.

Legibilidad y color
- [ ] Cuerpo de 16 px o más (14 en apps densas), medida de 45-75ch e interlineado de 1.5.
- [ ] Contraste de 4.5:1 en texto y 3:1 en texto grande, iconos y bordes de control, también en oscuro y sobre imagen.
- [ ] El estado nunca solo con color; neutros tintados; nada de negro ni blanco puros en oscuro.

Espaciado y alineación
- [ ] Todo en la escala de 4 px, alineado a la retícula, sin tarjetas anidadas sin motivo.

Navegación
- [ ] Se sabe dónde se está, cómo volver y cómo llegar a lo importante; el estado de filtros y pestañas está en la URL (apps).

Responsive
- [ ] Sin desborde horizontal a 375 px; objetivos táctiles de 44 px; hover solo con `(hover: hover)`; `dvh`.
- [ ] Con zoom al 200 %, nada se corta ni se solapa.

Accesibilidad
- [ ] HTML semántico, `lang`, un único `h1`, landmarks y skip link.
- [ ] Todo se usa con teclado y en orden lógico, el foco se ve siempre y no queda tapado por el header.
- [ ] Imágenes con `alt` adecuado, botones de icono con nombre, inputs con etiqueta visible.
- [ ] Animaciones opcionales con `prefers-reduced-motion`; vídeo y carruseles con pausa; nada parpadea.
- [ ] axe sin violaciones serias o críticas.

Rendimiento
- [ ] Imagen LCP con `fetchpriority="high"` y sin lazy; el resto lazy y con dimensiones; AVIF o WebP.
- [ ] Fuentes woff2 con fallback ajustado; JS mínimo; lo pesado se carga después y se pausa fuera de pantalla.
- [ ] Se anima solo `transform` y `opacity`; nunca `transition: all`.

Expertos (Herramienta)
- [ ] ⌘/Ctrl+K, atajos visibles en tooltips y menús, `?` con la lista, selección múltiple y acciones en lote donde haya listas.
- [ ] Aspecto de herramienta moderna: panel inset, neutros casi sin croma, un solo primario y un solo "crear" a la vista, dos niveles de navegación como mucho, tablas sin caja y filtros sin etiquetas de formulario.

Marca y dirección
- [ ] Cada decisión visual sale del brief; la firma se ve y es una sola.
- [ ] Escaparate: el contenido se lee sin JS, hay forma de saltar la intro, la navegación siempre está a mano y el móvil está simplificado.

## 4. Pruebas manuales

- **Teclado**: recorre la página con Tab de principio a fin. ¿Se ve siempre el foco? ¿El orden es lógico? ¿Esc cierra y devuelve el foco? ¿Funcionan los atajos?
- **Reduced-motion**: las capturas por defecto ya lo emulan. Comprueba que el contenido queda completo y estático.
- **Zoom**: al 200 %, con la página de 1440 vista como 720 px de ancho. A 400 % equivale a 320 px.
- **Tema oscuro**: si existe, revisa en él todos los estados, no solo la portada.
- **Lighthouse** (opcional): `npx lighthouse <url> --only-categories=performance,accessibility,best-practices --view`.
- **Lo que no puedes probar** (lector de pantalla real, Safari o Firefox si no los tienes, dispositivos físicos): dilo en la entrega.

## 5. Cierre

- Corrige y repite las capturas; 2 o 3 vueltas suelen bastar.
- Antes de entregar, quita un elemento que no aporte: un adorno, un efecto, una sección o un texto.
- Si la dirección cambió durante el trabajo, actualiza el comentario del brief en la cabecera de los tokens.
