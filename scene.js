// Artwork for the hero: the journey card and the highland road scene.
const INK = '#17301a', CLAY = '#c8643b', CREAM = '#fffaf2';

const ICON = {
  plane: `<path d="M12 0 L-7 -8 L-4 0 L-7 8 Z" fill="${CLAY}"/>`,
  ship: `<path d="M-11 0 H11 L7 7 H-7 Z" fill="${INK}"/><rect x="-5" y="-7" width="8" height="7" fill="${CLAY}"/><rect x="4" y="-5" width="4" height="5" fill="${INK}"/>`,
  box: `<rect x="-10" y="-7" width="20" height="14" rx="2" fill="${CLAY}"/><path d="M-4 -7V7M2 -7V7" stroke="${CREAM}" stroke-width="1.4"/>`,
  truck: `<rect x="-11" y="-7" width="14" height="10" rx="1.5" fill="${CLAY}"/><path d="M5 -3h5l3 4v2H5z" fill="${INK}"/><circle cx="-6" cy="5" r="2.4" fill="${INK}"/><circle cx="8" cy="5" r="2.4" fill="${INK}"/>`,
};

function routeCard(c) {
  const m = c.map;
  const routes = [
    { id: 'air',  d: 'M60 150 C120 60 220 30 300 50',   x: 300, y: 50,  ly: 28,  dur: 5,   begin: 0,   icon: 'plane', rot: true, label: m.air },
    { id: 'sea',  d: 'M60 150 C140 130 230 120 310 128', x: 310, y: 128, ly: 160, dur: 6,   begin: 0.6, icon: 'ship',  label: m.sea },
    { id: 'dry',  d: 'M60 150 C140 190 220 210 290 215', x: 290, y: 215, ly: 246, dur: 5.5, begin: 1.2, icon: 'box',   label: m.dry },
    { id: 'road', d: 'M60 150 C100 225 150 256 215 262', x: 215, y: 262, ly: 296, dur: 6.5, begin: 1.8, icon: 'truck', label: m.road },
  ];
  const lines = routes.map(r => `<path id="j-${r.id}" class="ln" d="${r.d}"/>`).join('');
  const nodes = routes.map(r => `<circle cx="${r.x}" cy="${r.y}" r="5" fill="${INK}"/>`).join('');
  const rings = routes.map(r => `<circle cx="${r.x}" cy="${r.y}" r="6" fill="none" stroke="${CLAY}" stroke-width="2" opacity="0"><animate attributeName="r" values="6;6;6;22" keyTimes="0;0.85;0.86;1" dur="${r.dur}s" begin="${r.begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;0.9;0" keyTimes="0;0.85;0.86;1" dur="${r.dur}s" begin="${r.begin}s" repeatCount="indefinite"/></circle>`).join('');
  const labels = routes.map(r => `<text class="lbl" x="${r.x}" y="${r.ly}">${r.label}</text>`).join('');
  const rides = routes.map(r => `<g><circle r="15" fill="${CREAM}" stroke="#eadbc4" stroke-width="1.5"/>${ICON[r.icon]}<animateMotion dur="${r.dur}s" begin="${r.begin}s" repeatCount="indefinite"${r.rot ? ' rotate="auto"' : ''} calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.85;1"><mpath href="#j-${r.id}"/></animateMotion></g>`).join('');

  return `<svg class="journey" viewBox="0 0 360 308" role="img" aria-label="${m.label}">
          <defs><clipPath id="jclip"><rect width="360" height="308" rx="22"/></clipPath></defs>
          <rect width="360" height="308" rx="22" fill="${CREAM}" stroke="#eadbc4" stroke-width="2"/>
          <g clip-path="url(#jclip)">
            <path class="contour" d="M0 262 C60 232 120 272 190 247 S300 262 360 237"/>
            <path class="contour" d="M0 286 C70 262 130 296 200 272 S310 286 360 262"/>
            <path class="contour" d="M0 96 C50 80 110 100 170 84 S290 96 360 78"/>
            <path class="contour" d="M0 40 C60 28 120 46 190 32 S300 42 360 28"/>
          </g>
          <rect x="150" y="-9" width="64" height="22" rx="2" fill="${CLAY}" opacity="0.8" transform="rotate(-4 182 2)"/>
          <circle cx="34" cy="38" r="6" fill="${CLAY}"/>
          <text class="hubtxt" x="48" y="44">${m.hub}</text>
          ${lines}${nodes}${rings}${labels}
          <circle cx="60" cy="150" r="9" fill="none" stroke="${CLAY}" stroke-width="2"><animate attributeName="r" values="9;30" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.8;0" dur="2.4s" repeatCount="indefinite"/></circle>
          <circle cx="60" cy="150" r="9" fill="${CLAY}"/><circle cx="60" cy="150" r="3.5" fill="${CREAM}"/>
          ${rides}
        </svg>`;
}

// ---------- Highland road scene ----------
function layer(cls, id, w, h, from, dur, inner) {
  return `<svg class="layer ${cls}" width="100%" height="${h}" aria-hidden="true"><defs><pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><animateTransform attributeName="patternTransform" type="translate" from="0 0" to="${from} 0" dur="${dur}s" repeatCount="indefinite"/>${inner}</pattern></defs><rect width="100%" height="${h}" fill="url(#${id})"/></svg>`;
}

const FAR = '#5b3a20', NEAR = '#2e1f0e';
const acacia = (x, base, s, col) => `<path d="M${x} ${base + 6} V${base - 16 * s}" stroke="${col}" stroke-width="${3 * s}"/><ellipse cx="${x}" cy="${base - 18 * s}" rx="${17 * s}" ry="${5.5 * s}" fill="${col}"/><ellipse cx="${x - 9 * s}" cy="${base - 14 * s}" rx="${9 * s}" ry="${3.5 * s}" fill="${col}"/>`;

const farHills = layer('far', 'pf', 800, 120, -800, 48,
  `<path d="M0 80 C130 40 270 40 400 80 S670 120 800 80 V120 H0Z" fill="${FAR}"/>` + acacia(180, 52, 1, FAR) + acacia(640, 108, 0.8, FAR));
const nearHills = layer('near', 'pn', 500, 120, -500, 18,
  `<path d="M0 70 C90 40 160 40 250 70 S410 100 500 70 V120 H0Z" fill="${NEAR}"/>` + acacia(330, 94, 0.9, NEAR));

const wheel = cx => `<g class="wheel" style="transform-origin:${cx}px 52px"><circle cx="${cx}" cy="52" r="9" fill="#120d05"/><circle cx="${cx}" cy="52" r="4.5" fill="#d9c7a8"/><path d="M${cx} 44v16M${cx - 8} 52h16" stroke="#120d05" stroke-width="2"/></g>`;
const dust = b => `<circle cy="56" r="3" fill="#d9c7a8" opacity="0"><animate attributeName="cx" values="4;-46" dur="1.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="r" values="3;10" dur="1.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.55;0" dur="1.2s" begin="${b}s" repeatCount="indefinite"/></circle>`;

const RIG = `<svg class="rig" viewBox="0 0 160 62" aria-hidden="true">
        <defs><linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#ffe3bd" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe3bd" stop-opacity="0"/></linearGradient></defs>
        <polygon points="144,38 225,24 225,58" fill="url(#beam)"/>
        ${dust(0)}${dust(0.4)}${dust(0.8)}
        <g class="body">
          <rect x="2" y="6" width="96" height="38" rx="3" fill="${CLAY}"/>
          <path d="M16 6V44M30 6V44M44 6V44M58 6V44M72 6V44M86 6V44" stroke="#a84f2c" stroke-width="2"/>
          <text x="50" y="31" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="15" font-weight="900" fill="${CREAM}">dmt</text>
          <path d="M102 16h24l16 16v12h-40z" fill="${CREAM}"/>
          <path d="M108 21h16l10 10h-26z" fill="#9fd3ad"/>
          <rect x="2" y="44" width="140" height="6" fill="#120d05"/>
          <rect x="139" y="37" width="5" height="5" rx="1" fill="#ffe3bd"/>
        </g>
        ${wheel(20)}${wheel(38)}${wheel(120)}
      </svg>`;

const PLANE = `<svg viewBox="0 0 48 20" width="44" height="18"><path d="M46 10 L30 6 L22 0 L18 0 L22 7 L8 6 L4 2 L1 2 L4 9 L4 11 L1 18 L4 18 L8 14 L22 13 L18 20 L22 20 L30 14 Z" fill="#ffe3bd"/></svg>`;

const SCENE = `<div class="sky" aria-hidden="true"><div class="plane"><div class="contrail"></div>${PLANE}</div></div>
      <div class="scene" aria-hidden="true">
        ${farHills}
        ${nearHills}
        <div class="road"></div>
        ${RIG}
      </div>`;

module.exports = { routeCard, SCENE };
