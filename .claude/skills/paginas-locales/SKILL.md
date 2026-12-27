---
name: paginas-locales
description: Crea páginas SEO locales únicas (por suburbio, y por servicio + suburbio) a partir de seo-local.config.json y los CSV de data/, sin contenido duplicado ni datos inventados. Úsala con los comandos /seo-pendientes, /seo-suburbio y /seo-servicio-suburbio, o cuando pidan crear, reescribir o revisar una página por suburbio, zona o servicio local.
---

# Páginas SEO locales

Sistema reutilizable: todo lo propio del proyecto (marca, idioma, rutas, carpetas, campos, límites,
frases y afirmaciones prohibidas) está en `seo-local.config.json`. **Léelo siempre primero.**
Esta skill no debe contener nada de un cliente concreto.

Objetivo: cada página tiene que ser útil por sí misma y distinta de verdad. Google penaliza las
"doorway pages" (cambiar solo el nombre del suburbio) y el contenido masivo generado con IA
("scaled content abuse"). Si no hay datos suficientes para una buena página, **para y pídelos**:
mejor no publicar que publicar una página vacía.

## Reglas que no se saltan nunca

1. **Dos paradas de aprobación:** antes de escribir (brief) y antes de crear o tocar plantillas,
   rutas, sitemap o configuración. Si el proyecto tiene un CLAUDE.md con un flujo propio, manda él.
2. **Nada inventado.** Ni reseñas, nombres de clientes, número de trabajos, años de experiencia,
   precios, garantías, seguros, certificaciones, productos ecológicos, tiempos de llegada ni
   resultados ("in under three hours"). Si un dato no está en los CSV, en los archivos de
   `projectContext` o en una fuente pública verificable, no va en la página.
3. **Cada dato local tiene fuente.** Lo que salga de datos públicos se guarda en `sources` con una
   URL que hayas comprobado (búscala si hace falta). Si no la encuentras, no uses el dato.
4. **Lo dudoso va a `ownerToConfirm`.** Todo lo que dependa del negocio y no esté confirmado (qué
   incluye el servicio, horarios, columna `por_confirmar` del CSV de servicios…) se añade ahí.
   Mientras no esté vacío, la página es borrador: no se ve ni entra en el sitemap.
5. **Máximo `maxPagesPerRun` páginas por ejecución**, una detrás de otra, cada una con su brief.
6. Escribe la página en `contentLanguage`; habla con el usuario en `chatLanguage`.
7. No hagas commit ni push salvo que el usuario lo pida.

## Flujo para cada página

### 1. Preparar

- Lee `seo-local.config.json`, los archivos de `projectContext` y el `model` del tipo de página
  (el tipo TypeScript que la página debe cumplir).
- **Si el `model` no existe:** para. Explica que falta montar ese tipo de página (modelo,
  registro, plantilla y sitemap), propón cómo y espera aprobación. No lo crees por tu cuenta.
- Si la `template` no existe, avisa: la página se puede crear como contenido, pero no se verá en la
  web hasta montar la plantilla.
- Busca el suburbio y el servicio en los CSV (acepta nombres aproximados: "end of lease" →
  `end-of-lease-cleaning`). Los campos con varios valores van separados por `|`.
  - No está en el CSV → para y pide los datos que faltan (mismas columnas que el CSV).
  - Está en `exclude` del tipo → no la crees y explica por qué (canibalización con otra página).
  - Servicio con `activo` distinto de `si` → pregunta antes.
  - Tipo con `requiresParent` y sin la página padre → propón crear antes la padre.
  - Ya existe el archivo → pregunta si quiere reescribirlo.
- Ejecuta `node --no-warnings scripts/seo-local/pendientes.mjs` si necesitas ver el estado.
- Lee `data.log` (si existe) para saber qué estructuras e intros se han usado últimamente.
- Lee las otras páginas del mismo tipo para no repetir enfoque, preguntas ni CTA.

### 2. Brief (parada 1: espera el OK)

Presenta al usuario, en `chatLanguage` y en formato corto:

1. Intención de búsqueda principal y keyword (`primaryKeyword`) + 2–4 secundarias.
2. URL (de `route`), title, meta description y H1 propuestos.
3. Estructura e intro elegidas (ver referencias) y por qué.
4. Los **5 o más datos locales** que usarás, cada uno con su conexión con el servicio y su fuente.
5. Enlaces internos previstos y objetivo de conversión.
6. Qué irá a `ownerToConfirm`.
7. Datos que faltan y harían la página mejor (trabajos reales, reseña real, nota propia).

No escribas el archivo hasta que el usuario apruebe o corrija el brief.

### 3. Escribir

Sigue la referencia del tipo: `reference/suburbio.md` o `reference/servicio-suburbio.md`.

- Datos locales **conectados al servicio**, no de adorno.
  Bien: "Many Battery Point cottages date from the 1800s, so old timber floors and sash windows
  need gentler handling." Mal: "Battery Point is a beautiful suburb with lots of history."
- Si el CSV tiene `trabajos_reales`, `resena_real` o `nota_propia`, úsalos: es lo más valioso.
- Párrafos cortos, tono cercano y claro, sin relleno ni superlativos. Nada de `bannedPhrases`.
- No empieces dos secciones seguidas con la misma palabra.
- title ≤ `seoLimits.titleMax`, con servicio/zona + marca; meta `descriptionMin`–`descriptionMax`
  con un dato local y una llamada a la acción; H1 natural y distinto del title.
- FAQ: `faqMin`–`faqMax` preguntas específicas de la zona (o del servicio en la zona), que no estén
  en otras páginas ni en la FAQ general del sitio.
- El archivo es TypeScript: `import type { <modelName> } from "./types";` (relativo y solo de tipo,
  para que los scripts lo puedan leer), un `const` tipado y `export default`.
- Regístralo en `registry` (import + añadir a la lista), siguiendo el patrón del archivo.

### 4. Controles (obligatorio)

```bash
node --no-warnings scripts/seo-local/check-pagina.mjs <archivo>
node --no-warnings scripts/seo-local/check-duplicados.mjs <archivo>
npx tsc --noEmit
```

- `check-pagina` con ERRORES → corrige y repite.
- `check-duplicados` por encima del umbral → reescribe las secciones parecidas **cambiando el
  enfoque** (otros datos, otra estructura), no con sinónimos. Máximo 3 intentos; si sigue alto,
  déjala como borrador, díselo al usuario y pide más datos propios.
- `tsc` con errores en tu archivo → corrígelos.

### 5. Cerrar

1. Añade una fila a `data.log` (créalo con la cabecera si no existe):
   `fecha,tipo,suburbio,servicio,url,estructura,intro,similitud_max,pendientes`
2. Resume en `chatLanguage`: URL, title, meta, H1, estructura e intro, datos locales usados,
   % de parecido con la página más cercana, avisos y lista de `ownerToConfirm`.
3. Recuerda: es borrador hasta que el dueño confirme y vacíe `ownerToConfirm`. Para publicarla:
   revisarla en local (`npm run dev`), vaciar la lista y pedir la indexación en Search Console.

## Rotación de estructuras e intros

Elige una estructura y una intro que **no** hayan usado las 2 últimas páginas del mismo tipo
(mira `data.log`). Las estructuras concretas están en cada referencia.

Tipos de intro:
1. Escena concreta y real de la zona (temporada, tipo de casa, momento del año).
2. Pregunta directa del cliente ("Moving out of a Sandy Bay share house?").
3. Dato local (vivienda, clima, referencia), conectado con la limpieza.
4. Problema estacional (invierno húmedo, hojas en otoño, temporada alta de turismo).
5. Para quién es (el cliente típico de esa zona y lo que necesita).

## Para usarla en otro proyecto

Copia `.claude/skills/paginas-locales/`, `.claude/commands/seo-*.md` y `scripts/seo-local/`.
Después crea en el proyecto nuevo `seo-local.config.json`, los dos CSV (mismas columnas) y, por
cada tipo de página, su modelo TypeScript, su registro y su plantilla. Detalles en `LEEME.md`
(en esta misma carpeta).
