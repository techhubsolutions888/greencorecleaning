#!/usr/bin/env node
// Estado de las páginas locales: cuáles existen (publicadas o borrador), cuáles
// faltan y qué suburbios tienen datos propios (lo que hace única a una página).
//
// Uso: node --no-warnings scripts/seo-local/pendientes.mjs

import fs from "node:fs";
import path from "node:path";
import { get, listPageFiles, loadConfig, loadPage, readCsv, splitList } from "./lib.mjs";

const config = loadConfig();
const suburbs = readCsv(config.data.suburbs);
const services = readCsv(config.data.services).filter((s) => s.activo === "si");

// Columnas con datos del dueño: valen más que los datos públicos.
const ownData = (s) => splitList(s.trabajos_reales).length + splitList(s.resena_real).length + (s.nota_propia ? 1 : 0);

for (const [name, type] of Object.entries(config.pageTypes)) {
  const modelReady = fs.existsSync(path.join(process.cwd(), type.model));
  const templateReady = fs.existsSync(path.join(process.cwd(), type.template));
  const existing = new Map();
  for (const file of listPageFiles(type.dir)) {
    const page = await loadPage(file);
    const key = [get(page, type.keys.suburb), type.keys.service ? get(page, type.keys.service) : null].filter(Boolean).join("/");
    existing.set(key, (get(page, type.fields.ownerToConfirm) ?? []).length);
  }

  console.log(`\n=== ${type.label} (${name}) — ${type.route}`);
  console.log(`  Modelo ${type.model}: ${modelReady ? "sí" : "NO (hay que crearlo antes)"} · Plantilla ${type.template}: ${templateReady ? "sí" : "NO"}`);

  const candidates = [];
  for (const s of suburbs) {
    if ((type.exclude ?? []).includes(s.slug)) continue;
    const combos = type.keys.service ? services.map((sv) => ({ s, sv })) : [{ s, sv: null }];
    for (const { sv } of combos) {
      const key = sv ? `${s.slug}/${sv.slug}` : s.slug;
      if (existing.has(key)) continue;
      if (type.requiresParent && !listPageFiles(config.pageTypes[type.requiresParent].dir).some((p) => path.basename(p, ".ts") === s.slug)) continue;
      candidates.push({ key, own: ownData(s), pending: sv?.por_confirmar ? 1 : 0 });
    }
  }

  const done = [...existing.entries()];
  console.log(`  Creadas: ${done.length}` + (done.length ? "\n" + done.map(([k, p]) => `    - ${k}${p ? `  (borrador: ${p} pendientes)` : "  (publicable)"}`).join("\n") : ""));
  candidates.sort((a, b) => b.own - a.own || a.pending - b.pending);
  console.log(`  Faltan: ${candidates.length}`);
  for (const c of candidates.slice(0, 15)) console.log(`    - ${c.key}  · datos propios: ${c.own}${c.pending ? " · servicio con puntos por confirmar" : ""}`);
  if (candidates.length > 15) console.log(`    … y ${candidates.length - 15} más`);
  if (type.requiresParent) console.log(`  (Solo se listan suburbios que ya tienen su ${config.pageTypes[type.requiresParent].label.toLowerCase()}.)`);
}
