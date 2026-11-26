# Interfaces nativas y otras que no son web

Contenido: 1. Qué se transfiere · 2. Cómo cambia el proceso · 3. Webviews · 4. Apple · 5. Android · 6. Flutter · 7. React Native · 8. Escritorio · 9. Terminal · 10. Tokens a código nativo · 11. Capturas y revisión · 12. Errores típicos

Datos comprobados en noviembre de 2026 en la documentación oficial de cada plataforma. Las plataformas cambian cada año (WWDC en junio, Android y Material en otoño, Flutter cada trimestre), así que comprueba la versión del proyecto y la página enlazada antes de dar algo por cierto.

## 1. Qué se transfiere

| Se transfiere | No se transfiere |
|---|---|
| Los modos, la investigación, el brief y la lista anti-slop | `css.md`, `rendimiento.md` y todo lo que es CSS o HTML |
| Tokens en dos capas, con semánticos (`normas.md`, generados desde DTCG) | OKLCH, `clamp()`, `light-dark()` y Tailwind tal cual: hay que convertirlos (§10) |
| Escala de espacio de 4: 4/8 pt en Apple, rejilla de 4 dp en Android, 4 epx en Fluent | `capturas.cjs` y axe, salvo en webviews o en la build web (§11) |
| Estados, microcopy, deshacer y formularios (`interaccion.md`) | Los atajos y la paleta de comandos de `apps.md` en móvil; en escritorio sí aplican |
| Capas para novatos y expertos, y las señales de ERP de `direccion.md` §2 | La receta visual de herramienta moderna: en nativo la base es el sistema |
| La mirada de director de arte de `revision.md` | Unidades: pt en Apple, dp y sp en Android, px lógicos en Flutter, epx en Windows |

## 2. Cómo cambia el proceso

- **La base es la plataforma**. En la web, la base de Herramienta es la herramienta moderna; en nativo es el sistema actual: Liquid Glass en Apple, Material 3 Expressive en Android y Fluent 2 en Windows, con sus componentes. Una app nativa que imita una web o que se dibuja sus propios controles es el equivalente nativo del aspecto ERP: se nota al primer toque.
- **Dónde va la identidad**: en el color de acento (`tint`, `colorScheme.primary`, `AccentColor`), la tipografía del contenido, las ilustraciones, los estados vacíos, el onboarding, los iconos de la app y el motion propio. El cromo (barras, pestañas, menús, hojas) es del sistema.
- **Modos**:
  - Herramienta: componentes del sistema sin tocar, densidad y atajos de la plataforma.
  - Producto: base del sistema, marca en acento, contenido y momentos clave.
  - Escaparate: solo en juegos, experiencias de marca o pantallas puntuales (onboarding, logros), y con la salvaguarda de Reduce Motion.
- **Investigación** (paso 2): las guías y los cambios del año, antes que las galerías.
  - Apple: `https://developer.apple.com/design/human-interface-guidelines/` y `https://developer.apple.com/design/awards/`.
  - Android: `https://m3.material.io/` y `https://developer.android.com/design/ui`.
  - Windows: `https://fluent2.microsoft.design/` y `https://learn.microsoft.com/en-us/windows/apps/design/`.
  - Flutter: `https://docs.flutter.dev/ui`.
  - Galerías de pantallas reales de iOS y Android: `https://mobbin.com/`.
  - Terminal: `https://clig.dev/`.
- **Multiplataforma** (Flutter, React Native, .NET MAUI, Avalonia, Qt): decide en el brief si es una sola estética de marca para todas las plataformas o si se adapta a cada una. Lo que no vale es llevar Material a iOS, o el aspecto de iOS a Android, sin haberlo decidido. Aunque elijas una sola estética, respeta lo que cada usuario espera de su sistema: el gesto y el botón de atrás, las hojas, los selectores de fecha, los atajos.

## 3. Webviews

Electron, Tauri, Capacitor, PWA y las webviews de extensiones (VS Code) son web: la skill aplica entera, `capturas.cjs` incluido. Añade lo que hace que parezcan de escritorio y no una web en una ventana:

- **Barra de título**: la del sistema, o una propia con regiones de arrastre que mantenga los botones nativos de la ventana (`titleBarOverlay` en Electron) para no perder los snap layouts de Windows ni los semáforos de macOS.
- **Menús y atajos**: menú nativo con todos los comandos y sus atajos, ⌘ en macOS y Ctrl en Windows y Linux.
- **Cursor**: flecha normal en botones y controles, como el sistema. La mano es para enlaces.
- **Selección de texto**: desactivada en el cromo (`user-select: none`), nunca en el contenido.
- **Tema y ventana**: sigue `prefers-color-scheme`, fija un tamaño mínimo y recuerda el tamaño y la posición.

## 4. Apple: SwiftUI, UIKit y AppKit

**Lenguaje visual**: Liquid Glass, desde iOS 26 (2025).
- El glass es una capa funcional para controles y navegación (barras de pestañas, barras laterales, toolbars) que flota sobre el contenido. El contenido nunca va en glass. [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass).
- Los componentes del sistema (`TabView`, `NavigationSplitView`, `NavigationStack`, `.toolbar`, `.sheet`) lo adoptan solos. No pintes fondos propios en las barras, que pelean con el material, y usa el color en los controles con moderación.
- Para glass propio, `glassEffect` dentro de un `GlassEffectContainer` cuando hay varias piezas juntas, y con un fallback para versiones anteriores (`#available`).
- iOS 27 (WWDC 2026) mejora la legibilidad del glass sin recompilar, y según la prensa da al usuario un control de transparencia en Ajustes. Prueba siempre con Reducir transparencia y Aumentar contraste.

**Navegación**: pestañas para las secciones principales en iPhone; barra lateral con `NavigationSplitView` en iPad y Mac; `NavigationStack` para profundizar; hojas para tareas modales. En macOS, además, la barra de menús con todos los comandos y sus atajos (⌘N, ⌘W, ⌘, para Ajustes) y ventanas redimensionables.

**Tipografía**: SF Pro, con los estilos de texto del sistema (`.largeTitle` … `.caption2`), que escalan con Dynamic Type. Una fuente propia se escala con `.font(.custom("Nombre", size: 17, relativeTo: .body))`. Nunca `.system(size:)` fijo en texto de contenido. [Typography](https://developer.apple.com/design/human-interface-guidelines/typography).

**Color**: colores semánticos del sistema (`.primary`, `.secondary`, `Color(.systemBackground)`) o colores con nombre del catálogo de assets, con variantes para oscuro y alto contraste. El acento, con `.tint()`.

**Iconos**: SF Symbols, con el peso y la escala del texto que acompañan. Nunca emojis.

**Tamaño de controles** ([Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)):

| Plataforma | Por defecto | Mínimo |
|---|---|---|
| iOS, iPadOS, watchOS | 44 × 44 pt | 28 × 28 pt |
| macOS | 28 × 28 pt | 20 × 20 pt |
| visionOS | 60 × 60 pt | 28 × 28 pt |
| tvOS | 66 × 66 pt | 56 × 56 pt |

**Accesibilidad**:
- **Lector de pantalla**: `.accessibilityLabel`, `.accessibilityHint`, `.accessibilityAddTraits(.isHeader)` y `.accessibilityElement(children: .combine)` para leer una fila como una unidad. Los iconos decorativos, con `.accessibilityHidden(true)`.
- **Preferencias**: lee `\.accessibilityReduceMotion`, `\.accessibilityReduceTransparency`, `\.colorSchemeContrast` y `\.dynamicTypeSize` del entorno y adapta. Prueba Dynamic Type hasta los tamaños de accesibilidad (AX5): el layout pasa de horizontal a vertical, no se corta.
- **Comprobación automática**: `try app.performAccessibilityAudit()` en un test de UI, una vez por pantalla. Revisa contraste, detección de elementos, área de toque, descripciones, Dynamic Type, texto cortado y traits, y el test falla si encuentra algo ([guía](https://developer.apple.com/documentation/accessibility/performing-accessibility-audits-for-your-app)). El Accessibility Inspector de Xcode hace lo mismo a mano. Cubre solo una parte: prueba también con VoiceOver.

## 5. Android: Jetpack Compose

**Lenguaje visual**: Material 3 Expressive, estable en Compose Material3 1.5.0 (noviembre de 2026).
- Motion con muelles (`MaterialTheme.motionScheme`), formas que se transforman y componentes nuevos como `ButtonGroup`. [Notas de versión](https://developer.android.com/jetpack/androidx/releases/compose-material3).
- Todo el tema en `MaterialTheme(colorScheme, typography, shapes, motionScheme)`. Los componentes leen de ahí; no pongas colores ni formas sueltas.
- **Color dinámico** (Material You, desde Android 12): `dynamicLightColorScheme(context)` toma el color del fondo de pantalla. Decide en el brief si la app lo usa (Herramienta) o mantiene su color de marca (Producto). El morado base de Material (`#6750A4`) sin cambiar es el slop de Android.

**Ventana y navegación**:
- **Edge-to-edge obligatorio**: con targetSdk 36 (Android 16) ya no se puede desactivar ([cambios de Android 16](https://developer.android.com/about/versions/16/behavior-changes-16)). Llama a `enableEdgeToEdge()` y respeta los insets con el `paddingValues` de `Scaffold` o `WindowInsets.safeDrawing`.
- **Atrás predictivo**: con targetSdk 36 ya no se llama a `onBackPressed`. Usa `BackHandler` o `PredictiveBackHandler`.
- **Pantallas grandes**: clases de tamaño de ventana; `NavigationSuiteScaffold` cambia solo entre barra inferior, rail y cajón; `ListDetailPaneScaffold` para lista y detalle. Un layout de teléfono estirado en una tablet o un plegable es un error.

**Tipografía e iconos**:
- Texto siempre en `sp` y la escala tipográfica de Material.
- La escala de fuente llega al 200 % y es no lineal desde Android 14: prueba a 2.0.
- Iconos: Material Symbols, con relleno, peso y grado ajustables. Nunca emojis.

**Accesibilidad**:
- Objetivos de 48 × 48 dp como mínimo ([guía](https://developer.android.com/guide/topics/ui/accessibility/apps)). `Modifier.minimumInteractiveComponentSize()` en controles propios.
- **Semántica**: `contentDescription` en iconos con función, y `null` en los decorativos. `Modifier.semantics { heading() }` en títulos. `semantics(mergeDescendants = true)` para leer una fila como una unidad, y `clearAndSetSemantics` para reemplazarla.
- **Comprobación automática**: `composeTestRule.enableAccessibilityChecks()` con la dependencia `ui-test-junit4-accessibility` (Compose 1.8 o posterior, API 34 o superior, no funciona en Robolectric). [Guía](https://developer.android.com/develop/ui/compose/accessibility/testing).
- A mano: Accessibility Scanner y TalkBack.

## 6. Flutter

- **Versión**: trimestral (febrero, mayo, agosto y noviembre). Comprueba `flutter --version`.
- **Material y Cupertino son paquetes aparte** desde Flutter 3.47 (agosto de 2026): `material_ui` y `cupertino_ui`, que sustituyen a las librerías incluidas en el SDK. Migra con `dart fix` ([guía](https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui)). Impeller es el motor por defecto también en escritorio, y Widget Previews es estable.
- **Tema**:
  - `ThemeData` con `ColorScheme.fromSeed`.
  - El `Colors.deepPurple` de la plantilla de `flutter create` es el slop de Flutter: cámbialo en el brief.
  - Tokens propios que Material no cubre: `ThemeExtension`.
- **Adaptación por plataforma**: si el brief lo pide, constructores `.adaptive` (`Switch.adaptive`, `CircularProgressIndicator.adaptive`) y navegación distinta por plataforma con `Theme.of(context).platform`.
- **Texto**: respeta `MediaQuery.textScalerOf(context)`. Nunca `TextScaler.noScaling` para arreglar un layout que se rompe: arregla el layout.
- **Accesibilidad**:
  - `Semantics(label:, button:, header:)`, `MergeSemantics` y `ExcludeSemantics`.
  - En los tests, con `final handle = tester.ensureSemantics();`:
    ```dart
    await expectLater(tester, meetsGuideline(textContrastGuideline));
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));   // 48 × 48
    await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));       // 44 × 44
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    handle.dispose();
    ```
    [Guía](https://docs.flutter.dev/ui/accessibility/accessibility-testing).

## 7. React Native y Expo

- **Versión**: la Nueva Arquitectura es obligatoria desde React Native 0.82, y Expo SDK 55 en adelante solo funciona con ella. Empieza con Expo salvo que el proyecto diga otra cosa. [Versiones](https://reactnative.dev/versions).
- **Convenciones de cada plataforma**: navegación nativa (pila nativa y pestañas de React Navigation o Expo Router), y `Platform.select` donde iOS y Android difieren: atrás, hojas, selectores, tipografía del sistema.
- **Tokens**: un objeto de tema tipado generado desde DTCG (§10), y `StyleSheet` o NativeWind si el proyecto ya lo usa. Nada de colores sueltos en los componentes.
- **Iconos**: SF Symbols en iOS (`expo-symbols`) o un solo set SVG (`lucide-react-native`) en las dos. Nunca emojis.
- **Texto**: `allowFontScaling` viene activado. Nunca lo desactives en general. `maxFontSizeMultiplier` solo en piezas del cromo que no caben (etiquetas de pestañas), nunca en el contenido. [Text](https://reactnative.dev/docs/text).
- **Accesibilidad**: `accessibilityLabel`, `accessibilityHint`, `role` o `accessibilityRole`, `accessibilityState`, y `accessible` para agrupar. [Accessibility](https://reactnative.dev/docs/accessibility).

## 8. Escritorio

**Windows: WinUI 3 y Fluent 2**
- WinUI 3 viene en el Windows App SDK, cuya versión 2.0 es estable desde abril de 2026.
- **Tipografía**: Segoe UI Variable, con su rampa en epx (tamaño/interlineado) ([Typography](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography)):
  - Caption 12/16, Body 14/20, BodyStrong 14/20 semibold, BodyLarge 18/24.
  - Subtitle 20/28, Title 28/36, TitleLarge 40/52, Display 68/92.
  - Solo Regular y Semibold, sin negrita ni cursiva, en mayúscula solo la inicial de la frase.
- **Radios** ([Geometry](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/geometry)):
  - 8 px en ventanas, flyouts y diálogos (`OverlayCornerRadius`).
  - 4 px en controles dentro de la página (`ControlCornerRadius`).
  - 0 px con la ventana maximizada o ajustada, y donde se tocan dos bordes rectos.
- **Materiales** ([Materials](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials)):
  - Mica: la base de la ventana, de larga duración, que toma el tono del fondo de escritorio.
  - Acrylic: superficies transitorias como menús y flyouts.
  - Smoke: el oscurecido bajo un modal.
  - Como en Apple, el material es para el cromo, no para el contenido.
- **Estructura**:
  - Navegación con `NavigationView` (izquierda o arriba) y comandos con `CommandBar`.
  - Barra de título propia solo con el control `TitleBar` o extendiendo el contenido sin perder los botones de la ventana ni los snap layouts.
  - Atajos estándar de Windows y teclas de acceso con Alt.
- **WPF**: tema Fluent desde .NET 9 con `ThemeMode="System"` en `Application` o `Window`. La API sigue marcada como experimental (`WPF0001`) y en .NET 10 sigue en desarrollo, así que prueba el alto contraste ([novedades de .NET 10](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/whats-new/net100)).
- **Accesibilidad**:
  - Nombres de UI Automation (`AutomationProperties.Name`), y todo usable con teclado (Tab, flechas, F6 entre zonas).
  - Prueba con un tema de contraste del sistema y con Narrador (Ctrl+Win+Enter).
  - Comprobación automática: FastPass de Accessibility Insights for Windows, que usa el motor axe-windows y tarda menos de 5 minutos ([FastPass](https://accessibilityinsights.io/docs/windows/getstarted/fastpass/)).

**Multiplataforma**
- **Avalonia 12**: requiere .NET 8 o posterior; usa `FluentTheme` como base. Permite capturas sin ventana (§11).
- **.NET MAUI 10**: controles nativos de cada plataforma; aplica las secciones de Apple, Android y Windows.
- **Qt 6** (Qt Quick):
  - Estilos de Qt Quick Controls que imitan la plataforma (macOS, iOS, Windows, FluentWinUI3) o propios (Material, Universal, Fusion, Basic). Según su documentación, FluentWinUI3 no cubre todos los controles, y los que faltan usan Fusion.
  - Accesibilidad con la propiedad adjunta `Accessible` (`Accessible.name`, `Accessible.role`).

## 9. Terminal

Interfaces de línea de comandos y TUI: Bubble Tea con Lip Gloss (Go), Textual y Rich (Python), Ratatui (Rust), Ink (React). La guía general es `https://clig.dev/`.

- **Color**:
  - Sin color si la variable `NO_COLOR` existe y no está vacía ([no-color.org](https://no-color.org/)), ni si la salida no es un terminal.
  - Para lo semántico (error, aviso, éxito), los 16 colores ANSI, que heredan el tema del usuario y se leen en claro y en oscuro.
  - Color de 24 bits solo si `COLORTERM` vale `truecolor` o `24bit`. El estado nunca solo con color: también con un símbolo o una palabra.
- **Teclado primero**: atajos visibles en una línea de ayuda, `?` para la lista completa, `q` o Esc para salir, y flechas además de las teclas de vim.
- **Lectores de pantalla**: una TUI que repinta la pantalla entera se lee mal. Ofrece un modo de salida simple (`--plain`, `--json`) y no pongas información solo en el dibujo.
- **Capturas**: VHS, de Charm, graba una sesión desde un script `.tape` y saca capturas con `Screenshot captura.png`.

## 10. Tokens a código nativo

La fuente sigue siendo el JSON DTCG de `normas.md`. Style Dictionary trae formatos para cada plataforma:

| Destino | `transformGroup` | Formato |
|---|---|---|
| Swift | `ios-swift` | `ios-swift/class.swift` o `ios-swift/enum.swift` |
| Compose (Kotlin) | `compose` | `compose/object` |
| Android XML | `android` | `android/resources` |
| Flutter (Dart) | `flutter` | `flutter/class.dart` |
| React Native | `react-native` | `javascript/es6` o `typescript/es6-declarations` |
| XAML (WinUI, WPF, Avalonia) | ninguno | formato propio que escriba un `ResourceDictionary` |

**OKLCH**: los transformadores nativos no lo entienden y lo copian tal cual, lo que no compila. Convierte el color antes, con un transformador propio:
```js
// sd.config.mjs   ·   npm i -D style-dictionary culori
import StyleDictionary from "style-dictionary";
import { formatHex8, parse } from "culori";

StyleDictionary.registerTransform({
  name: "color/oklch-a-hex", type: "value", transitive: true,
  filter: t => (t.$type ?? t.type) === "color" && /^oklch\(/.test(t.$value ?? t.value),
  transform: t => formatHex8(parse(t.$value ?? t.value)),
});
const con = grupo => ["color/oklch-a-hex", ...StyleDictionary.hooks.transformGroups[grupo]];

export default {
  source: ["tokens/**/*.json"],
  platforms: {
    swift:   { transforms: con("ios-swift"), buildPath: "ios/Tokens/",
               files: [{ destination: "Tokens.swift", format: "ios-swift/class.swift", options: { className: "Tokens" } }] },
    compose: { transforms: con("compose"), buildPath: "app/src/main/java/app/ui/",
               files: [{ destination: "Tokens.kt", format: "compose/object", options: { className: "Tokens", packageName: "app.ui" } }] },
    flutter: { transforms: con("flutter"), buildPath: "lib/ui/",
               files: [{ destination: "tokens.dart", format: "flutter/class.dart", options: { className: "Tokens" } }] },
  },
};
```
Con el token `oklch(62% 0.2 40)` y un espacio de `1rem`, genera:
- Swift: `UIColor(red: 0.890, green: 0.294, blue: 0.000, alpha: 1)` y `CGFloat(16.00)`. En SwiftUI, envuelve con `Color(uiColor:)`.
- Compose: `Color(0xffe34b00)` y `16.00.dp`.
- Flutter: `Color(0xFFE34B00)` y `16.00`.

Detalles:
- **Gama**: la conversión recorta a sRGB. Si la marca necesita colores más saturados, Display P3 en Apple (`Color(.displayP3, red:green:blue:)`) y comprueba el resultado en un dispositivo.
- **Temas**: estos formatos sacan constantes planas. Para claro y oscuro, genera dos conjuntos y móntalos en el tema de la plataforma: catálogo de assets con variante oscura, `lightColorScheme` y `darkColorScheme`, `ThemeData` claro y oscuro, o diccionarios de tema en XAML.

## 11. Capturas y revisión

Sin navegador no hay `capturas.cjs`, pero el método es el mismo: capturas en claro y en oscuro, con el texto grande, en los estados importantes, y miradas como un director de arte (`revision.md` §2 y §3, saltando lo que es solo web).

| | Apple (simulador, solo en macOS) | Android (emulador o dispositivo) |
|---|---|---|
| Captura | `xcrun simctl io booted screenshot captura.png` | `adb exec-out screencap -p > captura.png` |
| Tema oscuro | `xcrun simctl ui booted appearance dark` | `adb shell cmd uimode night yes` |
| Texto grande | `xcrun simctl ui booted content_size accessibility-extra-extra-extra-large` | `adb shell settings put system font_scale 2.0` |
| Barra de estado limpia | `xcrun simctl status_bar booted override --time 9:41` | modo demo de la UI del sistema |
| Accesibilidad | `performAccessibilityAudit()` y VoiceOver | `enableAccessibilityChecks()`, Accessibility Scanner y TalkBack |

Deja el dispositivo como estaba: `appearance light`, `font_scale 1.0`, `uimode night no`, `status_bar booted clear`.

**Regresión visual** (referencias aprobadas que se comparan en cada cambio):
- **Swift**: `swift-snapshot-testing`, con `assertSnapshot(of: vista, as: .image)`. La primera ejecución graba la referencia y falla. Para volver a grabar, `withSnapshotTesting(record: .all) { … }`.
- **Compose**, sin emulador y en la JVM, así que también en Windows:
  - Compose Preview Screenshot Testing (plugin `com.android.compose.screenshot`, aún alfa) usa los `@Preview`. Graba con `./gradlew updateDebugScreenshotTest` y compara con `./gradlew validateDebugScreenshotTest`. El informe queda en `build/reports/screenshotTest/` ([guía](https://developer.android.com/studio/preview/compose-screenshot-testing)).
  - Paparazzi: `recordPaparazziDebug` y `verifyPaparazziDebug`.
  - Roborazzi, sobre Robolectric: `recordRoborazziDebug` y `verifyRoborazziDebug`.
  - Las anotaciones `@PreviewLightDark`, `@PreviewFontScale` y `@PreviewScreenSizes` multiplican cada preview por tema, escala de texto y tamaño de pantalla.
- **Flutter**:
  - `await expectLater(find.byType(Pantalla), matchesGoldenFile("pantalla.png"))`, y `flutter test --update-goldens` para aprobar un cambio.
  - Fija el tamaño (`tester.view.physicalSize`, `tester.view.devicePixelRatio`), el tema (`tester.platformDispatcher.platformBrightnessTestValue`) y la escala de texto (`textScaleFactorTestValue`).
  - Los tests usan por defecto una fuente de bloques: carga las fuentes reales con `FontLoader` si la captura es para mirarla.
  - Las referencias dependen del sistema: genéralas y compáralas en el mismo, normalmente Linux en CI.
- **Avalonia**: con el renderizador real activado en el modo sin ventana, `window.CaptureRenderedFrame()` devuelve la imagen para guardarla o compararla.
- **React Native**: Maestro, con `takeScreenshot` dentro de un flujo, sobre el simulador o el emulador.

**Atajo con la build web**: si Flutter o Expo generan también una versión web, `capturas.cjs` sirve para revisar el layout y el responsive. No sirve para la accesibilidad: Flutter web pinta en un canvas, y axe no ve lo nativo.

**Ventana de una app de escritorio en Windows**, sin dependencias, captura la ventana aunque esté tapada:
```powershell
Add-Type -AssemblyName System.Drawing
Add-Type @'
using System; using System.Runtime.InteropServices;
public static class Win {
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr hdc, uint flags);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
}
'@
[Win]::SetProcessDPIAware() | Out-Null                      # tamaño real con escalado de pantalla
$h = (Get-Process MiApp).MainWindowHandle
$r = New-Object Win+RECT; [Win]::GetWindowRect($h, [ref]$r) | Out-Null
$bmp = New-Object System.Drawing.Bitmap ($r.R - $r.L), ($r.B - $r.T)
$g = [System.Drawing.Graphics]::FromImage($bmp); $hdc = $g.GetHdc()
[Win]::PrintWindow($h, $hdc, 2) | Out-Null                  # 2 = PW_RENDERFULLCONTENT
$g.ReleaseHdc($hdc); $bmp.Save("$PWD\captura.png"); $g.Dispose(); $bmp.Dispose()
```
- Para el tema oscuro y el alto contraste, mejor un interruptor de depuración dentro de la app (`RequestedTheme`, `ThemeMode`) que cambiar la configuración del usuario.
- Prueba también al 150 % y al 200 % de escalado de pantalla.

**Lo que no puedas probar, dilo en la entrega**: el simulador de iOS solo existe en macOS, y los lectores de pantalla y los dispositivos físicos no se pueden automatizar del todo.

## 12. Errores típicos

1. **Una web dentro de un nativo**: barra de pestañas o botón de atrás dibujados a mano, menú hamburguesa en iOS, controles propios donde hay uno del sistema.
2. **Tamaños de letra fijos**: `.system(size:)`, texto en `dp`, `allowFontScaling={false}`, `TextScaler.noScaling`. Rompen Dynamic Type y la escala de fuente.
3. **El color de la plantilla**: el morado base de Material (`#6750A4`) o el `Colors.deepPurple` de `flutter create`, sin cambiar.
4. **Material sobre el contenido**: Liquid Glass en tarjetas y listas, Acrylic en superficies permanentes, o fondos propios en barras que pelean con el material del sistema.
5. **Ignorar las preferencias**: tema del sistema, Reduce Motion, Reducir transparencia, alto contraste.
6. **Sin insets**: contenido bajo la barra de estado, el notch, el indicador de inicio o la barra de gestos. En Android 16 el edge-to-edge ya no se puede desactivar.
7. **Teléfono estirado**: el mismo layout en tablet, plegable o ventana de escritorio, sin clases de tamaño.
8. **Objetivos pequeños y sin nombre**: por debajo de 44 pt o 48 dp, e iconos sin etiqueta para el lector de pantalla.
9. **Iconos ajenos**: emojis, o un set distinto de SF Symbols, Material Symbols o Fluent cuando la app quiere parecer de la plataforma.
10. **Escritorio que no parece de escritorio**: barra de título propia sin snap layouts ni arrastre; sin menús ni atajos del sistema; cursor de mano en los botones; ventana de tamaño fijo, que no recuerda su posición o que se ve borrosa con el escalado de pantalla.
11. **Una plataforma disfrazada de otra**: Material en iOS o la estética de iOS en Android, sin haberlo decidido en el brief.
