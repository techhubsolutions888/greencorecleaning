# Sistema de páginas SEO locales — guía de uso

Crea páginas por suburbio y por servicio + suburbio, de una en una y con tu aprobación,
sin contenido duplicado ni datos inventados.

## Comandos

| Comando | Qué hace |
|---|---|
| `/seo-pendientes` | Lista páginas creadas (publicables o borrador), las que faltan, y recomienda las 3 siguientes. No toca archivos. |
| `/seo-suburbio sandy-bay` | Página del suburbio (fase 1). Varios: `/seo-suburbio sandy-bay bellerive` (máx. 3). |
| `/seo-servicio-suburbio airbnb bellerive` | Página servicio + suburbio (fase 2). Varias: `airbnb bellerive; end of lease sandy-bay`. |

Cada página pasa por: **datos → brief (tu OK) → escritura → controles → resumen**.
Se guarda como **borrador** mientras tenga puntos en `ownerToConfirm`: no se ve en la web ni entra
en el sitemap hasta que los confirmes y vacíes la lista.

## Controles automáticos (los lanza la skill; también puedes usarlos tú)

```bash
node --no-warnings scripts/seo-local/pendientes.mjs
node --no-warnings scripts/seo-local/check-pagina.mjs content/areas/sandy-bay.ts
node --no-warnings scripts/seo-local/check-duplicados.mjs content/areas/sandy-bay.ts
```

- **check-pagina**: title/meta/H1 (longitud y únicos), 3–5 FAQ no repetidas, frases prohibidas,
  afirmaciones no verificadas (precios, años, seguros, certificaciones, "eco"…), suburbio y
  servicio válidos, vecinos, fuentes, enlaces internos y pendientes del dueño.
- **check-duplicados**: % de frases de 5 palabras en común con cualquier otra página (máx. 20 %).
- Requiere Node 22.18 o superior (lee los `.ts` sin instalar nada).

## Lo que más mejora las páginas

Rellena en `data/suburbios.csv` (separa varios valores con `|`):
- `trabajos_reales`: trabajos hechos en ese suburbio (sin datos personales).
- `resena_real`: reseña real de un cliente de ese suburbio (sin apellidos).
- `nota_propia`: algo que solo tú sabes de la zona.

Y en `data/servicios.csv`, resuelve la columna `por_confirmar` de cada servicio: mientras tenga
algo, ese punto acaba en `ownerToConfirm` de cada página que hable del servicio.

## Buenas prácticas

- Pocas páginas y buenas: unas 3–5 por semana, revisadas por ti.
- Lee cada página en local (`npm run dev`) antes de publicarla.
- Al publicar, pide la indexación de la URL en Google Search Console.
- Fase 2 (servicio + suburbio) solo para combinaciones con sentido y cuando el suburbio ya tenga
  su página.

## Reutilizarlo en otro proyecto

1. Copia estas carpetas al proyecto nuevo:
   - `.claude/skills/paginas-locales/`
   - `.claude/commands/seo-pendientes.md`, `seo-suburbio.md`, `seo-servicio-suburbio.md`
   - `scripts/seo-local/`
2. Crea `seo-local.config.json` (copia el de este proyecto y cambia marca, idioma, región,
   `projectContext`, rutas, carpetas, campos, `exclude`, frases y afirmaciones prohibidas).
3. Crea `data/suburbios.csv` y `data/servicios.csv` con las mismas columnas.
4. Por cada tipo de página, crea en el proyecto su **modelo** TypeScript (`types.ts` con todos los
   campos obligatorios, incluidos `sources` y `ownerToConfirm`), su **registro** (`index.ts`
   que solo exponga las páginas sin pendientes) y su **plantilla** (ruta de Next.js + sitemap).
   Si falta el modelo, la skill se para y te propone montarlo.
