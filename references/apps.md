# Modo Herramienta: novatos y expertos

Contenido: 1. Capas · 2. Novatos · 3. Expertos · 4. Atajos estándar · 5. Control · 6. Datos densos · 7. Estructura de app · 8. Móvil · 9. UI de IA · 10. Antipatrones

La idea central: un mismo flujo sirve a los dos perfiles. El novato sigue la ruta visible y guiada; el experto llega al mismo resultado por un atajo. Los aceleradores no estorban a quien no los conoce (Nielsen, heurística 7: flexibilidad y eficiencia).

## 1. Capas

| Capa | Lo que ve el novato | Lo que descubre el experto |
|---|---|---|
| 0. Primera visita | Estado vacío con una acción y una plantilla o datos de ejemplo; checklist corto que se puede descartar | Un aviso discreto con `⌘K` y `?` |
| 1. Superficie | Pocas acciones, etiquetadas con texto, y defaults seguros | El atajo en tooltips y menús, alineado a la derecha |
| 2. Contexto | Menú "⋯", botones en cada fila, clic derecho | Selección múltiple, barra de acciones en lote, edición inline, teclas de fila (j/k, x, Enter) |
| 3. Búsqueda | Una caja de búsqueda con etiqueta | `⌘K` con todas las acciones, la navegación y los filtros |
| 4. Personalización | Nada obligatorio | Vistas guardadas, densidad, columnas y atajos remapeables |

## 2. Novatos

- **Revelación progresiva** con 2 niveles como mucho (básico y avanzado). Con 3 o más, la gente se pierde.
- **Defaults**: valores seguros en cada campo y una vista previa del resultado. El camino feliz no pasa por "Opciones avanzadas".
- **Asistentes por pasos**: solo si los pasos son independientes. Si el usuario necesita ir y volver, usa una sola página con secciones.
- **Onboarding**:
  - El estado vacío es el mejor tutorial: explica para qué es la pantalla, ofrece la primera acción y, si puede, una plantilla.
  - Checklist de 5 elementos como mucho, con progreso, pasos saltables y la opción de volver a abrirlo desde Ayuda.
  - Tours solo contextuales, que aparecen al llegar al momento relevante. Un tour forzado al entrar casi siempre se salta.
- **Ayuda en contexto**: texto bajo el campo, un tooltip o un "Más información" en el punto de uso. Nada de manuales aparte.
- **Lenguaje del usuario**: sin códigos internos ni jerga técnica.

## 3. Expertos

- **Paleta de comandos** con ⌘K o Ctrl+K:
  - Es el único atajo que hay que recordar, porque desde ella se aprenden los demás.
  - Contiene acciones, navegación y búsqueda, agrupadas por categoría y filtradas por el contexto (vista o selección actual).
  - Busca también entidades (pedidos, clientes, productos), no solo acciones. Si no hay coincidencias, ofrece "Buscar «texto» en <la vista>" en vez de un vacío sin salida.
  - Cada resultado muestra su atajo a la derecha.
  - Se abre desde cualquier pantalla; Esc la cierra y devuelve el foco.
  - Implementación: `<dialog>` con un combobox accesible (`input` + `listbox`, `aria-activedescendant`), o `cmdk` en React.
- **Atajos descubribles**:
  - Aparecen en el tooltip y en el menú, junto al nombre de la acción, y no solo en hover.
  - `?` abre una lista de atajos en la que se puede buscar.
  - Tras hacer a mano una acción frecuente, un aviso discreto enseña su atajo una sola vez.
- **Teclas sueltas**: los atajos de un solo carácter (j, k, x, e) deben poder desactivarse o remapearse, o funcionar solo cuando el componente tiene el foco (WCAG 2.1.4). Si no, chocan con lectores de pantalla y dictado.
- **Conflictos**: no pises atajos del navegador ni del sistema (⌘T, ⌘W, ⌘N, ⌘L, ⌘R, F5, F11, F12). Muestra ⌘ en Mac y Ctrl en Windows y Linux.
- **Teclado completo**: flechas en listas, tablas y menús; Enter abre; Esc vuelve; Tab recorre en orden lógico.
- **En lote y en línea**: selección múltiple, acciones en lote, edición inline y duplicar.
- **Personalización**: vistas y filtros guardados con nombre, densidad, columnas visibles. Recordar la última vista.
- **No rompas la memoria muscular**: en un rediseño, conserva los atajos existentes.

## 4. Atajos estándar

| Atajo | Acción |
|---|---|
| ⌘/Ctrl + K | Paleta de comandos o búsqueda global |
| `/` | Foco en la búsqueda de la vista |
| `?` | Lista de atajos |
| Esc | Cerrar overlay o paleta, cancelar edición |
| ⌘/Ctrl + Z, ⌘ + Shift + Z (Ctrl + Y) | Deshacer y rehacer |
| ⌘/Ctrl + S | Guardar, si el guardado no es automático |
| ⌘/Ctrl + Enter | Enviar en formularios y editores |
| ⌘/Ctrl + A | Seleccionar todo en la lista con foco |
| ⌘/Ctrl + clic y Shift + clic | Selección suelta y por rango |
| Flechas, Home y End | Moverse por listas, tablas y menús |
| Enter y Space | Abrir o confirmar, y marcar o activar |
| j y k, x, e | Abajo y arriba, seleccionar, editar (solo con foco o desactivables) |

## 5. Control

- **Deshacer antes que confirmar**:
  - Las acciones frecuentes o reversibles (archivar, mover, borrar con papelera) se ejecutan al momento y muestran un toast con "Deshacer" de 5 a 10 s.
  - Por debajo hay borrado suave.
  - El toast con acción no se cierra solo mientras tiene el foco o el ratón encima.
- **Confirmación** solo para lo raro e irreversible: borrar cuenta, cambiar permisos, enviar a miles de personas.
  - El diálogo nombra el objeto y la consecuencia, y el botón lleva verbo y objeto ("Eliminar 3 proyectos").
  - Si es catastrófico, hay que escribir el nombre del recurso para confirmar.
- **Procesos largos**: se pueden cancelar. Las acciones quedan en un historial o registro de actividad para recuperar o deshacer.
- **Guardado**: automático, con un indicador discreto ("Guardado hace 5 s"). Si no lo es, avisa al salir con cambios sin guardar.

## 6. Datos densos

- **Tabla**:
  - Cabecera fija si pasa de una pantalla, y primera columna fija si hay scroll horizontal.
  - Orden por columna con flecha visible y `aria-sort`.
  - Columnas ordenadas por importancia, con las relacionadas juntas.
  - Números alineados a la derecha con `tabular-nums`; texto a la izquierda; unidades en la cabecera.
  - Truncado con tooltip o expansión, nunca cortando sin pista. Usa `min-width: 0` en los hijos flex que truncan.
  - Búsqueda, filtros visibles como chips quitables, y orden. El estado completo vive en la URL.
- **Paginación o scroll virtual**:
  - Pagina cuando hay que ubicarse, comparar o volver a una fila.
  - Usa scroll virtual para explorar en continuo.
  - El scroll infinito no sirve donde hay pie de página o donde importa volver al mismo punto.
- **Selección y lote**:
  - Checkbox de "seleccionar todo" con estado indeterminado.
  - Al seleccionar aparece una barra contextual con el número de elementos y las acciones.
  - La selección se mantiene tras actuar, y hay un "Seleccionar los 1 240" cuando todo está seleccionado en una página.
  - No escondas los checkboxes hasta el hover sin una pista visual.
  - Deshacer en lote: un solo toast para todo el lote ("3 pedidos pasados a «Enviado». [Deshacer]"), que devuelve a cada elemento su estado anterior, no a uno común. Guarda el estado previo de cada uno antes de actuar.
- **Capas inferiores**: si hay barra de lote abajo, los toasts salen encima de ella, nunca tapándola. Apila de abajo arriba: barra de lote, toasts, y después cualquier botón flotante.
- **Detalle sin perder contexto**: panel lateral (inspector) o vista dividida antes que navegar a otra página. Edición inline para campos simples.
- **Densidad**: compacta, normal y cómoda, y que se recuerde. Columnas redimensionables, reordenables y ocultables.
- **Dashboards**:
  - Primero lo que responde "¿va todo bien?", luego el detalle.
  - Cada cifra con contexto: periodo, comparación y tendencia.
  - Los gráficos, con la skill dataviz.

## 7. Estructura de app

- **Layout base**:
  - Barra lateral de navegación (colapsable, con el estado activo marcado).
  - Área principal con título de página y acción primaria arriba a la derecha.
  - Inspector opcional a la derecha.
- **Ubicación**: breadcrumbs cuando hay jerarquía que la barra lateral no muestra, y el título de la página coincide con el elemento de navegación.
- **Aspecto**: la receta de herramienta moderna de `direccion.md` §2 (panel inset, neutros, primario neutro, tablas abiertas, filtros como chips). Revisa allí las señales de ERP antes de dar la UI por buena.
- **Ajustes**: agrupados por tema, con búsqueda si son muchos, y con guardado automático o un botón fijo "Guardar cambios".
- **Ayuda**: siempre en el mismo sitio (WCAG 3.2.6).
- **Notificaciones del sistema**: en un centro de notificaciones, no en toasts que se pierden.

## 8. Móvil

- **Navegación inferior** con 3 a 5 destinos; si hay más, "Más". La acción principal queda al alcance del pulgar, abajo.
- **Gestos con alternativa**: todo gesto (deslizar, mantener pulsado) tiene un equivalente visible, como un botón o un menú "⋯".
- **Sheets inferiores** para opciones y detalle. Deben poder cerrarse arrastrando, pulsando fuera y con un botón.
- **Tamaño táctil**: objetivos de 44 × 44 px con al menos 8 px de separación. Los inputs, a 16 px o más para que iOS no haga zoom.
- **Teclado en pantalla**: el `inputmode` y el `enterkeyhint` correctos. El botón de enviar visible con el teclado abierto.
- **Tablas en móvil**: no encojas 8 columnas. Por debajo de unos 640 px, con container query, cada fila pasa a ser una tarjeta-fila:
  - Arriba, lo que identifica la fila (nombre o número) y el estado.
  - Debajo, 1 o 2 datos secundarios.
  - El resto va al detalle.
  - El checkbox de selección se mantiene a la izquierda, con 44 px de objetivo.
  - Si los datos se comparan por columnas (cifras), mantén la tabla con scroll horizontal y la primera columna fija.
- **Pestañas o chips que no caben**: scroll horizontal con un degradado en el borde que indica que hay más, o un "Más ▾". Nunca cortadas sin pista.
- **Barra de lote en móvil**: abajo, a ancho completo, con la acción principal y un "⋯" para el resto.

## 9. UI de IA

- El chat sirve para expresar la intención. Las decisiones se toman con componentes:
  - Opciones como botones o checkboxes dentro de la conversación.
  - Preguntas como formulario.
  - Cambios como un diff que se acepta o rechaza.
- **Streaming** con botón de parar, regenerar y editar el mensaje enviado. Indica qué está haciendo ("Buscando en 3 documentos…").
- **Fuentes** citadas y enlazables. El nivel de confianza o los límites se dicen claro.
- **Acciones del agente**: muestra antes lo que va a cambiar y se pueden deshacer. Las irreversibles piden confirmación.
- **Estado vacío** con sugerencias de prompts concretas para este producto, no genéricas.

## 10. Antipatrones

- Darlo todo al novato desde el primer momento, u ocultar la potencia hasta hacerla imposible de encontrar.
- Más de 2 niveles de revelación progresiva.
- Atajos que solo aparecen en hover, o teclas sueltas que no se pueden desactivar.
- Tours forzados de varios pasos al entrar, o checklists largos sin salida.
- Estado vacío decorativo, sin explicación ni acción.
- "¿Estás seguro?" en cada acción frecuente, con botones "Sí" y "No".
- Acciones en lote sin decir cuántos elementos afectan.
- Gestos sin alternativa visible; navegación inferior con más de 5 destinos.
- Scroll infinito donde hay que volver a una fila; paginación para explorar.
- Perder filtros, selección o scroll al volver atrás.
- Aspecto de ERP: migas, título, varios botones de crear, formulario de filtros y tabla en caja, todo apilado (`direccion.md` §2).
