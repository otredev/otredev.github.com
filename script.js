/* =========================================================
   OtreDev — script principal
   (los textos de la página están en i18n.js)
   ========================================================= */

/* ---------------------------------------------------------
   1. CONFIGURACIÓN — tus datos de contacto.
   Todos los enlaces de la página se actualizan solos.
   Si dejas un campo vacío, ese enlace se oculta.
   --------------------------------------------------------- */
const CONFIG = {
  whatsapp: "16892434927", // solo números, con código de país
  email: "heberto.dev@gmail.com", // también está en los textos legales (tools/legal-content.js)
  linkedin: "https://www.linkedin.com/in/heberto-urribarri-2223601a8/",
  github: "https://github.com/otredev",
  defaultLang: "en", // idioma predeterminado: "en" o "es"
  // Portal de Leads Scraping: recibe los formularios (contacto y referidos) y cuenta
  // las visitas de cada enlace de referido. Vacío: todo va solo por WhatsApp.
  portalUrl: "https://portal.softwarefactory-group.workers.dev",
  // Versión (fecha) de la política de privacidad: se muestra en la página y queda registrada con
  // cada aceptación. Cámbiala siempre que cambies su texto (tools/legal-content.js).
  privacyVersion: "2026-12-25",
  // Igual, para los términos del programa de referidos.
  referralTermsVersion: "2026-12-25",
}

/* ---------------------------------------------------------
   2. PROYECTOS — se administran en el dashboard (Portafolio).
   Esta lista es el respaldo: lo que leen los buscadores y lo que se ve si
   el portal no responde. No la edites a mano: ponla al día con
     node tools/prerender.js --sync
   kind:      "client" (para un cliente) | "personal"
   category:  "client" | "app" | "other"   (filtros del portafolio)
   image:     captura en img/projects/ o URL (opcional)
   layout:    miniatura dibujada con CSS si no hay imagen:
              "chart" | "site" | "sudoku" | "number" | "shortener" | "board" | "game" | "links" | "crm" | "chat"
   featured:  true → aparece en la página de inicio
   url / repo: enlace en vivo / código (opcionales)
   Los textos van en { en: "...", es: "..." }
   --------------------------------------------------------- */
/*projects*/
let PROJECTS = [
  {
    id: "lindav",
    title: "Linda V Beauty Salon",
    kind: "client",
    category: "client",
    image: "img/projects/lindav.jpg",
    layout: "site",
    colors: ["#503e66", "#efe3ee"],
    featured: true,
    type: { en: "Web app · Online booking", es: "App web · Reservas en línea" },
    summary: {
      en: "Website with online booking and an admin panel for a beauty salon in Valledupar, Colombia: clients pick the service, the stylist and the time, and the appointment is confirmed instantly.",
      es: "Sitio web con reservas en línea y panel de administración para un salón de belleza en Valledupar, Colombia: la clienta elige el servicio, la profesional y la hora, y la cita queda confirmada al instante.",
    },
    challenge: {
      en: "The salon took every appointment by phone and WhatsApp, which meant double bookings, forgotten appointments and hours spent answering messages instead of serving clients.",
      es: "El salón tomaba cada cita por teléfono y WhatsApp, lo que causaba citas cruzadas, olvidos y horas respondiendo mensajes en vez de atender a las clientas.",
    },
    solution: {
      en: "A single Cloudflare Worker serves the React site and the Hono API on D1. Clients book several services in one appointment, then reschedule or cancel from their own link and get push reminders a day and two hours before. A database trigger rejects any overlapping appointment for the same stylist, even when two requests arrive at once, and repeated submissions return the same booking. The admin panel covers the agenda, team, services, clients, messages and the site's content, with two permission levels (stylists don't see phone numbers or the client list) and an audit log. Everything is stored in UTC and shown in Bogotá time, consent is kept as a versioned history, and daily backups go to R2 with an automated restore test.",
      es: "Un solo Worker de Cloudflare sirve la web en React y la API en Hono sobre D1. La clienta reserva varios servicios en una misma cita, la cambia o cancela desde su propio enlace y recibe recordatorios push un día y dos horas antes. Un disparador en la base de datos rechaza cualquier cita que se cruce con otra de la misma profesional, aunque lleguen al mismo tiempo, y un envío repetido devuelve la misma reserva. El panel cubre la agenda, el equipo, los servicios, las clientas, los mensajes y el contenido del sitio, con dos niveles de permiso (las profesionales no ven celulares ni la lista de clientas) y registro de acciones. Todo se guarda en UTC y se muestra en hora de Bogotá, el consentimiento queda como historial con versión, y las copias diarias van a R2 con prueba automática de restauración.",
    },
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "Hono", "Drizzle ORM", "Cloudflare Workers", "D1", "R2", "Web Push", "Vitest"],
    url: "https://lindav-reservas.lindav.workers.dev/",
  },
  {
    id: "rose",
    title: "Rose Multi Services Group",
    kind: "client",
    category: "client",
    image: "img/projects/rose.jpg",
    layout: "site",
    colors: ["#1e73be", "#7cc242"],
    featured: true,
    type: { en: "WordPress · Cleaning services", es: "WordPress · Servicios de limpieza" },
    summary: {
      en: "Bilingual WordPress site for a residential and commercial cleaning company in Orlando, FL.",
      es: "Sitio bilingüe en WordPress para una empresa de limpieza residencial y comercial en Orlando, FL.",
    },
    challenge: {
      en: "A growing Orlando cleaning company needed a professional online presence to reach both English‑ and Spanish‑speaking customers, show its full range of services and turn visitors into quote requests.",
      es: "Una empresa de limpieza en crecimiento en Orlando necesitaba una presencia en línea profesional para llegar a clientes de habla inglesa e hispana, mostrar todos sus servicios y convertir visitas en solicitudes de cotización.",
    },
    solution: {
      en: "A bilingual (EN/ES) WordPress site built with Elementor and a customized child theme: hero slider, a page for each service (residential, commercial, windows, carpets, move‑in/move‑out, after renovation…), a 3‑step “how it works” flow, a filterable project gallery and quote forms with Contact Form 7. Deployed and hosted on Hostinger with the client's own domain.",
      es: "Un sitio bilingüe (EN/ES) en WordPress hecho con Elementor y un tema hijo personalizado: slider de portada, una página por servicio (residencial, comercial, ventanas, alfombras, mudanzas, post‑remodelación…), sección “cómo funciona” en 3 pasos, galería de proyectos con filtros y formularios de cotización con Contact Form 7. Desplegado y alojado en Hostinger con el dominio propio del cliente.",
    },
    technologies: ["WordPress", "Elementor", "Child theme", "Contact Form 7", "Hostinger"],
    url: "https://rosemultiservicesgroup.com/",
  },
  {
    id: "dakeisa",
    title: "Dakeisa",
    kind: "client",
    category: "client",
    image: "img/projects/dakeisa.jpg",
    layout: "site",
    colors: ["#d4af37", "#8b7bff"],
    featured: true,
    type: { en: "Landing page · Music", es: "Landing page · Música" },
    summary: {
      en: "Landing page for a professional live‑music singer.",
      es: "Landing page para una cantante profesional de música en vivo.",
    },
    challenge: {
      en: "Dakeisa needed a place to showcase her music and get booked for weddings, corporate events, restaurants and private celebrations.",
      es: "Dakeisa necesitaba un lugar para mostrar su música y recibir contrataciones para bodas, eventos corporativos, restaurantes y celebraciones privadas.",
    },
    solution: {
      en: "An elegant landing page with demos by event type, services, a photo gallery and direct booking through WhatsApp.",
      es: "Una landing elegante con demos por tipo de evento, servicios, galería de fotos y contratación directa por WhatsApp.",
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    url: "https://dakeisa.github.io/",
    repo: "https://github.com/otredev/Dakeisa",
  },
  {
    id: "vymg",
    title: "VYMG",
    kind: "client",
    category: "client",
    image: "img/projects/vymg.jpg",
    layout: "site",
    colors: ["#22d3ee", "#f472b6"],
    featured: false,
    type: { en: "Website · Events", es: "Sitio web · Eventos" },
    summary: {
      en: "Website for a kids' party and event rentals business.",
      es: "Sitio web para un negocio de fiestas y alquiler para eventos infantiles.",
    },
    challenge: {
      en: "A family business renting inflatables, trampolines, a 360° photo booth, LED robots and more across Zulia needed to show its catalog and receive bookings online.",
      es: "Un negocio familiar que alquila inflables, trampolines, plataforma de fotos 360°, robots LED y más en todo el Zulia necesitaba mostrar su catálogo y recibir reservas en línea.",
    },
    solution: {
      en: "A vibrant landing page with a video hero, service catalog, gallery, testimonials and one‑tap booking through WhatsApp.",
      es: "Una landing vibrante con video de portada, catálogo de servicios, galería, testimonios y reservas con un toque por WhatsApp.",
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    url: "https://vymg.github.io/",
    repo: "https://github.com/otredev/Vymg",
  },
  {
    id: "dozen",
    title: "D Ozen",
    kind: "client",
    category: "client",
    image: "img/projects/dozen.jpg",
    layout: "site",
    colors: ["#22c55e", "#8b7bff"],
    featured: true,
    type: { en: "Website · Finance", es: "Sitio web · Finanzas" },
    summary: {
      en: "Bilingual website for a credit‑repair and financial intelligence firm.",
      es: "Sitio bilingüe para una firma de reparación de crédito e inteligencia financiera.",
    },
    challenge: {
      en: "D Ozen combines AI‑assisted analysis, legal strategy and direct access to capital, and needed a site that builds trust and turns visitors into consultations.",
      es: "D Ozen combina análisis asistido por IA, estrategia jurídica y acceso directo a capital, y necesitaba un sitio que generara confianza y convirtiera visitas en consultas.",
    },
    solution: {
      en: "A premium bilingual (EN/ES) site with animated credit‑score gauges, the founders' story, results, services, process and dedicated consultation pages for each advisor.",
      es: "Un sitio premium bilingüe (ES/EN) con indicadores de puntaje de crédito animados, la historia de los fundadores, resultados, servicios, proceso y páginas de consulta para cada asesor.",
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "i18n", "GitHub Actions"],
    url: "https://0trebeh.github.io/DOZEN/",
    repo: "https://github.com/otredev/DOZEN",
  },
  {
    id: "leads-scraping",
    title: "Leads Scraping",
    kind: "personal",
    category: "app",
    layout: "crm",
    colors: ["#34d399", "#8b7bff"],
    featured: true,
    type: { en: "Web app · CRM", es: "App web · CRM" },
    summary: {
      en: "Self‑hosted CRM that finds businesses on Google Maps, turns them into clients and gives each one a private portal with their project's progress.",
      es: "CRM autoalojado que encuentra negocios en Google Maps, los convierte en clientes y le da a cada uno un portal privado con el avance de su proyecto.",
    },
    challenge: {
      en: "Finding clients, following up and keeping them informed usually means juggling a scraper, a spreadsheet, WhatsApp, an invoicing tool and endless status emails.",
      es: "Conseguir clientes, darles seguimiento y mantenerlos informados suele obligar a usar a la vez un scraper, una hoja de cálculo, WhatsApp, una herramienta de facturación y un sinfín de correos de avance.",
    },
    solution: {
      en: "A modular Next.js app that covers the whole cycle: Google Maps searches with live progress (open‑source gosom scraper), a CRM with table, Kanban and map views, WhatsApp and email templates, follow‑ups with push reminders, contact enrichment from each business's website, projects with budget, payments and hours, proposals, contracts and invoices from templates, and profitability by channel, sector or city. Each client gets a private portal on Cloudflare Workers + D1 to accept terms, follow progress and send messages. Multi‑account with isolated data, an installable PWA and an MCP server to run the CRM by talking to Claude.",
      es: "Una app modular en Next.js que cubre todo el ciclo: búsquedas en Google Maps con progreso en vivo (scraper open source gosom), CRM con vista de tabla, tablero Kanban y mapa, plantillas de WhatsApp y email, seguimientos con avisos push, enriquecimiento de contactos desde la web de cada negocio, proyectos con presupuesto, pagos y horas, propuestas, contratos y facturas desde plantillas, y rentabilidad por canal, sector o ciudad. Cada cliente tiene un portal privado en Cloudflare Workers + D1 para aceptar condiciones, ver el avance y enviar mensajes. Multicuenta con datos aislados, PWA instalable y servidor MCP para manejar el CRM hablando con Claude.",
    },
    technologies: ["Next.js 16", "TypeScript", "Tailwind CSS", "MongoDB", "Cloudflare Workers", "D1", "Docker", "MCP", "PWA"],
    repo: "https://github.com/otredev/Leads-Scraping",
  },
  {
    id: "nexo",
    title: "Nexo Commerce",
    kind: "personal",
    category: "app",
    image: "img/projects/nexo.jpg",
    layout: "crm",
    colors: ["#3f8a63", "#8b7bff"],
    featured: true,
    type: { en: "SaaS · POS & online store", es: "SaaS · Punto de venta y tienda en línea" },
    summary: {
      en: "Point of sale, inventory and online store for small and medium businesses in one panel, running entirely on Cloudflare.",
      es: "Punto de venta, inventario y tienda en línea para pequeños y medianos negocios en un solo panel, corriendo completo en Cloudflare.",
    },
    challenge: {
      en: "Small shops sell at the counter and online with separate systems, so stock drifts apart, the last unit gets sold twice and reports never add up. Most tools that solve it are expensive, in English or need servers to maintain.",
      es: "Las tiendas pequeñas venden en mostrador y en internet con sistemas separados, así que las existencias no cuadran, la última pieza se vende dos veces y los reportes nunca coinciden. Casi todas las herramientas que lo resuelven son caras, están en inglés o necesitan servidores que mantener.",
    },
    solution: {
      en: "A multi‑tenant SaaS in Spanish where catalog and stock are one: products with variants, stock per location, Kardex, blind counts and transfers; a keyboard‑and‑scanner POS with mixed payments, cash closing, returns and a customer display; purchase orders and reorder suggestions; and an online store with real stock, Stripe payments, order tracking, themes, custom domains, SEO, sitemaps and llms.txt. It adds custom roles, audit log, push notifications, cookie‑free store analytics, subscription plans with Stripe, a separate admin panel for the platform team, a REST API, signed webhooks and an MCP server so Claude can run the business. One shared pricing engine runs in the POS, the store and the server, and every change is written atomically with its audit, covered by 154 unit tests and 935 end‑to‑end checks.",
      es: "Un SaaS multiempresa en español donde el catálogo y las existencias son uno solo: productos con variantes, existencias por ubicación, Kardex, conteos a ciegas y traspasos; caja para teclado y escáner con pagos mixtos, cierre de caja, devoluciones y pantalla para el cliente; órdenes de compra y sugerencias de reorden; y tienda en línea con existencias reales, pagos con Stripe, seguimiento de pedidos, temas, dominios propios, SEO, sitemaps y llms.txt. Suma roles personalizados, auditoría, notificaciones push, estadísticas de la tienda sin cookies, planes con suscripción en Stripe, un panel de administración aparte para el equipo de la plataforma, API REST, webhooks firmados y servidor MCP para que Claude opere el negocio. Un solo motor de precios corre en la caja, la tienda y el servidor, y cada cambio se guarda de forma atómica junto con su auditoría, con 154 pruebas unitarias y 935 comprobaciones de punta a punta.",
    },
    technologies: ["TypeScript", "React 19", "Vite", "Hono", "Drizzle ORM", "Cloudflare Workers", "D1", "R2", "Durable Objects", "Stripe", "MCP", "Vitest", "Playwright"],
    repo: "https://github.com/otredev/nexo-commerce",
  },
  {
    id: "chatnote",
    title: "ChatNote",
    kind: "personal",
    category: "app",
    layout: "chat",
    colors: ["#25d366", "#8b7bff"],
    featured: true,
    type: { en: "PWA · Notes & tasks", es: "PWA · Notas y tareas" },
    summary: {
      en: "Notes and to‑do app shaped like a chat, inspired by WhatsApp, with shared chats, push reminders and AI that transcribes voice notes and reads photos.",
      es: "App de notas y tareas con forma de chat, inspirada en WhatsApp, con chats compartidos, recordatorios push e IA que transcribe notas de voz y lee fotos.",
    },
    challenge: {
      en: "Notes, to‑dos and reminders end up scattered across messaging apps, notebooks and tools nobody opens, and sharing a list with family or a team means learning yet another app.",
      es: "Las notas, tareas y recordatorios acaban repartidos entre apps de mensajería, libretas y herramientas que nadie abre, y compartir una lista con la familia o un equipo obliga a aprender otra app más.",
    },
    solution: {
      en: "An offline‑first PWA where every page is a chat: free messages, notes or task lists with due dates, recurring tasks, checklists and polls. It runs on Cloudflare Workers with MongoDB Atlas and R2 for attachments, syncs in real time over WebSockets (Durable Objects) and sends push reminders and a daily summary. Accounts with invitations, shared chats with admins and @mentions; Workers AI transcribes voice notes (Whisper) and extracts text from photos (Llama 3.2 Vision). It also turns emails into notes, makes daily backups, keeps cloud storage inside the free tier, ships as an Android app (TWA) and includes an MCP server so Claude can read and organize notes.",
      es: "Una PWA que funciona sin conexión donde cada página es un chat: mensajes libres, notas o listas de tareas con fecha límite, tareas recurrentes, casillas y encuestas. Corre en Cloudflare Workers con MongoDB Atlas y R2 para los adjuntos, sincroniza en tiempo real por WebSocket (Durable Objects) y envía recordatorios push y un resumen diario. Cuentas con invitación, chats compartidos con administradores y @menciones; Workers AI transcribe notas de voz (Whisper) y extrae texto de fotos (Llama 3.2 Vision). También convierte correos en notas, hace copias de seguridad diarias, mantiene el almacenamiento dentro del plan gratis, se instala como app de Android (TWA) e incluye un servidor MCP para que Claude lea y organice las notas.",
    },
    technologies: ["JavaScript", "PWA", "Cloudflare Workers", "Durable Objects", "MongoDB Atlas", "R2", "Workers AI", "Web Push", "MCP"],
    repo: "https://github.com/otredev/notes",
  },
  {
    id: "otrelink",
    title: "Otrelink",
    kind: "personal",
    category: "app",
    image: "img/projects/otrelink.jpg",
    layout: "links",
    colors: ["#9333ea", "#ec4899"],
    featured: true,
    type: { en: "SaaS · Full‑stack", es: "SaaS · Full‑stack" },
    summary: {
      en: "Modular, self‑hosted Linktree alternative: a live‑preview editor, 14 block types, 12 themes and built‑in analytics.",
      es: "Alternativa a Linktree modular y autoalojada: editor con vista previa en vivo, 14 tipos de bloque, 12 temas y analíticas.",
    },
    challenge: {
      en: "Creators and businesses need one page for everything they share, with full control over the design and real insight into what people click — without being locked into a closed platform.",
      es: "Creadores y negocios necesitan una sola página para todo lo que comparten, con control total del diseño y datos reales de lo que la gente toca, sin quedar atados a una plataforma cerrada.",
    },
    solution: {
      en: "A monorepo with a shared rendering core, so the editor preview is exactly what visitors see. Next.js powers the API and an installable PWA dashboard (drag‑and‑drop blocks, scheduling, undo/redo, multiple pages); the public page is lightweight vanilla JS. Includes 7 wallpaper types, 8 button styles, 21 fonts, 39 social networks, SEO, QR codes, JSON import/export and analytics with clicks, CTR, referrers and devices. Every block, theme or font is a plug‑in module.",
      es: "Un monorepo con un núcleo de renderizado compartido, así lo que ves en el editor es exactamente lo que ven los visitantes. Next.js impulsa la API y un dashboard instalable como PWA (bloques que se arrastran, programación, deshacer/rehacer, varias páginas); la página pública es JavaScript vanilla ligero. Incluye 7 tipos de fondo, 8 estilos de botón, 21 fuentes, 39 redes sociales, SEO, códigos QR, importar/exportar en JSON y analíticas con clics, CTR, referrers y dispositivos. Cada bloque, tema o fuente es un módulo que se agrega o quita.",
    },
    technologies: ["Next.js", "React", "Vanilla JS", "Vite", "MongoDB", "Tailwind CSS", "PWA", "Render"],
    url: "https://otrelink.onrender.com",
    repo: "https://github.com/otredev/otrelink",
  },
  {
    id: "forex-chart",
    title: "Forex Chart",
    kind: "personal",
    category: "app",
    layout: "chart",
    colors: ["#34d399", "#22d3ee"],
    featured: true,
    type: { en: "Web app · Trading", es: "App web · Trading" },
    summary: {
      en: "Real‑time forex charting platform with indicators and automatic pattern detection.",
      es: "Plataforma de gráficos de forex en tiempo real con indicadores y detección automática de patrones.",
    },
    challenge: {
      en: "I wanted a trading chart built around my own analysis: live prices, my favorite indicators, and chart patterns spotted automatically instead of by eye.",
      es: "Quería un gráfico de trading hecho a la medida de mi análisis: precios en vivo, mis indicadores favoritos y patrones detectados automáticamente en lugar de a ojo.",
    },
    solution: {
      en: "A charting app with a live Socket.IO price feed, multiple timeframes, indicators (SMA, EMA, MACD, RSI, VWAP, volume), drawing tools, a news calendar and detection of candlestick and chart patterns such as head & shoulders, double tops and triangles.",
      es: "Una app de gráficos con precios en vivo vía Socket.IO, múltiples temporalidades, indicadores (SMA, EMA, MACD, RSI, VWAP, volumen), herramientas de dibujo, calendario de noticias y detección de patrones de velas y chartistas como hombro‑cabeza‑hombro, dobles techos y triángulos.",
    },
    technologies: ["React 19", "TypeScript", "Vite", "Lightweight Charts", "Socket.IO"],
  },
  {
    id: "uniquenumber",
    title: "UniqueNumber",
    kind: "personal",
    category: "app",
    layout: "sudoku",
    colors: ["#fbbf24", "#8b7bff"],
    featured: true,
    type: { en: "Web app · Publishing", es: "App web · Publicación" },
    summary: {
      en: "Puzzle Book Studio: a web editor to create, lay out and export sudoku books ready for Amazon KDP.",
      es: "Puzzle Book Studio: editor web para crear, maquetar y exportar libros de sudoku listos para Amazon KDP.",
    },
    challenge: {
      en: "Publishing a puzzle book means generating hundreds of valid puzzles, grading their difficulty, designing every page and meeting Amazon KDP's strict print specs — work usually spread across several tools.",
      es: "Publicar un libro de puzzles implica generar cientos de sudokus válidos, calificar su dificultad, diseñar cada página y cumplir las estrictas especificaciones de impresión de Amazon KDP, un trabajo que suele repartirse entre varias herramientas.",
    },
    solution: {
      en: "An all‑in‑one studio: a visual page editor, bulk generation of 4×4, 9×9 and 16×16 sudokus in a Web Worker with real difficulty grading (X‑Wing, Swordfish…), automatic solution pages, covers with ISBN barcode, a mascot and story system, a KDP preflight with auto‑fixes, and export to print‑ready PDF and EPUB 3.",
      es: "Un estudio todo en uno: editor visual de páginas, generación masiva de sudokus 4×4, 9×9 y 16×16 en un Web Worker con calificación real de dificultad (X‑Wing, Swordfish…), páginas de soluciones automáticas, portadas con código de barras ISBN, sistema de mascotas e historia, preflight de KDP con correcciones automáticas y exportación a PDF listo para imprenta y EPUB 3.",
    },
    technologies: ["React 19", "TypeScript", "Konva", "pdf-lib", "Zustand", "IndexedDB", "Web Workers", "Playwright"],
  },
  {
    id: "atomic-url",
    title: "Atomic URL",
    kind: "personal",
    category: "app",
    layout: "shortener",
    colors: ["#8b7bff", "#22d3ee"],
    featured: false,
    type: { en: "Web app · Link shortener", es: "App web · Acortador de enlaces" },
    summary: {
      en: "Serverless link shortener: short URLs with zero backend and zero cost.",
      es: "Acortador de enlaces sin servidor: URLs cortas sin backend y sin costo.",
    },
    challenge: {
      en: "Share short links without paying for a server or depending on a third‑party service.",
      es: "Compartir enlaces cortos sin pagar un servidor ni depender de un servicio de terceros.",
    },
    solution: {
      en: "Short keys are stored in Firebase Realtime Database; a tiny page hosted on GitHub Pages resolves them and redirects instantly.",
      es: "Las claves cortas se guardan en Firebase Realtime Database; una página mínima en GitHub Pages las resuelve y redirige al instante.",
    },
    technologies: ["JavaScript", "Firebase", "GitHub Pages"],
    url: "https://atomic-url.github.io/x/",
    repo: "https://github.com/atomic-url/x",
  },
  {
    id: "aguitaviva",
    title: "Aguita Viva",
    kind: "demo",
    category: "demo",
    layout: "site",
    colors: ["#38bdf8", "#22d3ee"],
    featured: false,
    type: { en: "Website · Water delivery", es: "Sitio web · Venta de agua" },
    summary: {
      en: "Demo website for a local water business.",
      es: "Sitio demo para un negocio local de agua.",
    },
    challenge: {
      en: "A local business needed an online presence to show its products and make ordering easy.",
      es: "Un negocio local necesitaba presencia en línea para mostrar sus productos y facilitar los pedidos.",
    },
    solution: {
      en: "A clean, mobile‑first demo site with products, service areas and direct contact through WhatsApp.",
      es: "Un sitio demo limpio y pensado para móvil con productos, zonas de servicio y contacto directo por WhatsApp.",
    },
    technologies: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "foodtruck",
    title: "Food Truck",
    kind: "demo",
    category: "demo",
    image: "img/projects/foodtruck.jpg",
    layout: "site",
    colors: ["#facc15", "#fb923c"],
    featured: false,
    type: { en: "Website · Food truck", es: "Sitio web · Food truck" },
    summary: {
      en: "Demo site for a Venezuelan food truck: links, landing page and digital menu.",
      es: "Sitio demo para un food truck venezolano: enlaces, landing y menú digital.",
    },
    challenge: {
      en: "Food trucks move around: customers need to know where they are, when they're open and what's on the menu.",
      es: "Los food trucks se mueven: los clientes necesitan saber dónde están, cuándo abren y qué hay en el menú.",
    },
    solution: {
      en: "A link‑in‑bio page (Uber Eats, DoorDash, reviews), a landing page with locations, hours, gallery and FAQ, and a digital menu.",
      es: "Una página de enlaces (Uber Eats, DoorDash, reseñas), una landing con ubicaciones, horarios, galería y FAQ, y un menú digital.",
    },
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repo: "https://github.com/otredev/FoodTruck_Demo",
  },
  {
    id: "blackboard",
    title: "Blackboard",
    kind: "personal",
    category: "other",
    image: "https://images.steamusercontent.com/ugc/17038353526919109330/874125497B4A873FBF799E2BF39AE19CFD6F376F/",
    layout: "board",
    colors: ["#34d399", "#fbbf24"],
    featured: false,
    type: { en: "Wallpaper Engine · Steam", es: "Wallpaper Engine · Steam" },
    summary: {
      en: "Interactive blackboard wallpaper for Wallpaper Engine, published on Steam.",
      es: "Fondo de pantalla interactivo tipo pizarra para Wallpaper Engine, publicado en Steam.",
    },
    challenge: {
      en: "Turn the desktop into a useful, living space instead of a static image.",
      es: "Convertir el escritorio en un espacio útil y vivo en lugar de una imagen estática.",
    },
    solution: {
      en: "A web‑based wallpaper to write, draw in color and add images right on the desktop, with tools to select and delete elements. Published on the Steam Workshop.",
      es: "Un fondo web para escribir, dibujar a color y agregar imágenes directamente en el escritorio, con herramientas para seleccionar y borrar elementos. Publicado en Steam Workshop.",
    },
    technologies: ["HTML5 Canvas", "JavaScript", "Wallpaper Engine"],
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3552720352",
  },
  {
    id: "jump",
    title: "Jump",
    kind: "personal",
    category: "other",
    layout: "game",
    colors: ["#8b7bff", "#34d399"],
    featured: false,
    type: { en: "Video game · Godot", es: "Videojuego · Godot" },
    summary: {
      en: "Infinite vertical platformer made with Godot 4, inspired by Doodle Jump.",
      es: "Juego de plataformas vertical infinito hecho con Godot 4, inspirado en Doodle Jump.",
    },
    challenge: {
      en: "Build a Doodle Jump‑style game from scratch and extend it with combat mechanics.",
      es: "Crear desde cero un juego al estilo Doodle Jump y ampliarlo con mecánicas de combate.",
    },
    solution: {
      en: "Auto‑bounce, screen wrap, infinite procedural platforms (moving, fragile and spring), progressive difficulty and a saved high score — with all graphics drawn in code. Combat is the next phase.",
      es: "Rebote automático, paso de un lado a otro de la pantalla, plataformas infinitas (móviles, frágiles y con muelle), dificultad progresiva y récord guardado, con todos los gráficos dibujados por código. El combate es la siguiente fase.",
    },
    technologies: ["Godot 4", "GDScript"],
    repo: "https://github.com/otredev/Jump",
  }
]
/*/projects*/

/* ---------------------------------------------------------
   3. Idioma
   --------------------------------------------------------- */
const LANG_KEY = "otredev-lang"
let lang = CONFIG.defaultLang

/* Cada idioma tiene su propia página (/ en inglés, /es/ en español).
   <html lang> dice el idioma de la página y data-alt-en / data-alt-es
   apuntan a la versión en el otro idioma. data-base es la ruta a la raíz. */
const ROOT_EL = typeof document !== "undefined" ? document.documentElement : { lang: "", dataset: {} }
const PAGE_LANG = ROOT_EL.lang || CONFIG.defaultLang
let ASSET_BASE = ROOT_EL.dataset.base || ""

function altHref(l) {
  return ROOT_EL.dataset["alt" + l.charAt(0).toUpperCase() + l.slice(1)]
}

function asset(src) {
  return /^(https?:)?\/\//.test(src) ? src : ASSET_BASE + src
}

function loadLang() {
  let saved = null
  try {
    saved = localStorage.getItem(LANG_KEY)
  } catch (e) {}
  // Si el visitante eligió otro idioma antes, lo llevamos a esa versión
  if (saved && saved !== PAGE_LANG && I18N[saved] && altHref(saved)) {
    location.replace(altHref(saved) + location.search + location.hash)
  }
  return I18N[PAGE_LANG] ? PAGE_LANG : CONFIG.defaultLang
}

function switchLang(next) {
  const alt = altHref(next)
  if (alt && next !== lang) {
    try {
      localStorage.setItem(LANG_KEY, next)
    } catch (e) {}
    location.href = alt + location.hash
  } else applyLang(next)
}

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key
}

function tx(obj) {
  return typeof obj === "string" ? obj : obj[lang] || obj.en
}

function applyLang(next) {
  lang = I18N[next] ? next : "en"
  document.documentElement.lang = lang

  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)))
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)))
  $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)))
  $$("[data-i18n-content]").forEach((el) => (el.content = t(el.dataset.i18nContent)))
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)))
  $$("[data-i18n-alt]").forEach((el) => (el.alt = t(el.dataset.i18nAlt)))

  $$(".lang__btn").forEach((b) => {
    const on = b.dataset.lang === lang
    b.classList.toggle("is-active", on)
    b.setAttribute("aria-pressed", on)
  })
  const toggle = $("#navToggle")
  if (toggle) toggle.setAttribute("aria-label", t($("#nav").classList.contains("is-open") ? "nav.close" : "nav.open"))

  renderProjects()
  const modal = $("#projectModal")
  if (modal && !modal.hidden && modal.dataset.id) fillModal(modal.dataset.id)
  if (typeof ask !== "undefined" && ask.open) renderAsk(false)
}

/* ---------------------------------------------------------
   4. Utilidades
   --------------------------------------------------------- */
function $(sel, ctx = document) {
  return ctx.querySelector(sel)
}
function $$(sel, ctx = document) {
  return [...ctx.querySelectorAll(sel)]
}

const ARROW = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
const EXT = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'

/* Miniaturas generadas con CSS (se usan si no hay imagen o si falla) */
function mockup(p) {
  const style = `--c1:${p.colors[0]};--c2:${p.colors[1]}`
  const bar = '<div class="mock__bar"><i></i><i></i><i></i></div>'
  const candles = [
    [30, 55, 1], [40, 60, 0], [35, 50, 1], [45, 70, 1], [55, 72, 0], [50, 65, 1], [60, 80, 1],
    [58, 70, 0], [62, 78, 1], [70, 88, 1], [66, 80, 0], [74, 92, 1],
  ]
    .map(([lo, hi, up]) => `<i class="${up ? "up" : "dn"}" style="--lo:${lo}%;--hi:${hi}%"></i>`)
    .join("")
  const layouts = {
    chart: `${bar}<div class="mock__chart"><div class="m-candles">${candles}</div><div class="m-ma"></div><div class="m-axis"><i></i><i></i><i></i><i></i></div></div>`,
    site: `${bar}<div class="mock__site"><div class="m-nav"><i></i><i></i><i></i></div><div class="m-hero"><div><b></b><em></em><em class="short"></em><span class="m-btn"></span></div><i class="m-img"></i></div></div>`,
    sudoku: `<div class="mock__book"><div class="m-page"><b></b><div class="m-grid">${[..."530070000600195000098000060800060003400803001700020006060000280000419005000080079"].map((d) => `<i>${d === "0" ? "" : d}</i>`).join("")}</div><em></em></div><div class="m-page m-page--r"><span class="m-sudi"></span><div class="m-bubble"></div><div class="m-mini">${"<i></i>".repeat(4)}</div></div></div>`,
    number: `${bar}<div class="mock__number"><strong>#48213</strong><span class="m-btn"></span><div class="m-chips"><i></i><i></i><i></i><i></i></div></div>`,
    shortener: `${bar}<div class="mock__short"><div class="m-input"><em></em><span class="m-btn"></span></div><div class="m-result"><span>atomic-url.github.io/x/?search=</span><b>otre</b></div></div>`,
    board: `<div class="mock__board"><svg viewBox="0 0 200 110" aria-hidden="true"><path d="M20 30c20-14 40 14 60 0s40-14 60 0" /><path d="M24 70h60M24 82h40" /><circle cx="150" cy="72" r="18"/><path d="M120 40l12 12 22-24"/></svg><div class="m-tools"><i></i><i></i><i></i><i></i></div></div>`,
    game: `<div class="mock__game"><i class="p" style="--x:18%;--y:82%"></i><i class="p mv" style="--x:55%;--y:64%"></i><i class="p" style="--x:30%;--y:46%"></i><i class="p br" style="--x:62%;--y:28%"></i><i class="p" style="--x:22%;--y:12%"></i><span class="hero-dot"></span><b>1280</b></div>`,
    crm: `${bar}<div class="mock__dash mock__crm"><i class="m-side"></i><div class="m-main"><div class="m-kanban">${[[1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 2]].map((col) => `<div><span class="m-col"></span>${col.map((c) => `<i class="m-card${c === 1 ? " hot" : c === 2 ? " won" : ""}"></i>`).join("")}</div>`).join("")}</div></div></div>`,
    chat: `<div class="mock__chat"><div class="m-win"><span class="m-head"></span><i class="m-msg"></i><i class="m-msg out"></i><i class="m-msg task"></i><i class="m-msg task done"></i><i class="m-msg out short"></i><span class="m-type"></span></div></div>`,
    links: `<div class="mock__links"><div class="m-phone"><i class="m-avatar"></i><b></b><span></span><span></span><span></span><span></span></div></div>`,
  }
  return `<div class="mock" style="${style}" aria-hidden="true">${layouts[p.layout] || layouts.site}</div>`
}

/** Texto de un proyecto listo para el HTML. */
const hx = (v) => escapeHtml(tx(v))

function thumb(p) {
  const img = p.image
    ? `<img src="${escapeHtml(asset(p.image))}" alt="${escapeHtml(p.title)} · ${hx(p.type)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`
    : ""
  return `${mockup(p)}${img}`
}

function projectCard(p) {
  return `
    <article class="project reveal" data-category="${p.category}">
      <button class="project__open" data-project="${p.id}" aria-label="${escapeHtml(p.title)}">
        <div class="project__thumb">
          ${thumb(p)}
          <span class="project__badge project__badge--${p.kind}">${t("proj." + p.kind)}</span>
        </div>
        <div class="project__body">
          <span class="project__type">${hx(p.type)}</span>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${hx(p.summary)}</p>
          <span class="project__more">${t("proj.more")} ${ARROW}</span>
        </div>
      </button>
    </article>`
}

/* Tarjeta tipo "paper" (solo texto) para la página de inicio */
function paperCard(p) {
  return `
    <article class="paper reveal">
      <button class="paper__open" data-project="${p.id}" aria-label="${escapeHtml(p.title)}">
        <span class="paper__meta">
          <span class="paper__kind paper__kind--${p.kind}">${t("proj." + p.kind)}</span>
          <span>${hx(p.type)}</span>
        </span>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${hx(p.summary)}</p>
        <span class="paper__more">${t("proj.more")} ${ARROW}</span>
      </button>
    </article>`
}

/* Tarjeta de la galería circular (inicio) */
function galleryCard(p) {
  // Lista accesible de la galería-túnel: al enfocarla con el teclado, el túnel muestra ese proyecto
  return `
    <li class="pg__item">
      <button type="button" data-project="${p.id}" data-pass="${p.id}">
        <h3>${escapeHtml(p.title)}</h3>
        <span>${t("proj." + p.kind)} · ${hx(p.type)}</span>
        <p>${hx(p.summary)}</p>
      </button>
    </li>`
}

/* ---------------------------------------------------------
   5. Render de proyectos y filtros
   --------------------------------------------------------- */
let currentFilter = "all"

function renderProjects() {
  const featured = $("#featuredProjects")
  if (featured) {
    // Primero los destacados, luego el resto: así la galería abre con lo mejor
    const ordered = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)]
    featured.innerHTML = ordered.map(galleryCard).join("")
    buildPassage()
  }
  const grid = $("#projectsGrid")
  if (grid) {
    grid.innerHTML = PROJECTS.map(projectCard).join("")
    applyFilter()
    observeReveal(grid)
  }
  $$("[data-count]").forEach((el) => {
    const c = el.dataset.count
    el.textContent = c === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length
  })
}

function applyFilter() {
  $$("#projectsGrid .project").forEach((card) => {
    card.hidden = !(currentFilter === "all" || card.dataset.category === currentFilter)
  })
}

function setupFilters() {
  const buttons = $$(".filter")
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter
      buttons.forEach((b) => {
        b.classList.toggle("is-active", b === btn)
        b.setAttribute("aria-pressed", b === btn)
      })
      applyFilter()
    })
  })
}

/* Portafolio del dashboard: si ya publicaste alguno, sustituye a los de este archivo. */
const text2 = (v) => ({ en: String((v && v.en) || ""), es: String((v && v.es) || (v && v.en) || "") })
const webUrl = (v) => (/^https?:\/\//i.test(v || "") ? String(v) : "")
const hexColor = (v, or) => (/^#[0-9a-f]{6}$/i.test(v || "") ? v : or)

function cleanProject(p) {
  const colors = Array.isArray(p.colors) ? p.colors : []
  return {
    id: p.id,
    title: String(p.title || ""),
    kind: ["client", "personal", "demo"].includes(p.kind) ? p.kind : "personal",
    category: ["client", "app", "demo", "other"].includes(p.category) ? p.category : "other",
    image: p.image ? String(p.image) : "",
    layout: String(p.layout || "site"),
    colors: [hexColor(colors[0], "#8b7bff"), hexColor(colors[1], "#22d3ee")],
    featured: Boolean(p.featured),
    type: text2(p.type),
    summary: text2(p.summary),
    challenge: text2(p.challenge),
    solution: text2(p.solution),
    technologies: (Array.isArray(p.technologies) ? p.technologies : []).map(String),
    url: webUrl(p.url),
    repo: webUrl(p.repo),
  }
}

function setupPortfolio() {
  if (!CONFIG.portalUrl || !($("#projectsGrid") || $("#featuredProjects"))) return
  fetch(`${CONFIG.portalUrl.replace(/\/+$/, "")}/w/portfolio`)
    .then((res) => (res.ok ? res.json() : {}))
    .then(({ projects }) => {
      if (!Array.isArray(projects)) return // aún no se ha publicado desde el dashboard
      const next = projects.filter((p) => p && /^[a-z0-9][a-z0-9-]*$/.test(p.id)).map(cleanProject)
      const same = JSON.stringify(next) === JSON.stringify(PROJECTS.map(cleanProject))
      if (!same) {
        PROJECTS = next
        renderProjects()
        const section = $("#proyectos")
        if (section) section.hidden = !next.length
        if (publishedReviews.length) showReviews(publishedReviews) // sus enlaces a proyectos
      }
      const modal = $("#projectModal")
      if (!modal || same) return
      // La ficha abierta se pone al día, o se cierra si el proyecto ya no está.
      if (!modal.hidden) PROJECTS.some((p) => p.id === modal.dataset.id) ? fillModal(modal.dataset.id) : closeProject()
      else if (location.hash) openProject(decodeURIComponent(location.hash.slice(1)))
    })
    .catch(() => {})
}

/* ---------------------------------------------------------
   6. Modal de proyecto (en inicio lleva al portafolio)
   --------------------------------------------------------- */
let lastFocus = null

function fillModal(id) {
  const p = PROJECTS.find((x) => x.id === id)
  if (!p) return
  $("#modalBody").innerHTML = `
    <div class="modal__thumb">${thumb(p)}</div>
    <div class="modal__content">
      <span class="project__type">${hx(p.type)} · ${t("proj." + p.kind)}</span>
      <h2 id="modalTitle">${escapeHtml(p.title)}</h2>
      <div class="modal__cols">
        ${tx(p.challenge) ? `<div><h4>${t("modal.challenge")}</h4><p>${hx(p.challenge)}</p></div>` : ""}
        ${tx(p.solution) ? `<div><h4>${t("modal.solution")}</h4><p>${hx(p.solution)}</p></div>` : ""}
      </div>
      ${p.technologies.length ? `<h4>${t("modal.tech")}</h4>
      <div class="tags">${p.technologies.map((x) => `<span>${escapeHtml(x)}</span>`).join("")}</div>` : ""}
      ${projectReviews(id)}
      <div class="modal__actions">
        ${p.url ? `<a href="${escapeHtml(p.url)}" class="btn btn--ghost" target="_blank" rel="noopener">${t("modal.live")} ${EXT}</a>` : ""}
        ${p.repo ? `<a href="${escapeHtml(p.repo)}" class="btn btn--ghost" target="_blank" rel="noopener">${t("modal.code")} ${EXT}</a>` : ""}
        <button type="button" class="btn btn--primary" data-ask>${t("modal.want")} ${ARROW}</button>
      </div>
    </div>`
}

function openProject(id) {
  const modal = $("#projectModal")
  if (!PROJECTS.some((p) => p.id === id)) return
  if (!modal) {
    window.location.href = `portfolio.html#${id}`
    return
  }
  lastFocus = document.activeElement
  modal.dataset.id = id
  fillModal(id)
  modal.hidden = false
  requestAnimationFrame(() => modal.classList.add("is-open"))
  document.body.style.overflow = "hidden"
  $(".modal__close", modal).focus()
}

function closeProject() {
  const modal = $("#projectModal")
  if (!modal || modal.hidden) return
  modal.classList.remove("is-open")
  document.body.style.overflow = ""
  setTimeout(() => (modal.hidden = true), 250)
  if (lastFocus) lastFocus.focus()
}

function setupModal() {
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-project]")
    if (open) openProject(open.dataset.project)
    if (e.target.closest("[data-close]")) closeProject()
  })
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProject()
  })
  const hash = decodeURIComponent(location.hash.slice(1))
  if (hash && $("#projectModal")) openProject(hash)
}

/* ---------------------------------------------------------
   7. Contacto: enlaces y formulario → WhatsApp
   --------------------------------------------------------- */
function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`
}

function setupContactLinks() {
  const hrefs = {
    whatsapp: CONFIG.whatsapp ? waLink() : "",
    email: CONFIG.email ? `mailto:${CONFIG.email}` : "",
    linkedin: CONFIG.linkedin,
    github: CONFIG.github,
  }
  $$("[data-contact]").forEach((a) => {
    const href = hrefs[a.dataset.contact]
    if (href) a.href = href
    else a.hidden = true
  })
}

/* ---------------------------------------------------------
   7a. Referidos: ?ref=CODIGO
   Guarda el código 30 días desde el clic (plazo del programa; gana el último
   enlace en el que se hizo clic), avisa al portal de
   la visita (una vez al día por código) y lo quita de la dirección.
   --------------------------------------------------------- */
const REF_KEY = "otredev.ref"
const REF_DAYS = 30 // el cliente debe escribir dentro de los 30 días siguientes al clic

function portalPost(path, data) {
  if (!CONFIG.portalUrl) return Promise.reject(new Error("no portal"))
  // text/plain: petición simple, sin la consulta previa de CORS.
  // Si el portal no responde en unos segundos, se da por caído (y se usa WhatsApp).
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null
  return fetch(CONFIG.portalUrl.replace(/\/+$/, "") + path, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: JSON.stringify(data),
    keepalive: true,
    ...(ctrl ? { signal: ctrl.signal } : {}),
  }).finally(() => timer && clearTimeout(timer)).then((res) => res.json().catch(() => ({})).then((body) => {
    if (!res.ok) throw Object.assign(new Error(body.error || "error"), { status: res.status })
    return body
  }))
}

function currentRef() {
  try {
    const saved = JSON.parse(localStorage.getItem(REF_KEY) || "null")
    if (saved && saved.code && Date.now() - saved.at < REF_DAYS * 864e5) return saved.code
  } catch {}
  return ""
}

const REF_RE = /^[A-Z0-9]{4,16}$/

/** Guarda el código (y reinicia el plazo de 30 días). */
function saveRef(code) {
  try {
    localStorage.setItem(REF_KEY, JSON.stringify({ code, at: Date.now() }))
  } catch {}
}

/**
 * Si se llegó con ?ref=CODIGO: lo quita de la dirección y pregunta al portal si existe
 * (de paso cuenta la visita; el portal la cuenta una vez por persona y día). Solo si el
 * portal lo confirma se guarda y se devuelve, para abrir el contacto con el código puesto.
 * Un código que el portal dice que no existe no se guarda. Si no se puede comprobar
 * (portal caído o sin conexión), se guarda igual para no perder al referido.
 */
function setupReferral() {
  const url = new URL(location.href)
  const raw = (url.searchParams.get("ref") || "").trim().toUpperCase()
  if (!raw) return Promise.resolve("")
  url.searchParams.delete("ref")
  history.replaceState(history.state, "", url.pathname + url.search + url.hash)
  if (!REF_RE.test(raw)) return Promise.resolve("")
  return portalPost("/w/visit", { ref: raw })
    .then(() => {
      saveRef(raw)
      return raw
    })
    .catch((err) => {
      // El portal dice que no existe: no se guarda.
      if (err && err.status === 404) return ""
      // Sin conexión con el portal: se guarda igual para que viaje en el mensaje de WhatsApp.
      saveRef(raw)
      return raw
    })
}

/** Abre una pestaña nueva; devuelve null si el navegador la bloqueó. */
function openExternal(url) {
  const win = window.open(url, "_blank")
  if (win) win.opener = null
  return win
}

function clearRef() {
  try {
    localStorage.removeItem(REF_KEY)
  } catch {}
}

/** ¿Existe este código? true / false; null si no se pudo comprobar. */
function checkRef(code) {
  return portalPost("/w/ref", { ref: code })
    .then(() => true)
    .catch((err) => (err && err.status === 404 ? false : null))
}

/* ---------------------------------------------------------
   7b. Formulario de contacto (un solo modal)
   Nombre, email, qué necesita y mensaje en una sola pantalla.
   Al enviar abre WhatsApp con el mensaje listo.
   --------------------------------------------------------- */
const ASK_SERVICES = ["web", "app", "ai", "other"]
const emptyAsk = () => ({ name: "", email: "", phone: "", service: "", msg: "", ref: currentRef(), privacy: false })
const ask = { open: false, done: false, data: { name: "", email: "", phone: "", service: "", msg: "", ref: "", privacy: false }, errors: {}, lastFocus: null }

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
}

const CLOSE_ICON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'

function buildAsk() {
  if ($("#ask")) return
  const el = document.createElement("div")
  el.className = "ask"
  el.id = "ask"
  el.hidden = true
  el.setAttribute("role", "dialog")
  el.setAttribute("aria-modal", "true")
  el.setAttribute("aria-labelledby", "askTitle")
  el.innerHTML = `<div class="ask__backdrop" data-ask-close></div><div class="ask__panel"></div>`
  document.body.appendChild(el)

  el.addEventListener("click", (e) => {
    if (e.target.closest("[data-ask-close]")) return closeAsk()
    const chip = e.target.closest("[data-choice]")
    if (chip) {
      ask.data.service = chip.dataset.choice
      delete ask.errors.service
      $$("[data-choice]", el).forEach((c) => {
        const on = c === chip
        c.classList.toggle("is-selected", on)
        c.setAttribute("aria-checked", on)
      })
      const err = $('[data-error="service"]', el)
      if (err) err.textContent = ""
    }
  })
  el.addEventListener("input", (e) => {
    const f = e.target.closest("[data-field]")
    if (!f) return
    ask.data[f.dataset.field] = f.type === "checkbox" ? f.checked : f.value
    if (f.dataset.field === "ref") ask.refChecked = false
    delete ask.errors[f.dataset.field]
    f.classList.remove("has-error")
    const err = $(`[data-error="${f.dataset.field}"]`, el)
    if (err) err.textContent = ""
  })
  el.addEventListener("submit", (e) => {
    e.preventDefault()
    sendAsk()
  })
  el.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return closeAsk()
    // Ctrl/Cmd + Enter envía desde el mensaje
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target.tagName === "TEXTAREA") {
      e.preventDefault()
      sendAsk()
    }
    // Mantener el foco dentro del modal
    if (e.key === "Tab") {
      const f = $$("button, input, textarea, a[href]", el).filter((x) => x.offsetParent && !x.disabled)
      if (!f.length) return
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
    }
  })
}

function renderAsk(focus) {
  const el = $("#ask")
  if (!el) return
  const panel = $(".ask__panel", el)
  const d = ask.data
  const err = (k) => (ask.errors[k] ? t(ask.errors[k]) : "")
  const req = '<i class="ask__req" aria-hidden="true">*</i>'
  const close = `<button type="button" class="ask__close" data-ask-close aria-label="${t("ask.close")}">${CLOSE_ICON}</button>`

  if (ask.done) {
    panel.innerHTML = `
      ${close}
      <div class="ask__done">
        <span class="ask__ok" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>
        <h2 class="ask__title" id="askTitle">${t(ask.done === "wa" ? "ask.done.wa.q" : "ask.done.q")}</h2>
        <p class="ask__sub">${t(ask.done === "wa" ? "ask.done.wa.s" : "ask.done.s")}</p>
        <button type="button" class="btn btn--primary" data-ask-close>${t("ask.finish")}</button>
      </div>`
    if (focus !== false) requestAnimationFrame(() => $(".ask__done .btn", el).focus())
    return
  }

  panel.innerHTML = `
    ${close}
    <form class="ask__form" novalidate>
      <header class="ask__head">
        <h2 class="ask__title" id="askTitle">${t("ask.title")}</h2>
        <p class="ask__sub">${t("ask.sub")}</p>
      </header>
      <div class="ask__row">
        <label class="ask__field">
          <span>${t("ask.f.name")}${req}</span>
          <input class="ask__input${err("name") ? " has-error" : ""}" data-field="name" type="text" aria-required="true" autocomplete="name" placeholder="${t("ask.name.ph")}" value="${escapeHtml(d.name)}">
          <em class="ask__error" data-error="name">${err("name")}</em>
        </label>
        <label class="ask__field">
          <span>${t("ask.f.email")}${req}</span>
          <input class="ask__input${err("email") ? " has-error" : ""}" data-field="email" type="email" aria-required="true" inputmode="email" autocomplete="email" placeholder="${t("ask.email.ph")}" value="${escapeHtml(d.email)}">
          <em class="ask__error" data-error="email">${err("email")}</em>
        </label>
      </div>
      <label class="ask__field ask__field--phone">
        <span>${t("ask.f.phone")}</span>
        <input class="ask__input${err("phone") ? " has-error" : ""}" data-field="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="40" placeholder="${t("ask.phone.ph")}" value="${escapeHtml(d.phone)}">
        <em class="ask__error" data-error="phone">${err("phone")}</em>
        <small class="ask__note">${t("form.phoneNote")}</small>
      </label>
      <div class="ask__field">
        <span id="askNeed">${t("ask.f.service")}${req}</span>
        <div class="ask__chips" role="radiogroup" aria-required="true" aria-labelledby="askNeed">
          ${ASK_SERVICES.map(
            (s) => `<button type="button" class="ask__chip${d.service === s ? " is-selected" : ""}" data-choice="${s}" role="radio" aria-checked="${d.service === s}">${t("ask.opt." + s)}</button>`,
          ).join("")}
        </div>
        <em class="ask__error" data-error="service">${err("service")}</em>
      </div>
      <label class="ask__field">
        <span>${t("ask.f.msg")}${req}</span>
        <textarea class="ask__input${err("msg") ? " has-error" : ""}" data-field="msg" aria-required="true" rows="4" placeholder="${t("ask.msg.ph")}">${escapeHtml(d.msg)}</textarea>
        <em class="ask__error" data-error="msg">${err("msg")}</em>
      </label>
      <label class="ask__field ask__field--ref">
        <span>${t("ask.f.ref")}</span>
        <input class="ask__input${err("ref") ? " has-error" : ""}" data-field="ref" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16" placeholder="${t("ask.ref.ph")}" value="${escapeHtml(d.ref || "")}">
        <em class="ask__error" data-error="ref">${err("ref") || (d.ref && d.ref.trim().toUpperCase() === currentRef() ? t("ask.ref.ok") : "")}</em>
      </label>
      <div class="ask__field">
        <label class="ask__check">
          <input class="${err("privacy") ? "has-error" : ""}" data-field="privacy" type="checkbox" aria-required="true"${d.privacy ? " checked" : ""}>
          <span>${t("ask.f.privacy")}${req}</span>
        </label>
        <em class="ask__error" data-error="privacy">${err("privacy")}</em>
      </div>
      <footer class="ask__foot">
        <span class="ask__hint">${t("ask.review.s")}</span>
        <button type="submit" class="btn btn--primary">${t("ask.send")} ${ARROW}</button>
      </footer>
      <p class="ask__status" role="status" aria-live="polite"></p>
    </form>`
  if (focus !== false) requestAnimationFrame(() => $(".ask__input", el).focus())
}

function sendAsk() {
  const d = ask.data
  const e = {}
  if (!d.name.trim()) e.name = "ask.err.required"
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "ask.err.email"
  const phone = d.phone.trim()
  if (phone && phone.replace(/\D/g, "").length < 7) e.phone = "ask.err.phone"
  if (!d.service) e.service = "ask.err.choice"
  if (!d.msg.trim()) e.msg = "ask.err.required"
  const refCode = (d.ref || "").trim().toUpperCase()
  if (refCode && !REF_RE.test(refCode)) e.ref = "ask.err.ref"
  if (!d.privacy) e.privacy = "ask.err.privacy"
  ask.errors = e
  if (Object.keys(e).length) {
    renderAsk(false)
    const key = Object.keys(e)[0]
    const first = $(key === "service" ? "#ask .ask__chip" : `#ask [data-field="${key}"]`)
    if (first) first.focus()
    return
  }
  // Un código escrito a mano se comprueba antes de enviar: si no existe, se avisa.
  if (refCode && refCode !== currentRef() && !ask.refChecked) {
    const btn = $("#ask button[type=submit]")
    if (btn) btn.disabled = true
    checkRef(refCode).then((valid) => {
      if (btn) btn.disabled = false
      if (valid === false) {
        ask.errors = { ref: "ask.err.refinvalid" }
        renderAsk(false)
        const f = $("#ask [data-field=ref]")
        if (f) f.focus()
        return
      }
      if (valid) saveRef(refCode) // se guarda para la próxima vez
      ask.refChecked = true
      sendAsk()
    })
    return
  }
  ask.refChecked = false
  const ref = refCode
  const payload = {
    name: d.name.trim(),
    email: d.email.trim(),
    phone,
    // Prueba de la aceptación: versión de la política. La fecha y hora las pone el portal.
    privacy: CONFIG.privacyVersion,
    service: t("ask.opt." + d.service),
    message: d.msg.trim(),
    ref,
    page: location.pathname,
    lang,
  }
  // Va directo al CRM (Leads Scraping) a través del portal.
  const btn = $("#ask button[type=submit]")
  const status = $("#ask .ask__status")
  if (btn) btn.disabled = true
  if (status) status.textContent = t("ask.sending")
  portalPost("/w/lead", payload)
    .then(() => {
      // El código ya quedó registrado con este contacto: se borra del navegador.
      clearRef()
      ask.data.ref = ""
      ask.done = true
      if (ask.open) renderAsk()
    })
    .catch((err) => {
      if (btn) btn.disabled = false
      if (!status) return
      // Si el envío falla (portal caído, sin conexión o cualquier error), se usa WhatsApp.
      const text = [
        t("wa.hello"),
        "",
        `*${t("wa.name")}:* ${payload.name}`,
        `*${t("wa.email")}:* ${payload.email}`,
        ...(phone ? [`*${t("wa.phone")}:* ${phone}`] : []),
        `*${t("wa.subject")}:* ${payload.service}`,
        "",
        `*${t("wa.msg")}:*`,
        payload.message,
        ...(ref ? ["", `*${t("wa.ref")}:* ${ref}`] : []),
        "",
        `${t("wa.privacy")} (${CONFIG.privacyVersion})`,
      ].join("\n")
      // Como antes: se abre WhatsApp con el mensaje listo. Si el navegador bloquea la
      // ventana, queda el enlace para abrirlo a mano.
      const win = openExternal(waLink(text))
      if (win) {
        ask.done = "wa"
        if (ask.open) renderAsk()
        return
      }
      status.innerHTML = `${escapeHtml(t("ask.err.send"))} <a href="${waLink(text)}" target="_blank" rel="noopener">${t("ask.err.wa")}</a>`
    })
}

function openAsk(service) {
  buildAsk()
  closeProject()
  const el = $("#ask")
  ask.lastFocus = document.activeElement
  if (ask.done) {
    ask.done = false
    ask.data = emptyAsk()
  }
  if (!ask.data.ref) ask.data.ref = currentRef()
  ask.errors = {}
  if (service && ASK_SERVICES.includes(service)) ask.data.service = service
  ask.open = true
  el.hidden = false
  document.body.style.overflow = "hidden"
  renderAsk()
  requestAnimationFrame(() => el.classList.add("is-open"))
}

function closeAsk() {
  const el = $("#ask")
  if (!el || el.hidden) return
  ask.open = false
  el.classList.remove("is-open")
  document.body.style.overflow = ""
  setTimeout(() => (el.hidden = true), 300)
  if (ask.lastFocus) ask.lastFocus.focus()
}

function setupAsk() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-ask]")
    if (!trigger) return
    e.preventDefault()
    const nav = $("#nav")
    if (nav) nav.classList.remove("is-open")
    openAsk(trigger.dataset.ask)
  })
  if (location.hash === "#contacto" && !$("#contacto")) openAsk()
}

/* ---------------------------------------------------------
   7b-2. Programa de referidos: solicitud para tener un enlace.
   Va al CRM por el portal; si no hay portal o falla, se ofrece WhatsApp.
   --------------------------------------------------------- */
function setupReferForm() {
  const form = $("#referForm")
  if (!form) return
  const status = $(".refer__status", form)
  const field = (n) => form.elements[n]
  const showError = (n, key) => {
    const f = field(n)
    if (f) f.classList.toggle("has-error", Boolean(key))
    const em = $(`[data-error="${n}"]`, form)
    if (em) em.textContent = key ? t(key) : ""
  }
  form.addEventListener("input", (e) => {
    if (e.target.name) showError(e.target.name, "")
  })
  form.addEventListener("submit", async (e) => {
    e.preventDefault()
    const data = {
      name: field("name").value.trim(),
      email: field("email").value.trim(),
      phone: field("phone").value.trim(),
      message: field("message").value.trim(),
      // Prueba de la aceptación: versiones de los textos. La fecha y hora las pone el portal.
      privacy: CONFIG.privacyVersion,
      terms: CONFIG.referralTermsVersion,
      website: field("website").value,
      lang,
    }
    let bad = false
    if (data.name.length < 2) { showError("name", "ask.err.required"); bad = true }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { showError("email", "ask.err.email"); bad = true }
    if (data.phone && data.phone.replace(/\D/g, "").length < 7) { showError("phone", "ask.err.phone"); bad = true }
    if (!field("accept").checked) { showError("accept", "ref.err.accept"); bad = true }
    if (bad) return ($(".has-error", form) || form).focus()
    const btn = $("button[type=submit]", form)
    btn.disabled = true
    status.textContent = t("ref.sending")
    try {
      await portalPost("/w/apply", data)
      form.innerHTML = `<div class="ask__done refer__done">
        <span class="ask__ok" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>
        <h3 class="ask__title">${t("ref.done.t")}</h3>
        <p class="ask__sub">${t("ref.done.p")}</p>
      </div>`
      const done = $(".refer__done", form)
      done.tabIndex = -1
      done.focus()
    } catch (err) {
      btn.disabled = false
      const text = [t("ref.wa.hello"), "", `*${t("wa.name")}:* ${data.name}`, `*${t("wa.email")}:* ${data.email}`, data.phone && `*${t("wa.phone")}:* ${data.phone}`, data.message && `\n${data.message}`, `\n${t("ref.wa.accept").replace("{privacy}", data.privacy).replace("{terms}", data.terms)}`].filter(Boolean).join("\n")
      // Como antes: se abre WhatsApp con la solicitud; si el navegador lo bloquea, queda el enlace.
      const win = openExternal(waLink(text))
      if (win) {
        status.textContent = t("ref.wa.opened")
        return
      }
      status.innerHTML = `${escapeHtml(t("ref.err"))} <a href="${waLink(text)}" target="_blank" rel="noopener">${t("ref.err.wa")}</a>`
    }
  })
}

/* ---------------------------------------------------------
   7b-3. Reseñas
   Las publicadas (las que apruebas en el dashboard) se piden al portal;
   sin ninguna, la sección no se muestra. El formulario se abre con
   [data-review] o llegando con ?review, y la reseña queda por revisar.
   --------------------------------------------------------- */
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>'
let publishedReviews = []

/** Reseñas de un proyecto, para su ficha (enteras, sin "Leer más"). */
function projectReviews(id) {
  const list = publishedReviews.filter((r) => r.project === id)
  if (!list.length) return ""
  return `<h4>${t(list.length > 1 ? "rv.project.many" : "rv.project.one")}</h4><div class="rv__project">${list.map((r) => reviewCard(r, true)).join("")}</div>`
}

function reviewCard(r, inProject) {
  const n = Math.min(5, Math.max(1, Math.round(Number(r.rating)) || 5))
  const date = new Date(`${String(r.date).slice(0, 10)}T12:00:00`)
  const when = isNaN(date) ? "" : date.toLocaleDateString(lang === "es" ? "es" : "en-US", { month: "long", year: "numeric" })
  const meta = [when, r.origin && t("rv.via").replace("{origin}", () => r.origin)].filter(Boolean).join(" · ")
  const link = !inProject || r.link ? reviewLink(r) : ""
  return `<article class="rv${inProject ? " is-open" : ""}">
    <div class="rv__stars" role="img" aria-label="${escapeHtml(t("rv.stars").replace("{n}", n))}">${[1, 2, 3, 4, 5].map((i) => `<span${i <= n ? ' class="is-on"' : ""}>${STAR}</span>`).join("")}</div>
    <p class="rv__text"${r.lang ? ` lang="${escapeHtml(r.lang)}"` : ""}>${escapeHtml(r.text)}</p>
    <button type="button" class="rv__read" hidden>${t("rv.read")}</button>
    ${r.reply ? `<div class="rv__reply"><span>${t("rv.reply")}</span><p>${escapeHtml(r.reply)}</p></div>` : ""}
    <footer class="rv__who">
      <strong>${escapeHtml(r.name)}</strong>
      ${r.company ? `<span>${escapeHtml(r.company)}</span>` : ""}
      ${link}
      <small>${r.verified ? `<em>${t("rv.verified")}</em>${meta ? " · " : ""}` : ""}${escapeHtml(meta)}</small>
    </footer>
  </article>`
}

function showReviews(list) {
  publishedReviews = list
  // Si ya hay una ficha abierta, se le añaden.
  const modal = $("#projectModal")
  if (modal && !modal.hidden && modal.dataset.id && projectReviews(modal.dataset.id)) fillModal(modal.dataset.id)
  const section = $("#resenas")
  if (!section || !list.length) return
  section.hidden = false
  renderAverage(list)
  renderWall($("#reviewList"), list)
}

/** Media de las publicadas. Dice cuántas son y que son las publicadas: no todas las recibidas. */
function renderAverage(list) {
  const el = $("#reviewAverage")
  if (!el) return
  const value = list.reduce((sum, r) => sum + Math.min(5, Math.max(1, Number(r.rating) || 5)), 0) / list.length
  const shown = value.toLocaleString(lang === "es" ? "es" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  // La última estrella brilla en proporción: con 4,7, al 70 %
  const stars = [0, 1, 2, 3, 4].map((k) => {
    const f = Math.min(1, Math.round((value - k) * 10) / 10)
    return f <= 0 ? "<span></span>" : f < 1 ? `<span class="is-on is-part" style="--f:${f}"></span>` : '<span class="is-on"></span>'
  })
  el.innerHTML = `<strong>${shown}</strong><span class="rv__stars sky" role="img" aria-label="${escapeHtml(t("rv.stars").replace("{n}", shown))}">${stars.join("")}</span><small>${t(list.length === 1 ? "rv.avg.one" : "rv.avg.many").replace("{n}", list.length)}</small>`
  el.hidden = false
}

/* Muro de reseñas: dos filas que avanzan solas, la de arriba hacia la derecha y la de
   abajo hacia la izquierda. Con pocas no da para dos filas sin que se note la repetición:
   hasta 3 quedan quietas y con 4 o 5 hay una sola fila. */
// Los mismos cuatro del borde prisma de las demás secciones (styles.css · --prism-conic)
const WALL_COLORS = ["#feca57", "#2f8fe0", "#ff6b6b", "#a1b5fe"]
const WALL_SPEED = 38 // px por segundo

/** A dónde lleva una reseña: la URL que tenga y, si no, la ficha de su proyecto. "" si a ningún sitio. */
function reviewLink(r) {
  const url = webUrl(r.link)
  if (url) {
    let host = ""
    try { host = new URL(url).hostname.replace(/^www\./, "") } catch { return "" }
    return `<a class="rv__link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(host)}<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`
  }
  const project = r.project && PROJECTS.find((p) => p.id === r.project)
  return project ? `<button type="button" class="rv__link" data-project="${project.id}">${t("rv.project.see").replace("{project}", () => escapeHtml(project.title))}</button>` : ""
}

function wallCard(r, i, color) {
  const n = Math.min(5, Math.max(1, Math.round(Number(r.rating)) || 5))
  const link = reviewLink(r)
  const who = [r.company && escapeHtml(r.company), r.verified && t("rv.verified")].filter(Boolean).join(" · ")
  return `<article class="rvc" style="--c:${color}">
    <div class="rv__stars sky" role="img" aria-label="${escapeHtml(t("rv.stars").replace("{n}", n))}">${[1, 2, 3, 4, 5].map((k) => `<span${k <= n ? ' class="is-on"' : ""}></span>`).join("")}</div>
    <h3 class="rvc__name">${escapeHtml(r.name)}</h3>
    ${who ? `<p class="rvc__meta">${who}</p>` : ""}
    <p class="rvc__text"${r.lang ? ` lang="${escapeHtml(r.lang)}"` : ""}>${escapeHtml(r.text)}</p>
    <div class="rvc__foot">${link}<button type="button" class="rv__read" data-review-view="${i}" aria-label="${escapeHtml(`${t("rv.read")}: ${r.name}`)}">${t("rv.read")}</button></div>
  </article>`
}

function renderWall(wall, list) {
  // Los colores se turnan dentro de cada fila, sin dos iguales seguidos (tampoco al dar la vuelta)
  const paint = (items, start) =>
    items.map(([r, i], k) => wallCard(r, i, WALL_COLORS[(start + k + (k && k === items.length - 1 && k % 4 === 0 ? 1 : 0)) % 4]))
  const all = list.map((r, i) => [r, i])
  wall.onclick = (e) => {
    // El enlace lleva a su sitio; el resto de la tarjeta abre la reseña entera
    const card = !e.target.closest(".rv__link") && e.target.closest(".rvc")
    if (card) viewReview(list[Number($("[data-review-view]", card).dataset.reviewView)])
  }
  // "Leer más" solo si la tarjeta no lo enseña todo
  const trim = (root) =>
    $$(".rvc", root).forEach((card) => {
      const p = $(".rvc__text", card), b = $(".rv__read", card), r = list[Number(b.dataset.reviewView)]
      b.hidden = !(r.reply || p.scrollHeight > p.clientHeight + 2)
    })
  if (list.length <= 3) {
    wall.className = "rvw rvw--still container"
    wall.innerHTML = paint(all, 0).join("")
    return trim(wall)
  }
  const rows = list.length < 6 ? [paint(all, 0)] : [paint(all.filter(([, i]) => i % 2 === 0), 0), paint(all.filter(([, i]) => i % 2), 2)]
  wall.className = "rvw"
  wall.innerHTML = rows.map((row, i) => `<div class="rvw__row${i ? "" : " rvw__row--right"}"><div class="rvw__track"><div class="rvw__set">${row.join("")}</div></div></div>`).join("")
  trim(wall)
  // Se copia cada fila hasta llenar cualquier pantalla; avanza justo una copia y vuelve a empezar sin salto.
  $$(".rvw__track", wall).forEach((track) => {
    const set = track.firstElementChild
    const width = set.getBoundingClientRect().width
    const copies = Math.ceil(Math.max(window.innerWidth, 2560) / width) + 1
    for (let i = 1; i < copies; i++) {
      const copy = set.cloneNode(true)
      copy.setAttribute("aria-hidden", "true")
      $$("a, button", copy).forEach((b) => (b.tabIndex = -1))
      track.appendChild(copy)
    }
    track.style.setProperty("--shift", `${-100 / copies}%`)
    track.style.animationDuration = `${Math.round(width / WALL_SPEED)}s`
  })
  $$(".rvw__row", wall).forEach(dragRow)
  // Fuera de la pantalla no gasta batería
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((seen) => wall.classList.toggle("is-off", !seen[seen.length - 1].isIntersecting)).observe(wall)
    // Las estrellas, solo en las tarjetas que se ven
    const cards = new IntersectionObserver((seen) => seen.forEach((e) => e.target.classList.toggle("is-out", !e.isIntersecting)))
    $$(".rvc", wall).forEach((card) => cards.observe(card))
  }
}

/* Mover una fila a mano: arrastrar (mouse o dedo) o scroll horizontal (trackpad, o Shift + rueda).
   No sustituye a la animación: adelanta o atrasa su reloj, así sigue sola desde donde la dejas.
   El scroll vertical sigue siendo el de la página. */
function dragRow(row) {
  const track = $(".rvw__track", row)
  const anim = track.getAnimations ? track.getAnimations()[0] : undefined
  if (!anim) return // movimiento reducido: la fila ya tiene scroll normal
  const back = row.classList.contains("rvw__row--right") ? 1 : -1
  const move = (px) => {
    const total = anim.effect.getTiming().duration
    const time = Number(anim.currentTime) + (back * px * total) / track.firstElementChild.getBoundingClientRect().width
    anim.currentTime = ((time % total) + total) % total
  }
  let from = null, last = 0, at = 0, speed = 0, dragging = false, frame = 0, dragged = false
  const glide = (then) => {
    const now = performance.now(), ms = Math.min(40, now - then)
    move(speed * ms)
    speed *= Math.pow(0.996, ms)
    frame = Math.abs(speed) > 0.03 ? requestAnimationFrame(() => glide(now)) : 0
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }
  row.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button) return
    stop()
    from = last = e.clientX
    at = performance.now()
    speed = 0
    dragging = dragged = false
    row.classList.add("is-held")
  })
  row.addEventListener("pointermove", (e) => {
    if (from === null || !e.isPrimary) return
    if (!dragging) {
      if (Math.abs(e.clientX - from) < 6) return // aún puede ser un clic
      dragging = dragged = true
      last = e.clientX
      row.setPointerCapture(e.pointerId)
      row.classList.add("is-dragging")
    }
    const now = performance.now(), px = e.clientX - last
    move(px)
    speed = speed * 0.6 + (px / Math.max(1, now - at)) * 0.4
    last = e.clientX
    at = now
  })
  const release = () => {
    if (from === null) return
    from = null
    row.classList.remove("is-held", "is-dragging")
    if (dragging && performance.now() - at < 80) {
      speed = Math.max(-3, Math.min(3, speed))
      glide(performance.now())
    }
    dragging = false
  }
  row.addEventListener("pointerup", release)
  row.addEventListener("pointercancel", release)
  window.addEventListener("pointerup", release)
  // Soltar tras arrastrar no abre la tarjeta
  row.addEventListener("click", (e) => {
    if (!dragged) return
    dragged = false
    e.preventDefault()
    e.stopPropagation()
  }, true)
  row.addEventListener("wheel", (e) => {
    const x = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX
    if (e.ctrlKey || !x || (!e.shiftKey && Math.abs(x) <= Math.abs(e.deltaY))) return
    e.preventDefault()
    stop()
    move(-x * (e.deltaMode === 1 ? 32 : 1))
  }, { passive: false })
}

/** La reseña entera, con la respuesta y su proyecto. */
function viewReview(r) {
  if (!r) return
  const el = document.createElement("dialog")
  el.className = "rvf rvf--view"
  el.setAttribute("aria-label", r.name)
  el.innerHTML = `<button type="button" class="ask__close" data-rv-close aria-label="${t("ask.close")}">${CLOSE_ICON}</button>${reviewCard(r).replace('class="rv"', 'class="rv is-open"')}`
  document.body.appendChild(el)
  el.addEventListener("close", () => {
    document.body.style.overflow = ""
    el.remove()
  })
  el.addEventListener("click", (e) => {
    if (e.target === el || e.target.closest("[data-rv-close], [data-project]")) el.close()
  })
  document.body.style.overflow = "hidden"
  el.showModal()
}

function openReview() {
  let el = $("#reviewForm")
  if (!el) {
    el = document.createElement("dialog")
    el.id = "reviewForm"
    el.className = "rvf"
    el.setAttribute("aria-labelledby", "reviewTitle")
    document.body.appendChild(el)
    el.addEventListener("close", () => (document.body.style.overflow = ""))
    el.addEventListener("click", (e) => {
      if (e.target === el || e.target.closest("[data-rv-close]")) el.close()
    })
  }
  if (el.open) return
  if (!$("form", el)) buildReview(el) // tras enviar una, vuelve a empezar; si no, conserva lo escrito
  document.body.style.overflow = "hidden"
  el.showModal()
}

function buildReview(el) {
  const req = '<i class="ask__req" aria-hidden="true">*</i>'
  const error = (k) => `<em class="ask__error" data-error="${k}"></em>`
  const close = `<button type="button" class="ask__close" data-rv-close aria-label="${t("ask.close")}">${CLOSE_ICON}</button>`
  el.innerHTML = `${close}
    <form class="ask__form" novalidate>
      <header class="ask__head">
        <h2 class="ask__title" id="reviewTitle">${t("rv.f.title")}</h2>
        <p class="ask__sub">${t("rv.f.sub")}</p>
      </header>
      <fieldset class="ask__field rvf__rating">
        <legend>${t("rv.f.rating")}${req}</legend>
        <div class="rvf__stars">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="rating" value="${n}" aria-label="${t("rv.stars").replace("{n}", n)}">${STAR}</label>`).join("")}</div>
        ${error("rating")}
      </fieldset>
      <div class="ask__row">
        <label class="ask__field"><span>${t("ask.f.name")}${req}</span>
          <input class="ask__input" name="name" type="text" autocomplete="name" maxlength="120" placeholder="${t("ask.name.ph")}" required>${error("name")}</label>
        <label class="ask__field"><span>${t("rv.f.company")}</span>
          <input class="ask__input" name="company" type="text" autocomplete="organization" maxlength="120" placeholder="${t("rv.f.company.ph")}"></label>
      </div>
      <label class="ask__field"><span>${t("ask.f.email")}${req}</span>
        <input class="ask__input" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder="${t("ask.email.ph")}" required>${error("email")}
        <small class="ask__note">${t("rv.f.email.note")}</small></label>
      <label class="ask__field"><span>${t("rv.f.text")}${req}</span>
        <textarea class="ask__input" name="text" rows="4" maxlength="1500" placeholder="${t("rv.f.text.ph")}" required></textarea>${error("text")}</label>
      <label class="refer__hp" aria-hidden="true">Website <input name="website" type="text" tabindex="-1" autocomplete="off"></label>
      <div class="ask__field">
        <label class="ask__check"><input name="accept" type="checkbox" required><span>${t("rv.f.accept")}${req}</span></label>${error("accept")}
      </div>
      <footer class="ask__foot">
        <p class="ask__status" role="status" aria-live="polite"></p>
        <button type="submit" class="btn btn--primary">${t("rv.f.send")} ${ARROW}</button>
      </footer>
    </form>`
  const form = $("form", el), f = form.elements, status = $(".ask__status", form)
  const show = (name, key) => {
    $(`[data-error="${name}"]`, form).textContent = key ? t(key) : ""
    if (f[name].classList) f[name].classList.toggle("has-error", Boolean(key))
  }
  form.addEventListener("input", (e) => {
    const name = e.target.name
    if ($(`[data-error="${name}"]`, form)) show(name, "")
    if (name === "rating") $$(".rvf__stars label", form).forEach((l, i) => l.classList.toggle("is-on", i < Number(f.rating.value)))
  })
  form.addEventListener("submit", async (e) => {
    e.preventDefault()
    const data = {
      rating: Number(f.rating.value),
      name: f.name.value.trim(),
      company: f.company.value.trim(),
      email: f.email.value.trim(),
      text: f.text.value.trim(),
      website: f.website.value,
      privacy: CONFIG.privacyVersion,
      lang,
    }
    const errors = {
      rating: !data.rating && "rv.err.rating",
      name: data.name.length < 2 && "ask.err.required",
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) && "ask.err.email",
      text: data.text.length < 10 && "rv.err.text",
      accept: !f.accept.checked && "rv.err.accept",
    }
    for (const k in errors) show(k, errors[k])
    const first = Object.keys(errors).find((k) => errors[k])
    if (first) return (first === "rating" ? f.rating[0] : f[first]).focus()
    const btn = $("button[type=submit]", form)
    btn.disabled = true
    status.textContent = t("ask.sending")
    try {
      await portalPost("/w/review", data)
      el.innerHTML = `${close}<div class="ask__done">
        <span class="ask__ok" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>
        <h2 class="ask__title" id="reviewTitle">${t("rv.done.t")}</h2>
        <p class="ask__sub">${t("rv.done.p")}</p>
        <button type="button" class="btn btn--primary" data-rv-close>${t("ask.finish")}</button>
      </div>`
      $(".ask__done .btn", el).focus()
    } catch (err) {
      btn.disabled = false
      if (err && err.status === 429) return (status.textContent = t("rv.err.limit"))
      const text = [t("rv.wa.hello"), "", `${"★".repeat(data.rating)} (${data.rating}/5)`, data.text, "", [data.name, data.company].filter(Boolean).join(" · ")].join("\n")
      status.innerHTML = `${escapeHtml(t("rv.err.send"))} <a href="${escapeHtml(waLink(text))}" target="_blank" rel="noopener">${t("ask.err.wa")}</a>`
    }
  })
}

function setupReviews() {
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-review]")) openReview()
  })
  if (new URLSearchParams(location.search).has("review"))
    setTimeout(() => {
      const url = new URL(location.href)
      url.searchParams.delete("review")
      history.replaceState(history.state, "", url.pathname + url.search + url.hash)
      openReview()
    }, 400)
  if (!CONFIG.portalUrl || !($("#resenas") || $("#projectModal"))) return
  fetch(`${CONFIG.portalUrl.replace(/\/+$/, "")}/w/reviews`)
    .then((res) => (res.ok ? res.json() : { reviews: [] }))
    .then((d) => showReviews(Array.isArray(d.reviews) ? d.reviews : []))
    .catch(() => {})
}

/* ---------------------------------------------------------
   7c. Fondos generativos (hero y franja de declaración)
   Líneas finas que se desplazan muy despacio.
   --------------------------------------------------------- */
/* Sigue el puntero sobre el contenedor del canvas (coordenadas en px CSS del canvas).
   k va de 0 a 1: presencia del mouse, para que el efecto entre y salga suave. */
function pointerFor(cv) {
  const m = { x: 0, y: 0, tx: 0, ty: 0, k: 0, tk: 0 }
  const host = cv.parentElement || cv
  host.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect()
    m.tx = e.clientX - r.left
    m.ty = e.clientY - r.top
    if (m.tk === 0) { m.x = m.tx; m.y = m.ty }
    m.tk = 1
  }, { passive: true })
  host.addEventListener("pointerleave", () => (m.tk = 0))
  m.step = () => {
    m.x += (m.tx - m.x) * 0.14
    m.y += (m.ty - m.y) * 0.14
    m.k += (m.tk - m.k) * 0.06
  }
  return m
}

/* ---------------------------------------------------------
   7c-1. Shaders WebGL con efecto prisma (sin librerías)
   - "rings": anillos concéntricos separados en RGB (hero y franja)
   - "wave":  onda con aberración cromática (cta-band)
   --------------------------------------------------------- */
const SHADERS = {
  rings: `precision highp float;
    uniform vec2 resolution; uniform float time; uniform vec3 bg; uniform float intensity; uniform float spread;
    void main() {
      vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
      float t = time * 0.05;
      float lineWidth = 0.002;
      vec3 color = vec3(0.0);
      for (int j = 0; j < 3; j++) {
        for (int i = 0; i < 5; i++) {
          color[j] += lineWidth * float(i * i) / abs(fract(t - 0.01 * float(j) + float(i) * 0.01) * spread - length(uv) + mod(uv.x + uv.y, 0.2));
        }
      }
      gl_FragColor = vec4(bg + color * intensity, 1.0);
    }`,
  wave: `precision highp float;
    uniform vec2 resolution; uniform float time; uniform vec3 bg; uniform float intensity; uniform float glow;
    uniform vec2 mouse; uniform float mk;
    void main() {
      vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);
      // cerca del mouse: la onda se curva hacia él y el prisma se abre
      float pull = mk * exp(-pow((p.x - mouse.x) * 1.3, 2.0));
      float d = length(p) * 0.05 + pull * 0.35;
      float rx = p.x * (1.0 + d);
      float gx = p.x;
      float bx = p.x * (1.0 - d);
      float yr = sin((rx + time) * 1.0) * 0.5;
      float yg = sin((gx + time) * 1.0) * 0.5;
      float yb = sin((bx + time) * 1.0) * 0.5;
      float r = glow * (1.0 + pull * 0.6) / abs(p.y + mix(yr, -mouse.y, pull));
      float g = glow * (1.0 + pull * 0.6) / abs(p.y + mix(yg, -mouse.y, pull));
      float b = glow * (1.0 + pull * 0.6) / abs(p.y + mix(yb, -mouse.y, pull));
      gl_FragColor = vec4(bg + vec3(r, g, b) * intensity, 1.0);
    }`,
}
// canvas → shader, color de fondo, intensidad y velocidad (segundos → time)
const SHADER_FOR = {
  cta: { src: "wave", bg: [0.047, 0.047, 0.051], intensity: 1.35, speed: 0.6, glow: 0.075 },
}

function startShader(cv) {
  const cfg = SHADER_FOR[cv.dataset.field]
  if (!cfg) return false
  let gl
  try { gl = cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: false }) } catch (e) {}
  if (!gl) return false

  const compile = (type, src) => {
    const sh = gl.createShader(type)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(sh)); return null }
    return sh
  }
  const vs = compile(gl.VERTEX_SHADER, "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }")
  const fs = compile(gl.FRAGMENT_SHADER, SHADERS[cfg.src])
  if (!vs || !fs) return false
  const prog = gl.createProgram()
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, "p")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const uRes = gl.getUniformLocation(prog, "resolution")
  const uTime = gl.getUniformLocation(prog, "time")
  gl.uniform3fv(gl.getUniformLocation(prog, "bg"), cfg.bg)
  gl.uniform1f(gl.getUniformLocation(prog, "intensity"), cfg.intensity)
  const uSpread = gl.getUniformLocation(prog, "spread")
  if (uSpread) gl.uniform1f(uSpread, cfg.spread || 5.0)
  const uGlow = gl.getUniformLocation(prog, "glow")
  if (uGlow) gl.uniform1f(uGlow, cfg.glow || 0.05)

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const t0 = performance.now() - Math.random() * 4000
  let raf = 0, visible = true

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const r = cv.getBoundingClientRect()
    cv.width = Math.max(1, Math.round(r.width * dpr))
    cv.height = Math.max(1, Math.round(r.height * dpr))
    gl.viewport(0, 0, cv.width, cv.height)
    gl.uniform2f(uRes, cv.width, cv.height)
  }
  const uMouse = gl.getUniformLocation(prog, "mouse")
  const uMk = gl.getUniformLocation(prog, "mk")
  // La onda de la cta-band (portafolio) no reacciona al mouse: activar con mouse: true en SHADER_FOR
  const ptr = cfg.mouse ? pointerFor(cv) : null
  if (uMk) gl.uniform1f(uMk, 0)
  const draw = (now) => {
    if (uMouse && ptr) {
      ptr.step()
      const W = cv.width, H = cv.height, dpr = W / Math.max(1, cv.clientWidth), mn = Math.min(W, H)
      gl.uniform2f(uMouse, (ptr.x * dpr * 2 - W) / mn, ((H - ptr.y * dpr) * 2 - H) / mn)
      gl.uniform1f(uMk, ptr.k)
    }
    gl.uniform1f(uTime, ((now - t0) / 1000) * cfg.speed)
    gl.drawArrays(gl.TRIANGLES, 0, 6)
  }
  const loop = (now) => {
    draw(now)
    if (visible && !reduce) raf = requestAnimationFrame(loop)
  }

  resize()
  draw(performance.now())
  window.addEventListener("resize", () => { resize(); draw(performance.now()) })
  if (reduce) return true
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(loop)
    }).observe(cv)
  } else raf = requestAnimationFrame(loop)
  return true
}

/* Barra fina de progreso de lectura con el degradado prisma */
function setupProgress() {
  const bar = document.createElement("div")
  bar.className = "prism-progress"
  bar.setAttribute("aria-hidden", "true")
  document.body.appendChild(bar)
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
  }
  update()
  window.addEventListener("scroll", update, { passive: true })
  window.addEventListener("resize", update)
}

/* ---------------------------------------------------------
   7b. Hero orbital: el Sol viaja por el espacio y los
   planetas lo persiguen, así que cada estela es una hélice.
   Elementos orbitales reales (semieje en UA, excentricidad);
   las distancias se comprimen para que todo quepa en pantalla.
   --------------------------------------------------------- */
const ORBIT_PLANETS = [
  // a (UA), e, inclinación y nodo de cada plano (grados), fase inicial, color, tamaño
  { a: 0.387, e: 0.206, inc: 7, node: 48, m0: 3.05, color: "#fff0d0", size: 2.2 },
  { a: 0.723, e: 0.007, inc: 3.4, node: 77, m0: 0.87, color: "#feca57", size: 3.2 },
  { a: 1.0, e: 0.017, inc: 0, node: 0, m0: 6.24, color: "#7cc8ff", size: 3.6 },
  { a: 1.524, e: 0.093, inc: 1.9, node: 50, m0: 0.34, color: "#ff6b6b", size: 2.8 },
  { a: 5.203, e: 0.048, inc: 1.3, node: 100, m0: 0.35, color: "#ffa62e", size: 5 },
  { a: 9.537, e: 0.054, inc: 2.5, node: 114, m0: 5.53, color: "#f5d98b", size: 4.5 },
  { a: 19.19, e: 0.047, inc: 0.8, node: 74, m0: 2.48, color: "#a1b5fe", size: 4 },
  { a: 30.07, e: 0.009, inc: 1.8, node: 132, m0: 4.47, color: "#2f8fe0", size: 4.2 },
]

function setupOrbit() {
  const cv = $("canvas[data-orbit]")
  if (!cv) return
  const ctx = cv.getContext("2d", { alpha: false })
  if (!ctx) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const YEAR_SECONDS = 17 // un año terrestre dura 17 s en pantalla
  const COMPRESS = 0.36 // distancia dibujada = a^0.36
  const DRIFT = 1.45 // cuánto avanza el Sol por año (en unidades de dibujo)
  const TRAIL_YEARS = 2.6
  const MAX_TURNS = 2.6
  const SAMPLES = 150
  const BINS = 30
  const TAU = Math.PI * 2
  const RAD = Math.PI / 180

  const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255] }

  // Ejes de la escena (vista: x a la derecha, y arriba, z hacia quien mira).
  // El Sol avanza hacia arriba a la derecha y un poco hacia el frente; el plano
  // de las órbitas está inclinado unos 60° respecto a esa dirección.
  const DIR = norm([0.55, 0.42, 0.72])
  const ECL = norm([DIR[0] - 0.32, DIR[1] + 0.36, DIR[2] - 0.05])
  const E1 = norm(cross(ECL, DIR))
  const E2 = cross(ECL, E1)

  const bodies = ORBIT_PLANETS.map((p) => {
    // Plano propio de cada planeta: la eclíptica girada por su inclinación (exagerada x3)
    const i = p.inc * 3 * RAD, nd = p.node * RAD
    const n = norm([
      ECL[0] + Math.sin(i) * (Math.cos(nd) * E1[0] + Math.sin(nd) * E2[0]),
      ECL[1] + Math.sin(i) * (Math.cos(nd) * E1[1] + Math.sin(nd) * E2[1]),
      ECL[2] + Math.sin(i) * (Math.cos(nd) * E1[2] + Math.sin(nd) * E2[2]),
    ])
    const u = norm([E1[0] - dot(E1, n) * n[0], E1[1] - dot(E1, n) * n[1], E1[2] - dot(E1, n) * n[2]])
    const w = cross(n, u)
    const period = Math.pow(p.a, 1.5) // años (tercera ley de Kepler)
    return { ...p, u, w, period, r: Math.pow(p.a, COMPRESS), e: Math.min(0.25, p.e * 1.4), rgb: rgb(p.color) }
  })

  // Posición de un planeta respecto al Sol en el año `t` (ecuación de Kepler)
  const out = [0, 0, 0]
  function rel(b, t) {
    const M = b.m0 + (TAU * t) / b.period
    let E = M
    for (let k = 0; k < 5; k++) E -= (E - b.e * Math.sin(E) - M) / (1 - b.e * Math.cos(E))
    const x = b.r * (Math.cos(E) - b.e)
    const y = b.r * Math.sqrt(1 - b.e * b.e) * Math.sin(E)
    out[0] = x * b.u[0] + y * b.w[0]
    out[1] = x * b.u[1] + y * b.w[1]
    out[2] = x * b.u[2] + y * b.w[2]
    return out
  }

  // Cámara: perspectiva con un giro leve que sigue al mouse
  let w = 0, h = 0, dpr = 1, cx = 0, cy = 0, unit = 1, focal = 10, mobile = false
  let yaw = 0, pitch = 0, yawT = 0, pitchT = 0
  const P = { x: 0, y: 0, s: 1, ok: false }
  function project(x, y, z) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
    const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw
    const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp
    const d = focal - z2
    if (d < 0.6) { P.ok = false; return P }
    const s = focal / d
    P.x = cx + x1 * unit * s
    P.y = cy - y2 * unit * s
    P.s = s
    P.ok = true
    return P
  }

  // Halo precalculado por color
  const sprites = new Map()
  function glow(color) {
    if (sprites.has(color)) return sprites.get(color)
    const c = document.createElement("canvas"), R = 48
    c.width = c.height = R * 2
    const g = c.getContext("2d"), [r, gg, b] = rgb(color)
    const grad = g.createRadialGradient(R, R, 0, R, R, R)
    grad.addColorStop(0, "rgba(255,255,255,1)")
    grad.addColorStop(0.14, `rgba(${r},${gg},${b},0.95)`)
    grad.addColorStop(0.38, `rgba(${r},${gg},${b},0.22)`)
    grad.addColorStop(1, `rgba(${r},${gg},${b},0)`)
    g.fillStyle = grad
    g.fillRect(0, 0, R * 2, R * 2)
    sprites.set(color, c)
    return c
  }

  // Estrellas: puntos en pantalla que fluyen en sentido contrario al viaje del Sol
  let stars = []
  let flowX = 0, flowY = 0
  function seedStars() {
    const count = Math.round(Math.min(1400, (w * h) / 900))
    let seed = 20261220
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
    stars = Array.from({ length: count }, () => {
      const r = rnd()
      return {
        x: rnd() * w, y: rnd() * h,
        z: 0.2 + Math.pow(rnd(), 2) * 0.8, // cercanía: las cercanas se mueven y brillan más
        ph: rnd() * TAU,
        c: r > 0.93 ? "254,202,87" : r < 0.06 ? "161,181,254" : "255,255,255",
      }
    })
  }

  function resize() {
    const r = cv.getBoundingClientRect()
    const nw = Math.max(1, r.width), nh = Math.max(1, r.height)
    dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    if (nw === w && nh === h) return
    w = nw; h = nh
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    mobile = w < 900
    const viewR = mobile ? 2.2 : 3.2
    unit = (Math.min(w, h * 1.15) * 0.5) / viewR
    focal = viewR * 3.1
    cx = w * (mobile ? 0.6 : 0.77)
    cy = h * 0.44
    if (mobile) {
      // En el teléfono, la animación va en la franja libre entre los botones y el pie
      const top = $(".hero__actions"), foot = $(".hero__facts")
      if (top && foot) {
        const base = cv.getBoundingClientRect().top
        cy = (top.getBoundingClientRect().bottom + foot.getBoundingClientRect().top) / 2 - base
      }
    }
    // Dirección de flujo de las estrellas: el opuesto del viaje del Sol, en pantalla
    const l = Math.hypot(DIR[0], DIR[1]) || 1
    flowX = -DIR[0] / l; flowY = DIR[1] / l
    seedStars()
  }

  function drawStars(t, dt) {
    for (const s of stars) {
      s.x += flowX * s.z * 7 * dt; s.y += flowY * s.z * 7 * dt
      if (s.x < -2) s.x += w + 4; else if (s.x > w + 2) s.x -= w + 4
      if (s.y < -2) s.y += h + 4; else if (s.y > h + 2) s.y -= h + 4
      const a = s.z * (0.55 + 0.45 * Math.sin(t * 1.7 + s.ph)) * 0.85
      ctx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`
      const size = s.z > 0.85 ? 1.6 : 1
      ctx.fillRect(s.x, s.y, size, size)
    }
  }

  // Estela de un planeta: de la posición actual hacia atrás en el tiempo.
  // En el marco del Sol, el pasado queda desplazado hacia -DIR: eso dibuja la hélice.
  const xs = new Float32Array(SAMPLES + 1), ys = new Float32Array(SAMPLES + 1), ss = new Float32Array(SAMPLES + 1)
  const okk = new Uint8Array(SAMPLES + 1)
  function drawTrail(b, t) {
    const span = Math.min(TRAIL_YEARS, b.period * MAX_TURNS)
    for (let k = 0; k <= SAMPLES; k++) {
      const back = (span * k) / SAMPLES
      const p = rel(b, t - back)
      const q = project(p[0] - DIR[0] * DRIFT * back, p[1] - DIR[1] * DRIFT * back, p[2] - DIR[2] * DRIFT * back)
      xs[k] = q.x; ys[k] = q.y; ss[k] = q.s; okk[k] = q.ok ? 1 : 0
    }
    const [r, g, bl] = b.rgb
    const per = SAMPLES / BINS
    for (let bin = 0; bin < BINS; bin++) {
      const k0 = Math.floor(bin * per), k1 = Math.min(SAMPLES, Math.ceil((bin + 1) * per))
      const fade = Math.pow(1 - bin / BINS, 1.7)
      const depth = Math.min(1.25, Math.max(0.35, ss[k0]))
      const alpha = fade * depth * 0.85
      if (alpha < 0.01) continue
      ctx.beginPath()
      let started = false
      for (let k = k0; k <= k1; k++) {
        if (!okk[k]) { started = false; continue }
        started ? ctx.lineTo(xs[k], ys[k]) : ctx.moveTo(xs[k], ys[k])
        started = true
      }
      if (bin < 4) {
        ctx.strokeStyle = `rgba(${r},${g},${bl},${(alpha * 0.18).toFixed(3)})`
        ctx.lineWidth = 5
        ctx.stroke()
      }
      ctx.strokeStyle = `rgba(${r},${g},${bl},${alpha.toFixed(3)})`
      ctx.lineWidth = 1.15 + (bin < 6 ? 0.5 : 0)
      ctx.stroke()
    }
    if (okk[0]) {
      const sz = b.size * 6 * Math.min(1.3, ss[0])
      ctx.drawImage(glow(b.color), xs[0] - sz / 2, ys[0] - sz / 2, sz, sz)
    }
  }

  // Rastro del Sol: una línea de luz hacia donde viene
  function drawSun(t) {
    const len = DRIFT * 5
    const steps = 24
    for (let i = 0; i < steps; i++) {
      const a0 = (len * i) / steps, a1 = (len * (i + 1)) / steps
      const p0 = project(-DIR[0] * a0, -DIR[1] * a0, -DIR[2] * a0)
      if (!p0.ok) continue
      const x0 = p0.x, y0 = p0.y
      const p1 = project(-DIR[0] * a1, -DIR[1] * a1, -DIR[2] * a1)
      if (!p1.ok) continue
      const f = Math.pow(1 - i / steps, 1.4)
      ctx.strokeStyle = `rgba(255,236,190,${(f * 0.55).toFixed(3)})`
      ctx.lineWidth = 1.6
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(p1.x, p1.y); ctx.stroke()
      ctx.strokeStyle = `rgba(254,202,87,${(f * 0.12).toFixed(3)})`
      ctx.lineWidth = 7
      ctx.stroke()
    }
    const s = project(0, 0, 0)
    const pulse = 1 + Math.sin(t * 2.2) * 0.03
    const R = Math.max(70, Math.min(w, h) * 0.13) * pulse
    const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, R)
    halo.addColorStop(0, "rgba(255,250,235,1)")
    halo.addColorStop(0.08, "rgba(255,240,205,0.95)")
    halo.addColorStop(0.2, "rgba(254,202,87,0.28)")
    halo.addColorStop(0.5, "rgba(254,202,87,0.06)")
    halo.addColorStop(1, "rgba(254,202,87,0)")
    ctx.fillStyle = halo
    ctx.fillRect(s.x - R, s.y - R, R * 2, R * 2)
  }

  // Velo para que el texto se lea sobre la animación y unión suave con la página
  function drawScrim() {
    let g
    if (mobile) {
      g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, "rgba(10,10,12,0.9)")
      g.addColorStop(0.4, "rgba(10,10,12,0.7)")
      g.addColorStop(0.52, "rgba(10,10,12,0)")
    } else {
      g = ctx.createLinearGradient(0, 0, w, 0)
      g.addColorStop(0, "rgba(10,10,12,0.92)")
      g.addColorStop(0.42, "rgba(10,10,12,0.7)")
      g.addColorStop(0.62, "rgba(10,10,12,0)")
    }
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const b = ctx.createLinearGradient(0, h * 0.78, 0, h)
    b.addColorStop(0, "rgba(18,18,18,0)")
    b.addColorStop(1, "rgba(18,18,18,1)")
    ctx.fillStyle = b
    ctx.fillRect(0, h * 0.78, w, h * 0.22)
  }

  function frame(sec, dt) {
    const t = sec / YEAR_SECONDS
    yaw += (yawT - yaw) * Math.min(1, dt * 2.5)
    pitch += (pitchT - pitch) * Math.min(1, dt * 2.5)
    ctx.globalCompositeOperation = "source-over"
    ctx.fillStyle = "#0a0a0c"
    ctx.fillRect(0, 0, w, h)
    drawStars(sec, dt)
    ctx.globalCompositeOperation = "lighter"
    drawSun(sec)
    for (let i = bodies.length - 1; i >= 0; i--) drawTrail(bodies[i], t)
    ctx.globalCompositeOperation = "source-over"
    drawScrim()
  }

  // Interacción: la vista gira apenas hacia el puntero
  const hero = cv.parentElement
  if (!reduce && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect()
      yawT = ((e.clientX - r.left) / r.width - 0.5) * 0.22
      pitchT = ((e.clientY - r.top) / r.height - 0.5) * 0.14
    })
    hero.addEventListener("pointerleave", () => { yawT = 0; pitchT = 0 })
  }

  resize()
  const START = 2.2 * YEAR_SECONDS // arranca con las estelas ya formadas
  if (reduce) {
    frame(START, 0)
    window.addEventListener("resize", () => { resize(); frame(START, 0) })
    return
  }

  let raf = 0, last = 0, clock = START, visible = true
  const loop = (ms) => {
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0
    last = ms
    clock += dt
    frame(clock, dt)
    raf = requestAnimationFrame(loop)
  }
  const play = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(loop) } }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }
  window.addEventListener("resize", () => { resize(); if (!raf) frame(clock, 0) })
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()))
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? play() : stop() }).observe(cv)
  }
  frame(clock, 0)
  play()
}

/* ---------------------------------------------------------
   7c'. Distorsión de luz en el agujero negro de la foto.
   Un shader dibuja la misma imagen de fondo y, solo alrededor
   del anillo, la curva como una lente gravitacional: atrae la
   luz cercana, gira en un remolino lento y pulsa un brillo.
   --------------------------------------------------------- */
const LENS_IMG = { w: 2400, h: 1000, ringX: 687, ringY: 278, ringR: 60, crop: [307, 0, 760, 760] }

const LENS_FS = `
precision highp float;
uniform sampler2D img;  // recorte de la foto alrededor del anillo
uniform vec2 res;       // tamaño del canvas en px
uniform vec2 cropOff;   // esquina del recorte en px
uniform vec2 cropSize;  // tamaño del recorte en px
uniform vec2 ring;      // centro del anillo en px
uniform float R;        // radio del anillo en px
uniform float time;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 d = px - ring;
  float r = length(d);
  float k = R * R / (r * r + R * R * 0.5);           // fuerza: alta cerca del anillo
  float zone = 1.0 - smoothstep(R * 2.2, R * 5.5, r);
  // Dentro del anillo casi no hay distorsión: la línea del medio se mantiene recta
  float inner = smoothstep(R * 0.9, R * 1.8, r);

  // Lente: la luz se curva hacia el centro y "respira"
  float pull = (0.22 + 0.1 * sin(time * 0.9)) * k * zone * (0.15 + 0.85 * inner);
  // Remolino alrededor del anillo
  float a = (0.38 + 0.18 * sin(time * 0.55)) * k * zone * inner;
  mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
  vec2 q = rot * (d * (1.0 - pull));
  // Calor: ondulación que sube
  vec2 sh = vec2(noise(px * 0.05 + vec2(0.0, time * 1.6)), noise(px * 0.05 + vec2(7.3, time * 1.3))) - 0.5;
  q += sh * 6.0 * (1.0 - smoothstep(R * 0.7, R * 4.0, r)) * (0.1 + 0.9 * inner);

  vec2 uv = (ring + q - cropOff) / cropSize;
  vec3 col = texture2D(img, clamp(uv, vec2(0.002), vec2(0.998))).rgb;

  // Brillo que pulsa
  float pulse = 0.5 + 0.5 * sin(time * 1.3);
  float glow = exp(-pow(max(r - R * 0.8, 0.0) / (R * 1.5), 1.1)) * (0.08 + 0.12 * pulse);
  col += vec3(1.0, 0.93, 0.82) * glow;
  // Fuera del círculo el canvas es transparente: se ve la foto original
  float vis = 1.0 - smoothstep(R * 4.0, R * 5.8, r);
  gl_FragColor = vec4(col * vis, vis);
}`

function setupLens() {
  const cv = $("canvas[data-lens]")
  if (!cv || !window.LENS_RING) return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const section = cv.parentElement
  let gl
  try { gl = cv.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true }) } catch (e) {}
  if (!gl) return
  const compile = (type, src) => {
    const sh = gl.createShader(type)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(sh)); return null }
    return sh
  }
  const vs = compile(gl.VERTEX_SHADER, "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }")
  const fs = compile(gl.FRAGMENT_SHADER, LENS_FS)
  if (!vs || !fs) return
  const prog = gl.createProgram()
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, "p")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const U = (n) => gl.getUniformLocation(prog, n)
  const uRes = U("res"), uCropOff = U("cropOff"), uCropSize = U("cropSize"), uRing = U("ring"), uR = U("R"), uTime = U("time")

  // Misma posición que el fondo CSS (cover, 0% 50% en escritorio; 22% 0% en el teléfono)
  const resize = () => {
    const r = section.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr))
    cv.width = W; cv.height = H
    gl.viewport(0, 0, W, H)
    const mobile = r.width <= 900
    const s = Math.max(W / LENS_IMG.w, H / LENS_IMG.h)
    const ox = (W - LENS_IMG.w * s) * (mobile ? 0.22 : 0), oy = (H - LENS_IMG.h * s) * (mobile ? 0 : 0.5)
    const [cx, cy, cw, ch] = LENS_IMG.crop
    gl.uniform2f(uRes, W, H)
    gl.uniform2f(uCropOff, ox + cx * s, oy + cy * s)
    gl.uniform2f(uCropSize, cw * s, ch * s)
    gl.uniform2f(uRing, ox + LENS_IMG.ringX * s, oy + LENS_IMG.ringY * s)
    gl.uniform1f(uR, LENS_IMG.ringR * s)
  }

  let raf = 0, visible = false, ready = false
  const t0 = performance.now()
  const draw = () => { gl.uniform1f(uTime, (performance.now() - t0) / 1000); gl.drawArrays(gl.TRIANGLES, 0, 6) }
  const loop = () => { draw(); raf = requestAnimationFrame(loop) }
  const play = () => { if (ready && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop) }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }

  const img = new Image()
  img.onload = () => {
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
    } catch (e) { return }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    resize(); draw()
    ready = true
    cv.classList.add("is-ready")
    play()
  }
  img.src = window.LENS_RING // data URI: funciona también sin servidor

  window.addEventListener("resize", () => { if (ready) { resize(); draw() } })
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()))
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? play() : stop() }).observe(section)
  } else { visible = true; play() }
}

function setupFields() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  $$("canvas[data-field]").forEach((cv) => {
    if (startShader(cv)) return // WebGL disponible: usar el shader
    if (cv.dataset.field === "cta") return
    const ctx = cv.getContext("2d")
    const kind = cv.dataset.field
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true

    const resize = () => {
      const r = cv.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = r.width; h = r.height
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // Ruido suave hecho con senos (sin dependencias)
    const n = (x, y, t) =>
      Math.sin(x * 1.7 + t * 0.6) * 0.5 +
      Math.sin(y * 2.3 - t * 0.4 + x * 0.8) * 0.3 +
      Math.sin((x + y) * 3.1 + t * 0.9) * 0.2

    // Prisma: cada línea se dibuja 3 veces (rojo, amarillo, azul) con mezcla aditiva.
    // Donde los canales coinciden se ve blanco; donde se separan, aparece el arcoíris.
    const PRISM = [
      { c: "254,202,87", o: -1 },
      { c: "47,143,224", o: 0 },
      { c: "255,107,107", o: 1 },
    ]

    // "boost": 0 cuando el canvas entra a la pantalla, 1 cuando está centrado.
    // El efecto se expande (más relieve, más dispersión y más brillo) al acercarse al centro.
    const boostOf = () => {
      const r = cv.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const center = r.top + r.height / 2
      const k = 1 - Math.min(1, Math.abs(center - vh / 2) / (vh * 0.75))
      return k * k * (3 - 2 * k) // suavizado
    }
    let boost = 0
    const ptr = pointerFor(cv)
    // Lente del mouse: separa las líneas alrededor del cursor y abre el prisma
    const lens = (x, y) => {
      if (ptr.k < 0.01) return { push: 0, f: 0 }
      const dx = x - ptr.x, dy = y - ptr.y
      const f = ptr.k * Math.exp(-(dx * dx) / 45000 - (dy * dy) / 16000)
      return { push: (dy / (Math.abs(dy) + 18)) * f * 46, f }
    }

    const drawHero = (t) => {
      // En pantallas estrechas el patrón se calcula sobre un ancho lógico de 900px
      // y se muestra su parte central, para que las ondas no se compriman.
      const uOf = (x) => (x - w / 2) / Math.max(w, 900) + 0.5
      ptr.step()
      boost += (boostOf() - boost) * 0.08
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = "lighter"
      const rows = Math.max(30, Math.round(h / 12))
      const step = 9
      const amp = 1 + boost * 1.6 // el relieve crece al centrarse
      const ridge = (u, v) => {
        const env = Math.pow(Math.sin(Math.PI * u), 1.8)
        const wave = 0.6 + n(u * 3, v * 2, t) + 0.35 * Math.sin(u * 9 - t * 2.2 + v * 4) * boost
        return { env, d: env * (30 + v * 80) * wave * amp }
      }
      const accentRow = Math.round(rows * 0.58)
      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1)
        const baseY = h * 0.1 + v * h * 0.82
        const near = Math.abs(r - accentRow)
        const accent = near === 0
        const halo = Math.max(0, 1 - near / 4) // las líneas vecinas también brillan
        const alpha = accent ? 0.95 : Math.min(0.85, (0.06 + v * 0.16) * (1 + boost * 0.9) + halo * 0.35 * boost)
        for (const ch of PRISM) {
          ctx.beginPath()
          for (let x = 0; x <= w; x += step) {
            const u = uOf(x)
            const { env, d } = ridge(u, v)
            // dispersión dramática: crece con la curvatura, late y se abre con el boost
            const y0 = baseY - d
            const L = lens(x, y0)
            const spread = ((accent ? 9 : 5 + halo * 6) * (0.2 + env) * (1 + 0.7 * Math.sin(t * 1.6 + u * 6 + v * 3)) * (0.6 + boost * 1.6)) + L.f * 14
            const y = y0 + L.push + ch.o * spread
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
          }
          if (accent) {
            ctx.strokeStyle = `rgba(${ch.c},${0.08 + boost * 0.06})`
            ctx.lineWidth = 10 + boost * 8
            ctx.stroke()
            ctx.strokeStyle = `rgba(${ch.c},0.18)`
            ctx.lineWidth = 4
            ctx.stroke()
          }
          ctx.strokeStyle = `rgba(${ch.c},${alpha})`
          ctx.lineWidth = accent ? 2 : 1
          ctx.stroke()
        }
      }
      // Marcador puntual en blanco (sigue al mouse)
      ctx.globalCompositeOperation = "source-over"
      const mx = w * (0.5 + 0.22 * Math.sin(t * 0.25)) * (1 - ptr.k) + ptr.x * ptr.k // el marcador sigue al mouse
      const u = uOf(mx), v = accentRow / (rows - 1)
      const my = h * 0.1 + v * h * 0.82 - ridge(u, v).d
      ctx.fillStyle = "rgba(255,255,255,0.22)"
      ctx.fillRect(mx - 8, my - 8, 16, 16)
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(mx - 3.5, my - 3.5, 7, 7)
      ctx.strokeStyle = "rgba(255,255,255,0.18)"
      ctx.beginPath(); ctx.moveTo(mx, my + 10); ctx.lineTo(mx, h - 44); ctx.stroke()
    }

    const drawContour = (t) => {
      ptr.step()
      boost += (boostOf() - boost) * 0.08
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = "lighter"
      const cx = w / 2, cy = h / 2
      const rings = 26
      // los anillos se expanden hacia fuera al centrarse la sección
      const maxR = Math.hypot(w, h) * (0.42 + 0.22 * boost)
      for (let i = 1; i <= rings; i++) {
        const q = i / rings
        const base = q * maxR
        const accent = i === 9 || i === 15
        const alpha = accent ? 0.75 : Math.min(0.6, (0.05 + q * 0.1) * (1 + boost * 1.2))
        const wob = 0.13 + 0.12 * boost
        // los anillos exteriores se dispersan más, como la luz al salir de un prisma
        const disp = (0.01 + 0.05 * q) * (1 + 0.6 * Math.sin(t * 1.3 + i * 0.6)) * (0.6 + boost * 1.4)
        for (const ch of PRISM) {
          ctx.beginPath()
          for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.06) {
            const k = n(Math.cos(a) * 1.2, Math.sin(a) * 1.2 + i * 0.08, t * 0.7)
            const r = base * (1 + wob * k) * (1 + ch.o * disp)
            let x = cx + Math.cos(a) * r * 1.6
            let y = cy + Math.sin(a) * r * 0.75
            if (ptr.k > 0.01) {
              // el mouse empuja los anillos hacia fuera y separa los colores
              const dx = x - ptr.x, dy = y - ptr.y, dd = Math.hypot(dx, dy) + 1
              const f = ptr.k * Math.exp(-(dd * dd) / 90000)
              const push = f * (80 + ch.o * 26)
              x += (dx / dd) * push
              y += (dy / dd) * push
            }
            a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
          }
          ctx.closePath()
          if (accent) {
            ctx.strokeStyle = `rgba(${ch.c},${0.07 + boost * 0.06})`
            ctx.lineWidth = 9 + boost * 8
            ctx.stroke()
          }
          ctx.strokeStyle = `rgba(${ch.c},${alpha})`
          ctx.lineWidth = accent ? 1.6 : 1
          ctx.stroke()
        }
      }
      ctx.globalCompositeOperation = "source-over"
    }

    const draw = kind === "contour" ? drawContour : drawHero
    const loop = (ms) => {
      draw(ms / 1000 * 0.35)
      if (!reduce && visible) raf = requestAnimationFrame(loop)
    }

    resize()
    draw(0)
    window.addEventListener("resize", () => { resize(); draw(performance.now() / 1000 * 0.35) })
    if (reduce) return
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => {
        visible = en.isIntersecting
        cancelAnimationFrame(raf)
        if (visible) raf = requestAnimationFrame(loop)
      }).observe(cv)
    } else raf = requestAnimationFrame(loop)
  })
}

/* ---------------------------------------------------------
   7d. Passage Gallery: un túnel de proyectos que se recorre.
   Las imágenes van en las cuatro paredes (izquierda, derecha,
   techo y piso). La cámara avanza con el scroll y deriva sola;
   al hacer clic en un proyecto, sale de la pared y vuela al
   centro con su título. Todo con transformaciones CSS 3D.
   --------------------------------------------------------- */
const passage = {
  panels: [], cam: 0, target: 0, drift: 0, focus: null, running: false,
  W: 0, H: 0, P: 800, S: 520, L: 0, slots: 6, rows: 2, cols: 4, order: [],
}

// Celdas por pared: 2 filas en los laterales, 4 columnas en techo y piso.
// Pared: 0 izquierda, 1 derecha, 2 techo, 3 piso
// Cuadrícula: escritorio 2 filas en los laterales y 4 columnas arriba y abajo;
// teléfono (menos de 700 px) más denso: 6 filas y 4 columnas, con celdas casi cuadradas
const passageGrid = () => {
  const v = $(".pg__view")
  return v && v.getBoundingClientRect().width < 700 ? { rows: 6, cols: 4 } : { rows: 2, cols: 4 }
}
const passageCells = () => [passage.rows, passage.rows, passage.cols, passage.cols]
const PASSAGE_WALLS = [0, 2, 1, 3] // orden de reparto: izquierda, techo, derecha, piso
const passageRand = (n) => ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1) % 1

function buildPassage() {
  const world = $(".pg__world")
  if (!world) return
  passage.order = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)]
  Object.assign(passage, passageGrid())
  const PASSAGE_CELLS = passageCells()
  // Cada proyecto aparece varias veces por vuelta del túnel, siempre en el mismo orden,
  // así las repeticiones quedan separadas: 2 en escritorio y 6 en el teléfono (cuadrícula más densa).
  const copies = passage.rows > 2 ? 6 : 2
  const list = Array.from({ length: copies }, () => passage.order).flat()
  const n = list.length
  passage.slots = Math.max(16, Math.ceil(n / copies)) // mismo largo; en el teléfono más imágenes por fila
  const used = new Set()
  const html = list.map((p, k) => {
    const slot = Math.floor((k * passage.slots) / n)
    // la segunda vuelta de la lista va en otra pared, para variar
    let wall = PASSAGE_WALLS[(k + Math.floor(k / passage.order.length)) % 4], lane = Math.floor(passageRand(k + 1) * PASSAGE_CELLS[wall])
    for (let t = 0; used.has(`${slot}-${wall}-${lane}`) && t < 12; t++) {
      lane = (lane + 1) % PASSAGE_CELLS[wall]
      if (t % PASSAGE_CELLS[wall] === PASSAGE_CELLS[wall] - 1) wall = PASSAGE_WALLS[(PASSAGE_WALLS.indexOf(wall) + 1) % 4]
    }
    used.add(`${slot}-${wall}-${lane}`)
    return `<div class="pg__panel" data-id="${p.id}" data-wall="${wall}" data-lane="${lane}" data-slot="${slot}">${thumb(p)}</div>`
  })
  world.innerHTML = html.join("")
  // La rejilla se dibuja en un canvas (líneas suavizadas, sin parpadeo)
  const view = world.parentElement
  if (!$(".pg__lines", view)) view.insertAdjacentHTML("afterbegin", '<canvas class="pg__lines"></canvas>')
  passage.panels = $$(".pg__panel", world).map((el) => ({
    el, id: el.dataset.id, wall: +el.dataset.wall, lane: +el.dataset.lane, slot: +el.dataset.slot,
  }))
  passage.focus = null
  layoutPassage()
  paintPassage()
}

function layoutPassage() {
  const view = $(".pg__view")
  if (!view) return
  const r = view.getBoundingClientRect()
  passage.W = r.width; passage.H = r.height
  const mobile = r.width < 700
  passage.P = Math.round(Math.max(r.width, r.height) * (mobile ? 0.56 : 0.44))
  view.style.perspective = passage.P + "px"
  // Profundidad de cada celda: en el teléfono casi cuadrada, como el resto de la cuadrícula
  passage.S = mobile
    ? Math.round(Math.max(r.height / passage.rows, r.width / passage.cols) * 1.05)
    : Math.round(Math.max(r.width, r.height) * 0.36)
  passage.L = passage.S * passage.slots
  const hw = passage.W / 2, hh = passage.H / 2, S = passage.S, L = passage.L
  // Canvas de la rejilla, a la resolución de la pantalla
  const cv = $(".pg__lines", view)
  if (cv) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    cv.width = Math.round(passage.W * dpr); cv.height = Math.round(passage.H * dpr)
    passage.ctx = cv.getContext("2d")
    passage.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  // Cada imagen ocupa su celda de la cuadrícula, con un pequeño margen
  for (const p of passage.panels) {
    const side = p.wall < 2
    p.w = S * 0.86
    p.h = side ? (passage.H / passage.rows) * 0.86 : (passage.W / passage.cols) * 0.86
    if (!side) [p.w, p.h] = [p.h, p.w] // en techo y piso el ancho va a lo largo del túnel
    if (p !== passage.focus) setPanelSize(p, p.w, p.h)
  }
}

function setPanelSize(p, w, h) {
  const s = p.el.style
  s.width = w + "px"; s.height = h + "px"; s.marginLeft = -w / 2 + "px"; s.marginTop = -h / 2 + "px"
}

// Posición de una imagen en su pared para la cámara actual
function panelPose(p) {
  const { W, H, S, L, P, cam } = passage
  const hw = W / 2, hh = H / 2
  let z = (((-p.slot * S + cam) % L) + L) % L - (L - S) // de -(L-S) (lejos) a S (cerca)
  // Centro de la celda: 2 filas en los laterales (alto/2) y 4 columnas en techo y piso (ancho/4)
  const { rows, cols } = passage
  const off = p.wall < 2 ? (p.lane - (rows - 1) / 2) * (H / rows) : (p.lane - (cols - 1) / 2) * (W / cols)
  const e = 1 // la imagen va 1 px delante de la rejilla
  let tf
  if (p.wall === 0) tf = `translate3d(${-hw + e}px,${off}px,${z}px) rotateY(90deg)`
  else if (p.wall === 1) tf = `translate3d(${hw - e}px,${off}px,${z}px) rotateY(-90deg)`
  else if (p.wall === 2) tf = `translate3d(${off}px,${-hh + e}px,${z}px) rotateX(-90deg)`
  else tf = `translate3d(${off}px,${hh - e}px,${z}px) rotateX(90deg)`
  // Profundidad: al fondo nacen tenues y desenfocadas; al acercarse se aclaran y enfocan
  const far = Math.min(1, Math.max(0, (-z - S * 0.5) / (L - S * 1.5))) // 0 cerca · 1 al fondo
  const born = Math.min(1, Math.max(0, (z + (L - S)) / (S * 1.6)))      // aparición suave al nacer
  const gone = z > P * 0.6
  return {
    tf,
    opacity: gone ? 0 : born * (1 - far * 0.55),
    blur: (far * far * 12).toFixed(2) + "px",
    bright: (1 - far * 0.55).toFixed(3),
    z,
  }
}

function paintPassage() {
  for (const p of passage.panels) {
    if (p === passage.focus || p.returning) continue
    const pose = panelPose(p)
    p.el.style.transform = pose.tf
    p.el.style.opacity = pose.opacity
    p.el.style.setProperty("--pg-blur", pose.blur)
    p.el.style.setProperty("--pg-bright", pose.bright)
    p.el.style.visibility = pose.opacity < 0.02 ? "hidden" : "visible"
  }
  drawPassageGrid()
}

// Rejilla del túnel: líneas a lo largo del pasillo (bordes y divisiones de celdas)
// y anillos entre una fila de imágenes y la siguiente. Proyección igual a la de CSS.
function drawPassageGrid() {
  const ctx = passage.ctx
  if (!ctx) return
  const { W, H, S, L, P, cam } = passage
  const hw = W / 2, hh = H / 2, cx = W / 2, cy = H / 2
  const zNear = Math.min(S, P * 0.82), zFar = -(L - S) // la rejilla termina donde nacen las imágenes
  const pr = (x, y, z) => { const k = P / (P - z); return [cx + x * k, cy + y * k] }
  const fade = (z) => Math.max(0, Math.min(1, 1 - (-z - S) / (L - S * 1.6)))
  ctx.clearRect(0, 0, W, H)
  ctx.lineCap = "butt"
  // Líneas a lo largo del pasillo: bordes y divisiones de celdas
  const along = [
    ...Array.from({ length: passage.rows + 1 }, (_, i) => -hh + (i * H) / passage.rows)
      .flatMap((y) => [[-hw, y], [hw, y]]), // laterales: 2 filas (6 en el teléfono)
    ...Array.from({ length: passage.cols + 1 }, (_, i) => -hw + (i * W) / passage.cols)
      .flatMap((x) => [[x, -hh], [x, hh]]), // techo y piso: 4 columnas
  ]
  // Se dibujan por tramos de profundidad con la misma opacidad y grosor que los anillos
  const step = S / 2
  for (let z0 = zNear; z0 > zFar; z0 -= step) {
    const z1 = Math.max(zFar, z0 - step)
    const f = fade((z0 + z1) / 2)
    if (f < 0.01) break
    ctx.strokeStyle = `rgba(92,92,100,${(0.04 + 0.5 * Math.pow(f, 1.8)).toFixed(3)})` // gris
    ctx.lineWidth = 0.6 + 0.4 * f // máximo 1 px de cerca
    ctx.beginPath()
    for (const [x, y] of along) {
      const a0 = pr(x, y, z0), a1 = pr(x, y, z1)
      ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1])
    }
    ctx.stroke()
  }
  // Anillos: justo entre filas de imágenes (centro de fila ± S/2)
  const c = ((cam % S) + S) % S
  for (let z = c + S / 2; z > zFar; z -= S) {
    if (z > zNear) continue
    const f = fade(z)
    if (f < 0.02) break
    const k = P / (P - z)
    // Cerca: más nítidos y marcados; al fondo: cada vez más tenues
    ctx.strokeStyle = `rgba(92,92,100,${(0.04 + 0.5 * Math.pow(f, 1.8)).toFixed(3)})` // gris
    ctx.lineWidth = 0.6 + 0.4 * f // máximo 1 px de cerca
    ctx.strokeRect(cx - hw * k, cy - hh * k, W * k, H * k)
  }
  ctx.lineWidth = 1
}

// Llevar un proyecto al centro, de frente
function focusPassage(panel) {
  const sec = $("#workGallery")
  if (!panel || !sec) return
  if (passage.focus && passage.focus !== panel) unfocusPassage(true)
  passage.focus = panel
  const vw = passage.W
  const w = Math.min(vw * (vw < 700 ? 0.84 : 0.5), 760), h = w * 0.62
  const el = panel.el
  el.classList.add("is-focus")
  el.style.visibility = "visible"
  el.style.transition = "transform 0.9s var(--ease), width 0.9s var(--ease), height 0.9s var(--ease), margin 0.9s var(--ease), opacity 0.5s"
  requestAnimationFrame(() => {
    setPanelSize(panel, w, h)
    el.style.transform = `translate3d(0,${-passage.H * 0.06}px,0px)`
    el.style.opacity = 1
  })
  sec.classList.add("is-focus")
  const idx = passage.order.findIndex((p) => p.id === panel.id)
  const proj = passage.order[idx]
  const pad = (n) => String(n).padStart(2, "0")
  $(".pg__title", sec).textContent = proj.title
  $(".pg__count", sec).textContent = `${pad(idx + 1)} / ${pad(passage.order.length)} · ${tx(proj.type)}`
  $(".pg__open", sec).dataset.project = proj.id
}

function unfocusPassage(instant) {
  const p = passage.focus
  const sec = $("#workGallery")
  if (!p) return
  passage.focus = null
  sec && sec.classList.remove("is-focus")
  p.el.classList.remove("is-focus")
  const pose = panelPose(p)
  if (instant) {
    p.el.style.transition = ""
    setPanelSize(p, p.w, p.h)
    return
  }
  p.returning = true
  setPanelSize(p, p.w, p.h)
  p.el.style.transform = pose.tf
  p.el.style.opacity = pose.opacity
  setTimeout(() => { p.el.style.transition = ""; p.returning = false }, 900)
}

function setupPassage() {
  const sec = $("#workGallery")
  if (!sec || !$(".pg__view", sec)) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let raf = 0, last = performance.now(), lastScroll = window.scrollY, idleSince = 0

  const tick = (now) => {
    const dt = Math.min(now - last, 64)
    last = now
    const range = sec.offsetHeight - window.innerHeight
    const top = sec.getBoundingClientRect().top
    const progress = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 0
    if (window.scrollY !== lastScroll) { lastScroll = window.scrollY; idleSince = now }
    if (!passage.focus) {
      // Deriva lenta hacia adelante cuando nadie desplaza la página
      if (!reduce && now - idleSince > 500) passage.drift += dt * 0.30 // ~300 px/s
      passage.target = progress * passage.L * 1.6 + passage.drift
      passage.cam += (passage.target - passage.cam) * 0.09
      paintPassage()
    }
    if (passage.running) raf = requestAnimationFrame(tick)
  }
  const start = () => { if (passage.running) return; passage.running = true; last = performance.now(); raf = requestAnimationFrame(tick) }
  const stop = () => { passage.running = false; cancelAnimationFrame(raf) }

  // Clic en una imagen del túnel: al centro. Clic en la imagen enfocada o fuera: vuelve a su pared.
  sec.addEventListener("click", (e) => {
    if (e.target.closest(".pg__open")) return // abre el detalle (manejador general de data-project)
    // Botón de ayuda: salir de la galería y bajar a la sección siguiente
    if (e.target.closest(".pg__hint")) {
      const navH = ($("#nav") && $("#nav").offsetHeight) || 0
      window.scrollTo({ top: sec.getBoundingClientRect().bottom + window.scrollY - navH, behavior: reduce ? "auto" : "smooth" })
      return
    }
    // Con un proyecto abierto, cualquier clic (también sobre otra imagen) solo lo cierra
    if (passage.focus) {
      if (e.target.closest(".pg__caption")) return
      unfocusPassage()
      return
    }
    const el = e.target.closest(".pg__panel")
    if (el) focusPassage(passage.panels.find((p) => p.el === el))
  })
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && passage.focus) unfocusPassage() })
  // Teclado: al enfocar un proyecto de la lista accesible, el túnel lo trae al centro
  sec.addEventListener("focusin", (e) => {
    const b = e.target.closest("[data-pass]")
    if (!b) return
    const id = b.dataset.pass
    const near = passage.panels
      .filter((p) => p.id === id)
      .map((p) => ({ p, z: panelPose(p).z }))
      .filter((o) => o.z < 0)
      .sort((a, b) => b.z - a.z)[0]
    if (near) focusPassage(near.p)
  })
  // Al alejarse de la galería, lo enfocado vuelve a su pared
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) start()
      else { stop(); unfocusPassage(true) }
    }).observe(sec)
  } else start()
  window.addEventListener("resize", () => {
    const g = passageGrid()
    if (g.rows !== passage.rows || g.cols !== passage.cols) { unfocusPassage(true); buildPassage() } // cambia la cuadrícula
    else { layoutPassage(); paintPassage() }
  })
}

/* ---------------------------------------------------------
   7e. Sin clic derecho, sin selección de texto y sin arrastrar
   imágenes. Los campos de texto (formulario) siguen funcionando
   normal para poder escribir, copiar y pegar.
   --------------------------------------------------------- */
function setupProtect() {
  const editable = (el) => el && el.closest && el.closest("input, textarea, select, [contenteditable]")
  document.addEventListener("contextmenu", (e) => { if (!editable(e.target)) e.preventDefault() })
  document.addEventListener("selectstart", (e) => { if (!editable(e.target)) e.preventDefault() })
  document.addEventListener("dragstart", (e) => { if (e.target.closest && e.target.closest("img, a")) e.preventDefault() })
}

/* ---------------------------------------------------------
   8. Navegación y animaciones
   --------------------------------------------------------- */
function setupNav() {
  const nav = $("#nav")
  const toggle = $("#navToggle")
  const menu = $("#navMenu")

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10)
  onScroll()
  window.addEventListener("scroll", onScroll, { passive: true })

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open")
    toggle.setAttribute("aria-expanded", open)
    toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"))
  })
  $$("a", menu).forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open")
      toggle.setAttribute("aria-expanded", "false")
    }),
  )

  $$(".lang__btn").forEach((b) => b.addEventListener("click", () => switchLang(b.dataset.lang)))
  // Enlaces a la otra versión (p. ej. "Español" en el footer): guardan el idioma elegido,
  // para que al llegar no nos devuelva al idioma recordado.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[hreflang]")
    if (!a || !I18N[a.hreflang]) return
    try {
      localStorage.setItem(LANG_KEY, a.hreflang)
    } catch (err) {}
  })

  // Menú desplegable de servicios: hover en escritorio, clic en todos
  const dd = $("#servicesMenu")
  if (dd) {
    const btn = $("button", dd)
    const set = (open) => {
      dd.classList.toggle("is-open", open)
      btn.setAttribute("aria-expanded", open)
    }
    const hoverable = window.matchMedia("(hover: hover) and (min-width: 901px)")
    let timer
    dd.addEventListener("mouseenter", () => { if (hoverable.matches) { clearTimeout(timer); set(true) } })
    dd.addEventListener("mouseleave", () => { if (hoverable.matches) timer = setTimeout(() => set(false), 120) })
    btn.addEventListener("click", () => set(!dd.classList.contains("is-open")))
    $$("a", dd).forEach((a) => a.addEventListener("click", () => set(false)))
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) set(false) })
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false) })
  }

  // Resaltar sección activa: solo la que cruza el centro de la pantalla.
  // Si el centro cae en una zona sin enlace (hero, FAQ, contacto…), no se marca ninguno.
  const links = $$('.nav__link[href^="#"]')
  const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean)
  if (!sections.length) return
  let ticking = false
  const update = () => {
    ticking = false
    const mid = window.innerHeight / 2
    const current = sections.find((sec) => {
      const r = sec.getBoundingClientRect()
      return r.top <= mid && r.bottom > mid
    })
    links.forEach((l) => l.classList.toggle("is-active", !!current && l.getAttribute("href") === `#${current.id}`))
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update) }
  }, { passive: true })
  window.addEventListener("resize", update)
  update()
}

const revealIO =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-visible")
              revealIO.unobserve(en.target)
            }
          })
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      )
    : null

function observeReveal(root = document) {
  $$(".reveal:not(.is-visible)", root).forEach((el, i) => {
    if (!revealIO) return el.classList.add("is-visible")
    el.style.transitionDelay = `${(i % 4) * 60}ms`
    revealIO.observe(el)
  })
}

/* ---------------------------------------------------------
   9. Inicio
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const arrivedWithRef = setupReferral()
  setupFilters()
  setupContactLinks()
  setupAsk()
  setupReferForm()
  setupReviews()
  setupNav()
  applyLang(loadLang()) // también dibuja los proyectos
  setupModal()
  setupPortfolio()
  setupFields()
  setupOrbit()
  setupLens()
  setupPassage()
  setupProtect()
  setupProgress()
  observeReveal()
  const y = $("#year")
  if (y) y.textContent = new Date().getFullYear()
  // Llegó con un enlace de referido válido: abre el contacto con su código ya puesto.
  arrivedWithRef.then((code) => {
    if (code) setTimeout(() => openAsk(), 400)
  })
})
