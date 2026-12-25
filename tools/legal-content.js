/* =========================================================
   OtreDev — textos legales (inglés y español)
   Los usa tools/prerender.js para generar:
     privacy.html, terms.html, referral-terms.html   (inglés)
     es/privacy.html, es/terms.html, es/referral-terms.html
   Edita aquí y vuelve a correr: node tools/prerender.js
   Son plantillas generales: revísalas con un abogado antes de confiar en ellas.
   ========================================================= */
// Fecha de los términos de uso. Las de la política de privacidad y los términos de referidos son
// CONFIG.privacyVersion y CONFIG.referralTermsVersion (script.js): cámbialas si cambias su texto,
// porque quedan registradas con cada aceptación.
const LEGAL_UPDATED = "2026-12-25"

const LEGAL = {
  /* ------------------------------------------------------- */
  privacy: {
    en: `
<p>This Privacy Policy explains what personal information OtreDev collects through <strong>otredev.pages.dev</strong> (the “Site”), why, and what you can do about it. OtreDev is the freelance software practice of Heberto Urribarri, based in Orlando, Florida, USA (“OtreDev”, “I”, “we”).</p>

<h2>1. What we collect</h2>
<h3>Information you send us</h3>
<ul>
  <li><strong>Contact form:</strong> your name, email, phone number (optional), the kind of project you need and your message, plus the page you wrote from, the language of the Site and, if you arrived through a referral link, the referral code. We also record that you accepted this policy: its version and the date and time.</li>
  <li><strong>Referral program application:</strong> your name, email, phone number (optional) and your message. We also record that you accepted this policy and the program terms: their versions and the date and time.</li>
  <li><strong>Reviews:</strong> if you leave one, your name, email, business or role (optional), rating and text, and your acceptance of this policy. If we publish it, <strong>anyone can see your name, business, rating, text, date and the project it is about</strong>. If you are a client, you can also leave it from your private portal. Your email is never published: we only use it to confirm that you are a client. You can ask us to remove your review at any time.</li>
  <li><strong>Conversations:</strong> anything you send us by WhatsApp, email or LinkedIn.</li>
</ul>
<h3>Information collected automatically</h3>
<ul>
  <li><strong>Referral link visits:</strong> when you open the Site with a referral link (<code>?ref=CODE</code>), we count one visit per code and day. To avoid counting you twice we store a one‑way fingerprint (hash) made from your IP address, browser and date; we do <strong>not</strong> store your IP address.</li>
  <li><strong>Your browser’s local storage</strong> (not cookies): your language choice and, if you arrived through a referral link, that code for 30 days, so the person who recommended us gets credit if you contact us later.</li>
  <li><strong>Technical data:</strong> our hosting provider (Cloudflare) processes IP addresses and request data to deliver the Site and protect it from abuse, and fonts are loaded from Google Fonts, which receives your IP address.</li>
</ul>
<p>We do <strong>not</strong> use analytics, advertising or tracking cookies, and we do not sell or rent your personal information.</p>

<h2>2. How we use it</h2>
<ul>
  <li>To answer you, understand your project and send you proposals (steps you request before a contract).</li>
  <li>To run the referral program: approve referrers, credit referred clients, calculate and pay commissions.</li>
  <li>To keep the Site secure, prevent spam and comply with legal, tax and accounting obligations.</li>
</ul>
<h3>Permission to contact you by phone, SMS or WhatsApp</h3>
<p>Giving us your phone number is optional. <strong>If you provide it and accept this policy in one of our forms, you give OtreDev permission to contact you at that number by phone call, text message (SMS) or WhatsApp</strong> about your request, your project or the referral program. Your carrier’s message and data rates may apply. You can withdraw this permission at any time by replying STOP or telling us through any channel, and we will stop calling or messaging you.</p>

<h2>3. Who we share it with</h2>
<ul>
  <li><strong>Service providers</strong> that host and run the Site and our client management system (such as Cloudflare and our database provider), only to provide those services.</li>
  <li><strong>WhatsApp (Meta)</strong>, when you contact us there or we contact you there; its own privacy policy applies.</li>
  <li><strong>Referrers:</strong> if you became our client through someone’s referral link, that person can see your business name, since when you are a client and the commission your first project generates for them. They never see your messages, contact details or other projects.</li>
  <li><strong>Authorities</strong>, when the law requires it.</li>
</ul>

<h2>4. How long we keep it</h2>
<p>Contact requests and conversations are kept while we may work together and up to 3 years after our last contact. Client and referral payment records are kept for as long as tax and accounting laws require. Visit fingerprints are only used to count visits per day. You can ask us to delete your information at any time (see section 6).</p>

<h2>5. Where it is processed</h2>
<p>We work from the United States and our providers may process data in other countries. We choose providers that protect it with appropriate safeguards.</p>

<h2>6. Your choices and rights</h2>
<p>Depending on where you live (for example, in a US state with a privacy law, the European Union, or Colombia under its data protection law), you may have the right to access, correct, delete or receive a copy of your personal information, to object to or limit its use, and to withdraw your consent. To exercise them, write to us at <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> or on WhatsApp at <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a>. We will reply within 30 days and will not discriminate against you for using your rights. You can also clear your browser’s storage at any time to remove the language and referral code saved on your device.</p>

<h2>7. Children</h2>
<p>The Site is for businesses and adults. We do not knowingly collect information from children under 16.</p>

<h2>8. Security</h2>
<p>We use encrypted connections (HTTPS), access controls and providers with strong security practices. No system is 100% secure, so please don’t send sensitive information (such as passwords or card numbers) through the forms.</p>

<h2>9. Changes</h2>
<p>If we change this policy, we will update the date at the top of this page. Important changes will be highlighted on the Site.</p>

<h2>10. Contact</h2>
<p>Heberto Urribarri (OtreDev) · Orlando, Florida, USA · <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> · WhatsApp <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a></p>
`,
    es: `
<p>Esta Política de privacidad explica qué datos personales recoge OtreDev a través de <strong>otredev.pages.dev</strong> (el “Sitio”), para qué y qué puedes hacer al respecto. OtreDev es la actividad como desarrollador freelance de Heberto Urribarri, con sede en Orlando, Florida, EE. UU. (“OtreDev”, “yo”, “nosotros”).</p>

<h2>1. Qué datos recogemos</h2>
<h3>Datos que nos envías</h3>
<ul>
  <li><strong>Formulario de contacto:</strong> tu nombre, email, teléfono (opcional), el tipo de proyecto que necesitas y tu mensaje, además de la página desde la que escribes, el idioma del Sitio y, si llegaste con un enlace de referido, su código. También registramos que aceptaste esta política: su versión y la fecha y hora.</li>
  <li><strong>Solicitud del programa de referidos:</strong> tu nombre, email, teléfono (opcional) y tu mensaje. También registramos que aceptaste esta política y las condiciones del programa: sus versiones y la fecha y hora.</li>
  <li><strong>Reseñas:</strong> si dejas una, tu nombre, email, negocio o cargo (opcional), valoración y texto, y tu aceptación de esta política. Si la publicamos, <strong>cualquiera puede ver tu nombre, negocio, valoración, texto, fecha y el proyecto al que se refiere</strong>. Si eres cliente, también puedes dejarla desde tu portal privado. Tu email nunca se publica: solo lo usamos para confirmar que eres cliente. Puedes pedirnos que quitemos tu reseña en cualquier momento.</li>
  <li><strong>Conversaciones:</strong> lo que nos envíes por WhatsApp, email o LinkedIn.</li>
</ul>
<h3>Datos que se recogen automáticamente</h3>
<ul>
  <li><strong>Visitas con enlace de referido:</strong> cuando abres el Sitio con un enlace de referido (<code>?ref=CODIGO</code>), contamos una visita por código y día. Para no contarte dos veces guardamos una huella irreversible (hash) hecha con tu dirección IP, tu navegador y la fecha; <strong>no</strong> guardamos tu IP.</li>
  <li><strong>Almacenamiento local de tu navegador</strong> (no son cookies): el idioma que elegiste y, si llegaste con un enlace de referido, ese código durante 30 días, para que quien te recomendó reciba el crédito si nos escribes más tarde.</li>
  <li><strong>Datos técnicos:</strong> nuestro proveedor de alojamiento (Cloudflare) procesa direcciones IP y datos de las peticiones para servir el Sitio y protegerlo de abusos, y las fuentes se cargan desde Google Fonts, que recibe tu dirección IP.</li>
</ul>
<p><strong>No</strong> usamos cookies de analítica, publicidad ni seguimiento, y no vendemos ni alquilamos tus datos personales.</p>

<h2>2. Para qué los usamos</h2>
<ul>
  <li>Para responderte, entender tu proyecto y enviarte propuestas (pasos que tú pides antes de un contrato).</li>
  <li>Para gestionar el programa de referidos: aprobar referidos, atribuir los clientes referidos y calcular y pagar comisiones.</li>
  <li>Para mantener el Sitio seguro, evitar spam y cumplir obligaciones legales, fiscales y contables.</li>
</ul>
<h3>Permiso para contactarte por llamada, SMS o WhatsApp</h3>
<p>Darnos tu número de teléfono es opcional. <strong>Si lo indicas y aceptas esta política en uno de nuestros formularios, das permiso a OtreDev para contactarte en ese número por llamada, mensaje de texto (SMS) o WhatsApp</strong> sobre tu solicitud, tu proyecto o el programa de referidos. Tu operador puede cobrarte los mensajes o los datos. Puedes retirar este permiso cuando quieras respondiendo STOP o avisándonos por cualquier medio, y dejaremos de llamarte o escribirte.</p>

<h2>3. Con quién los compartimos</h2>
<ul>
  <li><strong>Proveedores</strong> que alojan y hacen funcionar el Sitio y nuestro sistema de gestión de clientes (como Cloudflare y nuestro proveedor de base de datos), solo para prestar esos servicios.</li>
  <li><strong>WhatsApp (Meta)</strong>, cuando nos contactas o te contactamos por ahí; se aplica su propia política de privacidad.</li>
  <li><strong>Referidos:</strong> si te hiciste cliente con el enlace de alguien, esa persona puede ver el nombre de tu negocio, desde cuándo eres cliente y la comisión que le genera tu primer proyecto. Nunca ve tus mensajes, tus datos de contacto ni tus otros proyectos.</li>
  <li><strong>Autoridades</strong>, cuando la ley lo exija.</li>
</ul>

<h2>4. Cuánto tiempo los guardamos</h2>
<p>Las solicitudes de contacto y conversaciones se guardan mientras podamos trabajar juntos y hasta 3 años después del último contacto. Los registros de clientes y de pagos del programa de referidos se guardan el tiempo que exijan las leyes fiscales y contables. Las huellas de visitas solo sirven para contar las visitas de cada día. Puedes pedirnos que borremos tus datos en cualquier momento (ver apartado 6).</p>

<h2>5. Dónde se procesan</h2>
<p>Trabajamos desde Estados Unidos y nuestros proveedores pueden procesar datos en otros países. Elegimos proveedores que los protegen con garantías adecuadas.</p>

<h2>6. Tus opciones y derechos</h2>
<p>Según dónde vivas (por ejemplo, en un estado de EE. UU. con ley de privacidad, en la Unión Europea o en Colombia bajo su ley de protección de datos), puedes tener derecho a acceder, corregir, borrar o recibir una copia de tus datos, a oponerte o limitar su uso y a retirar tu consentimiento. Para ejercerlos, escríbenos a <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> o por WhatsApp al <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a>. Responderemos en un máximo de 30 días y no te trataremos de forma distinta por ejercerlos. También puedes borrar el almacenamiento de tu navegador para quitar el idioma y el código de referido guardados en tu dispositivo.</p>

<h2>7. Menores</h2>
<p>El Sitio está dirigido a negocios y adultos. No recogemos a sabiendas datos de menores de 16 años.</p>

<h2>8. Seguridad</h2>
<p>Usamos conexiones cifradas (HTTPS), controles de acceso y proveedores con buenas prácticas de seguridad. Ningún sistema es 100% seguro, así que no envíes datos sensibles (como contraseñas o números de tarjeta) por los formularios.</p>

<h2>9. Cambios</h2>
<p>Si cambiamos esta política, actualizaremos la fecha de arriba. Los cambios importantes se destacarán en el Sitio.</p>

<h2>10. Contacto</h2>
<p>Heberto Urribarri (OtreDev) · Orlando, Florida, EE. UU. · <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> · WhatsApp <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a></p>
`,
  },

  /* ------------------------------------------------------- */
  terms: {
    en: `
<p>These Terms of Use govern your use of <strong>otredev.pages.dev</strong> (the “Site”), operated by Heberto Urribarri, a freelance software developer doing business as OtreDev in Orlando, Florida, USA. By using the Site you agree to them.</p>

<h2>1. What the Site is</h2>
<p>The Site describes the services OtreDev offers (websites, web and mobile apps, automation and AI) and shows past work. Nothing on the Site is a binding offer: each project is quoted individually and is governed by the written proposal or contract both parties accept, which prevails over anything on the Site.</p>

<h2>2. Using the Site</h2>
<ul>
  <li>Give accurate information when you contact us and don’t impersonate anyone.</li>
  <li>Don’t send spam, malicious code or automated requests, and don’t try to disrupt or gain unauthorized access to the Site or its services.</li>
  <li>Don’t copy the Site’s design, code or texts to present them as your own.</li>
</ul>

<h2>3. Intellectual property</h2>
<p>The Site’s content, design and code belong to OtreDev unless stated otherwise. Client projects are shown with permission and remain the property of their owners; third‑party names and logos belong to their respective owners. Ownership of the work done for clients is defined in each project’s contract.</p>

<h2>4. Portfolio and external links</h2>
<p>Project descriptions are summaries for reference and may not reflect the current state of each site or app. Links to third‑party sites are provided for convenience; we are not responsible for their content or policies.</p>

<h2>5. Referral program</h2>
<p>Participation in the referral program is governed by the <a href="referral-terms.html">Referral Program Terms</a>.</p>

<h2>6. Privacy</h2>
<p>How we handle personal information is described in the <a href="privacy.html">Privacy Policy</a>.</p>

<h2>7. Disclaimer</h2>
<p>The Site is provided “as is” and “as available”, without warranties of any kind. We try to keep it accurate and online, but we don’t guarantee it will be error‑free or always available.</p>

<h2>8. Limitation of liability</h2>
<p>To the extent permitted by law, OtreDev is not liable for indirect, incidental or consequential damages arising from the use of the Site. This does not limit any obligation under a signed project contract.</p>

<h2>9. Governing law</h2>
<p>These Terms are governed by the laws of the State of Florida, USA, without regard to its conflict‑of‑law rules. Any dispute will be handled in the courts of Orange County, Florida, unless the law of your country gives you a right to a different forum.</p>

<h2>10. Changes and contact</h2>
<p>We may update these Terms; the date at the top shows the latest version. Questions: <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> or WhatsApp <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a>.</p>
`,
    es: `
<p>Estas Condiciones de uso regulan el uso de <strong>otredev.pages.dev</strong> (el “Sitio”), operado por Heberto Urribarri, desarrollador de software freelance que trabaja como OtreDev en Orlando, Florida, EE. UU. Al usar el Sitio las aceptas.</p>

<h2>1. Qué es el Sitio</h2>
<p>El Sitio describe los servicios que ofrece OtreDev (sitios web, apps web y móviles, automatización e IA) y muestra trabajos anteriores. Nada en el Sitio es una oferta vinculante: cada proyecto se cotiza por separado y se rige por la propuesta o el contrato escrito que aceptan ambas partes, que prevalece sobre lo que diga el Sitio.</p>

<h2>2. Uso del Sitio</h2>
<ul>
  <li>Da información veraz cuando nos contactes y no te hagas pasar por otra persona.</li>
  <li>No envíes spam, código malicioso ni peticiones automatizadas, ni intentes interrumpir o acceder sin permiso al Sitio o sus servicios.</li>
  <li>No copies el diseño, el código ni los textos del Sitio para presentarlos como tuyos.</li>
</ul>

<h2>3. Propiedad intelectual</h2>
<p>El contenido, el diseño y el código del Sitio pertenecen a OtreDev salvo que se indique lo contrario. Los proyectos de clientes se muestran con su permiso y siguen siendo de sus dueños; los nombres y logos de terceros pertenecen a sus respectivos titulares. La propiedad del trabajo hecho para cada cliente se define en el contrato de su proyecto.</p>

<h2>4. Portafolio y enlaces externos</h2>
<p>Las descripciones de proyectos son resúmenes orientativos y pueden no reflejar el estado actual de cada sitio o app. Los enlaces a sitios de terceros se ofrecen por comodidad; no somos responsables de su contenido ni de sus políticas.</p>

<h2>5. Programa de referidos</h2>
<p>La participación en el programa de referidos se rige por las <a href="referral-terms.html">Condiciones del programa de referidos</a>.</p>

<h2>6. Privacidad</h2>
<p>Cómo tratamos los datos personales se explica en la <a href="privacy.html">Política de privacidad</a>.</p>

<h2>7. Exención de garantías</h2>
<p>El Sitio se ofrece “tal cual” y “según disponibilidad”, sin garantías de ningún tipo. Intentamos que sea exacto y esté siempre en línea, pero no garantizamos que no tenga errores ni que esté siempre disponible.</p>

<h2>8. Limitación de responsabilidad</h2>
<p>En la medida en que lo permita la ley, OtreDev no responde de daños indirectos, incidentales o consecuentes derivados del uso del Sitio. Esto no limita ninguna obligación de un contrato de proyecto firmado.</p>

<h2>9. Ley aplicable</h2>
<p>Estas Condiciones se rigen por las leyes del Estado de Florida, EE. UU., sin tener en cuenta sus normas de conflicto de leyes. Cualquier disputa se resolverá en los tribunales del condado de Orange, Florida, salvo que la ley de tu país te dé derecho a otro fuero.</p>

<h2>10. Cambios y contacto</h2>
<p>Podemos actualizar estas Condiciones; la fecha de arriba indica la versión vigente. Dudas: <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> o WhatsApp <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a>.</p>
`,
  },

  /* ------------------------------------------------------- */
  referrals: {
    en: `
<div class="legal__summary">
  <h2>In short</h2>
  <ul>
    <li>You earn <strong>10% of the first project</strong> of every client you refer: the project they hire OtreDev for when they first get in touch.</li>
    <li>It is <strong>one commission per client</strong>. Later projects, maintenance plans, subscriptions, hosting and taxes don’t count.</li>
    <li>The client must <strong>contact OtreDev within 30 days</strong> of clicking your link; after that, the reward is void.</li>
    <li>You get paid <strong>only after the client pays</strong> that project, and you can follow the whole process on your private page.</li>
  </ul>
</div>

<p>These terms govern the OtreDev Referral Program (the “Program”), run by Heberto Urribarri, freelance software developer doing business as OtreDev, Orlando, Florida, USA. By requesting a referral link or sharing it, you (the “Referrer”) accept them.</p>

<h2>1. How to join</h2>
<ol>
  <li>Request your link with the form on the Site. Every request is reviewed personally and OtreDev may approve or decline it without giving a reason.</li>
  <li>Once approved, you receive your <strong>referral link</strong> (<code>otredev.pages.dev/?ref=YOURCODE</code>) and a <strong>private page</strong> where you can see visits, contacts, referred clients, commissions and payments.</li>
  <li>Share the link with businesses or people who need a website, an app or an automation.</li>
</ol>

<h2>2. Commission</h2>
<ul>
  <li>The commission is <strong>10% of the value of the referred client’s initial project</strong>: the project for which the client first contacted OtreDev and that is agreed in the first accepted proposal or contract.</li>
  <li>The value counted is the <strong>project price paid by the client, excluding taxes</strong> and excluding third‑party costs passed on to the client (domains, hosting, licenses, paid plugins, advertising budgets and similar).</li>
  <li><strong>Not included:</strong> later or additional projects, changes or extra scope agreed after the initial proposal, maintenance or support plans, subscriptions, hosting and any recurring service — even for the same client.</li>
  <li>Only <strong>one commission per referred client</strong>, paid to a single Referrer.</li>
  <li>The percentage shown on your private page when the client is credited to you is the one that applies to that client. If OtreDev changes the Program’s percentage, it only applies to clients credited afterwards.</li>
</ul>

<h2>3. Qualified referrals</h2>
<p>A referral qualifies when all of the following are true:</p>
<ul>
  <li>The client is <strong>new</strong>: not a current or former client, and not already in conversation with OtreDev about a project in the previous 12 months.</li>
  <li>The client <strong>contacts OtreDev within 30 days of clicking your link</strong> (through the Site’s contact form, WhatsApp or any other channel). If the first contact happens after those 30 days, the referral is not valid and the reward is void. The Site remembers your code in the client’s browser for those 30 days.</li>
  <li>The client accepts a proposal and pays for the initial project.</li>
  <li>You are not referring yourself or a business you own or control.</li>
</ul>
<p>If more than one Referrer claims the same client, the last referral link clicked before the first contact prevails. In case of doubt, OtreDev decides based on the records available.</p>

<h2>4. When you earn and get paid</h2>
<ul>
  <li>The commission is earned <strong>in proportion to what the client pays</strong> for the initial project. For example, if the client pays a 50% deposit, half of your commission is earned; the rest is earned when they pay the balance.</li>
  <li>Commissions are paid <strong>only after OtreDev receives the client’s payment</strong>; nothing is advanced. Earned commissions are paid within the <strong>first 15 days of the month</strong> following the client’s payment, by bank transfer, Zelle, Nequi or another method agreed with you. Each method’s fees may apply.</li>
  <li>If the client doesn’t pay, cancels before paying, or the payment is refunded or reversed, the commission for that amount is not earned; if it was already paid, it will be deducted from future commissions.</li>
  <li>Commissions are calculated from the payments actually received by OtreDev.</li>
</ul>

<h2>5. Your private page</h2>
<p>The whole process is reflected on your private referral page: the visits to your link, the people who contacted OtreDev through it, the clients credited to you, the commission each one generates as they pay, what is pending and every payment made to you. It updates automatically when a client pays or a payment is made to you.</p>


<h2>6. How to promote the Program</h2>
<ul>
  <li>Be honest: don’t promise prices, deadlines, discounts or results on behalf of OtreDev.</li>
  <li>Don’t send spam or unsolicited mass messages, don’t buy ads using the “OtreDev” name, and follow the laws and platform rules where you share your link.</li>
  <li>You are not an employee, partner or agent of OtreDev and cannot sign or commit anything on its behalf.</li>
</ul>

<h2>7. Taxes</h2>
<p>You are responsible for reporting and paying the taxes that apply to your commissions in your country. OtreDev may ask you for the tax information required by law before paying (for example, Form W‑9 if you are a US person).</p>

<h2>8. Privacy and confidentiality</h2>
<p>We process your data as described in the <a href="privacy.html">Privacy Policy</a>. Your private page shows the business names of the clients you referred and your commissions; keep that information confidential and don’t share the link to your private page.</p>

<h2>9. Changes and termination</h2>
<ul>
  <li>OtreDev may change or end the Program at any time. Changes are published on this page with a new date and don’t affect commissions already earned.</li>
  <li>You can leave the Program whenever you want; commissions earned for clients already credited to you will still be paid as those clients pay.</li>
  <li>OtreDev may suspend a Referrer who breaks these terms or acts fraudulently; commissions from fraudulent or non‑qualifying referrals are not paid.</li>
</ul>

<h2>10. Governing law and contact</h2>
<p>These terms are governed by the laws of the State of Florida, USA. Questions about the Program: <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> or WhatsApp <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a>.</p>
`,
    es: `
<div class="legal__summary">
  <h2>En resumen</h2>
  <ul>
    <li>Ganas el <strong>10% del primer proyecto</strong> de cada cliente que recomiendes: el proyecto por el que contrata a OtreDev cuando nos contacta por primera vez.</li>
    <li>Es <strong>una sola comisión por cliente</strong>. No cuentan proyectos posteriores, planes de mantenimiento, suscripciones, hosting ni impuestos.</li>
    <li>El cliente debe <strong>contactar a OtreDev dentro de los 30 días</strong> siguientes a hacer clic en tu enlace; pasado ese plazo, la recompensa se anula.</li>
    <li>Cobras <strong>solo después de que el cliente pague</strong> ese proyecto, y puedes seguir todo el proceso en tu página privada.</li>
  </ul>
</div>

<p>Estas condiciones regulan el Programa de referidos de OtreDev (el “Programa”), gestionado por Heberto Urribarri, desarrollador de software freelance que trabaja como OtreDev en Orlando, Florida, EE. UU. Al pedir un enlace de referido o compartirlo, tú (el “Referido”) las aceptas.</p>

<h2>1. Cómo unirte</h2>
<ol>
  <li>Pide tu enlace con el formulario del Sitio. Cada solicitud se revisa personalmente y OtreDev puede aprobarla o rechazarla sin dar explicaciones.</li>
  <li>Una vez aprobada, recibes tu <strong>enlace de referido</strong> (<code>otredev.pages.dev/?ref=TUCODIGO</code>) y una <strong>página privada</strong> donde ves visitas, contactos, clientes referidos, comisiones y pagos.</li>
  <li>Comparte el enlace con negocios o personas que necesiten una web, una app o una automatización.</li>
</ol>

<h2>2. Comisión</h2>
<ul>
  <li>La comisión es el <strong>10% del valor del proyecto inicial del cliente referido</strong>: el proyecto por el que el cliente contactó a OtreDev por primera vez y que se acuerda en la primera propuesta o contrato aceptado.</li>
  <li>El valor que cuenta es el <strong>precio del proyecto pagado por el cliente, sin impuestos</strong> y sin los costes de terceros que se le trasladan (dominios, hosting, licencias, plugins de pago, presupuestos de publicidad y similares).</li>
  <li><strong>No cuentan:</strong> proyectos posteriores o adicionales, cambios o alcance extra acordados después de la propuesta inicial, planes de mantenimiento o soporte, suscripciones, hosting ni ningún servicio recurrente, aunque sean del mismo cliente.</li>
  <li><strong>Una sola comisión por cliente referido</strong>, para un único Referido.</li>
  <li>Se aplica el porcentaje que aparece en tu página privada cuando el cliente queda a tu nombre. Si OtreDev cambia el porcentaje del Programa, solo afecta a los clientes atribuidos después.</li>
</ul>

<h2>3. Referencias válidas</h2>
<p>Una referencia es válida cuando se cumple todo lo siguiente:</p>
<ul>
  <li>El cliente es <strong>nuevo</strong>: no es ni ha sido cliente, y no estaba ya hablando con OtreDev sobre un proyecto en los 12 meses anteriores.</li>
  <li>El cliente <strong>contacta a OtreDev dentro de los 30 días siguientes a hacer clic en tu enlace</strong> (por el formulario del Sitio, WhatsApp o cualquier otro canal). Si el primer contacto llega después de esos 30 días, la referencia no es válida y la recompensa se anula. El Sitio recuerda tu código en el navegador del cliente durante esos 30 días.</li>
  <li>El cliente acepta una propuesta y paga el proyecto inicial.</li>
  <li>No te recomiendas a ti mismo ni a un negocio que sea tuyo o que controles.</li>
</ul>
<p>Si más de un Referido reclama el mismo cliente, prevalece el último enlace de referido en el que se hizo clic antes del primer contacto. En caso de duda, OtreDev decide según los registros disponibles.</p>

<h2>4. Cuándo la ganas y cuándo cobras</h2>
<ul>
  <li>La comisión se gana <strong>en proporción a lo que el cliente paga</strong> del proyecto inicial. Por ejemplo, si el cliente paga un anticipo del 50%, ganas la mitad de tu comisión; el resto, cuando pague el saldo.</li>
  <li>Las comisiones se pagan <strong>solo después de que OtreDev reciba el pago del cliente</strong>; no se adelanta nada. Las comisiones ganadas se pagan en los <strong>primeros 15 días del mes</strong> siguiente al pago del cliente, por transferencia bancaria, Zelle, Nequi u otro método acordado contigo. Pueden aplicarse las comisiones de cada método.</li>
  <li>Si el cliente no paga, cancela antes de pagar, o el pago se devuelve o revierte, la comisión de ese importe no se gana; si ya se pagó, se descontará de comisiones futuras.</li>
  <li>Las comisiones se calculan con los pagos que OtreDev recibe de verdad.</li>
</ul>

<h2>5. Tu página privada</h2>
<p>Todo el proceso se refleja en tu página privada de referidos: las visitas a tu enlace, las personas que contactaron a OtreDev con él, los clientes que quedan a tu nombre, la comisión que genera cada uno a medida que paga, lo pendiente y cada pago que se te hace. Se actualiza sola cuando un cliente paga o cuando se te hace un pago.</p>


<h2>6. Cómo promocionar el Programa</h2>
<ul>
  <li>Sé honesto: no prometas precios, plazos, descuentos ni resultados en nombre de OtreDev.</li>
  <li>No envíes spam ni mensajes masivos no solicitados, no compres anuncios con el nombre “OtreDev” y cumple las leyes y las normas de las plataformas donde compartas tu enlace.</li>
  <li>No eres empleado, socio ni agente de OtreDev y no puedes firmar ni comprometer nada en su nombre.</li>
</ul>

<h2>7. Impuestos</h2>
<p>Eres responsable de declarar y pagar los impuestos que correspondan a tus comisiones en tu país. OtreDev puede pedirte, antes de pagar, la información fiscal que exija la ley (por ejemplo, el formulario W‑9 si eres residente fiscal en EE. UU.).</p>

<h2>8. Privacidad y confidencialidad</h2>
<p>Tratamos tus datos como se explica en la <a href="privacy.html">Política de privacidad</a>. Tu página privada muestra los nombres de los negocios que recomendaste y tus comisiones; mantén esa información en reserva y no compartas el enlace de tu página privada.</p>

<h2>9. Cambios y baja</h2>
<ul>
  <li>OtreDev puede cambiar o terminar el Programa en cualquier momento. Los cambios se publican en esta página con una fecha nueva y no afectan a las comisiones ya ganadas.</li>
  <li>Puedes dejar el Programa cuando quieras; las comisiones de los clientes que ya estaban a tu nombre se seguirán pagando a medida que esos clientes paguen.</li>
  <li>OtreDev puede suspender a un Referido que incumpla estas condiciones o actúe de forma fraudulenta; las comisiones de referencias fraudulentas o no válidas no se pagan.</li>
</ul>

<h2>10. Ley aplicable y contacto</h2>
<p>Estas condiciones se rigen por las leyes del Estado de Florida, EE. UU. Dudas sobre el Programa: <a href="mailto:heberto.dev@gmail.com">heberto.dev@gmail.com</a> o WhatsApp <a href="https://wa.me/16892434927">+1 (689) 243‑4927</a>.</p>
`,
  },
}
