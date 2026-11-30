const base = require('./content-services.js');

const A = {
  en: {
    title: 'About Us',
    intro: 'A freight forwarding and customs clearing company based in Addis Ababa, Ethiopia.',
    storyTitle: 'Who we are',
    storyP1: 'DMT Business and Logistics PLC is a privately held freight forwarding and customs clearing company. It was founded in September 2013 by logistics specialists.',
    storyP2: 'We manage domestic and international import and export operations, from transport and customs clearance to storage and advice.',
    facts: [
      ['2013', 'Year founded'],
      ['Addis Ababa', 'Where we are based'],
      ['Sea, air, road', 'Ways we move cargo'],
      ['Import and export', 'Both directions'],
    ],
    doTitle: 'What we do',
    doIntro: 'Four services that cover the journey of your cargo.',
    doLink: 'Learn more',
    doItems: [
      ['freight', 'Freight Forwarding', 'Sea, air and road transport for imported and exported goods.'],
      ['customs', 'Customs Clearance', 'Sea, air and dry port clearance.'],
      ['incentives', 'Export Incentives and Duty-Free', 'Incentive schemes and duty-free privileges.'],
      ['warehouse', 'Warehousing and Consultation', 'Storage and supply chain advice.'],
    ],
    missionTitle: 'Our Mission',
    mission: 'To make moving goods into and out of Ethiopia simpler for our clients.',
    valuesTitle: 'How we work',
    values: [
      ['Clear communication', 'You should always know where your cargo is in the process and what happens next.'],
      ['Careful paperwork', 'Correct documents prevent delays at customs, so we check them before they are submitted.'],
      ['Steady follow-up', 'We stay with a shipment until it is cleared and delivered.'],
    ],
    whoTitle: 'Who we serve',
    who: [
      ['Importers', 'Businesses bringing goods into Ethiopia.'],
      ['Exporters', 'Businesses sending goods to markets abroad.'],
      ['Manufacturers', 'Including those connected to markets in North Africa and the Middle East.'],
      ['Duty-free and incentive applicants', 'Organizations eligible for export incentives or duty-free import privileges.'],
    ],
    detailsTitle: 'Company details',
    details: [
      ['Company name', 'DMT Business and Logistics PLC'],
      ['Type', 'Privately held company'],
      ['Based in', 'Addis Ababa, Ethiopia'],
      ['Founded', 'September 2013'],
      ['Business', 'Freight forwarding and customs clearance'],
    ],
    ctaTitle: 'Ready to move your cargo?',
    ctaText: 'Send us the details and we will get back to you with a quote.',
    quote: 'Request a Quote',
    contact: 'Contact Us',
  },
  am: {
    title: 'ስለ እኛ',
    intro: 'በአዲስ አበባ፣ ኢትዮጵያ የሚገኝ የጭነት ማስተላለፍና የጉምሩክ ማስፈጸሚያ ድርጅት።',
    storyTitle: 'እኛ ማን ነን',
    storyP1: 'ዲኤምቲ ቢዝነስ ኤንድ ሎጂስቲክስ ኃ.የተ.የግ.ማ. የግል የጭነት ማስተላለፍና የጉምሩክ ማስፈጸሚያ ድርጅት ነው። በሎጂስቲክስ ባለሙያዎች የተመሠረተው በመስከረም 2013 (እ.ኤ.አ.) ነው።',
    storyP2: 'የአገር ውስጥና የዓለም አቀፍ የገቢና ወጪ ንግድ ሥራዎችን እናስተዳድራለን፤ ከትራንስፖርትና ከጉምሩክ እስከ ማከማቻና ምክር።',
    facts: [
      ['2013', 'የተመሠረተበት ዓመት (እ.ኤ.አ.)'],
      ['አዲስ አበባ', 'የምንገኝበት ከተማ'],
      ['ባህር፣ አየር፣ የብስ', 'ጭነት የምናጓጉዝባቸው መንገዶች'],
      ['ገቢና ወጪ', 'ሁለቱም አቅጣጫዎች'],
    ],
    doTitle: 'ምን እንሠራለን',
    doIntro: 'የጭነትዎን ጉዞ የሚሸፍኑ አራት አገልግሎቶች።',
    doLink: 'ተጨማሪ ያንብቡ',
    doItems: [
      ['freight', 'የጭነት ማስተላለፍ', 'ለገቢና ወጪ ዕቃዎች የባህር፣ የአየርና የየብስ ትራንስፖርት።'],
      ['customs', 'የጉምሩክ ማስፈጸሚያ', 'የባህር፣ የአየርና የደረቅ ወደብ ማስፈጸሚያ።'],
      ['incentives', 'የወጪ ንግድ ማበረታቻና ከቀረጥ ነፃ መብት', 'የማበረታቻ ሥርዓቶችና ከቀረጥ ነፃ መብቶች።'],
      ['warehouse', 'መጋዘንና ምክር', 'የማከማቻና የአቅርቦት ሰንሰለት ምክር።'],
    ],
    missionTitle: 'ተልዕኳችን',
    mission: 'ደንበኞቻችን ዕቃዎችን ወደ ኢትዮጵያ ማስገባትና ከኢትዮጵያ መላክ እንዲቀልላቸው ማድረግ።',
    valuesTitle: 'እንዴት እንሠራለን',
    values: [
      ['ግልጽ ግንኙነት', 'ጭነትዎ በየትኛው ደረጃ ላይ እንዳለና ቀጥሎ ምን እንደሚሆን ሁልጊዜ ማወቅ አለብዎት።'],
      ['ጥንቃቄ የተሞላበት የሰነድ ሥራ', 'ትክክለኛ ሰነዶች በጉምሩክ መዘግየትን ይከላከላሉ፤ ስለዚህ ከመቅረባቸው በፊት እንፈትሻቸዋለን።'],
      ['ተከታታይ ክትትል', 'ጭነቱ ተጠናቅቆ እስኪደርስ ድረስ ከእርስዎ ጋር እንቆያለን።'],
    ],
    whoTitle: 'ማንን እናገለግላለን',
    who: [
      ['አስመጪዎች', 'ዕቃዎችን ወደ ኢትዮጵያ የሚያስገቡ ንግዶች።'],
      ['ላኪዎች', 'ዕቃዎችን ወደ ውጭ ገበያ የሚልኩ ንግዶች።'],
      ['አምራቾች', 'ከሰሜን አፍሪካና ከመካከለኛው ምሥራቅ ገበያዎች ጋር የተያያዙትን ጨምሮ።'],
      ['ከቀረጥ ነፃ መብት ወይም ማበረታቻ ተጠቃሚዎች', 'ለወጪ ንግድ ማበረታቻ ወይም ለከቀረጥ ነፃ ገቢ መብት ብቁ የሆኑ ድርጅቶች።'],
    ],
    detailsTitle: 'የድርጅቱ መረጃ',
    details: [
      ['የድርጅት ስም', 'DMT Business and Logistics PLC'],
      ['ዓይነት', 'የግል ድርጅት'],
      ['መቀመጫ', 'አዲስ አበባ፣ ኢትዮጵያ'],
      ['የተመሠረተው', 'መስከረም 2013 (እ.ኤ.አ.)'],
      ['ሥራ', 'የጭነት ማስተላለፍና የጉምሩክ ማስፈጸሚያ'],
    ],
    ctaTitle: 'ጭነትዎን ለማንቀሳቀስ ዝግጁ ነዎት?',
    ctaText: 'ዝርዝሩን ይላኩልን፤ በዋጋ ጥያቄዎ እንመልስልዎታለን።',
    quote: 'የዋጋ ጥያቄ ያቅርቡ',
    contact: 'ያግኙን',
  },
};

function about(c) {
  const facts = c.facts.map(f => `        <div class="fact"><strong>${f[0]}</strong><span>${f[1]}</span></div>`).join('\n');
  const doing = c.doItems.map(d => `        <a class="about-link" href="services.html#${d[0]}"><h3>${d[1]}</h3><p>${d[2]}</p><span>${c.doLink} &rarr;</span></a>`).join('\n');
  const values = c.values.map((v, i) => `        <div class="value"><b>${String(i + 1).padStart(2, '0')}</b><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('\n');
  const who = c.who.map(w => `        <div class="aud"><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('\n');
  const details = c.details.map(d => `        <div class="detail"><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('\n');
  return `    <section class="page-head">
      <div class="container">
        <h1>${c.title}</h1>
        <p class="lead">${c.intro}</p>
      </div>
    </section>

    <section class="container story">
      <div class="story-photos"><div class="ph ph-1"></div><div class="ph ph-2"></div></div>
      <div class="story-text">
        <h2>${c.storyTitle}</h2>
        <p>${c.storyP1}</p>
        <p>${c.storyP2}</p>
      </div>
    </section>

    <section class="container">
      <div class="facts">
${facts}
      </div>
    </section>

    <section class="container section">
      <h2>${c.doTitle}</h2>
      <p class="sec-intro">${c.doIntro}</p>
      <div class="about-links">
${doing}
      </div>
    </section>

    <section class="band">
      <div class="container section">
        <h2>${c.missionTitle}</h2>
        <p class="mission">${c.mission}</p>
        <h2 class="gap">${c.valuesTitle}</h2>
        <div class="values">
${values}
        </div>
      </div>
    </section>

    <section class="container section">
      <h2>${c.whoTitle}</h2>
      <div class="auds">
${who}
      </div>
    </section>

    <section class="band">
      <div class="container section">
        <h2>${c.detailsTitle}</h2>
        <dl class="details">
${details}
        </dl>
      </div>
    </section>

    <section class="cta">
      <div class="container">
        <h2>${c.ctaTitle}</h2>
        <p>${c.ctaText}</p>
        <div class="cta-actions">
          <a class="btn btn-quote" href="quote.html">${c.quote}</a>
          <a class="btn btn-outline" href="contact.html">${c.contact}</a>
        </div>
      </div>
    </section>`;
}

module.exports = {
  en: { ...base.en, about: about(A.en) },
  am: { ...base.am, about: about(A.am) },
};
