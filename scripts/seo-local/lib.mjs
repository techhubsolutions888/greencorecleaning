// Utilidades compartidas por los scripts de páginas SEO locales.
// Reutilizable: no contiene nada de un proyecto concreto; todo sale de
// seo-local.config.json. Sin dependencias (Node 22.18+ lee .ts directamente).

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const ROOT = process.cwd();

export function loadConfig() {
  const file = path.join(ROOT, "seo-local.config.json");
  if (!fs.existsSync(file)) {
    console.error("No encuentro seo-local.config.json en la raíz del proyecto.");
    process.exit(2);
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

/** CSV con comillas y comas dentro de campos. Devuelve un array de objetos. */
export function readCsv(file) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) return [];
  const text = fs.readFileSync(abs, "utf8").replace(/^﻿/, "");
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((v) => v !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((v) => v !== "")) rows.push(row);
  const [header = [], ...body] = rows;
  return body.map((values) => Object.fromEntries(header.map((h, i) => [h.trim(), (values[i] ?? "").trim()])));
}

export const splitList = (value) => (value ? value.split("|").map((v) => v.trim()).filter(Boolean) : []);

/** Carga una página de contenido (.ts) y devuelve su objeto exportado. */
export async function loadPage(file) {
  const url = pathToFileURL(path.resolve(file)).href + `?t=${Date.now()}`;
  const mod = await import(url);
  const page = mod.default ?? Object.values(mod).find((v) => v && typeof v === "object" && !Array.isArray(v));
  if (!page) throw new Error(`${file} no exporta ningún objeto de página.`);
  return page;
}

/** Lee un valor por ruta con puntos: get(obj, "seo.title"). */
export function get(obj, dotPath) {
  if (!dotPath) return undefined;
  return dotPath.split(".").reduce((value, key) => (value == null ? undefined : value[key]), obj);
}

/** Todos los textos de la página, sin las claves técnicas indicadas. */
export function collectStrings(value, ignoreKeys = new Set(), out = []) {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, ignoreKeys, out));
  else if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) if (!ignoreKeys.has(key)) collectStrings(v, ignoreKeys, out);
  }
  return out;
}

/** Archivos de página de un directorio (sin types.ts ni index.ts). */
export function listPageFiles(dir) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((name) => name.endsWith(".ts") && !["types.ts", "index.ts"].includes(name))
    .map((name) => path.join(abs, name));
}

/** Tipo de página según la carpeta en la que está el archivo. */
export function detectType(config, file) {
  const abs = path.resolve(file);
  for (const [name, type] of Object.entries(config.pageTypes)) {
    if (path.dirname(abs) === path.join(ROOT, type.dir)) return [name, type];
  }
  return [null, null];
}

/** Rutas estáticas de una app Next.js (App Router), para comprobar enlaces internos. */
export function staticRoutes(appDir = "app") {
  const routes = new Set();
  const walk = (dir, route) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (entry.name.startsWith("[") || entry.name.startsWith("_")) continue;
        const segment = entry.name.startsWith("(") ? "" : `/${entry.name}`;
        walk(path.join(dir, entry.name), route + segment);
      } else if (/^page\.(tsx|ts|jsx|js|mdx)$/.test(entry.name)) {
        routes.add(route || "/");
      }
    }
  };
  walk(path.join(ROOT, appDir), "");
  return routes;
}

export const words = (text) => text.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
