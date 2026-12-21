// Inline SVG illustrations (no stock photos needed; replace with real photography when available).
export const heroArt = `<svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1B30"/><stop offset=".62" stop-color="#123456"/><stop offset="1" stop-color="#17476A"/></linearGradient>
<linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A6E7E"/><stop offset="1" stop-color="#0B2A43"/></linearGradient>
<radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#F3C98B" stop-opacity=".55"/><stop offset="1" stop-color="#F3C98B" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1440" height="720" fill="url(#sky)"/>
<circle cx="1110" cy="330" r="260" fill="url(#sun)"/>
<g fill="#0B1F35">
<path d="M640 470h800v250H640z"/>
<!-- pavilion roofs -->
<path d="M820 400l130-70 130 70v18H820z"/><path d="M850 418h200v70H850z"/>
<path d="M1110 380l150-82 150 82v20h-300z"/><path d="M1140 400h240v90h-240z"/>
</g>
<g fill="#0E2944"><rect x="872" y="432" width="38" height="40" rx="2"/><rect x="930" y="432" width="38" height="40" rx="2"/><rect x="988" y="432" width="38" height="40" rx="2"/>
<rect x="1165" y="420" width="44" height="52" rx="2"/><rect x="1230" y="420" width="44" height="52" rx="2"/><rect x="1295" y="420" width="44" height="52" rx="2"/></g>
<g fill="#F0C27A" opacity=".55"><rect x="872" y="432" width="38" height="40" rx="2"/><rect x="988" y="432" width="38" height="40" rx="2"/><rect x="1230" y="420" width="44" height="52" rx="2"/></g>
<!-- palms -->
<g stroke="#081A2D" stroke-width="7" fill="none" stroke-linecap="round"><path d="M760 500c4-90 14-160 40-230"/><path d="M1420 520c-8-110-20-180-52-260"/><path d="M700 520c10-70 24-120 46-170"/></g>
<g fill="#081A2D"><path d="M800 270c-40-20-90-12-120 18 40-6 78 0 120-18Z"/><path d="M800 270c30-34 80-44 122-28-44 4-84 10-122 28Z"/><path d="M800 270c-8-40 12-80 46-100-14 36-24 66-46 100Z"/><path d="M800 270c-46 2-84 30-98 68 32-30 62-46 98-68Z"/><path d="M800 270c40 6 74 34 84 72-28-28-54-46-84-72Z"/>
<path d="M1368 260c-44-14-92 2-118 36 40-12 78-14 118-36Z"/><path d="M1368 260c22-38 70-58 114-48-42 10-80 22-114 48Z"/><path d="M1368 260c-16-38-2-82 28-108-8 38-12 70-28 108Z"/>
<path d="M746 350c-34-18-74-10-98 14 32-4 64 2 98-14Z"/><path d="M746 350c24-28 64-36 98-22-36 4-68 8-98 22Z"/></g>
<!-- pool -->
<path d="M640 560h800v160H640z" fill="url(#pool)"/>
<g stroke="#5FD1C5" stroke-opacity=".25" stroke-width="2"><path d="M680 600h160M900 620h220M1180 595h200M760 650h260M1100 670h240"/></g>
<!-- network overlay -->
<g stroke="#5FD1C5" stroke-opacity=".35" stroke-width="1.4" fill="none"><path d="M700 210 860 150 1010 220 1180 170 1330 230"/><path d="M860 150 950 330M1010 220 1180 300M1180 170 1250 300"/></g>
<g fill="#5FD1C5"><circle cx="700" cy="210" r="4"/><circle cx="860" cy="150" r="5"/><circle cx="1010" cy="220" r="4"/><circle cx="1180" cy="170" r="5"/><circle cx="1330" cy="230" r="4"/><circle cx="950" cy="330" r="3"/><circle cx="1180" cy="300" r="3"/><circle cx="1250" cy="300" r="3"/></g>
<g fill="none" stroke="#5FD1C5" stroke-opacity=".5" stroke-width="2"><path d="M1180 128a60 60 0 0 1 0 84" opacity=".0"/><path d="M1158 140a32 32 0 0 1 44 0M1146 128a50 50 0 0 1 68 0"/></g>
</svg>`;

const scene = (bg, inner) => `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="150" fill="${bg}"/>${inner}</svg>`;
export const industryArt = {
  hotels: scene('#16365A', '<g fill="#0F2540"><rect x="60" y="40" width="120" height="110"/><rect x="190" y="20" width="90" height="130"/><rect x="290" y="60" width="70" height="90"/></g><g fill="#F0C27A" opacity=".6"><rect x="75" y="55" width="14" height="10"/><rect x="105" y="75" width="14" height="10"/><rect x="135" y="55" width="14" height="10"/><rect x="205" y="40" width="14" height="10"/><rect x="245" y="70" width="14" height="10"/><rect x="305" y="80" width="12" height="9"/></g><g stroke="#5FD1C5" stroke-opacity=".5" fill="none"><path d="M120 30 235 10 325 50"/></g><g fill="#5FD1C5"><circle cx="120" cy="30" r="3"/><circle cx="235" cy="10" r="3"/><circle cx="325" cy="50" r="3"/></g>'),
  villas: scene('#17476A', '<path d="M0 120h400v30H0z" fill="#1A6E7E"/><g fill="#0F2540"><path d="M110 80l70-40 70 40v40H110z"/><path d="M250 95l45-25 45 25v25h-90z"/></g><g fill="#F0C27A" opacity=".6"><rect x="150" y="92" width="18" height="16"/><rect x="190" y="92" width="18" height="16"/><rect x="285" y="100" width="14" height="12"/></g><g stroke="#0A1B30" stroke-width="4" fill="none"><path d="M70 125c2-40 8-70 20-100"/></g><g fill="#0A1B30"><path d="M90 25c-20-8-40-2-52 10 18-2 34 0 52-10Z"/><path d="M90 25c12-16 34-20 52-12-20 2-36 6-52 12Z"/><path d="M90 25c-4-18 6-34 20-42-6 16-10 28-20 42Z"/></g>'),
  restaurants: scene('#1B3B5C', '<g fill="#0F2540"><rect x="50" y="70" width="300" height="80"/><path d="M40 70h320l-20-26H60z"/></g><g fill="#F0C27A" opacity=".55"><rect x="75" y="90" width="50" height="40"/><rect x="175" y="90" width="50" height="40"/><rect x="275" y="90" width="50" height="40"/></g><g stroke="#5FD1C5" stroke-opacity=".6" fill="none" stroke-width="2"><path d="M188 30a18 18 0 0 1 24 0M182 22a28 28 0 0 1 36 0"/></g><circle cx="200" cy="38" r="3" fill="#5FD1C5"/>'),
  groups: scene('#123456', '<g fill="#0F2540"><rect x="40" y="70" width="70" height="80"/><rect x="165" y="40" width="70" height="110"/><rect x="290" y="80" width="70" height="70"/></g><g stroke="#5FD1C5" stroke-opacity=".6" fill="none" stroke-width="1.5"><path d="M75 70 200 30 325 80M75 70 325 80"/></g><g fill="#5FD1C5"><circle cx="75" cy="70" r="4"/><circle cx="200" cy="30" r="5"/><circle cx="325" cy="80" r="4"/></g><g fill="#F0C27A" opacity=".55"><rect x="55" y="90" width="12" height="10"/><rect x="185" y="60" width="12" height="10"/><rect x="205" y="90" width="12" height="10"/><rect x="310" y="100" width="12" height="10"/></g>'),
};
