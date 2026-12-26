# OtreDev — Sitio web

Sitio estático de OtreDev, estudio de desarrollo de software ágil con IA.

- `index.html` — página principal (servicios, proceso, proyectos, fundador, FAQ, contacto)
- `portfolio.html` — portafolio completo con filtros y detalle de cada proyecto
- `404.html` — página no encontrada (se genera desde `tools/404-template.html`); `404.js` dibuja el agujero negro
- `styles.css` — estilos
- `script.js` — datos editables (contacto y proyectos) y comportamiento
- `i18n.js` — todos los textos en inglés y español (inglés por defecto)
- `img/projects/` — capturas de los proyectos
- Enlace directo a la cotización: `/?quote` (o `/es/?quote`) abre el formulario; con `/?quote=web`, `app`, `ai` u `other` llega con el servicio elegido.
- Reseñas: la sección de `index.html` se llena con las que apruebas en el dashboard; `/?review` abre el formulario. Las asociadas a un proyecto se ven también en su ficha del portafolio
- `projects.json` — los proyectos, para que el dashboard los traiga la primera vez (se genera)
- `es/` — versión en español (se genera, no la edites a mano)
- `robots.txt`, `sitemap.xml`, `llms.txt` — para buscadores y asistentes de IA (se generan)
- `tools/prerender.js` — genera todo lo anterior

## Personalizar

Todo lo editable está al inicio de `script.js`:

- `CONFIG` — WhatsApp, email, LinkedIn, GitHub e idioma predeterminado. Si un campo queda vacío, su enlace se oculta. El formulario de contacto llega al dashboard por el portal (si falla, abre WhatsApp con los datos). `privacyVersion` y `referralTermsVersion` son las fechas de la política de privacidad y de los términos de referidos, y se registran con cada aceptación: cámbialas cuando cambies su texto.
- `PROJECTS` — respaldo de los proyectos. **Se administran en el dashboard → Portafolio** y se ven al momento. Para escribirlos también aquí (buscadores y respaldo): `node tools/prerender.js --sync`.

## Después de cada cambio

Edita solo los archivos de la raíz (`index.html`, `portfolio.html`, `i18n.js`, `script.js`) y luego corre:

```bash
node tools/prerender.js
```

El script:

- escribe en el HTML los textos de `i18n.js`, los proyectos y los enlaces de contacto, para que Google y los asistentes de IA (ChatGPT, Claude, Perplexity) lean la página completa sin ejecutar JavaScript;
- genera `es/index.html` y `es/portfolio.html` con los textos en español;
- agrega canonical, hreflang, Open Graph y datos estructurados (JSON-LD: negocio, fundador, servicios, preguntas frecuentes y proyectos);
- regenera `robots.txt`, `sitemap.xml` y `llms.txt`.

Si cambias de dominio, actualiza `SITE` al inicio de `tools/prerender.js`.
