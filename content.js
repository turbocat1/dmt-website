// Page content. Edit the text here, then run: node build.js

const T = {
  en: {
    heroTitle: 'Freight forwarding and customs clearance in Ethiopia',
    heroText: 'We coordinate your imports and exports by sea, air and road, and handle the customs process for you.',
    heroQuote: 'Request a Quote',
    facts: ['Sea, air and road', 'Customs and dry port clearance', 'Addis Ababa, Ethiopia'],
    heroContact: 'Contact Us',
    since: 'Based in Addis Ababa since 2013',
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
    facts: ['በባህር፣ በአየርና በየብስ', 'የጉምሩክና የደረቅ ወደብ ማስፈጸሚያ', 'አዲስ አበባ፣ ኢትዮጵያ'],
    heroContact: 'ያግኙን',
    since: 'በአዲስ አበባ የሚገኝ ድርጅት',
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

function home(c) {
  const cards = c.services.map(s => `        <article class="card"><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('\n');
  const steps = c.steps.map(s => `        <li><strong>${s[0]}</strong><span>${s[1]}</span></li>`).join('\n');
  const who = c.who.map(w => `        <li>${w}</li>`).join('\n');
  return `    <section class="hero">
      <div class="container">
        <p class="eyebrow">${c.since}</p>
        <h1>${c.heroTitle}</h1>
        <p class="lead">${c.heroText}</p>
        <ul class="hero-facts">${c.facts.map(f => `<li>${f}</li>`).join("")}</ul>
        <div class="hero-actions">
          <a class="btn btn-quote" href="quote.html">${c.heroQuote}</a>
          <a class="btn btn-outline" href="contact.html">${c.heroContact}</a>
        </div>
      </div>
    </section>

    <section class="container section">
      <h2>${c.servicesTitle}</h2>
      <div class="cards">
${cards}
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
