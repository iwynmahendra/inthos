import { page, pageHero, ctaBand, contactSection, faqBlock, serviceSchema, icons, esc, divisions } from './layout.mjs';
import { waLink } from './config.mjs';

// Renders a division or solution landing page from a data object.
export function landing(d) {
  const tag = d.division ? (() => { const dv = divisions.find((x) => x.key === d.division); return `<div class="division-tag"><i style="background:var(--${dv.key})"></i>${dv.name}</div>`; })() : '';
  const wa = d.waText ? waLink(d.waText) : '';
  const actions = `<a class="btn" href="#contact">${d.cta}</a>${wa ? `<a class="btn btn-ghost" href="${wa}" target="_blank" rel="noopener">WhatsApp Us</a>` : `<a class="btn btn-ghost" href="/services/">View Service Packages</a>`}`;
  const hero = pageHero({ trail: d.trail, kicker: d.kicker, h1: d.h1, lead: d.lead, actions, tag });
  const faq = d.faqs ? faqBlock(d.faqs) : null;

  const sections = [];
  if (d.problem) sections.push(`<section class="block"><div class="container grid g2" style="gap:56px;align-items:start">
<div><div class="kicker">${d.problem.kicker || 'The challenge'}</div><h2>${d.problem.h}</h2></div>
<div class="prose">${d.problem.body}</div></div></section>`);

  sections.push(`<section class="block bg-cloud"><div class="container">
<div class="section-head"><div class="kicker">${d.featuresKicker || 'What we deliver'}</div><h2>${d.featuresH}</h2>${d.featuresP ? `<p>${d.featuresP}</p>` : ''}</div>
<ul class="feature-list">${d.features.map(([t, s]) => `<li><b>${t}</b><span>${s}</span></li>`).join('')}</ul></div></section>`);

  if (d.useCases) sections.push(`<section class="block"><div class="container">
<div class="section-head"><div class="kicker">${d.useCasesKicker || 'Practical use cases'}</div><h2>${d.useCasesH}</h2>${d.useCasesP ? `<p>${d.useCasesP}</p>` : ''}</div>
<div class="grid ${d.useCases.length % 3 === 0 ? 'g3' : 'g2'}">${d.useCases.map(([t, s, outcome]) => `<article class="card solution-card"><h3>${t}</h3><p>${s}</p>${outcome ? `<div class="outcome"><b>Business outcome</b>${outcome}</div>` : ''}</article>`).join('')}</div></div></section>`);

  if (d.extra) sections.push(d.extra);

  sections.push(`<section class="block ${d.useCases ? 'bg-cloud' : ''}"><div class="container">
<div class="section-head"><div class="kicker">How we work</div><h2>A practical path from assessment to support.</h2></div>
<ol class="steps">
<li><h3>Discover</h3><p>Understand your property, priorities and current technology.</p></li>
<li><h3>Assess</h3><p>Review existing systems and identify risks and opportunities.</p></li>
<li><h3>Design</h3><p>Recommend a solution with clear scope and options.</p></li>
<li><h3>Implement</h3><p>Deploy, configure and integrate with minimal disruption.</p></li>
<li><h3>Support</h3><p>Monitor, maintain and keep improving over time.</p></li>
</ol></div></section>`);

  if (d.related) sections.push(`<section class="block tight"><div class="container"><div class="section-head"><div class="kicker">Related</div><h2>Explore related solutions</h2></div>
<div class="grid g3">${d.related.map(([h, t, s]) => `<a class="card" href="${h}" style="text-decoration:none"><h3>${t}</h3><p>${s}</p><span class="link-arrow">Learn more</span></a>`).join('')}</div></div></section>`);

  if (faq) sections.push(`<section class="block"><div class="container narrow"><div class="section-head"><div class="kicker">FAQ</div><h2>Frequently asked questions</h2></div>${faq.html}</div></section>`);

  sections.push(contactSection({ h: d.contactH || d.cta + '.', p: d.contactP, service: d.service, cta: d.cta }));

  return page({
    path: d.path,
    title: d.title,
    description: d.description,
    body: hero.html + sections.join('\n'),
    schema: [hero.schema, serviceSchema({ name: d.schemaName || d.h1.replace(/<[^>]+>/g, ''), description: d.description, path: d.path, serviceType: d.serviceType }), faq && faq.schema],
  });
}
