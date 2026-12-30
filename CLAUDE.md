# closcaverda.org

Web de Closcaverda (https://closcaverda.org), proyecto escolar solidario (Institut Miquel Martí i Pol, Cornellà; creado para «The Challenge» de EduCaixa): vende pulseras y llaveros de peluche de tortuga a 3 € y el 100 % va a la Fundació CRAM. No hay venta online: se reserva por correo y se recoge en el instituto. Muestra las tortugas que se siguen por satélite con su ruta. Todo el contenido en catalán (`<html lang="ca">`, `locale ca_ES`).

## Comandos

```bash
pnpm lint && pnpm build                # verificación antes de dar algo por bueno (no hay tests)
node scripts/generate-tracks.mjs       # regenera data/tracks/*.geojson desde cram.org
node scripts/generate-tracks.mjs --cache <dir>   # igual, leyendo <file>.kml de una carpeta local
```

Node está fijado a 26.15.1 en `.nvmrc` y `engines` por CVE-2026-143945 (`JSON.parse`); no lo bajes.

## Trampas

- `lib/site.ts#social()` construye openGraph/twitter completos por página: Next reemplaza, no fusiona, esos objetos del layout padre.
- `public/llms.txt` es el resumen del sitio para IA; actualízalo si cambian productos, precios, tortugas o rutas.

## Rutas GPS de las tortugas

- `scripts/generate-tracks.mjs` descarga los KML de CRAM/seaturtle.org y prolonga cada ruta día a día con posiciones simuladas hasta `END_DATE = 2027-12-31`. Cada punto lleva `source: "argos"` (real) o `"simulacio"` (estimado). Usa las demás rutas de CRAM como «mapa de agua» para no simular sobre tierra.
- `turtle-map.tsx` filtra puntos hasta hoy en el navegador; `sea-chart` filtra en build, así que su ruta solo avanza al redesplegar.
- `data/tracks/` guarda la serie completa. El mapa pide `/geojson/<slug>.geojson`, que genera `app/geojson/[file]/route.ts` en build sin los días simulados que ya no se dibujan.
- A partir de 2028 no habrá más puntos simulados: hay que subir `END_DATE` y regenerar.
- Una tortuga nueva necesita entrada en `data/turtles.ts`, en `TURTLES` del script y su `.geojson` en `data/tracks/`.

## Convenciones

- UI, slugs y URLs en catalán (`/botiga`, `/tortugues`). Código, comentarios y commits en inglés.
- Las URLs antiguas se mantienen con redirects permanentes en `next.config.mjs`. Si renombras una ruta, añade su redirect.
- SEO cuidado: metadata por página vía `social()`, JSON-LD, sitemap, `llms.txt`. Mantenlo coherente al tocar contenido.

## Despliegue

Vercel, desde `main` (sin variables de entorno). Dominio closcaverda.org.

## Git

- `main` como rama principal; cambios en ramas (`chore/…`, `redesign-…`) y PR a `main`. El usuario suele pedir: commit, push, abrir PR, merge y borrar la rama.
- Commits en inglés con Conventional Commits (`chore(deps): …`, `ci: …`).
- Renovate (minor/patch) y Dependabot (solo seguridad) fusionan solos. El único check de PR es el build de Vercel.
