// INTHOS static site builder. Run from the repository root: node _src/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, assessmentLabel, waLink } from './config.mjs';
import { page, pageHero, ctaBand, contactSection, icons, divisions, solutionLinks, esc, abs, breadcrumbs } from './layout.mjs';
import { heroArt, industryArt } from './art.mjs';
import { landing } from './landing.mjs';
import { divisionPages } from './data-divisions.mjs';
import { solutionPages, locationPages } from './data-solutions.mjs';
import { articles } from './data-articles.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = [];
function write(path, html) {
  const file = path.endsWith('/') ? join(ROOT, path, 'index.html') : join(ROOT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  out.push(path);
}

/* ---------- Homepage ---------- */
const divCards = [
  ['it', 'Hospitality IT & Infrastructure', 'Reliable networks, systems and support for day-to-day operations.', ['Managed IT services & helpdesk', 'Enterprise Wi-Fi & networking', 'Servers, cloud & Microsoft 365', 'PMS & POS integration']],
  ['secure', 'Cybersecurity & Business Protection', 'Protect systems, accounts and guest information.', ['Cybersecurity assessment', 'Microsoft 365 & Entra ID security', 'Firewalls & network segmentation', 'Security awareness training']],
  ['ai', 'AI Agents & Business Automation', 'Practical AI that answers guests and removes repetitive work.', ['WhatsApp AI guest assistant', 'AI reservation & sales assistants', 'n8n workflow automation', 'Custom AI agents']],
  ['os', 'Digital Platforms & Integration', 'Websites, booking platforms, dashboards and connected systems.', ['Hotel websites & direct booking', 'PMS, POS & CRM integration', 'Business intelligence dashboards', 'Custom hospitality applications']],
];
const homeDivisions = divCards.map(([k, sub, p, list]) => {
  const d = divisions.find((x) => x.key === k);
  return `<article class="card division-card d-${k}"><span class="icon">${icons[d.icon]}</span><div class="dname">${d.name}</div><h3>${sub}</h3><p>${p}</p><ul>${list.map((l) => `<li>${l}</li>`).join('')}</ul><a class="link-arrow" href="${d.slug}">Learn more<span class="sr-only" style="position:absolute;left:-9999px"> about ${d.name}</span></a></article>`;
}).join('');

const industries = [
  ['hotels', 'Independent Hotels & Resorts', 'Managed IT, Wi-Fi, cybersecurity and AI for hotels and resorts of every size.', '/solutions/hotel-it-services/'],
  ['villas', 'Luxury Villas & Villa Management', 'Whole-villa connectivity, security, smart home and WhatsApp AI for guest enquiries.', '/solutions/villa-it-support/'],
  ['groups', 'Hotel Groups & Hospitality Chains', 'Standardised, centrally managed IT and security across every property.', '/solutions/multi-property-it-management/'],
  ['restaurants', 'Hospitality Management Companies', 'Technology strategy and management for operators running properties on behalf of owners.', '/solutions/hospitality-technology-consulting/'],
].map(([k, t, p, h]) => `<article class="card industry-card"><div class="art">${industryArt[k]}</div><div class="body"><h3>${t}</h3><p>${p}</p><a class="link-arrow" href="${h}">Explore solutions</a></div></article>`).join('');

const challenges = [
  ['Unreliable hotel Wi-Fi', 'Weak coverage and slow speeds lead to guest complaints and poor reviews.', 'Survey-based Wi-Fi design, managed access points and resilient internet.'],
  ['Frequent IT interruptions', 'Reactive fixes leave PMS, POS and back-office systems vulnerable to downtime.', 'Managed IT with monitoring, maintenance and documented systems.'],
  ['Disconnected hotel systems', 'Staff re-type data between PMS, POS, channel manager and accounting.', 'INTHOS OS integrations that connect systems and remove double entry.'],
  ['Cybersecurity risks', 'Phishing, weak passwords and flat networks expose guest and business data.', 'INTHOS SECURE assessments, MFA, segmentation and staff awareness.'],
  ['Repetitive guest enquiries', 'The same questions arrive all day and night on WhatsApp and email.', 'AI guest assistants that answer instantly and escalate to staff.'],
  ['Manual reservations and admin', 'Booking details, follow-ups and notifications handled by hand.', 'AI reservation assistants and workflow automation.'],
  ['Inefficient reporting', 'Management reports take days to compile from spreadsheets.', 'Automated dashboards from connected operational data.'],
  ['Limited multi-property visibility', 'Each property runs IT differently, with no shared view of risk.', 'Centralised monitoring, standards and reporting across the portfolio.'],
].map(([t, p, a]) => `<div class="challenge"><div class="problem"><div class="label">Challenge</div><h3>${t}</h3><p>${p}</p></div><div class="answer"><div class="label">How INTHOS helps</div><p>${a}</p></div></div>`).join('');

const featured = [
  ['server', 'Managed IT Services', 'Proactive monitoring, maintenance and helpdesk for your property.', 'Fewer disruptions and predictable IT.', '/inthos-it/', 'Explore Managed IT'],
  ['shield', 'Hotel Cybersecurity', 'Assessment and protection for accounts, devices and networks.', 'Lower risk to operations and guest data.', '/solutions/cybersecurity-for-hotels/', 'Explore Cybersecurity'],
  ['chat', 'WhatsApp AI Guest Assistant', 'Instant answers to routine guest questions, any time.', 'Faster replies and more time for staff.', '/solutions/whatsapp-ai-for-villas/', 'Request a Demo'],
  ['calendar', 'AI Reservation Assistant', 'Captures booking enquiries and supports your reservations team.', 'More enquiries handled without extra headcount.', '/solutions/ai-automation-for-hotels/', 'Explore AI Solutions'],
  ['wifi', 'Hotel Network & Wi-Fi', 'Coverage and capacity designed for rooms, pools and public areas.', 'A connected stay that guests notice.', '/solutions/hotel-it-services/', 'Improve Your Wi-Fi'],
  ['layers', 'Digital Transformation', 'Connected platforms, direct booking and management dashboards.', 'Better decisions with less manual work.', '/inthos-os/', 'Explore INTHOS OS'],
].map(([i, t, p, o, h, c]) => `<article class="card solution-card"><span class="icon">${icons[i]}</span><h3>${t}</h3><p>${p}</p><div class="outcome"><b>Business outcome</b>${o}</div><a class="link-arrow" href="${h}">${c}</a></article>`).join('');

const why = [
  ['building', 'Hospitality-focused', 'Solutions designed around hotel, villa and restaurant operations.'],
  ['network', 'Integrated capabilities', 'IT, cybersecurity, AI and digital platforms under one roof.'],
  ['tools', 'Practical implementation', 'Clear scope, realistic plans and solutions that teams actually use.'],
  ['chart', 'Scalable', 'From a single villa to multi-property hospitality groups.'],
  ['globe', 'International outlook', 'An international brand, headquartered in Bali, with remote delivery for clients in other markets.'],
  ['people', 'One technology partner', 'One accountable partner across multiple technology disciplines.'],
].map(([i, t, p]) => `<div class="why"><span class="icon">${icons[i]}</span><div><h3>${t}</h3><p>${p}</p></div></div>`).join('');

const latest = articles.slice(0, 3).map(articleCard).join('');

function articleCard(a) {
  return `<article class="card article-card"><div class="meta">${a.topic} · ${a.minutes} min read</div><h3><a href="/insights/${a.slug}/">${a.title}</a></h3><p>${a.description}</p><a class="link-arrow" href="/insights/${a.slug}/">Read article</a></article>`;
}

const homeWa = waLink();
const homeBody = `<section class="hero"><div class="hero-bg">${heroArt}</div><div class="container"><div class="hero-inner">
<div class="eyebrow">Your Hospitality Technology Partner</div>
<h1>Technology Solutions for Hotels, Resorts and Villas Worldwide.</h1>
<p class="lead">From reliable IT infrastructure to advanced cybersecurity and AI automation, INTHOS helps hospitality businesses operate smarter, safer and more efficiently.</p>
<div class="hero-actions"><a class="btn" href="/contact/?service=IT+Assessment">${assessmentLabel()}</a><a class="btn btn-ghost" href="#divisions">Explore Our Solutions</a></div>
<ul class="hero-points"><li>IT · Cybersecurity · AI · Digital platforms</li><li>Single villas to international hotel groups</li><li>Remote delivery and on-site support</li></ul>
</div></div></section>

<section class="block" id="divisions"><div class="container">
<div class="section-head"><div class="kicker">Four technology divisions</div><h2>Connecting IT Infrastructure, Cybersecurity and AI to Transform Hospitality.</h2><p>One partner for your entire hospitality technology stack. INTHOS brings infrastructure, security, AI and digital platforms together, so every part of your technology works as one.</p></div>
<div class="grid g4">${homeDivisions}</div></div></section>

<section class="block bg-cloud"><div class="container">
<div class="section-head"><div class="kicker">Solutions by industry</div><h2>Built for the way hospitality works.</h2></div>
<div class="grid g4">${industries}</div></div></section>

<section class="block"><div class="container">
<div class="section-head"><div class="kicker">Hospitality technology challenges</div><h2>The problems we solve every day.</h2><p>Technology issues in hospitality quickly become guest issues. Here is how INTHOS addresses the most common ones.</p></div>
<div class="grid g2">${challenges}</div></div></section>

<section class="block bg-cloud"><div class="container">
<div class="section-head"><div class="kicker">Featured solutions</div><h2>Solutions with clear business outcomes.</h2></div>
<div class="grid g3">${featured}</div></div></section>

<section class="block bg-navy"><div class="container">
<div class="section-head"><div class="kicker">Why choose INTHOS</div><h2>Empowering Hospitality Businesses Through Intelligent Technology.</h2></div>
<div class="grid g3" style="gap:36px">${why}</div></div></section>

<section class="block"><div class="container">
<div class="section-head"><div class="kicker">Our approach</div><h2>Five steps from first conversation to ongoing support.</h2></div>
<ol class="steps">
<li><h3>Discover</h3><p>Understand the business and technology requirements.</p></li>
<li><h3>Assess</h3><p>Review existing systems and identify opportunities.</p></li>
<li><h3>Design</h3><p>Develop the recommended solution.</p></li>
<li><h3>Implement</h3><p>Deploy and integrate the technology.</p></li>
<li><h3>Support</h3><p>Monitor, maintain and continuously improve.</p></li>
</ol></div></section>

<section class="block bg-cloud"><div class="container">
<div class="section-head"><div class="kicker">Use cases</div><h2>What INTHOS can do for your property.</h2><p>Illustrative scenarios based on common hospitality needs. Verified client case studies will be published here as they are approved.</p></div>
<div class="grid g3">${useCases().slice(0, 3).map(useCaseCard).join('')}</div>
<p style="margin-top:28px"><a class="link-arrow" href="/use-cases/">See all use cases</a></p></div></section>

<section class="block"><div class="container">
<div class="section-head"><div class="kicker">Insights</div><h2>Hospitality technology, cybersecurity and AI insights.</h2></div>
<div class="grid g3">${latest}</div>
<p style="margin-top:28px"><a class="link-arrow" href="/insights/">All insights</a></p></div></section>

${ctaBand()}
${contactSection({ h: "Let's start a conversation.", p: 'Tell us about your property and what you would like to improve. The INTHOS team will reply to arrange a conversation.' })}`;

write('/', page({
  path: '/',
  title: 'INTHOS | Hospitality Technology Solutions: IT, Cybersecurity & AI',
  description: 'INTHOS is your hospitality technology partner: hotel IT services, hospitality cybersecurity and AI automation for hotels, resorts, villas and hotel groups worldwide.',
  body: homeBody,
  schema: [
    { '@type': 'WebSite', '@id': site.url + '/#website', url: site.url + '/', name: 'INTHOS', publisher: { '@id': site.url + '/#organization' } },
    { '@type': 'ProfessionalService', '@id': site.url + '/#localbusiness', name: 'INTHOS', url: site.url + '/', email: site.email, parentOrganization: { '@id': site.url + '/#organization' }, address: { '@type': 'PostalAddress', addressRegion: 'Bali', addressCountry: 'ID' }, description: 'Hospitality technology, cybersecurity and AI solutions. Headquartered in Bali, Indonesia.' },
  ],
}));

/* ---------- Divisions, solutions ---------- */
divisionPages.forEach((d) => write(d.path, landing(d)));
solutionPages.forEach((d) => write(d.path, landing(d)));
locationPages.forEach((d) => write(d.path, landing(d)));

/* ---------- Solutions index ---------- */
{
  const h = pageHero({ trail: [['/solutions/', 'Solutions']], kicker: 'Solutions', h1: 'Hospitality technology solutions.', lead: 'Find the right solution for your hotel, villa, restaurant or hospitality group.' });
  const body = h.html + `<section class="block"><div class="container"><div class="grid g3">${solutionLinks.map(([href, t, s]) => `<a class="card" href="${href}" style="text-decoration:none"><h3>${t}</h3><p>${s}</p><span class="link-arrow">Learn more</span></a>`).join('')}</div></div></section>` + ctaBand();
  write('/solutions/', page({ path: '/solutions/', title: 'Hospitality Technology Solutions | Hotels, Villas & Groups | INTHOS', description: 'Explore INTHOS solutions: hotel IT services, villa IT support, hotel cybersecurity, AI automation, WhatsApp AI, multi-property IT management and technology consulting.', body, schema: [h.schema] }));
}

/* ---------- Services & packages ---------- */
const packages = {
  it: [
    ['Essential IT Support', 'Single villas and smaller properties', ['Remote IT support', 'Basic infrastructure monitoring', 'Maintenance support'], 'Quick help when issues arise and basic visibility of IT health.', 'Remote access to agreed systems and an initial inventory.'],
    ['Managed IT', 'Hotels and resorts', ['Proactive monitoring', 'Network management', 'Server and endpoint management', 'Monthly reporting'], 'Fewer disruptions, documented systems and predictable IT management.', 'Onboarding assessment, monitoring tools and documented access.'],
    ['Enterprise IT', 'Hospitality groups and larger properties', ['Multi-property management', 'Advanced infrastructure management', 'Strategic IT consulting', 'SLA options'], 'Consistent standards, central visibility and strategic planning.', 'Portfolio assessment and agreed service levels per property.'],
  ],
  secure: [
    ['Security Assessment', 'Any hospitality business', ['Security posture review', 'Microsoft 365 and identity review', 'Network and firewall review', 'Prioritised recommendations'], 'A clear understanding of risk and where to act first.', 'Admin-level read access and interviews with key staff.'],
    ['Managed Security', 'Hotels and villa operators', ['MFA and Conditional Access', 'Endpoint protection management', 'Firewall management', 'Vulnerability management'], 'Ongoing protection maintained by specialists.', 'Suitable Microsoft 365 licensing and supported firewall.'],
    ['Enterprise Cybersecurity', 'Hospitality groups', ['Group security policies', 'Centralised security management', 'Incident response planning', 'Security awareness programme'], 'Consistent, documented security across the portfolio.', 'Executive sponsor and access across properties.'],
  ],
  ai: [
    ['WhatsApp AI Starter', 'Villas and boutique hotels', ['WhatsApp AI assistant', 'Approved knowledge base', 'Staff escalation rules', 'Monthly review'], 'Instant replies to common guest enquiries.', 'WhatsApp Business Platform number and approved property information.'],
    ['AI Guest Experience', 'Hotels and resorts', ['Multi-channel guest assistant', 'AI reservation assistant', 'AI concierge', 'Booking system integration where supported'], 'Faster guest communication and more captured bookings.', 'Access to channels and integration-capable PMS or booking engine.'],
    ['AI Business Automation', 'Hotels and hospitality groups', ['Sales, marketing and operations assistants', 'n8n workflow automation', 'AI reporting and dashboards', 'Custom AI agents'], 'Less administrative work across departments.', 'Process workshop and access to relevant systems.'],
  ],
  os: [
    ['Hospitality Digital Starter', 'Villas and independent properties', ['Website development or upgrade', 'Direct booking integration', 'Digital guest information'], 'A professional online presence that supports direct bookings.', 'Brand assets, content and booking engine account.'],
    ['Integrated Hospitality Platform', 'Hotels and resorts', ['PMS, POS and channel manager integration', 'CRM integration', 'Operational dashboards'], 'Connected systems and less manual data entry.', 'Vendor cooperation and API or interface access.'],
    ['Enterprise Digital Solutions', 'Hospitality groups', ['Multi-property platforms', 'Business intelligence dashboards', 'Custom hospitality applications'], 'Portfolio-wide visibility and tailored digital tools.', 'Discovery phase and defined data ownership.'],
  ],
};
{
  const h = pageHero({ trail: [['/services/', 'Services & Packages']], kicker: 'Services & Packages', h1: 'Service packages for every stage of your technology journey.', lead: 'Indicative package structures for each INTHOS division. Every engagement is scoped to your property, so pricing is provided by quotation.' });
  const groups = divisions.map((d) => `<div class="pkg-group" id="${d.key}"><div class="pkg-group-head"><div><div class="kicker" style="color:var(--${d.key})">${d.name}</div><h2>${d.sub}</h2></div><p><a class="link-arrow" href="${d.slug}">About ${d.name}</a></p></div>
<div class="grid g3">${packages[d.key].map(([n, who, inc, ben, req], i) => `<article class="package d-${d.key}"><div class="tier">Package 0${i + 1}</div><h3>${n}</h3><dl><dt>Target customer</dt><dd>${who}</dd><dt>Included services</dt><dd><ul>${inc.map((x) => `<li>${x}</li>`).join('')}</ul></dd><dt>Expected benefits</dt><dd>${ben}</dd><dt>Implementation requirements</dt><dd>${req}</dd></dl><a class="btn btn-line" href="/contact/?service=${encodeURIComponent(d.key === 'it' ? 'Managed IT' : d.key === 'secure' ? 'Cybersecurity' : d.key === 'ai' ? 'AI & Automation' : 'Digital Platforms & Integration')}&amp;package=${encodeURIComponent(n)}">Contact for quotation</a></article>`).join('')}</div></div>`).join('');
  const body = h.html + `<section class="block"><div class="container">
<p class="badge">Indicative packages · Pricing by quotation</p>
${groups}
<div class="card" style="background:var(--cloud)"><h3>Need something different? Request a custom quotation.</h3><p>Many properties combine services across divisions. Tell us what you need and we will propose a tailored scope. Service levels, response times and fees are agreed in each proposal.</p><div><a class="btn" href="/contact/?service=Other">Request a Custom Quotation</a></div></div>
</div></section>` + contactSection({ h: 'Request a quotation.', p: 'Share your requirements and the package you are interested in.' });
  write('/services/', page({ path: '/services/', title: 'Services & Packages | Hotel IT, Security, AI & Digital | INTHOS', description: 'Indicative INTHOS service packages for hotel IT, cybersecurity, AI automation and digital platforms. Scoped to each property with pricing by quotation.', body, schema: [h.schema] }));
}

/* ---------- Use cases (illustrative) ---------- */
function useCases() {
  return [
    ['ai', 'Boutique villa portfolio', 'WhatsApp AI for after-hours enquiries', 'A villa operator receives most enquiries on WhatsApp, many overnight. An AI assistant answers routine questions from approved information, collects dates and guest numbers and passes qualified leads to the reservations team each morning.', ['WhatsApp AI guest assistant', 'Staff escalation rules', 'Lead summary to reservations']],
    ['it', 'Mid-size resort', 'Guest Wi-Fi redesign', 'A resort with frequent Wi-Fi complaints in villas and the pool area. A site survey leads to a redesigned access point layout, separate guest and staff networks, and cloud monitoring.', ['Site survey and coverage plan', 'Managed access points', 'Network segmentation']],
    ['secure', 'City hotel', 'Microsoft 365 security uplift', 'A hotel with shared mailboxes and no MFA. INTHOS SECURE enables MFA, introduces Conditional Access, configures email authentication and trains front office and finance staff on phishing.', ['MFA and Conditional Access', 'SPF, DKIM and DMARC', 'Security awareness training']],
    ['os', 'Hospitality group', 'Owner reporting dashboard', 'A group with three properties compiles weekly reports manually. INTHOS OS connects PMS and POS data into a single dashboard for owners and general managers.', ['PMS and POS data integration', 'Business intelligence dashboard', 'Automated weekly report']],
    ['it', 'Multi-property villa management', 'Standardised IT across villas', 'A management company with villas using different routers and CCTV systems. INTHOS defines a standard kit, migrates villas in phases and adds remote monitoring.', ['Standard infrastructure design', 'Remote monitoring', 'Phased migration plan']],
    ['ai', 'Resort sales team', 'AI sales assistant for events', 'Wedding and event enquiries arrive by email and web forms. An AI assistant gathers requirements, drafts responses and logs leads for the sales team.', ['AI sales assistant', 'n8n workflow automation', 'CRM lead logging']],
  ];
}
function useCaseCard([k, who, t, p, items]) {
  const d = divisions.find((x) => x.key === k);
  return `<article class="card division-card d-${k}"><span class="badge">Illustrative use case</span><div class="dname">${d.name} · ${who}</div><h3>${t}</h3><p>${p}</p><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul><a class="link-arrow" href="${d.slug}">Learn about ${d.name}</a></article>`;
}
{
  const h = pageHero({ trail: [['/use-cases/', 'Use Cases']], kicker: 'Use Cases', h1: 'Hospitality technology use cases.', lead: 'Illustrative scenarios that show how INTHOS solutions apply to hotels, villas and hospitality groups. These are examples, not client case studies. Verified case studies will be added here once approved for publication.' });
  const body = h.html + `<section class="block"><div class="container"><div class="grid g3">${useCases().map(useCaseCard).join('')}</div></div></section>` + ctaBand({ h: 'Have a similar challenge?', p: 'Tell us about your property and we will suggest a practical starting point.' });
  write('/use-cases/', page({ path: '/use-cases/', title: 'Hospitality Technology Use Cases | INTHOS', description: 'Illustrative use cases showing how INTHOS IT, SECURE, AI and OS solutions help hotels, villas and hospitality groups.', body, schema: [h.schema] }));
}

/* ---------- Contact ---------- */
{
  const h = pageHero({ trail: [['/contact/', 'Contact']], kicker: 'Contact', h1: 'Talk to the INTHOS team.', lead: 'Request an assessment, a consultation, a WhatsApp AI demo or a quotation. We will reply to arrange a conversation.' });
  const body = h.html + contactSection({ id: 'contact', h: 'Send us an enquiry.', p: 'A few details help us prepare. Only the fields marked as required are needed.' }).replace('<section class="block bg-cloud"', '<section class="block"') +
`<script>(function(){var q=new URLSearchParams(location.search),s=q.get('service'),p=q.get('package'),f=document.getElementById('contact-form');if(!f)return;if(s){var o=[].find.call(f.service.options,function(x){return x.text===s});if(o)f.service.value=o.text;}if(p){f.message.value='I am interested in the '+p+' package.\\n\\n';}})();</script>`;
  write('/contact/', page({ path: '/contact/', title: 'Contact INTHOS | Hospitality Technology, Cybersecurity & AI', description: 'Contact INTHOS for hotel IT services, cybersecurity, AI automation and digital platforms for hospitality businesses. Request an assessment, consultation, demo or quotation.', body, schema: [h.schema, { '@type': 'ContactPage', url: abs('/contact/'), about: { '@id': site.url + '/#organization' } }] }));
}

/* ---------- Insights ---------- */
{
  const h = pageHero({ trail: [['/insights/', 'Insights']], kicker: 'Insights', h1: 'Hospitality technology insights.', lead: 'Practical guidance on hotel IT, cybersecurity, AI automation and digital transformation for hospitality leaders.' });
  const body = h.html + `<section class="block"><div class="container"><div class="grid g3">${articles.map(articleCard).join('')}</div></div></section>` + ctaBand();
  write('/insights/', page({ path: '/insights/', title: 'Insights | Hotel IT, Cybersecurity & AI Articles | INTHOS', description: 'Articles on hotel IT infrastructure, cybersecurity, WhatsApp AI, automation, Wi-Fi design, Microsoft 365 security and digital transformation for hospitality.', body, schema: [h.schema] }));
}
articles.forEach((a) => {
  const path = `/insights/${a.slug}/`;
  const h = pageHero({ trail: [['/insights/', 'Insights'], [path, a.title]], kicker: `${a.topic} · ${a.minutes} min read`, h1: a.title, lead: a.intro });
  const others = articles.filter((x) => x.slug !== a.slug && x.topic === a.topic).concat(articles.filter((x) => x.topic !== a.topic)).slice(0, 3);
  const body = h.html + `<section class="block"><div class="container layout-side">
<article class="prose">${a.body}
<h2>How INTHOS can help</h2><p>INTHOS works with hotels, resorts, villas and hospitality groups on exactly these topics. Related services:</p>
<ul>${a.links.map(([href, t]) => `<li><a href="${href}">${t}</a></li>`).join('')}</ul>
<div class="callout"><p><b>Want a practical view of your own property?</b> <a href="/contact/">Talk to our team</a> about an assessment or consultation.</p></div>
</article>
<aside class="sidebar"><div class="card"><h3>Talk to INTHOS</h3><p>Discuss your property's technology with our team.</p><a class="btn" href="/contact/">Talk to Our Team</a></div>
<div class="card"><h3>Related services</h3><ul>${a.links.map(([href, t]) => `<li><a href="${href}">${t}</a></li>`).join('')}</ul></div></aside>
</div></section>
<section class="block bg-cloud tight"><div class="container"><div class="section-head"><div class="kicker">More insights</div><h2>Keep reading</h2></div><div class="grid g3">${others.map(articleCard).join('')}</div></div></section>` + ctaBand();
  write(path, page({
    path, title: a.seoTitle, description: a.description, body, ogType: 'article',
    schema: [h.schema, { '@type': 'Article', headline: a.title, description: a.description, datePublished: a.date, dateModified: a.date, mainEntityOfPage: abs(path), author: { '@id': site.url + '/#organization' }, publisher: { '@id': site.url + '/#organization' }, image: site.url + '/assets/img/inthos-og.png' }],
  }));
});

/* ---------- 404 ---------- */
write('/404.html', page({ path: '/404.html', noindex: true, title: 'Page not found | INTHOS', description: 'The page you are looking for could not be found.', body: `<section class="page-hero"><div class="container"><h1>Page not found.</h1><p class="lead">The page may have moved. Try one of these instead.</p><div class="hero-actions"><a class="btn" href="/">Homepage</a><a class="btn btn-ghost" href="/solutions/">Solutions</a><a class="btn btn-ghost" href="/contact/">Contact</a></div></div></section>` }));

/* ---------- sitemap, robots, llms ---------- */
const urls = out.filter((p) => p.endsWith('/'));
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${abs(u)}</loc><lastmod>${site.lastmod}</lastmod><priority>${u === '/' ? '1.0' : u.startsWith('/insights/') ? '0.6' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: ${site.url}/sitemap.xml\n`);
writeFileSync(join(ROOT, 'llms.txt'), `# INTHOS: Intelligence for Hospitality

> INTHOS is an international hospitality technology partner, headquartered in Bali, Indonesia. It provides integrated IT infrastructure, cybersecurity, AI automation and digital platforms for hotels, resorts, villas, restaurants and hospitality groups.

## Divisions
${divisionPages.map((d) => `- [${divisions.find((x) => x.key === d.division).name}](${abs(d.path)}): ${d.description}`).join('\n')}

## Solutions
${solutionPages.map((d) => `- [${d.h1.replace(/\.$/, '')}](${abs(d.path)})`).join('\n')}

## Other pages
- [Services & Packages](${abs('/services/')}): indicative packages, pricing by quotation
- [Use Cases](${abs('/use-cases/')}): illustrative scenarios
- [Insights](${abs('/insights/')})
- [Contact](${abs('/contact/')}): ${site.email}
`);
console.log(`Built ${out.length} pages.`);
