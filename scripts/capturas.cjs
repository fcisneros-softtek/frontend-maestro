#!/usr/bin/env node
// Capturas de revisión de una UI a 375, 768 y 1440 px.
// Uso: node capturas.cjs <url | fichero.html> [carpeta] [--dark] [--motion] [--tokens] [--acciones=fichero.cjs]
//   sin flags:  página completa con reduced-motion (estado final, sirve para revisar el layout)
//   --dark:     también en tema oscuro
//   --motion:   además, capturas de pantalla a 0/25/50/75/100 % del scroll con animaciones activas
//   --tokens:   auditoría a 1440 px de valores renderizados que no salen de las variables de :root
//               (font-size y radios que no son un token; color y fondo que no son un token; espacios que no son
//               un token ni múltiplo de 4 px). Excluye un bloque con data-sin-tokens.
//   --acciones: módulo que recorre estados interactivos (selección, modal, paleta, toasts, scroll interno):
//               module.exports = async ({ page, shot, width }) => { await page.keyboard.press("Control+K"); await shot("paleta"); }
//               Se ejecuta a 375 y a 1440 px; cada shot(nombre) guarda <ancho>-accion-<nombre>.png
// Avisa de desbordes horizontales, scroll interno que la captura no ve, errores de consola y fallos de axe-core.
// Requisitos, una vez por máquina: npm i --prefix ~/.cache/frontend-maestro playwright axe-core
// (también vale si el proyecto ya tiene playwright). Usa Chrome o Edge instalados;
// si no hay ninguno: npx playwright install chromium
const path = require("path"), fs = require("fs"), os = require("os"), { pathToFileURL } = require("url");
const CACHE = path.join(os.homedir(), ".cache", "frontend-maestro", "node_modules");
const resolve = m => { try { return require.resolve(m, { paths: [process.cwd()] }); } catch { return require.resolve(path.join(CACHE, m)); } };

let chromium;
try { ({ chromium } = require(resolve("playwright"))); }
catch { console.error("Falta playwright: npm i --prefix ~/.cache/frontend-maestro playwright axe-core"); process.exit(2); }
let axePath = null;
try { axePath = resolve("axe-core/axe.min.js"); } catch { console.log("(axe-core no instalado: sin comprobación automática de accesibilidad)"); }

const USO = "Uso: node capturas.cjs <url | fichero.html> [carpeta] [--dark] [--motion] [--tokens] [--acciones=fichero.cjs]";
const args = process.argv.slice(2), flags = new Set(args.filter(a => a.startsWith("--")).map(a => a.split("=")[0]));
const accionesArg = args.find(a => a.startsWith("--acciones="))?.slice("--acciones=".length);
const [target, outDir = "capturas"] = args.filter(a => !a.startsWith("--"));
if (!target) { console.error(USO); process.exit(2); }
const url = /^(https?|file):/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const acciones = accionesArg ? require(path.resolve(accionesArg)) : null;
const sizes = [[375, 812], [768, 1024], [1440, 900]];
const schemes = flags.has("--dark") ? ["light", "dark"] : ["light"];
fs.mkdirSync(outDir, { recursive: true });

async function launch() {
  for (const channel of ["chrome", "msedge", undefined]) {
    try { return await chromium.launch(channel ? { channel } : {}); } catch {}
  }
  throw new Error("No hay Chrome, Edge ni Chromium de Playwright (npx playwright install chromium)");
}

async function open(browser, w, h, scheme, reducedMotion, problems, tag) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: scheme, reducedMotion });
  page.on("console", m => { if (m.type() === "error") problems.push(`${tag}: consola: ${m.text()}`); });
  page.on("pageerror", e => problems.push(`${tag}: error JS: ${e.message}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  return page;
}

async function axe(page, problems, tag) {
  if (!axePath) return;
  try {
    await page.addScriptTag({ path: axePath });
    const v = await page.evaluate(async () => (await axe.run(document, { resultTypes: ["violations"] })).violations
      .map(v => `${v.impact} · ${v.id} · ${v.nodes.length} nodo(s) · ${v.nodes[0]?.target.join(" ")} · ${v.help}`));
    v.forEach(x => problems.push(`${tag}: axe: ${x}`));
  } catch (e) { problems.push(`${tag}: axe no se pudo ejecutar: ${e.message}`); }
}

// Contenedores con scroll propio de más de 200 px ocultos: la captura de página completa no los ve
const scrollInterno = () => [...document.querySelectorAll("body *")].filter(el => {
  const s = getComputedStyle(el);
  return /(auto|scroll)/.test(s.overflowY) && el.scrollHeight - el.clientHeight > 200 && el.clientHeight > 100;
}).slice(0, 3).map(el => el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (el.classList[0] ? "." + el.classList[0] : ""));

// Valores renderizados que no salen de los tokens (variables de :root)
const auditarTokens = () => {
  // Los nombres salen de las hojas de estilo: enumerar el estilo computado falla con la emulación de tema
  const names = new Set(), walk = rules => { for (const r of rules) {
    if (r.style) for (const p of r.style) if (p.startsWith("--")) names.add(p);
    if (r.cssRules) walk(r.cssRules); } };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch {} }   // las hojas de otro origen no se pueden leer
  for (const p of document.documentElement.style) if (p.startsWith("--")) names.add(p);
  if (!names.size) return ["no hay variables CSS: no hay tokens que auditar"];
  // Una sonda nueva por token y sin transiciones: la red de seguridad de reduced-motion
  // (transition-duration: .01ms en *) haría que la sonda devolviera el valor anterior
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:absolute;visibility:hidden;color:rgb(1, 2, 3)"; document.body.append(wrap);
  const lengths = [], colors = new Set(["rgba(0, 0, 0, 0)"]);
  for (const n of names) {
    const probe = document.createElement("div");
    probe.style.cssText = `transition: none !important; padding-top: var(${n}); color: var(${n})`;
    wrap.append(probe);
    const c = getComputedStyle(probe), pad = parseFloat(c.paddingTop);
    if (pad > 0) lengths.push(pad);
    if (c.color !== "rgb(1, 2, 3)") colors.add(c.color);
  }
  wrap.remove();
  const isToken = px => lengths.some(v => Math.abs(v - px) < .5);
  const onGrid = px => { const m = px % 4; return m < .5 || m > 3.5; };
  const sel = el => el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "");
  const off = new Map(), add = (k, el) => { const e = off.get(k) || { n: 0, el: sel(el) }; e.n++; off.set(k, e); };
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest("svg, [data-sin-tokens], script, style, template")) continue;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (!r.width || !r.height || s.visibility === "hidden") continue;
    if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
      if (!isToken(parseFloat(s.fontSize))) add(`font-size ${s.fontSize}`, el);
      if (!colors.has(s.color)) add(`color ${s.color}`, el);
    }
    if (s.backgroundColor !== "rgba(0, 0, 0, 0)" && !colors.has(s.backgroundColor)) add(`background-color ${s.backgroundColor}`, el);
    for (const p of ["padding-top", "padding-right", "padding-bottom", "padding-left", "margin-top", "margin-bottom", "row-gap", "column-gap"]) {
      const v = Math.abs(parseFloat(s.getPropertyValue(p)));
      if (v && !isToken(v) && !onGrid(v)) add(`${p} ${s.getPropertyValue(p)}`, el);
    }
    const rad = parseFloat(s.borderTopLeftRadius);
    if (rad && rad < 999 && !s.borderTopLeftRadius.includes("%") && !isToken(rad)) add(`border-radius ${s.borderTopLeftRadius}`, el);
  }
  return [...off].sort((a, b) => b[1].n - a[1].n).slice(0, 15).map(([k, e]) => `fuera de tokens: ${k} (×${e.n}, ej. ${e.el})`);
};

(async () => {
  const browser = await launch(), problems = [];

  for (const scheme of schemes) for (const [w, h] of sizes) {
    const tag = `${w}-${scheme}`, page = await open(browser, w, h, scheme, "reduce", problems, tag);
    await page.screenshot({ path: path.join(outDir, `${tag}-completa.png`), fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) problems.push(`${tag}: desborde horizontal de ${overflow}px`);
    const internos = await page.evaluate(scrollInterno);
    if (internos.length && !acciones) problems.push(`${tag}: scroll interno en ${internos.join(", ")}: la captura no muestra lo que queda debajo; recórrelo con --acciones`);
    if (w !== 768) await axe(page, problems, tag);
    if (flags.has("--tokens") && w === 1440 && scheme === "light") (await page.evaluate(auditarTokens)).forEach(x => problems.push(`${tag}: ${x}`));
    await page.close();
  }

  if (flags.has("--motion")) for (const [w, h] of [sizes[0], sizes[2]]) {
    const tag = `${w}-motion`, page = await open(browser, w, h, "light", "no-preference", problems, tag);
    const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    for (const p of [0, 25, 50, 75, 100]) {
      // scrollTo directo; con smooth scroll (Lenis) puede quedar a medio camino: sube la espera si pasa
      await page.evaluate(y => window.scrollTo(0, y), Math.round(max * p / 100));
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(outDir, `${tag}-${String(p).padStart(3, "0")}.png`) });
    }
    await page.close();
  }

  if (acciones) for (const [w, h] of [sizes[0], sizes[2]]) {
    const tag = `${w}-accion`, page = await open(browser, w, h, "light", "reduce", problems, tag);
    const shot = async (name, opts = {}) => { await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outDir, `${tag}-${name}.png`), ...opts }); };
    try { await acciones({ page, shot, width: w }); }
    catch (e) { problems.push(`${tag}: el módulo de acciones falló: ${e.message.split("\n")[0]}`); }
    await axe(page, problems, `${tag}-final`);
    await page.close();
  }

  await browser.close();
  const grouped = new Map();   // el mismo aviso en varios anchos se muestra una vez
  for (const p of problems) { const i = p.indexOf(": "), tag = p.slice(0, i), msg = p.slice(i + 2);
    grouped.set(msg, [...(grouped.get(msg) || []), tag]); }
  grouped.forEach((tags, msg) => console.log(`⚠ [${tags.join(", ")}] ${msg}`));
  console.log(`Capturas en ${path.resolve(outDir)} · ${grouped.size} aviso(s)`);
  process.exitCode = grouped.size ? 1 : 0;
})().catch(e => { console.error(e.message); process.exit(2); });
