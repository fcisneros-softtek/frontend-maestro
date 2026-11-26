# Interacción: formularios, estados, feedback y textos

Contenido: 1. Formularios · 2. Prevención y acciones destructivas · 3. Carga · 4. Estados de una vista · 5. Notificaciones · 6. UI optimista · 7. Microcopy · 8. Antipatrones

## 1. Formularios

- **Etiquetas**: cada campo tiene una etiqueta visible fuera de él. El placeholder solo sirve para ejemplos, nunca como etiqueta, porque desaparece al escribir.
- **Disposición**:
  - Una columna, un campo por fila. Las excepciones son grupos naturales, como día/mes/año o código postal y ciudad.
  - El ancho del campo sugiere el dato: código postal de unos 6 caracteres, año de 4. En móvil, ancho completo.
- **Tipo y teclado**:
  - Usa `type` y `autocomplete` correctos: `email`, `tel`, `name`, `street-address`, `postal-code`, `cc-number`, `one-time-code`, `new-password` y `current-password`. Añade `spellcheck="false"` en emails y nombres.
  - Para códigos numéricos (código postal, tarjeta, OTP), `type="text" inputmode="numeric"`. `type="number"` es solo para cantidades.
  - Nunca bloquees pegar texto, tampoco en contraseñas (WCAG 3.3.8).
- **Validación**:
  - Al salir del campo y al enviar, nunca mientras se escribe. Sí en tiempo real para la lista de requisitos de una contraseña nueva, la disponibilidad de un nombre y los contadores de caracteres.
  - Quita el error en cuanto el campo es válido.
- **Errores al enviar**, en este orden:
  1. Resumen arriba ("Hay 2 problemas") con enlaces a cada campo, y el foco movido al resumen.
  2. El mismo texto junto a cada campo, con icono además del color, enlazado con `aria-describedby` y marcado con `aria-invalid="true"`.
  3. El título de la página con el prefijo "Error: ".
- **Mensajes**:
  - Un mensaje distinto por causa (vacío, formato, longitud, carácter) que repite la palabra de la etiqueta.
  - Nunca borres lo escrito.
  - Si el mismo error se repite 3 veces, el fallo es del diseño: mejora el texto y ofrece ayuda.
- **Obligatorios**: si casi todo es obligatorio, marca solo los opcionales con "(opcional)". Elimina los campos opcionales que no hagan falta.
- **Botón de envío**:
  - Siempre activo. Al pulsarlo valida y explica: un botón gris no dice por qué no funciona.
  - Solo se deshabilita (o pasa a cargando con `aria-disabled`) durante el envío, para evitar el doble clic.
  - Un único botón primario, con verbo y objeto ("Crear cuenta"); el secundario como enlace o botón de contorno.
- **Por pasos**:
  - "Paso 2 de 4: Envío", volver atrás sin perder datos y validación en cada paso.
  - Antes de enviar, una pantalla de "Revisa tus datos".
- **No pidas dos veces lo mismo** (WCAG 3.3.7): autocompleta o usa "Igual que la dirección de envío".
- **Campos especiales**:
  - Direcciones con autocompletado; "Línea 2" detrás de un enlace.
  - Textarea que crece con `field-sizing: content`.

## 2. Prevención y acciones destructivas

- **Orden de preferencia**: prevenir (selectores en vez de texto libre, límites visibles, defaults seguros), luego deshacer, luego confirmar.
- **Deshacer** con borrado suave: ventana de 5 a 10 s en un toast, o hasta salir de la vista.
- **Confirmación** solo para lo irreversible o muy costoso. Si se usa a menudo, la gente acepta sin leer.
  - El título nombra acción y objeto ("¿Eliminar el proyecto «Alfa»?").
  - El cuerpo da las consecuencias ("Se borrarán sus 24 tareas. No se puede deshacer.").
  - Los botones son "Eliminar proyecto" (con estilo de peligro) y "Cancelar".
  - El foco inicial va en Cancelar. Nunca "Sí/No" ni "Aceptar".
- **Catastrófico** (cuenta, repositorio, base de datos): hay que escribir el nombre del recurso para confirmar.

## 3. Carga

| Espera | Qué mostrar |
|---|---|
| Hasta 0.1 s | Nada: se percibe instantáneo |
| 0.1-1 s | Solo el estado pulsado o cargando del control |
| 1-10 s | Skeleton (contenido con forma conocida) o spinner (acción puntual) |
| Más de 10 s | Barra de progreso con porcentaje o estimación honesta, "Cancelar", y que se pueda seguir trabajando |

- No muestres un spinner si la espera dura menos de 300-400 ms, porque parpadea. Si lo muestras, mantenlo al menos 500 ms.
- El skeleton tiene la forma real del contenido final, para que no haya salto de layout.
- Nunca muestres "Sin resultados" o "vacío" mientras sigue cargando.
- Botón que está cargando: ancho fijo, spinner dentro, texto "Guardando…", y sin doble envío.

## 4. Estados de una vista

| Estado | Qué mostrar | Ejemplo |
|---|---|---|
| Vacío (primera vez) | Para qué es, una acción primaria, plantilla o ejemplo si se puede | "Aún no tienes proyectos. Crea el primero para invitar a tu equipo." [Crear proyecto] |
| Sin resultados | Repite la búsqueda o los filtros, da la causa y la salida | "Nada para «zapatilas rojas». Revisa la ortografía o quita un filtro." [Quitar filtros] |
| Vacío por logro | Confirma, sin empujar | "Todo al día. No tienes tareas pendientes." |
| Cargando | Skeleton | — |
| Carga larga | Progreso, estimación, "Cancelar" | "Importando 1 200 contactos… 40 %. Puedes cerrar esta ventana; te avisaremos." |
| Parcial | Lo que hay, y "Reintentar" solo en lo que falta | "No se pudieron cargar los comentarios." [Reintentar] |
| Error de red | Inline, conserva los datos, "Reintentar" | "No hay conexión con el servidor. Tus cambios siguen aquí." [Reintentar] |
| Sin permiso | Qué falta y quién puede darlo | "No tienes acceso a este informe. Pídelo a Marta Ruiz (admin)." [Solicitar acceso] |
| 404 | Qué pasó y salidas útiles | "No encontramos esta página. Puede que se haya movido." [Ir al inicio] [Buscar] |
| 500 | No culpar, decir si se perdió algo, dar una referencia | "Algo falló de nuestro lado. No se ha perdido nada. Inténtalo en un minuto. Ref. 4F2A" |
| Éxito | Qué ocurrió, con "Deshacer" si aplica | "Factura enviada a ana@ejemplo.com" |
| Sin conexión | Banner persistente | "Sin conexión. Puedes seguir leyendo; los cambios se enviarán al reconectar." |
| Contenido extremo | Nombres de 80 caracteres, 0, 1 y 10 000 elementos, cifras de 9 dígitos | Truncado con tooltip, paginación, formato compacto (`Intl.NumberFormat`) |

Un error de permiso no es un error de un campo: necesita su propio patrón o su propia página.

## 5. Notificaciones

| Canal | Para |
|---|---|
| Inline | Errores de un campo o de una zona; mensajes que deben quedarse |
| Banner | Estado de la página o del sistema (sin conexión, mantenimiento, plan caducado) |
| Toast | Confirmación no crítica de algo que hizo el usuario |
| Modal | Solo cuando hay que decidir antes de seguir |

- **Toast informativo**: dura al menos 5 s (6-8 si tiene más texto), con botón de cerrar y pausa al pasar el ratón o con el foco.
- **Toast con acción** ("Deshacer", "Reintentar") o con error: no se cierra solo mientras tenga el foco o el ratón encima. Los errores críticos nunca van solo en un toast.
- **Lector de pantalla**:
  - `role="status"` para éxito e info, `role="alert"` solo para lo urgente.
  - La región debe existir en el DOM antes de meter el texto.
  - No muevas el foco al toast.
- Una pila de 3 toasts como mucho. Con reduced-motion, aparecen sin desplazarse.

## 6. UI optimista

- **Cuándo**: si el fallo es raro y deshacerlo sale barato (me gusta, interruptores, reordenar, marcar como leído). Nunca en pagos, borrados ni acciones irreversibles.
- **Cómo**:
  - Guarda una copia del estado anterior.
  - Si el servidor falla, revierte y avisa sin bloquear: "No se pudo guardar. [Reintentar]".
  - Al final, reconcilia con el servidor.

## 7. Microcopy

- **Estructura de un error**: qué pasó, por qué (si se sabe) y cómo seguir. Que hable el sistema ("No pudimos guardar…"), sin culpar al usuario.

| Caso | Bien | Mal |
|---|---|---|
| Campo vacío | "Introduce tu correo electrónico" | "Este campo es obligatorio" |
| Formato | "El correo necesita una @, como nombre@ejemplo.com" | "Email inválido" |
| Límite | "El nombre puede tener hasta 35 caracteres" | "Entrada demasiado larga" |
| Servidor | "No pudimos guardar los cambios. Comprueba la conexión e inténtalo de nuevo." | "Error 500" o "¡Ups! Algo salió mal" |
| Vacío | "Aún no hay facturas. Crea una para empezar a cobrar." [Crear factura] | "No hay datos" |
| Destructivo | "¿Eliminar el proyecto «Alfa»? Se borrarán sus 24 tareas. No se puede deshacer." [Eliminar proyecto] [Cancelar] | "¿Estás seguro?" [Sí] [No] |
| Éxito | "Cambios guardados" · "Proyecto eliminado. [Deshacer]" | "¡Operación completada con éxito!" |
| Espera larga | "Generando el informe… suele tardar 1-2 min. Puedes salir; te avisaremos por correo." | "Cargando…" sin fin |

- **Botones**: verbo y objeto, de 1 a 3 palabras ("Guardar borrador", "Añadir miembro"). Evita "Aceptar", "Enviar", "Sí" y "OK".
- **Coherencia**:
  - Un término por concepto en toda la UI (o "Eliminar" o "Borrar"; o "Proyecto" o "Espacio") y el mismo en el botón, el título, el toast y el error.
  - Un tratamiento (tú o usted) y un idioma, sin mezclar.
- **Tono**:
  - Sin "por favor" de relleno, "inválido", "ilegal", "has olvidado" ni jerga técnica.
  - Sin humor en errores ni en acciones destructivas.
- **Longitud**: título de un estado vacío de menos de 8 palabras y error de una frase.
- **Formatos**: fechas, números y moneda con `Intl.*` y el idioma de la UI (1.234,56 € en es-ES).
- **Sin texto de relleno**:
  - Nunca lorem ipsum.
  - En una demo, contenido verosímil del sujeto, con una marca discreta de "contenido de ejemplo" si puede confundirse con datos reales.
  - Nunca inventes cifras, clientes ni testimonios como si fueran reales.

## 8. Antipatrones

- Placeholder como etiqueta; asterisco sin explicar.
- Botón de envío gris sin explicación.
- Rojo mientras se escribe; errores solo en tooltip o modal; errores solo con color.
- Borrar lo escrito tras un error.
- "Ha ocurrido un error" sin salida.
- Toast con "Deshacer" que desaparece a los 3 s; error crítico solo en un toast.
- "¿Seguro?" para todo.
- Spinner infinito sin "Cancelar"; skeleton con otra forma; "vacío" mientras carga.
- UI optimista en pagos, o reversión silenciosa.
- Sinónimos que cambian de una pantalla a otra.
