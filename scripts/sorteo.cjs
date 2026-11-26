#!/usr/bin/env node
// Sorteo de dirección con azar real e historial entre sesiones.
// Un modelo que "elige al azar" elige siempre lo mismo, y cada sesión empieza sin memoria:
// este script pone el azar y la memoria.
//
// Uso:
//   node sorteo.cjs --tipo=portfolio "<dirección 1> | <familia>" "<dirección 2> | <familia>" ...
//     Descarta las familias usadas en los 3 últimos encargos del mismo tipo, las candidatas que comparten
//     palabras con las 10 últimas de ese tipo (y las 3 últimas de cualquiera) y las direcciones gastadas;
//     sortea entre el resto y guarda la elegida. Si todas repiten, no elige y sale con código 1.
//   --n=3                     devuelve 3 de familias distintas para preguntar al usuario, sin guardar
//   --guardar="Dirección | familia"   guarda la que eligió el usuario (con --tipo)
//   --permitir-gastadas       no descarta las direcciones gastadas (si el sujeto o el usuario las piden)
//   --historial               muestra los últimos 15 encargos
// Las candidatas sin "| familia" (por ejemplo, fuentes) solo se filtran por palabras repetidas.
// Historial: ~/.cache/frontend-maestro/historial.jsonl
const fs = require("fs"), path = require("path"), os = require("os"), { randomInt } = require("crypto");

const DIR = path.join(os.homedir(), ".cache", "frontend-maestro"), FICHERO = path.join(DIR, "historial.jsonl");
const FAMILIAS = ["impreso", "editorial", "reticular", "tecnico", "cine", "juguete", "material", "sobrio", "epoca", "artesanal", "experimental"];
// Direcciones a las que los modelos vuelven por defecto (direccion.md §6)
const GASTADAS = [/risogr/, /fanzine|\bzine\b/, /terminal|consola|\bcli\b/, /sistema operativo|escritorio de (windows|mac)/, /periodico/, /terracota/];
const VACIAS = new Set(["estilo", "sobre", "entre", "digital", "moderno", "moderna", "antiguo", "antigua", "clasico", "clasica", "decada", "anos"]);

const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const palabras = s => new Set(norm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 5 && !VACIAS.has(w)));
const parse = c => { const [d, f] = c.split("|").map(x => x.trim()); return { direccion: d, familia: f ? norm(f) : null }; };
const etiqueta = c => c.familia ? `${c.direccion} (${c.familia})` : c.direccion;

const args = process.argv.slice(2);
const opt = n => args.find(a => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const flag = n => args.includes(`--${n}`);
const tipo = norm(opt("tipo") || "general"), n = Math.max(1, parseInt(opt("n") || "1", 10));

const leer = () => { try { return fs.readFileSync(FICHERO, "utf8").split("\n").filter(Boolean).map(l => JSON.parse(l)); } catch { return []; } };
const guardar = c => {
  fs.mkdirSync(DIR, { recursive: true });
  const h = [...leer(), { fecha: new Date().toISOString().slice(0, 10), tipo, ...c }].slice(-200);
  fs.writeFileSync(FICHERO, h.map(x => JSON.stringify(x)).join("\n") + "\n");
};

if (flag("historial")) {
  const h = leer().slice(-15);
  console.log(h.length ? h.map(x => `${x.fecha} · ${x.tipo} · ${etiqueta(x)}`).join("\n") : "Historial vacío");
  process.exit(0);
}
if (opt("guardar")) { const c = parse(opt("guardar")); guardar(c); console.log(`Guardada: ${etiqueta(c)}`); process.exit(0); }

const candidatas = args.filter(a => !a.startsWith("--")).map(parse);
if (!candidatas.length) { console.error('Uso: node sorteo.cjs --tipo=<tipo> "Dirección | familia" ... [--n=3] [--permitir-gastadas]'); process.exit(2); }
const desconocidas = [...new Set(candidatas.map(c => c.familia).filter(f => f && !FAMILIAS.includes(f)))];
if (desconocidas.length) console.log(`Aviso: familias fuera del catálogo (${desconocidas.join(", ")}). Las del catálogo: ${FAMILIAS.join(", ")}`);
const familias = new Set(candidatas.map(c => c.familia || c.direccion));
if (candidatas.some(c => c.familia) && (candidatas.length < 4 || familias.size < 3)) console.log("Aviso: pocas candidatas o de pocas familias; lo ideal son 4 a 6 de al menos 3 familias");

const historial = leer();
const familiasRecientes = new Set(historial.filter(x => x.tipo === tipo).slice(-3).map(x => x.familia).filter(Boolean));
const recientes = [...historial.filter(x => x.tipo === tipo).slice(-10), ...historial.slice(-3)];
const motivo = c => {
  if (!flag("permitir-gastadas") && GASTADAS.some(r => r.test(norm(c.direccion)))) return "gastada (direccion.md §6)";
  if (c.familia && familiasRecientes.has(c.familia)) return `familia usada en los últimos encargos de tipo ${tipo}`;
  const p = palabras(c.direccion), choque = recientes.find(x => [...palabras(x.direccion)].some(w => p.has(w)));
  if (choque) return `se parece a "${choque.direccion}" (${choque.fecha})`;
  return null;
};

const descartadas = candidatas.map(c => [c, motivo(c)]).filter(([, m]) => m);
descartadas.forEach(([c, m]) => console.log(`Descartada: ${etiqueta(c)}: ${m}`));
const validas = candidatas.filter(c => !motivo(c));
if (!validas.length) {
  console.log("Todas las candidatas repiten. Propón otras, de familias que no estén descartadas, y vuelve a sortear.");
  process.exit(1);
}

// Sorteo sin reemplazo y, con --n, sin repetir familia
const elegidas = [], usadas = new Set(), bolsa = [...validas];
while (elegidas.length < n && bolsa.length) {
  const c = bolsa.splice(randomInt(bolsa.length), 1)[0], f = c.familia || c.direccion;
  if (n > 1 && usadas.has(f)) continue;
  elegidas.push(c); usadas.add(f);
}

if (n === 1) { guardar(elegidas[0]); console.log(`Elegida: ${etiqueta(elegidas[0])}`); }
else {
  console.log(`Para preguntar al usuario (sin guardar):\n${elegidas.map((c, i) => `${i + 1}. ${etiqueta(c)}`).join("\n")}`);
  if (elegidas.length < n) console.log(`Solo hay ${elegidas.length} de familias distintas: añade candidatas de otras familias`);
  console.log(`Cuando elija: node sorteo.cjs --tipo=${tipo} --guardar="<dirección> | <familia>"`);
}
