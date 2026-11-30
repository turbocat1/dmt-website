const { routeCard, SCENE } = require('./scene.js');
// Page content. Edit the text here, then run: node build.js

const T = {
  en: {
    heroTitle: 'Freight forwarding and customs clearance in Ethiopia',
    heroText: 'We coordinate your imports and exports by sea, air and road, and handle the customs process for you.',
    heroQuote: 'Request a Quote',
    heroContact: 'Contact Us',
    facts: ['Sea, air and road', 'Customs and dry port clearance', 'Addis Ababa, Ethiopia'],
    since: 'Based in Addis Ababa since 2013',
    storyTitle: 'Transport, documents and customs, handled together',
    storyText: 'Moving cargo takes more than a truck. We work alongside you on transport, paperwork and customs, so you know what is happening at every step.',
    storyLink: 'More about us',
    map: { label: 'Route diagram from Addis Ababa', hub: 'Addis Ababa', sea: 'Sea port', dry: 'Dry port', air: 'Air cargo', road: 'Road' },
    servicesTitle: 'Our Services',
    services: [
      ['Freight Forwarding', 'Coordinating sea, air and road transport for imported and exported goods.'],
      ['Customs Clearance', 'Sea and air customs procedures, including dry port clearance for multi-modal shipments.'],
      ['Export Incentives and Duty-Free', 'Processing and following up on export duty incentive schemes and duty-free privileges.'],
      ['Warehousing and Consultation', 'Storage solutions, supply chain management and import-export advice.'],
    ],
    howTitle: 'How It Works',
    steps: [
      ['Inquiry', 'Tell us what you are shipping and where.'],
      ['Documents', 'We help prepare and check the paperwork.'],
      ['Transport', 'Your cargo moves by sea, air or road.'],
      ['Customs', 'We handle clearance and follow-up.'],
      ['Delivery', 'Your goods reach their destination.'],
    ],
    whoTitle: 'Who We Serve',
    who: ['Importers', 'Exporters', 'Manufacturers', 'Duty-free and incentive applicants'],
    ctaTitle: 'Ready to move your cargo?',
    ctaText: 'Send us the details and we will get back to you with a quote.',
  },
  am: {
    heroTitle: 'በኢትዮጵያ የጭነት ማስተላለፍና የጉምሩክ ማስፈጸሚያ አገልግሎት',
    heroText: 'የገቢና ወጪ ጭነቶችዎን በባህር፣ በአየርና በየብስ እናስተባብራለን፤ የጉምሩክ ሂደቱንም እናስፈጽማለን።',
    heroQuote: 'የዋጋ ጥያቄ ያቅርቡ',
    heroContact: 'ያግኙን',
    facts: ['በባህር፣ በአየርና በየብስ', 'የጉምሩክና የደረቅ ወደብ ማስፈጸሚያ', 'አዲስ አበባ፣ ኢትዮጵያ'],
    since: 'በአዲስ አበባ የሚገኝ ድርጅት',
    storyTitle: 'ትራንስፖርት፣ ሰነድና ጉምሩክ በአንድ ቦታ',
    storyText: 'ጭነት ማንቀሳቀስ ከተሽከርካሪ በላይ ነው። በትራንስፖርት፣ በሰነዶችና በጉምሩክ ከእርስዎ ጋር እንሠራለን፤ በእያንዳንዱ ደረጃ ምን እየሆነ እንዳለ ያውቃሉ።',
    storyLink: 'ስለ እኛ ያንብቡ',
    map: { label: 'ከአዲስ አበባ የሚነሳ የጭነት መስመር ሥዕል', hub: 'አዲስ አበባ', sea: 'የባህር ወደብ', dry: 'ደረቅ ወደብ', air: 'የአየር ጭነት', road: 'የየብስ' },
    servicesTitle: 'አገልግሎቶቻችን',
    services: [
      ['የጭነት ማስተላለፍ', 'የገቢና ወጪ ዕቃዎችን በባህር፣ በአየርና በየብስ ማስተባበር።'],
      ['የጉምሩክ ማስፈጸሚያ', 'የባህርና የአየር ጉምሩክ ሂደቶች፣ የደረቅ ወደብ ማስፈጸሚያን ጨምሮ።'],
      ['የወጪ ንግድ ማበረታቻና ከቀረጥ ነፃ መብት', 'የወጪ ንግድ ቀረጥ ማበረታቻዎችንና ከቀረጥ ነፃ መብቶችን ማስፈጸምና መከታተል።'],
      ['መጋዘንና ምክር', 'የማከማቻ አገልግሎት፣ የአቅርቦት ሰንሰለት አስተዳደርና የገቢ-ወጪ ንግድ ምክር።'],
    ],
    howTitle: 'እንዴት እንሠራለን',
    steps: [
      ['ጥያቄ', 'ምን እና ወዴት መላክ እንደሚፈልጉ ይንገሩን።'],
      ['ሰነዶች', 'ሰነዶችን በማዘጋጀትና በመፈተሽ እናግዛለን።'],
      ['ትራንስፖርት', 'ጭነትዎ በባህር፣ በአየር ወይም በየብስ ይጓጓዛል።'],
      ['ጉምሩክ', 'የጉምሩክ ማስፈጸሚያውንና ክትትሉን እንይዛለን።'],
      ['ርክክብ', 'ዕቃዎ መድረሻው ላይ ይደርሳል።'],
    ],
    whoTitle: 'ማንን እናገለግላለን',
    who: ['አስመጪዎች', 'ላኪዎች', 'አምራቾች', 'ከቀረጥ ነፃ መብት ወይም ማበረታቻ ተጠቃሚዎች'],
    ctaTitle: 'ጭነትዎን ለማንቀሳቀስ ዝግጁ ነዎት?',
    ctaText: 'ዝርዝሩን ይላኩልን፤ በዋጋ ጥያቄዎ እንመልስልዎታለን።',
  },
};

function routeMap(c) {
  const m = c.map;
  return `<svg class="route-map" viewBox="0 0 480 360" role="img" aria-label="${m.label}">
          <defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="rgba(255,255,255,0.16)"/></pattern></defs>
          <rect width="480" height="360" rx="16" fill="url(#dots)"/>
          <path id="r-sea" class="route" d="M240 190 C295 178 360 150 410 105"/>
          <path id="r-dry" class="route" d="M240 190 C270 215 300 235 335 262"/>
          <path id="r-air" class="route" d="M240 190 C185 178 150 130 120 85"/>
          <path id="r-road" class="route" d="M240 190 C200 220 150 245 95 275"/>
          <circle class="node" cx="410" cy="105" r="7"/><text x="410" y="84">${m.sea}</text>
          <circle class="node" cx="335" cy="262" r="7"/><text x="335" y="291">${m.dry}</text>
          <circle class="node" cx="120" cy="85" r="7"/><text x="120" y="64">${m.air}</text>
          <circle class="node" cx="95" cy="275" r="7"/><text x="95" y="304">${m.road}</text>
          <circle cx="240" cy="190" r="10" fill="none" stroke="#7bdc96" stroke-width="2"><animate attributeName="r" values="10;30" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.9;0" dur="2.4s" repeatCount="indefinite"/></circle>
          <circle cx="240" cy="190" r="10" fill="#fff"/>
          <text class="hub" x="240" y="160">${m.hub}</text>
          <circle r="5" fill="#fff"><animateMotion dur="3.6s" repeatCount="indefinite"><mpath href="#r-sea"/></animateMotion></circle>
          <circle r="5" fill="#fff"><animateMotion dur="3s" begin="0.8s" repeatCount="indefinite"><mpath href="#r-dry"/></animateMotion></circle>
          <circle r="5" fill="#fff"><animateMotion dur="3.2s" begin="1.4s" repeatCount="indefinite"><mpath href="#r-air"/></animateMotion></circle>
          <circle r="5" fill="#fff"><animateMotion dur="3.4s" begin="0.4s" repeatCount="indefinite"><mpath href="#r-road"/></animateMotion></circle>
        </svg>`;
}

const TRUCK = `<svg class="truck" viewBox="0 0 64 28" width="64" height="28" aria-hidden="true"><rect x="0" y="2" width="38" height="18" rx="2" fill="#fff"/><path d="M40 8h12l8 8v4H40z" fill="#7bdc96"/><circle cx="12" cy="22" r="5" fill="#0b3318" stroke="#fff" stroke-width="2"/><circle cx="48" cy="22" r="5" fill="#0b3318" stroke="#fff" stroke-width="2"/></svg>`;

function home(c) {
  const cards = c.services.map(s => `        <article class="card"><div class="card-img"></div><div class="card-body"><h3>${s[0]}</h3><p>${s[1]}</p></div></article>`).join('\n');
  const steps = c.steps.map(s => `        <li><strong>${s[0]}</strong><span>${s[1]}</span></li>`).join('\n');
  const who = c.who.map(w => `        <li>${w}</li>`).join('\n');
  return `    <section class="hero">
      <div class="hero-bg"></div>
      <div class="container hero-grid">
        <div class="hero-text">
          <p class="eyebrow">${c.since}</p>
          <h1>${c.heroTitle}</h1>
          <p class="lead">${c.heroText}</p>
          <ul class="hero-facts">${c.facts.map(f => `<li>${f}</li>`).join('')}</ul>
          <div class="hero-actions">
            <a class="btn btn-quote" href="quote.html">${c.heroQuote}</a>
            <a class="btn btn-outline" href="contact.html">${c.heroContact}</a>
          </div>
        </div>
        <div class="route-card">
        ${routeCard(c)}
        </div>
      </div>
      ${SCENE}
    </section>

    <section class="container section">
      <h2>${c.servicesTitle}</h2>
      <div class="cards">
${cards}
      </div>
    </section>

    <section class="container story">
      <div class="story-photos"><div class="ph ph-1"></div><div class="ph ph-2"></div></div>
      <div class="story-text">
        <h2>${c.storyTitle}</h2>
        <p>${c.storyText}</p>
        <a class="btn btn-quote" href="about.html">${c.storyLink}</a>
      </div>
    </section>

    <section class="band">
      <div class="container section">
        <h2>${c.howTitle}</h2>
        <ol class="steps">
${steps}
        </ol>
      </div>
    </section>

    <section class="container section">
      <h2>${c.whoTitle}</h2>
      <ul class="who">
${who}
      </ul>
    </section>

    <section class="cta">
      <div class="container">
        <h2>${c.ctaTitle}</h2>
        <p>${c.ctaText}</p>
        <a class="btn btn-quote" href="quote.html">${c.heroQuote}</a>
      </div>
    </section>`;
}

module.exports = {
  en: { index: home(T.en) },
  am: { index: home(T.am) },
};
