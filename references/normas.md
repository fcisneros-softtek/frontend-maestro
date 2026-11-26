# Normas como datos y cómo hacerlas cumplir

Contenido: 1. Cuándo · 2. Tokens como fuente única · 3. Linters · 4. Tipos · 5. Comprobaciones sobre lo renderizado · 6. En CI

Las reglas visuales (colores, tamaños, espacios, radios, sombras) no se cumplen por buena voluntad. Se escriben como datos en un único sitio y una máquina rechaza lo que no sale de ahí. Todas las configuraciones de este fichero están probadas en noviembre de 2026. Las librerías cambian, así que comprueba la versión antes de copiarlas.

## 1. Cuándo

| Situación | Qué montar |
|---|---|
| HTML suelto, prototipo, artefacto | Tokens en `:root` y `capturas.cjs --tokens` en la revisión. Sin linters |
| Proyecto nuevo que va a durar | Todo lo de este fichero desde el primer commit, que es cuando sale barato |
| Proyecto existente | Usa lo que ya tenga. Lo que falte, propónlo; no añadas dependencias ni cambies su configuración de lint sin que el usuario lo pida |

- **Implantación en código existente**: empieza en `warn` o solo en los ficheros nuevos (`overrides` en Stylelint, `files` en ESLint), para no bloquear el código heredado. Pasa a `error` cuando esté limpio.
- **Excepciones**: van con comentario y motivo, y se revisan en el PR. Una excepción sin motivo es un error (`reportDescriptionlessDisables`).

## 2. Tokens como fuente única

- **Un solo origen**:
  - Proyecto web pequeño: `tokens.css` con `:root`, o el `@theme` de Tailwind v4.
  - Varios destinos (web, apps nativas, Figma): JSON en el formato del W3C Design Tokens Community Group (DTCG), cuya primera versión estable es de 2025. Style Dictionary genera desde ahí el CSS y lo demás. Las salidas a Swift, Kotlin, Dart y XAML, y la conversión de OKLCH que necesitan, están en `nativo.md` §10.
- **Dos capas**:
  - Primitivos: `color.orange-500`.
  - Semánticos: `color.accent`, que apunta al primitivo.
  - Los componentes solo usan semánticos. Cambiar de marca o de tema es cambiar los alias.
- **El fichero generado no se edita a mano**. Si hay que cambiar un valor, se cambia el JSON.

```json
{
  "color": {
    "$type": "color",
    "orange-500": { "$value": "oklch(62% 0.2 40)" },
    "accent": { "$value": "{color.orange-500}", "$description": "Acción principal" }
  },
  "space": { "$type": "dimension", "4": { "$value": "1rem" } }
}
```
```js
// sd.config.mjs   ·   npx style-dictionary build --config sd.config.mjs
export default {
  source: ["tokens/**/*.json"],
  platforms: {
    css: { transformGroup: "css", buildPath: "src/styles/",
      files: [{ destination: "tokens.css", format: "css/variables", options: { outputReferences: true } }] },
  },
};
```
Genera `:root{ --color-orange-500: oklch(62% 0.2 40); --color-accent: var(--color-orange-500); --space-4: 1rem; }`.

- **Formato estable de 2025**: el DTCG define los colores y las dimensiones como objetos (`colorSpace` y `components`, `value` y `unit`). Si los escribes así, comprueba que tu versión de Style Dictionary los transforma. Los valores en texto, como arriba, funcionan.
- **Figma Variables**: se pueden sincronizar con los tokens mediante plugins (Tokens Studio, entre otros) o con la API REST de Variables, que Figma limita a ciertos planes. La fuente de verdad sigue siendo el repositorio.

## 3. Linters

**Stylelint**: cualquier color, tamaño, espacio, radio o sombra que no sea `var(--…)` da error.
```js
// stylelint.config.mjs   ·   npm i -D stylelint stylelint-declaration-strict-value
export default {
  reportDescriptionlessDisables: true,
  plugins: ["stylelint-declaration-strict-value"],
  rules: {
    "scale-unlimited/declaration-strict-value": [
      ["/color$/", "fill", "stroke", "background", "font-size", "font-family", "/^(margin|padding)/",
       "gap", "row-gap", "column-gap", "border-radius", "box-shadow", "z-index"],
      {
        ignoreFunctions: false,   // si no, oklch(...) o rgb(...) sueltos pasarían
        ignoreValues: ["0", "auto", "inherit", "initial", "unset", "none", "transparent", "currentColor", "100%",
          "/^url[(]/",
          "/^(calc|clamp|min|max|color-mix|light-dark)[(].*var[(]--/",   // derivados de tokens
          "/^oklch[(]from var[(]--/"],
        expandShorthand: true,
      },
    ],
  },
};
```
- Resultado: `color: #3a3a3a`, `padding: 13px`, `font-size: 15px`, `background-color: oklch(.5 .1 200)` y `gap: 22px` dan error. `color: var(--accent)`, `margin: 0 auto`, `gap: calc(var(--space-4) * 2)` y `color-mix(in oklch, var(--accent), white 20%)` pasan.
- En las expresiones regulares, usa `[(]` en lugar de `\(`: el plugin pierde las barras invertidas.
- Las declaraciones de variables (`--accent: oklch(…)`) no se comprueban, así que el fichero de tokens pasa sin excepciones.
- Una excepción se escribe así: `/* stylelint-disable-next-line scale-unlimited/declaration-strict-value -- ancho fijo del logo del cliente */`.

**Tailwind v4**: el tema contiene solo tus tokens.
```css
@import "tailwindcss";
@theme {
  --*: initial;                       /* quita todo el tema por defecto; --color-*: initial quita solo un espacio */
  --spacing: 0.25rem;                 /* p-1 = 4 px, p-4 = 16 px */
  --color-bg: oklch(98% 0.01 80);
  --color-text: oklch(25% 0.02 80);
  --color-accent: oklch(55% 0.2 30);
  --text-sm: 0.875rem;  --text-base: 1rem;
  --radius-control: 8px;
  --font-text: "Instrument Sans", system-ui, sans-serif;
}
```
- Así `bg-red-500` deja de existir.
- Los valores arbitrarios (`p-[13px]`, `bg-[#abc]`) siguen compilando aunque el tema esté cerrado. Se prohíben con lint.

**ESLint**: valores arbitrarios, clases fuera del tema, HTML crudo y librerías ajenas al sistema.
```js
// eslint.config.mjs   ·   npm i -D eslint eslint-plugin-tailwindcss
import tailwind from "eslint-plugin-tailwindcss";
import { defineConfig } from "eslint/config";

export default defineConfig([
  tailwind.configs.recommended,
  {
    files: ["src/**/*.{jsx,tsx}"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    settings: { tailwindcss: { cssConfigPath: "./src/app.css" } },   // obligatorio con Tailwind v4
    rules: {
      "tailwindcss/no-arbitrary-value": "error",      // p-[13px], bg-[#abc]
      "tailwindcss/no-custom-classname": "error",     // clases que no están en el tema, como bg-red-500
      "tailwindcss/classnames-order": "off",          // ruido; si quieres orden, usa el plugin de Prettier
      "no-restricted-syntax": ["error",
        { selector: "JSXOpeningElement[name.name='button']", message: "Usa <Button> del sistema de diseño." },
        { selector: "JSXAttribute[name.name='style']", message: "Nada de estilos en línea: usa tokens y variantes." }],
      "no-restricted-imports": ["error",
        { patterns: [{ group: ["@mui/*", "antd", "react-bootstrap"], message: "Solo componentes de @/components/ui." }] }],
    },
  },
]);
```
- Desactiva estas reglas en la carpeta del propio sistema de diseño (`src/components/ui/**`), que es donde sí se usan `<button>` y estilos base.
- Alternativa: `eslint-plugin-better-tailwindcss`, con `no-unknown-classes` y `no-restricted-classes`, que admite expresiones regulares (por ejemplo, prohibir `\[`).
- Sin ESLint, una comprobación mínima en CI: `git grep -nE '\b[a-z0-9:-]+-\[[^]]+\]' -- 'src/*.tsx' 'src/*.jsx' && exit 1`.

## 4. Tipos

Las props del sistema de diseño aceptan solo valores de la escala, así que un valor no permitido no compila.
```ts
type Space = 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16;            // pasos de la escala, no píxeles
type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className"> & {
  variant: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};
type StackProps = { gap?: Space; direction?: "row" | "column"; children: React.ReactNode };
```
- Quitar `style` y `className` de las props cierra la puerta trasera. Si algún caso los necesita, crea una variante nueva.
- Con varias variantes combinadas, `cva` (class-variance-authority) o `tailwind-variants` las tipan solas.

## 5. Comprobaciones sobre lo renderizado

El lint ve el código. Estas pruebas ven el resultado, que es lo que llega al usuario.

**Tokens en el DOM**: `node <skill>/scripts/capturas.cjs <url> <carpeta> --tokens`.
- Recorre a 1440 px todos los elementos visibles y compara sus valores calculados con los de las variables CSS. Avisa de:
  - `font-size`, color de texto, fondo y radio que no son un token.
  - Espacios (padding, margin vertical, gap) que no son un token ni múltiplo de 4 px.
- Termina con código 1 si encuentra algo, así que sirve en CI.
- Los colores derivados (`color-mix`, color relativo) también aparecen: decide si son legítimos o si merecen su propio token.
- Si un bloque no debe auditarse (un widget de terceros, por ejemplo), márcalo con `data-sin-tokens`.

**Accesibilidad en los tests**:
```ts
// npm i -D @playwright/test @axe-core/playwright
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("inicio sin violaciones AA", async ({ page }) => {
  await page.goto("/");
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(r.violations).toEqual([]);
});
```
Repítelo en los estados importantes: modal abierto, formulario con errores y tema oscuro.

**Regresión visual**: cualquier píxel que cambie respecto a la referencia aprobada se marca.
```ts
test("inicio", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page).toHaveScreenshot("inicio.png", {
    fullPage: true,
    mask: [page.locator("[data-dinamico]")],   // fechas, avatares, datos que cambian
    maxDiffPixelRatio: 0.01,
  });
});
// playwright.config.ts → use: { viewport: { width: 1440, height: 900 }, colorScheme: "light", reducedMotion: "reduce" }
```
- **Determinismo**:
  - `toHaveScreenshot` ya desactiva animaciones y oculta el cursor de texto por defecto.
  - Fija el viewport, el tema y reduced-motion; espera a las fuentes; enmascara lo dinámico; congela los datos con fixtures.
- **Las referencias dependen del sistema y del navegador**: genéralas y compáralas en el mismo entorno, normalmente la imagen Docker oficial de Playwright con la misma versión que `@playwright/test`. Si no, Windows y Linux nunca coinciden.
- Para aprobar un cambio visual intencionado, ejecuta `npx playwright test --update-snapshots` y revisa el diff en el informe antes de hacer commit.

## 6. En CI

Orden, de lo barato a lo caro. Cada paso bloquea el merge:
```json
"scripts": {
  "lint:css": "stylelint \"src/**/*.css\"",
  "lint:js": "eslint .",
  "typecheck": "tsc --noEmit",
  "tokens": "style-dictionary build --config sd.config.mjs && git diff --exit-code src/styles/tokens.css",
  "test:ui": "playwright test"
}
```
- **`tokens`** comprueba que el CSS generado está al día con el JSON.
- **`test:ui`** ejecuta axe y la regresión visual.
- Por último, con la app servida, `node <skill>/scripts/capturas.cjs http://localhost:4321 capturas --tokens`.
