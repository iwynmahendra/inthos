import { site, assessmentLabel, waLink } from './config.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (path) => site.url + path;

const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const icons = {
  server: P('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>'),
  shield: P('<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>'),
  ai: P('<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 16h5M2 12v3M22 12v3"/>'),
  layers: P('<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17.5 9 5 9-5" opacity=".5"/>'),
  wifi: P('<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>'),
  alert: P('<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>'),
  link: P('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7L12 6.3"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  chat: P('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8 11h8M8 14h5"/>'),
  calendar: P('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3"/>'),
  chart: P('<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>'),
  building: P('<path d="M4 21V5l8-2v18M12 7l8 3v11M2 21h20"/><path d="M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01"/>'),
  villa: P('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>'),
  utensils: P('<path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8M3 3v8a2 2 0 0 0 2 2M17 3c-2 2-2 6 0 8v10"/>'),
  network: P('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5V12M12 12l-5.5 5M12 12l5.5 5"/>'),
  people: P('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>'),
  tools: P('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>'),
  target: P('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  check: P('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
  globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  mail: P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  pin: P('<path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  lock: P('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  cloud: P('<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7Z"/>'),
  camera: P('<path d="M3 7h4l2-3h6l2 3h4v12H3V7Z"/><circle cx="12" cy="13" r="3.5"/>'),
  compass: P('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>'),
};
export const waIcon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3Z"/></svg>';

export const brandMark = '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M7 17 22 8v42L7 59V17Z" fill="#0D9488"/><path d="M42 8 57 17v42L42 50V8Z" fill="#3979B8"/><path d="M22 27 32 21l10 6v29L32 62 22 56V27Z" fill="currentColor"/><path d="M22 37 32 31l10 6" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/></svg>';

export const divisions = [
  { key: 'it', slug: '/inthos-it/', name: 'INTHOS IT', sub: 'Hospitality IT & Infrastructure', icon: 'server' },
  { key: 'secure', slug: '/inthos-secure/', name: 'INTHOS SECURE', sub: 'Cybersecurity & Business Protection', icon: 'shield' },
  { key: 'ai', slug: '/inthos-ai/', name: 'INTHOS AI', sub: 'AI Agents & Business Automation', icon: 'ai' },
  { key: 'os', slug: '/inthos-os/', name: 'INTHOS OS', sub: 'Digital Platforms & Integration', icon: 'layers' },
];

export const solutionLinks = [
  ['/solutions/hotel-it-services/', 'Hotel IT Services', 'Managed hotel IT, Wi-Fi, networks and support'],
  ['/solutions/villa-it-support/', 'IT Support for Luxury Villas', 'Wi-Fi, CCTV and technology care for villas'],
  ['/solutions/cybersecurity-for-hotels/', 'Cybersecurity for Hotels', 'Protect systems, staff and guest data'],
  ['/solutions/ai-automation-for-hotels/', 'AI Automation for Hotels', 'Practical AI for guests, sales and operations'],
  ['/solutions/whatsapp-ai-for-villas/', 'WhatsApp AI for Villas', 'Automated guest and booking enquiries'],
  ['/solutions/multi-property-it-management/', 'Multi-Property IT Management', 'One standard across every property'],
  ['/solutions/hospitality-technology-consulting/', 'Hospitality Technology Consulting', 'Strategy, assessment and roadmaps'],
  ['/solutions/it-assessment-audit/', 'IT Assessment & Audit', 'Independent review of your IT environment'],
];

function header(current) {
  const dd = (label, inner, wide = false) => `<li class="has-dd"><button type="button" aria-expanded="false">${label}<i class="caret"></i></button><div class="dropdown${wide ? ' wide' : ''}">${inner}</div></li>`;
  const divItems = divisions.map((d) => `<a href="${d.slug}"><b>${d.name}</b><span>${d.sub}</span></a>`).join('');
  const solItems = solutionLinks.map(([h, t, s]) => `<a href="${h}"><b>${t}</b><span>${s}</span></a>`).join('');
  const cur = (p) => (current === p ? ' aria-current="page"' : '');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="container nav">
<a class="brand" href="/" aria-label="INTHOS home">${brandMark}<span>INTHOS<small>HOSPITALITY TECHNOLOGY PARTNER</small></span></a>
<button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav"><span></span></button>
<ul class="nav-links" id="primary-nav">
${dd('Divisions', divItems)}
${dd('Solutions', solItems, true)}
<li><a href="/services/"${cur('/services/')}>Services &amp; Packages</a></li>
<li><a href="/use-cases/"${cur('/use-cases/')}>Use Cases</a></li>
<li><a href="/insights/"${cur('/insights/')}>Insights</a></li>
<li><a href="/contact/"${cur('/contact/')}>Contact</a></li>
<li class="mobile-cta"><a class="btn" href="/contact/?service=IT+Assessment">${assessmentLabel()}</a></li>
</ul>
<a class="btn btn-sm nav-cta" href="/contact/?service=IT+Assessment">${assessmentLabel()}</a>
</div></header>`;
}

function footer() {
  const wa = waLink();
  return `<footer class="site-footer"><div class="container">
<div class="footer-grid">
<div><a class="brand" href="/">${brandMark}<span>INTHOS<small>HOSPITALITY TECHNOLOGY PARTNER</small></span></a>
<p style="margin-top:18px;max-width:330px">Connecting IT infrastructure, cybersecurity and AI to transform hospitality. Technology solutions for hotels, resorts, villas and hospitality groups worldwide.</p>
<p>Headquartered in Bali, Indonesia.<br><a href="mailto:${site.email}">${site.email}</a>${wa ? `<br><a href="${wa}" rel="noopener">WhatsApp INTHOS</a>` : ''}</p></div>
<div><h4>Divisions</h4><ul>${divisions.map((d) => `<li><a href="${d.slug}">${d.name}</a></li>`).join('')}</ul></div>
<div class="footer-sol"><h4>Solutions</h4><ul>${solutionLinks.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
<div><h4>Company</h4><ul><li><a href="/services/">Services &amp; Packages</a></li><li><a href="/use-cases/">Use Cases</a></li><li><a href="/insights/">Insights</a></li><li><a href="/locations/bali/">INTHOS in Bali</a></li><li><a href="/contact/">Contact</a></li><li><a href="/contact/?service=IT+Assessment">${assessmentLabel()}</a></li></ul></div>
</div>
<div class="footer-bottom"><span>© <span id="year">${new Date().getFullYear()}</span> INTHOS. Your Hospitality Technology Partner.</span><span>Hospitality technology, cybersecurity &amp; AI · Serving clients internationally</span></div>
</div></footer>
${wa ? `<a class="wa-float" href="${wa}" target="_blank" rel="noopener" aria-label="Chat with INTHOS on WhatsApp">${waIcon}</a>` : ''}`;
}

export const orgSchema = {
  '@type': 'Organization',
  '@id': site.url + '/#organization',
  name: 'INTHOS',
  url: site.url + '/',
  logo: site.url + '/favicon.svg',
  email: site.email,
  slogan: 'Your Hospitality Technology Partner.',
  description: 'INTHOS is an international hospitality technology, cybersecurity and AI solutions partner for hotels, resorts, villas, hotel groups and hospitality management companies.',
  knowsAbout: ['Hospitality technology solutions', 'Hotel IT services', 'Hospitality IT infrastructure', 'Hotel cybersecurity', 'Microsoft 365 security for hotels', 'AI automation for hospitality', 'WhatsApp AI assistant for hotels', 'Hotel workflow automation', 'Hospitality digital transformation'],
};

export function breadcrumbs(trail) {
  if (!trail || !trail.length) return { html: '', schema: null };
  const all = [['/', 'Home'], ...trail];
  const html = `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${all.map(([h, t], i) => `<li>${i === all.length - 1 ? `<span aria-current="page">${esc(t)}</span>` : `<a href="${h}">${esc(t)}</a>`}</li>`).join('')}</ol></nav>`;
  const schema = { '@type': 'BreadcrumbList', itemListElement: all.map(([h, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: abs(h) })) };
  return { html, schema };
}

export function page({ path, title, description, body, schema = [], ogType = 'website', noindex = false }) {
  const canonical = abs(path);
  const graph = { '@context': 'https://schema.org', '@graph': [orgSchema, ...schema.filter(Boolean)] };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0F2540">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="INTHOS">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/assets/img/inthos-og.png">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${site.lastmod}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/site.js?v=${site.lastmod}" defer></script>
</body>
</html>
`;
}

export function pageHero({ trail, kicker, h1, lead, actions = '', tag = '' }) {
  const bc = breadcrumbs(trail);
  return {
    html: `<section class="page-hero"><div class="container">${bc.html}${tag}${kicker ? `<div class="eyebrow">${kicker}</div>` : ''}<h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${actions ? `<div class="hero-actions">${actions}</div>` : ''}</div></section>`,
    schema: bc.schema,
  };
}

export function ctaBand({ h = 'Ready to Make Your Hospitality Business More Intelligent?', p = "Let's discuss how INTHOS can help improve your technology infrastructure, security and business operations.", primary = ['Talk to Our Team', '/contact/'] } = {}) {
  const wa = waLink();
  return `<section class="block tight"><div class="container"><div class="cta-band"><div><h2>${h}</h2><p>${p}</p></div><div class="actions"><a class="btn" href="${primary[1]}">${primary[0]}</a>${wa ? `<a class="btn btn-wa" href="${wa}" target="_blank" rel="noopener">WhatsApp Us</a>` : `<a class="btn btn-ghost" href="mailto:${site.email}">Email ${site.email}</a>`}</div></div></div></section>`;
}

export const SERVICES = ['IT Assessment', 'Managed IT', 'Network & Wi-Fi', 'Cybersecurity', 'WhatsApp AI Assistant', 'AI & Automation', 'Digital Platforms & Integration', 'Multi-Property IT', 'Technology Consulting', 'Other'];
export const BUSINESS = ['Hotel or resort', 'Villa or private estate', 'Villa management company', 'Restaurant or F&B', 'Hospitality group', 'Other'];

export function enquiryForm({ id = 'enquiry', heading = 'Tell us about your property', service = '', cta = 'Send Enquiry', showProperties = true } = {}) {
  const opt = (arr, sel) => arr.map((o) => `<option${o === sel ? ' selected' : ''}>${esc(o)}</option>`).join('');
  return `<form class="enquiry enquiry-form" id="${id}" novalidate data-email="${site.email}">
<h3>${heading}</h3>
<div class="form-grid">
<div class="field"><label for="${id}-name">Full name</label><input id="${id}-name" name="name" autocomplete="name" required maxlength="100"><span class="err" aria-live="polite"></span></div>
<div class="field"><label for="${id}-company">Company or property <span class="opt">(optional)</span></label><input id="${id}-company" name="company" autocomplete="organization" maxlength="120"><span class="err"></span></div>
<div class="field"><label for="${id}-email">Email</label><input id="${id}-email" name="email" type="email" autocomplete="email" required maxlength="254"><span class="err" aria-live="polite"></span></div>
<div class="field"><label for="${id}-wa">WhatsApp number <span class="opt">(optional)</span></label><input id="${id}-wa" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" pattern="[+0-9 ()-]{7,20}" placeholder="+62 …"><span class="err" aria-live="polite"></span></div>
<div class="field"><label for="${id}-type">Business type</label><select id="${id}-type" name="business_type" required><option value="">Select…</option>${opt(BUSINESS)}</select><span class="err" aria-live="polite"></span></div>
<div class="field"><label for="${id}-service">Interested service</label><select id="${id}-service" name="service" required><option value="">Select…</option>${opt(SERVICES, service)}</select><span class="err" aria-live="polite"></span></div>
${showProperties ? `<div class="field full"><label for="${id}-props">Number of properties <span class="opt">(optional)</span></label><select id="${id}-props" name="properties"><option value="">Select…</option><option>1</option><option>2–5</option><option>6–10</option><option>More than 10</option></select><span class="err"></span></div>` : ''}
<div class="field full"><label for="${id}-msg">Your requirements</label><textarea id="${id}-msg" name="message" required maxlength="4000" placeholder="What would you like to improve? Current systems, challenges, timing…"></textarea><span class="err" aria-live="polite"></span></div>
<div class="hp" aria-hidden="true"><label for="${id}-website">Leave this empty</label><input id="${id}-website" name="website" tabindex="-1" autocomplete="off"></div>
</div>
<div class="form-foot"><button class="btn" type="submit">${cta}</button><p class="form-note" role="status" aria-live="polite"></p></div>
<p class="privacy">We use your details only to respond to your enquiry. Prefer email? Write to <a href="mailto:${site.email}">${site.email}</a>.</p>
</form>`;
}

export function contactSection({ id = 'contact', h = "Let's discuss your property's technology.", p = 'Share a few details and the INTHOS team will reply to arrange a conversation.', service = '', cta = 'Send Enquiry' } = {}) {
  const wa = waLink();
  return `<section class="block bg-cloud" id="${id}"><div class="container form-wrap">
<div><div class="kicker">Contact</div><h2>${h}</h2><p style="color:var(--muted)">${p}</p>
<ul class="contact-points">
<li><span class="icon">${icons.mail}</span><div><b>Email</b><a href="mailto:${site.email}">${site.email}</a></div></li>
${wa ? `<li><span class="icon">${icons.chat}</span><div><b>WhatsApp</b><a href="${wa}" target="_blank" rel="noopener">Message our team</a></div></li>` : ''}
<li><span class="icon">${icons.pin}</span><div><b>Headquarters</b>Bali, Indonesia. On-site support available in Bali.</div></li>
<li><span class="icon">${icons.globe}</span><div><b>International clients</b>Remote delivery for hospitality businesses in other markets. On-site availability is confirmed for each project.</div></li>
</ul></div>
${enquiryForm({ id: id + '-form', service, cta })}
</div></section>`;
}

export const faqBlock = (faqs) => ({
  html: `<div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>`,
  schema: { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) },
});

export const serviceSchema = ({ name, description, path, serviceType }) => ({
  '@type': 'Service',
  name,
  description,
  serviceType: serviceType || name,
  url: abs(path),
  provider: { '@id': site.url + '/#organization' },
});
