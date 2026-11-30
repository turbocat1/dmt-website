const base = require('./content.js');

const P = {
  en: {
    servicesTitle: 'Our Services',
    servicesIntro: 'From transport to customs and storage, we handle the steps of moving goods into and out of Ethiopia.',
    blocks: [
      ['Freight Forwarding', 'We coordinate transport for imported and exported goods.',
        ['Sea freight', 'Air freight', 'Road transport', 'Multi-modal shipments']],
      ['Customs Clearance', 'We handle customs procedures so your cargo keeps moving.',
        ['Sea customs clearance', 'Air customs clearance', 'Dry port clearance', 'Customs documentation']],
      ['Export Incentives and Duty-Free', 'We process and follow up on government incentive schemes.',
        ['Export duty incentive schemes', 'Duty-free privileges']],
      ['Warehousing and Consultation', 'Storage and advice for your supply chain.',
        ['Storage solutions', 'End-to-end supply chain management', 'Import-export logistics advice']],
    ],
    aboutTitle: 'About Us',
    aboutP1: 'DMT Business and Logistics PLC is a privately held freight forwarding and customs clearing company based in Addis Ababa, Ethiopia. It was founded in September 2013 by logistics specialists.',
    aboutP2: 'We manage domestic and international import and export operations, from transport and customs clearance to storage and advice.',
    missionTitle: 'Our Mission',
    mission: 'To make moving goods into and out of Ethiopia simpler for our clients.',
    whoTitle: 'Who We Serve',
    who: ['Importers', 'Exporters', 'Manufacturers', 'Duty-free and incentive applicants'],
    ctaTitle: 'Ready to move your cargo?',
    ctaText: 'Send us the details and we will get back to you with a quote.',
    quote: 'Request a Quote',
  },
  am: {
    servicesTitle: 'አገልግሎቶቻችን',
    servicesIntro: 'ከትራንስፖርት እስከ ጉምሩክና ማከማቻ፣ ዕቃዎችን ወደ ኢትዮጵያ ለማስገባትና ከኢትዮጵያ ለመላክ የሚያስፈልጉ ደረጃዎችን እንይዛለን።',
    blocks: [
      ['የጭነት ማስተላለፍ', 'የገቢና ወጪ ዕቃዎችን ትራንስፖርት እናስተባብራለን።',
        ['የባህር ጭነት', 'የአየር ጭነት', 'የየብስ ትራንስፖርት', 'ብዙ የትራንስፖርት ዘዴዎችን የሚያጣምር ጭነት']],
      ['የጉምሩክ ማስፈጸሚያ', 'ጭነትዎ እንዳይቆም የጉምሩክ ሂደቶችን እናስፈጽማለን።',
        ['የባህር ጉምሩክ ማስፈጸሚያ', 'የአየር ጉምሩክ ማስፈጸሚያ', 'የደረቅ ወደብ ማስፈጸሚያ', 'የጉምሩክ ሰነዶች ዝግጅት']],
      ['የወጪ ንግድ ማበረታቻና ከቀረጥ ነፃ መብት', 'የመንግሥት ማበረታቻ ሥርዓቶችን እናስፈጽማለን፤ እንከታተላለንም።',
        ['የወጪ ንግድ ቀረጥ ማበረታቻ', 'ከቀረጥ ነፃ መብቶች']],
      ['መጋዘንና ምክር', 'ለአቅርቦት ሰንሰለትዎ የማከማቻና የምክር አገልግሎት።',
        ['የማከማቻ አገልግሎት', 'ከጫፍ እስከ ጫፍ የአቅርቦት ሰንሰለት አስተዳደር', 'የገቢ-ወጪ ንግድ ሎጂስቲክስ ምክር']],
    ],
    aboutTitle: 'ስለ እኛ',
    aboutP1: 'ዲኤምቲ ቢዝነስ ኤንድ ሎጂስቲክስ ኃ.የተ.የግ.ማ. በአዲስ አበባ፣ ኢትዮጵያ የሚገኝ የግል የጭነት ማስተላለፍና የጉምሩክ ማስፈጸሚያ ድርጅት ነው። በሎጂስቲክስ ባለሙያዎች የተመሠረተው በመስከረም 2013 (እ.ኤ.አ.) ነው።',
    aboutP2: 'የአገር ውስጥና የዓለም አቀፍ የገቢና ወጪ ንግድ ሥራዎችን እናስተዳድራለን፤ ከትራንስፖርትና ከጉምሩክ እስከ ማከማቻና ምክር።',
    missionTitle: 'ተልዕኳችን',
    mission: 'ደንበኞቻችን ዕቃዎችን ወደ ኢትዮጵያ ማስገባትና ከኢትዮጵያ መላክ እንዲቀልላቸው ማድረግ።',
    whoTitle: 'ማንን እናገለግላለን',
    who: ['አስመጪዎች', 'ላኪዎች', 'አምራቾች', 'ከቀረጥ ነፃ መብት ወይም ማበረታቻ ተጠቃሚዎች'],
    ctaTitle: 'ጭነትዎን ለማንቀሳቀስ ዝግጁ ነዎት?',
    ctaText: 'ዝርዝሩን ይላኩልን፤ በዋጋ ጥያቄዎ እንመልስልዎታለን።',
    quote: 'የዋጋ ጥያቄ ያቅርቡ',
  },
};

function cta(c) {
  return `    <section class="cta">
      <div class="container">
        <h2>${c.ctaTitle}</h2>
        <p>${c.ctaText}</p>
        <a class="btn btn-quote" href="quote.html">${c.quote}</a>
      </div>
    </section>`;
}

function services(c) {
  const blocks = c.blocks.map(b => `      <article class="service-block">
        <h2>${b[0]}</h2>
        <p>${b[1]}</p>
        <ul class="checklist">
${b[2].map(i => `          <li>${i}</li>`).join('\n')}
        </ul>
      </article>`).join('\n');
  return `    <section class="page-head">
      <div class="container">
        <h1>${c.servicesTitle}</h1>
        <p class="lead">${c.servicesIntro}</p>
      </div>
    </section>
    <section class="container section">
${blocks}
    </section>
${cta(c)}`;
}

function about(c) {
  return `    <section class="page-head">
      <div class="container">
        <h1>${c.aboutTitle}</h1>
      </div>
    </section>
    <section class="container section prose">
      <p>${c.aboutP1}</p>
      <p>${c.aboutP2}</p>
      <h2>${c.missionTitle}</h2>
      <p>${c.mission}</p>
      <h2>${c.whoTitle}</h2>
      <ul class="who">
${c.who.map(w => `        <li>${w}</li>`).join('\n')}
      </ul>
    </section>
${cta(c)}`;
}

module.exports = {
  en: { ...base.en, services: services(P.en), about: about(P.en) },
  am: { ...base.am, services: services(P.am), about: about(P.am) },
};
