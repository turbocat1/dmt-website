const base = require('./content-pages.js');

const S = {
  en: {
    title: 'Our Services',
    intro: 'From transport to customs and storage, we handle the steps of moving goods into and out of Ethiopia.',
    jumpLabel: 'Choose a service',
    blockCta: 'Request a quote for this service',
    blocks: [
      { id: 'freight', title: 'Freight Forwarding', text: 'We coordinate transport for imported and exported goods, so you deal with one team instead of many carriers.',
        items: ['Sea freight', 'Air freight', 'Road transport', 'Multi-modal shipments'] },
      { id: 'customs', title: 'Customs Clearance', text: 'We handle customs procedures so your cargo keeps moving.',
        items: ['Sea customs clearance', 'Air customs clearance', 'Dry port clearance', 'Customs documentation'] },
      { id: 'incentives', title: 'Export Incentives and Duty-Free', text: 'We process and follow up on government incentive schemes.',
        items: ['Export duty incentive schemes', 'Duty-free privileges'] },
      { id: 'warehouse', title: 'Warehousing and Consultation', text: 'Storage and advice for your supply chain.',
        items: ['Storage solutions', 'End-to-end supply chain management', 'Import-export logistics advice'] },
    ],
    modesTitle: 'Choosing how to ship',
    modesIntro: 'Every shipment is different. This is a general guide.',
    modes: [
      ['Sea', 'Large or heavy cargo where cost matters more than speed.'],
      ['Air', 'Urgent, high-value or time-sensitive goods.'],
      ['Road', 'Regional moves and delivery to your door.'],
      ['Multi-modal', 'Combining transport modes, with clearance at a dry port.'],
    ],
    modesNote: 'Not sure which fits? Tell us about your cargo and we will suggest an option.',
    docsTitle: 'What we usually need from you',
    docs: ['Commercial invoice', 'Packing list', 'Bill of lading or air waybill', 'Certificate of origin (when required)', 'Import or export permits (when required)', 'Business license and tax registration details'],
    docsNote: 'This is a general list. The exact documents depend on your cargo and on whether you are importing or exporting. We confirm what is needed when you send your inquiry.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['How do I get a quote?', 'Use the Request a Quote form and tell us what you are shipping, where from and where to. We will reply with a quote.'],
      ['Do you handle both imports and exports?', 'Yes. We manage domestic and international import and export operations.'],
      ['Can you store my cargo?', 'Yes, we offer storage solutions. Tell us what you need to store and for how long.'],
      ['How long will my shipment take?', 'It depends on the route, the transport mode and the customs process. We give an estimate with your quote.'],
      ['Can you help with export incentives and duty-free privileges?', 'Yes. We process and follow up on export duty incentive schemes and duty-free privileges. Eligibility depends on the rules that apply to you.'],
    ],
    ctaTitle: 'Ready to move your cargo?',
    ctaText: 'Send us the details and we will get back to you with a quote.',
    quote: 'Request a Quote',
  },
  am: {
    title: 'አገልግሎቶቻችን',
    intro: 'ከትራንስፖርት እስከ ጉምሩክና ማከማቻ፣ ዕቃዎችን ወደ ኢትዮጵያ ለማስገባትና ከኢትዮጵያ ለመላክ የሚያስፈልጉ ደረጃዎችን እንይዛለን።',
    jumpLabel: 'አገልግሎት ይምረጡ',
    blockCta: 'ለዚህ አገልግሎት የዋጋ ጥያቄ ያቅርቡ',
    blocks: [
      { id: 'freight', title: 'የጭነት ማስተላለፍ', text: 'የገቢና ወጪ ዕቃዎችን ትራንስፖርት እናስተባብራለን፤ ከብዙ አጓጓዦች ጋር ሳይሆን ከአንድ ቡድን ጋር ይሠራሉ።',
        items: ['የባህር ጭነት', 'የአየር ጭነት', 'የየብስ ትራንስፖርት', 'ብዙ የትራንስፖርት ዘዴዎችን የሚያጣምር ጭነት'] },
      { id: 'customs', title: 'የጉምሩክ ማስፈጸሚያ', text: 'ጭነትዎ እንዳይቆም የጉምሩክ ሂደቶችን እናስፈጽማለን።',
        items: ['የባህር ጉምሩክ ማስፈጸሚያ', 'የአየር ጉምሩክ ማስፈጸሚያ', 'የደረቅ ወደብ ማስፈጸሚያ', 'የጉምሩክ ሰነዶች ዝግጅት'] },
      { id: 'incentives', title: 'የወጪ ንግድ ማበረታቻና ከቀረጥ ነፃ መብት', text: 'የመንግሥት ማበረታቻ ሥርዓቶችን እናስፈጽማለን፤ እንከታተላለንም።',
        items: ['የወጪ ንግድ ቀረጥ ማበረታቻ', 'ከቀረጥ ነፃ መብቶች'] },
      { id: 'warehouse', title: 'መጋዘንና ምክር', text: 'ለአቅርቦት ሰንሰለትዎ የማከማቻና የምክር አገልግሎት።',
        items: ['የማከማቻ አገልግሎት', 'ከጫፍ እስከ ጫፍ የአቅርቦት ሰንሰለት አስተዳደር', 'የገቢ-ወጪ ንግድ ሎጂስቲክስ ምክር'] },
    ],
    modesTitle: 'የማጓጓዣ ዘዴ መምረጥ',
    modesIntro: 'እያንዳንዱ ጭነት የተለየ ነው። ይህ አጠቃላይ መመሪያ ነው።',
    modes: [
      ['የባህር', 'ብዙ ወይም ከባድ ጭነት፣ ወጪ ከፍጥነት ይበልጥ አስፈላጊ ሲሆን።'],
      ['የአየር', 'አስቸኳይ፣ ከፍተኛ ዋጋ ያላቸው ወይም ጊዜ የሚፈልጉ ዕቃዎች።'],
      ['የየብስ', 'በአካባቢና በአገር ውስጥ ጭነትና እስከ በርዎ ድረስ ማድረስ።'],
      ['ብዙ ዘዴዎችን ያጣመረ', 'የተለያዩ የማጓጓዣ ዘዴዎችን በማጣመር፣ ማስፈጸሚያው በደረቅ ወደብ።'],
    ],
    modesNote: 'የትኛው እንደሚስማማ እርግጠኛ አይደሉም? ስለ ጭነትዎ ይንገሩን፤ ተስማሚውን ዘዴ እንጠቁማለን።',
    docsTitle: 'ከእርስዎ የምንፈልጋቸው ሰነዶች',
    docs: ['የንግድ ደረሰኝ (Commercial Invoice)', 'የዕቃ ዝርዝር (Packing List)', 'የጭነት ደረሰኝ (Bill of Lading) ወይም የአየር ጭነት ደረሰኝ (Air Waybill)', 'የትውልድ አገር ሰርተፊኬት (በሚፈለግበት ጊዜ)', 'የገቢ ወይም የወጪ ፈቃዶች (በሚፈለግበት ጊዜ)', 'የንግድ ፈቃድና የግብር ምዝገባ መረጃ'],
    docsNote: 'ይህ አጠቃላይ ዝርዝር ነው። ትክክለኛዎቹ ሰነዶች እንደ ጭነቱና እንደ ገቢ ወይም ወጪ ይለያያሉ። ጥያቄዎን ሲልኩ የሚያስፈልገውን እናረጋግጣለን።',
    faqTitle: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች',
    faq: [
      ['የዋጋ ጥያቄ እንዴት አቀርባለሁ?', 'የዋጋ ጥያቄ ቅጹን ይሙሉ፤ ምን እንደሚልኩ፣ ከየት እና ወዴት እንደሆነ ይንገሩን። በዋጋ እንመልስልዎታለን።'],
      ['ገቢና ወጪ ሁለቱንም ታስተናግዳላችሁ?', 'አዎ። የአገር ውስጥና የዓለም አቀፍ የገቢና ወጪ ንግድ ሥራዎችን እናስተዳድራለን።'],
      ['ጭነቴን ማከማቸት ትችላላችሁ?', 'አዎ፣ የማከማቻ አገልግሎት እናቀርባለን። ምን ማከማቸት እንደሚፈልጉና ለምን ያህል ጊዜ እንደሆነ ይንገሩን።'],
      ['ጭነቴ ለመድረስ ምን ያህል ጊዜ ይወስዳል?', 'እንደ መስመሩ፣ እንደ ማጓጓዣ ዘዴውና እንደ ጉምሩክ ሂደቱ ይለያያል። ከዋጋ ጥያቄዎ ጋር ግምት እንሰጥዎታለን።'],
      ['በወጪ ንግድ ማበረታቻና ከቀረጥ ነፃ መብት ማገዝ ትችላላችሁ?', 'አዎ። የወጪ ንግድ ቀረጥ ማበረታቻዎችንና ከቀረጥ ነፃ መብቶችን እናስፈጽማለን፤ እንከታተላለንም። ተጠቃሚነት በሚመለከትዎት ደንብ ላይ ይወሰናል።'],
    ],
    ctaTitle: 'ጭነትዎን ለማንቀሳቀስ ዝግጁ ነዎት?',
    ctaText: 'ዝርዝሩን ይላኩልን፤ በዋጋ ጥያቄዎ እንመልስልዎታለን።',
    quote: 'የዋጋ ጥያቄ ያቅርቡ',
  },
};

function services(c) {
  const jump = c.blocks.map(b => `<a href="#${b.id}">${b.title}</a>`).join('');
  const rows = c.blocks.map((b, i) => `      <article class="svc" id="${b.id}">
        <div class="svc-img svc-img-${i + 1}"></div>
        <div class="svc-body">
          <h2>${b.title}</h2>
          <p>${b.text}</p>
          <ul class="checklist">
${b.items.map(x => `            <li>${x}</li>`).join('\n')}
          </ul>
          <a class="btn btn-quote" href="quote.html?service=${b.id}">${c.blockCta}</a>
        </div>
      </article>`).join('\n');
  const modes = c.modes.map(m => `        <div class="mode"><h3>${m[0]}</h3><p>${m[1]}</p></div>`).join('\n');
  const docs = c.docs.map(d => `        <li>${d}</li>`).join('\n');
  const faq = c.faq.map(q => `        <details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('\n');
  return `    <section class="page-head">
      <div class="container">
        <h1>${c.title}</h1>
        <p class="lead">${c.intro}</p>
      </div>
    </section>

    <nav class="container jump" aria-label="${c.jumpLabel}">${jump}</nav>

    <section class="container svc-list">
${rows}
    </section>

    <section class="band">
      <div class="container section">
        <h2>${c.modesTitle}</h2>
        <p class="sec-intro">${c.modesIntro}</p>
        <div class="modes">
${modes}
        </div>
        <p class="note">${c.modesNote}</p>
      </div>
    </section>

    <section class="container section">
      <h2>${c.docsTitle}</h2>
      <ul class="checklist docs">
${docs}
      </ul>
      <p class="note">${c.docsNote}</p>
    </section>

    <section class="band">
      <div class="container section faq">
        <h2>${c.faqTitle}</h2>
${faq}
      </div>
    </section>

    <section class="cta">
      <div class="container">
        <h2>${c.ctaTitle}</h2>
        <p>${c.ctaText}</p>
        <a class="btn btn-quote" href="quote.html">${c.quote}</a>
      </div>
    </section>`;
}

module.exports = {
  en: { ...base.en, services: services(S.en) },
  am: { ...base.am, services: services(S.am) },
};
