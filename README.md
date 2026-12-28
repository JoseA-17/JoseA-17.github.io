# José Antonio Rodríguez Teruel · Colita Estudio (Web Oficial)

> **ES:** Sitio estático rápido de doble vitrina: **Perfil Profesional** (Automatización con IA, QA Funcional, Soporte TI e Integración de Sistemas) + **Colita Estudio** (videojuegos indie en Unreal Engine y Python), con CV ATS de 1 página imprimible a PDF.  
> **EN:** Fast dual-showcase static site: **Professional Profile** (AI Automation, Functional QA, IT Support & Systems Integration) + **Colita Estudio** (indie games in Unreal Engine & Python), including a 1-page print-ready ATS CV.

---

## Estructura / Structure

- `index.html` — Doble vitrina (Perfil Profesional, Servicios para negocios locales, Sistemas UTH y Colita Estudio).
- `cv.html` — CV formato ATS de 1 página optimizado con `@media print` para exportar a PDF.
- `styles.css` — Diseño modo oscuro editorial, responsive (móvil `375px` y escritorio `1280px`), sin frameworks pesados.
- `config.js` — Archivo único para pegar/actualizar enlaces externos (GitHub, LinkedIn, TikTok, YouTube, Instagram). Los enlaces vacíos se ocultan automáticamente.
- `assets/` — Capturas ligeras optimizadas (<105 KB c/u) de *A un Silbido de Distancia*, *Apex Master* y *Elemental Trinity*.
- `vercel.json` — Configuración lista para despliegue estático en Vercel.

## Vista previa local / Local Preview

```bash
# Desde /02-colita-estudio-web (con Node.js o Python)
npx serve .
# o abrir index.html directamente en el navegador
```

## Personalizar enlaces / Update Links

Edita únicamente `config.js` cuando tengas tus enlaces de LinkedIn e Instagram:

```js
window.SITE_CONFIG = {
  githubPersonal: 'https://github.com/JoseA-17',
  linkedinPersonal: '',
  colitaTikTok: 'https://www.tiktok.com/@colita.estudios',
  colitaYouTube: 'https://www.youtube.com/@ColitaEstudios',
  colitaInstagram: ''
};
```

---

**Colita Estudio** — Automatización con IA, Integración de Sistemas y Dirección de Producto Indie · Santa Bárbara, Honduras.
