#!/usr/bin/env node
// Compara una página con todas las demás páginas locales y avisa si se parecen
// demasiado (contenido duplicado = riesgo de "doorway pages" para Google).
//
// Uso:    node --no-warnings scripts/seo-local/check-duplicados.mjs <archivo.ts>
// Mide:   % de frases de 5 palabras en común (Jaccard), sin contar los nombres
//         de suburbios y servicios, que cambian por definición.
// Sale con código 1 si supera el umbral de seo-local.config.json.

import path from "node:path";
import { collectStrings, loadConfig, loadPage, listPageFiles, readCsv, words } from "./lib.mjs";

const N = 5;
const config = loadConfig();
const file = process.argv[2];
if (!file) {
  console.error("Uso: node --no-warnings scripts/seo-local/check-duplicados.mjs <archivo.ts>");
  process.exit(2);
}
const threshold = Number(process.argv[3] ?? config.similarityThreshold ?? 0.2);
const ignoreKeys = new Set(config.textIgnoreKeys ?? []);

// Palabras de los nombres de suburbios y servicios: no cuentan como contenido.
const noise = new Set();
for (const csv of [config.data.suburbs, config.data.services]) {
  for (const row of readCsv(csv)) words(`${row.nombre ?? ""} ${row.slug ?? ""}`.replace(/-/g, " ")).forEach((w) => noise.add(w));
}

async function shingles(target) {
  const page = await loadPage(target);
  const list = words(collectStrings(page, ignoreKeys).join(" ")).filter((w) => !noise.has(w));
  const set = new Set();
  for (let i = 0; i + N <= list.length; i++) set.add(list.slice(i, i + N).join(" "));
  return set;
}

function jaccard(a, b) {
  let common = 0;
  for (const x of a) if (b.has(x)) common++;
  const union = a.size + b.size - common;
  return union === 0 ? 0 : common / union;
}

const target = path.resolve(file);
const mine = await shingles(target);
const others = Object.values(config.pageTypes)
  .flatMap((type) => listPageFiles(type.dir))
  .filter((p) => path.resolve(p) !== target);

if (others.length === 0) {
  console.log("No hay otras páginas con las que comparar. OK.");
  process.exit(0);
}

const results = [];
for (const other of others) results.push({ file: path.relative(process.cwd(), other), similarity: jaccard(mine, await shingles(other)) });
results.sort((a, b) => b.similarity - a.similarity);

console.log("Páginas más parecidas:");
for (const r of results.slice(0, 5)) console.log(`  ${(r.similarity * 100).toFixed(1).padStart(5)}%  ${r.file}`);

const worst = results[0];
if (worst.similarity > threshold) {
  console.log(`\nDEMASIADO PARECIDA a ${worst.file} (${(worst.similarity * 100).toFixed(1)}% > ${threshold * 100}%). Reescribe las secciones repetidas con otro enfoque.`);
  process.exit(1);
}
console.log(`\nOK: por debajo del ${threshold * 100}% de parecido.`);
