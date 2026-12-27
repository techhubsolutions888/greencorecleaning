#!/usr/bin/env node
// Control de calidad SEO de una página local antes de darla por terminada.
//
// Uso:  node --no-warnings scripts/seo-local/check-pagina.mjs <archivo.ts>
//
// ERRORES (código de salida 1, hay que corregirlos):
//   title/description ausentes o fuera de límites, title/description/h1 o
//   preguntas FAQ repetidos en otra página, frases prohibidas, afirmaciones no
//   verificadas (precios, años, seguros…), suburbio o servicio que no está en
//   los CSV o está excluido, sin fuentes.
// AVISOS: longitudes mejorables, número de palabras, enlaces internos a rutas
//   que no existen, pendientes del dueño (la página sigue siendo borrador).

import path from "node:path";
import fs from "node:fs";
import {
  collectStrings, detectType, get, listPageFiles, loadConfig, loadPage, readCsv, staticRoutes, words,
} from "./lib.mjs";

const config = loadConfig();
const file = process.argv[2];
if (!file) {
  console.error("Uso: node --no-warnings scripts/seo-local/check-pagina.mjs <archivo.ts>");
  process.exit(2);
}
const [typeName, type] = detectType(config, file);
if (!type) {
  console.error(`${file} no está en ninguna carpeta de pageTypes (seo-local.config.json).`);
  process.exit(2);
}

const errors = [];
const warnings = [];
const limits = config.seoLimits;
const f = type.fields;
const page = await loadPage(file);
const target = path.resolve(file);

// ---------- datos ----------
const suburbs = readCsv(config.data.suburbs);
const services = readCsv(config.data.services);
const suburbSlug = get(page, type.keys.suburb);
const serviceSlug = type.keys.service ? get(page, type.keys.service) : null;

if (!suburbs.some((s) => s.slug === suburbSlug)) errors.push(`El suburbio "${suburbSlug}" no está en ${config.data.suburbs}.`);
if ((type.exclude ?? []).includes(suburbSlug)) errors.push(`"${suburbSlug}" está excluido para ${type.label} (exclude en la config).`);
if (type.keys.service) {
  const service = services.find((s) => s.slug === serviceSlug);
  if (!service) errors.push(`El servicio "${serviceSlug}" no está en ${config.data.services}.`);
  else if (service.activo !== "si") errors.push(`El servicio "${serviceSlug}" no tiene activo = si.`);
}
const expectedName = type.file.replace("{suburb}", suburbSlug).replace("{service}", serviceSlug ?? "");
if (path.basename(file) !== expectedName) warnings.push(`El archivo debería llamarse ${expectedName}.`);

// ---------- title, description, h1 ----------
const title = get(page, f.title) ?? "";
const description = get(page, f.description) ?? "";
const h1 = f.h1 ? get(page, f.h1) ?? "" : null;

if (!title) errors.push("Falta el title.");
else if (title.length > limits.titleHardMax) errors.push(`Title de ${title.length} caracteres (máx. ${limits.titleHardMax}): "${title}"`);
else if (title.length > limits.titleMax) warnings.push(`Title de ${title.length} caracteres; mejor ≤ ${limits.titleMax}.`);

if (!description) errors.push("Falta la meta description.");
else if (description.length > limits.descriptionMax || description.length < 70)
  errors.push(`Meta description de ${description.length} caracteres (70–${limits.descriptionMax}).`);
else if (description.length < limits.descriptionMin) warnings.push(`Meta description de ${description.length} caracteres; mejor ${limits.descriptionMin}–${limits.descriptionMax}.`);

if (f.h1 && !h1) errors.push("Falta el H1.");
if (h1 && h1.trim().toLowerCase() === title.trim().toLowerCase()) warnings.push("El H1 es igual al title; mejor que sean distintos.");

// ---------- FAQ ----------
const faqs = get(page, f.faq) ?? [];
if (faqs.length < limits.faqMin || faqs.length > limits.faqMax) errors.push(`${faqs.length} preguntas FAQ (deben ser ${limits.faqMin}–${limits.faqMax}).`);

// ---------- comparación con las demás páginas ----------
const norm = (s) => (s ?? "").trim().toLowerCase();
const myQuestions = new Set(faqs.map((q) => norm(q[f.faqQuestion])));
for (const [, otherType] of Object.entries(config.pageTypes)) {
  for (const other of listPageFiles(otherType.dir)) {
    if (path.resolve(other) === target) continue;
    const o = await loadPage(other);
    const name = path.relative(process.cwd(), other);
    const of = otherType.fields;
    if (title && norm(get(o, of.title)) === norm(title)) errors.push(`Mismo title que ${name}.`);
    if (description && norm(get(o, of.description)) === norm(description)) errors.push(`Misma meta description que ${name}.`);
    if (h1 && of.h1 && norm(get(o, of.h1)) === norm(h1)) errors.push(`Mismo H1 que ${name}.`);
    for (const q of get(o, of.faq) ?? []) if (myQuestions.has(norm(q[of.faqQuestion]))) errors.push(`Pregunta FAQ repetida en ${name}: "${q[of.faqQuestion]}"`);
  }
}

// ---------- textos: frases prohibidas y afirmaciones ----------
const ignoreKeys = new Set(config.textIgnoreKeys ?? []);
const text = collectStrings(page, ignoreKeys).join("\n");
const lower = text.toLowerCase();
for (const phrase of config.bannedPhrases ?? []) if (lower.includes(phrase.toLowerCase())) errors.push(`Frase prohibida: "${phrase}"`);
for (const claim of config.forbiddenClaims ?? []) {
  const m = text.match(new RegExp(claim.pattern, "i"));
  if (m) errors.push(`Afirmación no permitida (${claim.reason}): "…${text.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).replace(/\s+/g, " ")}…"`);
}

const count = words(text).length;
const [minWords, maxWords] = type.words;
if (count < minWords || count > maxWords) warnings.push(`${count} palabras (objetivo ${minWords}–${maxWords}).`);

// ---------- enlaces internos ----------
const routes = staticRoutes();
const known = new Set(routes);
for (const [, t] of Object.entries(config.pageTypes)) {
  for (const other of listPageFiles(t.dir)) {
    const o = await loadPage(other);
    known.add(t.route.replace("{suburb}", get(o, t.keys.suburb)).replace("{service}", t.keys.service ? get(o, t.keys.service) : ""));
  }
}
const links = collectStrings(page).filter((s) => /^\/[^\s/]?/.test(s) && !s.includes(" "));
for (const link of links) {
  const route = link.split(/[?#]/)[0] || "/";
  if (!known.has(route)) warnings.push(`Enlace interno a una ruta que aún no existe: ${link}`);
}
const template = path.join(process.cwd(), type.template);
if (!fs.existsSync(template)) warnings.push(`La plantilla ${type.template} no existe todavía: la página no se verá en la web.`);

// ---------- vecinos, fuentes y pendientes ----------
for (const slug of get(page, f.nearby) ?? []) {
  if (typeof slug === "string" && !suburbs.some((s) => s.slug === slug)) errors.push(`Vecino "${slug}" no está en ${config.data.suburbs}.`);
}
const sources = get(page, f.sources) ?? [];
if (sources.length === 0) errors.push("No hay fuentes (sources): cada dato local debe tener su URL.");
const pending = get(page, f.ownerToConfirm) ?? [];

// ---------- informe ----------
console.log(`${type.label}: ${path.relative(process.cwd(), file)} (${typeName})`);
console.log(`  title (${title.length}): ${title}`);
console.log(`  meta  (${description.length}): ${description}`);
if (h1 !== null) console.log(`  h1: ${h1}`);
console.log(`  ${count} palabras · ${faqs.length} FAQ · ${sources.length} fuentes`);
if (warnings.length) console.log(`\nAVISOS (${warnings.length}):\n` + warnings.map((w) => `  - ${w}`).join("\n"));
if (pending.length) console.log(`\nBORRADOR: ${pending.length} punto(s) pendientes del dueño:\n` + pending.map((p) => `  - ${p}`).join("\n"));
if (errors.length) {
  console.log(`\nERRORES (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log("\nOK: sin errores.");
