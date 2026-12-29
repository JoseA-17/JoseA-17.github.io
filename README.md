# Colita Estudio — Hub Público

Sitio estático ligero y mobile-first de **Colita Estudio** (estudio indie desde Honduras enfocado en autos, físicas y videojuegos hechos desde cero).

## Estructura

- `index.html` — Hub público con **Hero + acceso al Dyno Virtual**, **Vitrina de Proyectos** y **El Baúl / Laboratorio**.
- `styles.css` — Estética cálida editorial (papel crema, tinta carbón y acentos ocre/terracota), sin frameworks pesados.
- `config.js` — Enlaces oficiales de Colita Estudio (Instagram, YouTube, TikTok, correo `estudioscolita@gmail.com`) y `bodycamDownloadUrl` configurable.
- `dyno/` — **Dyno Virtual Interactivo** (`index.html`, `dyno.css`, `dyno.js`, `ranking.json`) con 12 autos clásicos + modo personalizado, mejoras acumulables realistas, curva animada de Torque y HP cruzándose en `5,252 RPM`, cálculo de WHP por tracción y Top 10 comunitario.
- `bodycam/` — Ficha dedicada de **Tactical Bodycam & Flashlight Kit (UE5)** (`index.html`, `bodycam.css`, `bodycam.js`) con estética oscura táctica coherente con `/dyno/`, resumen visual del EULA, texto legal completo bilingüe (`Español / English`) y casilla obligatoria de aceptación conectada a `bodycamDownloadUrl`.
- `assets/` — Capturas ligeras optimizadas de *Apex Master* y *Elemental Trinity*.
- `vercel.json` — Configuración opcional para despliegue estático.

## Regla de Privacidad

Este sitio opera 100% bajo la marca **Colita Estudio**. No incluye currículums, datos personales privados ni spoilers de proyectos secretos en desarrollo.
