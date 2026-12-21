// INTHOS site settings: edit here, then run `node _src/build.mjs`.
// Do not invent contact details: leave a value empty until the business confirms it.
export const site = {
  name: 'INTHOS',
  tagline: 'Your Hospitality Technology Partner.',
  statement: 'Connecting IT Infrastructure, Cybersecurity and AI to Transform Hospitality.',
  url: 'https://inthos.id',
  email: 'inquiry@inthos.id',
  // WhatsApp number in international format, digits only (e.g. 62812...). Empty = WhatsApp buttons hidden.
  whatsapp: '628123867236',
  // Set true only once INTHOS confirms the initial IT assessment is offered free of charge.
  freeAssessment: true,
  lastmod: '2026-12-21',
};

export const assessmentLabel = () => (site.freeAssessment ? 'Get a Free IT Assessment' : 'Request an IT Assessment');
export const waLink = (text = 'Hello INTHOS, I would like to discuss technology for my property.') =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : '';
