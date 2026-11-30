const base = require('./content-about.js');

// Replace REPLACE_ME with your Formspree form ID (step F below).
const FORM_URL = 'https://formspree.io/f/REPLACE_ME';
// Placeholder phone: replace with the real number (also set in build.js).
const PHONE = '+251 000 000 000';
const PHONE_LINK = '+251000000000';

const Q = {
  en: {
    title: 'Request a Quote',
    intro: 'Tell us about your cargo and we will get back to you with a quote.',
    optional: '(optional)',
    s1: 'About you', s2: 'About your shipment',
    name: 'Full name', company: 'Company', phone: 'Phone', email: 'Email',
    contactHint: 'Please give a phone number or an email, so we can reply.',
    service: 'Service', choose: 'Choose a service',
    services: [
      ['Freight Forwarding', 'Freight Forwarding', 'freight'],
      ['Customs Clearance', 'Customs Clearance', 'customs'],
      ['Export Incentives and Duty-Free', 'Export Incentives and Duty-Free', 'incentives'],
      ['Warehousing and Consultation', 'Warehousing and Consultation', 'warehouse'],
      ['Other / not sure', 'Other / not sure', 'other'],
    ],
    direction: 'Direction',
    directions: [['Import', 'Import'], ['Export', 'Export'], ['Domestic', 'Within Ethiopia'], ['Not sure', 'Not sure']],
    mode: 'Transport mode',
    modes: [['Sea', 'Sea'], ['Air', 'Air'], ['Road', 'Road'], ['Multi-modal', 'Multi-modal'], ['Not sure', 'Not sure']],
    from: 'From (origin)', fromPh: 'City and country',
    to: 'To (destination)', toPh: 'City and country',
    cargo: 'What are you shipping?', cargoPh: 'Type of goods, quantity, packaging',
    size: 'Approximate weight or volume', sizePh: 'For example 2 tons, or 1 x 40 ft container',
    ready: 'Cargo ready date',
    notes: 'Anything else we should know?', notesPh: 'Special handling, deadlines, questions',
    privacy: 'We use your details only to reply to your request.',
    submit: 'Send request', sending: 'Sending...',
    needContact: 'Please enter a phone number or an email so we can reply.',
    notConnected: 'This form is not connected yet. The site owner needs to add the Formspree address.',
    failed: 'Sorry, your request could not be sent. Please try again, or call us.',
    okTitle: 'Thank you, your request has been sent',
    okText: 'We have received your details and will contact you about your quote.',
    okHome: 'Back to home',
    nextTitle: 'What happens next',
    next: ['We review your request.', 'We contact you if we need more details.', 'We send you a quote.'],
    tipsTitle: 'For a faster quote, have ready',
    tips: ['What the goods are', 'Quantity, weight or volume', 'Where from and where to', 'When the cargo will be ready'],
    callTitle: 'Prefer to talk?', call: 'Call us',
  },
  am: {
    title: 'የዋጋ ጥያቄ',
    intro: 'ስለ ጭነትዎ ይንገሩን፤ በዋጋ እንመልስልዎታለን።',
    optional: '(አማራጭ)',
    s1: 'ስለ እርስዎ', s2: 'ስለ ጭነትዎ',
    name: 'ሙሉ ስም', company: 'የድርጅት ስም', phone: 'ስልክ', email: 'ኢሜይል',
    contactHint: 'ምላሽ እንድንሰጥ እባክዎ ስልክ ቁጥር ወይም ኢሜይል ያስገቡ።',
    service: 'አገልግሎት', choose: 'አገልግሎት ይምረጡ',
    services: [
      ['Freight Forwarding', 'የጭነት ማስተላለፍ', 'freight'],
      ['Customs Clearance', 'የጉምሩክ ማስፈጸሚያ', 'customs'],
      ['Export Incentives and Duty-Free', 'የወጪ ንግድ ማበረታቻና ከቀረጥ ነፃ መብት', 'incentives'],
      ['Warehousing and Consultation', 'መጋዘንና ምክር', 'warehouse'],
      ['Other / not sure', 'ሌላ / እርግጠኛ አይደለሁም', 'other'],
    ],
    direction: 'አቅጣጫ',
    directions: [['Import', 'ገቢ'], ['Export', 'ወጪ'], ['Domestic', 'በኢትዮጵያ ውስጥ'], ['Not sure', 'እርግጠኛ አይደለሁም']],
    mode: 'የማጓጓዣ ዘዴ',
    modes: [['Sea', 'ባህር'], ['Air', 'አየር'], ['Road', 'የብስ'], ['Multi-modal', 'ብዙ ዘዴዎች'], ['Not sure', 'እርግጠኛ አይደለሁም']],
    from: 'ከየት (መነሻ)', fromPh: 'ከተማና አገር',
    to: 'ወዴት (መድረሻ)', toPh: 'ከተማና አገር',
    cargo: 'ምን እየላኩ ነው?', cargoPh: 'የዕቃው ዓይነት፣ ብዛት፣ አጠቃቀል',
    size: 'ግምታዊ ክብደት ወይም መጠን', sizePh: 'ለምሳሌ 2 ቶን፣ ወይም 1 የ40 ጫማ ኮንቴነር',
    ready: 'ጭነቱ የሚዘጋጅበት ቀን',
    notes: 'ሌላ ልናውቀው የሚገባ ነገር አለ?', notesPh: 'ልዩ አያያዝ፣ የጊዜ ገደብ፣ ጥያቄዎች',
    privacy: 'መረጃዎን ለጥያቄዎ ምላሽ ለመስጠት ብቻ እንጠቀማለን።',
    submit: 'ጥያቄ ላክ', sending: 'በመላክ ላይ...',
    needContact: 'ምላሽ እንድንሰጥ እባክዎ ስልክ ቁጥር ወይም ኢሜይል ያስገቡ።',
    notConnected: 'ይህ ቅጽ ገና አልተገናኘም። የድረ ገጹ ባለቤት የFormspree አድራሻውን መጨመር አለበት።',
    failed: 'ይቅርታ፣ ጥያቄዎ አልተላከም። እባክዎ እንደገና ይሞክሩ ወይም ይደውሉልን።',
    okTitle: 'አመሰግናለን፣ ጥያቄዎ ተልኳል',
    okText: 'መረጃዎን ተቀብለናል፤ ስለ ዋጋ ጥያቄዎ እናገኝዎታለን።',
    okHome: 'ወደ መነሻ ተመለስ',
    nextTitle: 'ቀጥሎ ምን ይሆናል',
    next: ['ጥያቄዎን እንመረምራለን።', 'ተጨማሪ መረጃ ካስፈለገ እናገኝዎታለን።', 'ዋጋ እንልክልዎታለን።'],
    tipsTitle: 'ዋጋው ፈጥኖ እንዲደርስ ያዘጋጁት',
    tips: ['የዕቃው ዓይነት', 'ብዛት፣ ክብደት ወይም መጠን', 'መነሻና መድረሻ', 'ጭነቱ የሚዘጋጅበት ቀን'],
    callTitle: 'መደወል ይመርጣሉ?', call: 'ይደውሉ',
  },
};

function chips(name, list) {
  return list.map((o, i) => `<label class="chip"><input type="radio" name="${name}" value="${o[0]}"${i === 0 ? '' : ''}><span>${o[1]}</span></label>`).join('');
}

function quote(c, lang) {
  const opts = c.services.map(s => `<option value="${s[0]}" data-id="${s[2]}">${s[1]}</option>`).join('');
  const next = c.next.map(n => `          <li>${n}</li>`).join('\n');
  const tips = c.tips.map(t => `          <li>${t}</li>`).join('\n');
  return `    <section class="page-head">
      <div class="container">
        <h1>${c.title}</h1>
        <p class="lead">${c.intro}</p>
      </div>
    </section>

    <section class="container quote-wrap">
      <div class="quote-card">
        <form id="quote-form" action="${FORM_URL}" method="POST" novalidate
              data-sending="${c.sending}" data-submit="${c.submit}" data-need="${c.needContact}"
              data-notconnected="${c.notConnected}" data-failed="${c.failed}">
          <input type="hidden" name="_subject" value="New quote request - DMT website">
          <input type="hidden" name="site_language" value="${lang}">
          <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">

          <fieldset>
            <legend>${c.s1}</legend>
            <div class="grid2">
              <div class="field"><label for="f-name">${c.name}</label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
              <div class="field"><label for="f-company">${c.company} <small>${c.optional}</small></label><input id="f-company" name="company" type="text" autocomplete="organization"></div>
              <div class="field"><label for="f-phone">${c.phone}</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel"></div>
              <div class="field"><label for="f-email">${c.email}</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
            </div>
            <p class="hint">${c.contactHint}</p>
          </fieldset>

          <fieldset>
            <legend>${c.s2}</legend>
            <div class="field"><label for="f-service">${c.service}</label>
              <select id="f-service" name="service" required><option value="">${c.choose}</option>${opts}</select></div>
            <div class="field"><span class="lbl">${c.direction} <small>${c.optional}</small></span><div class="chips">${chips('direction', c.directions)}</div></div>
            <div class="field"><span class="lbl">${c.mode} <small>${c.optional}</small></span><div class="chips">${chips('transport_mode', c.modes)}</div></div>
            <div class="grid2">
              <div class="field"><label for="f-from">${c.from} <small>${c.optional}</small></label><input id="f-from" name="origin" type="text" placeholder="${c.fromPh}"></div>
              <div class="field"><label for="f-to">${c.to} <small>${c.optional}</small></label><input id="f-to" name="destination" type="text" placeholder="${c.toPh}"></div>
            </div>
            <div class="field"><label for="f-cargo">${c.cargo}</label><textarea id="f-cargo" name="cargo" rows="3" placeholder="${c.cargoPh}" required></textarea></div>
            <div class="grid2">
              <div class="field"><label for="f-size">${c.size} <small>${c.optional}</small></label><input id="f-size" name="weight_or_volume" type="text" placeholder="${c.sizePh}"></div>
              <div class="field"><label for="f-ready">${c.ready} <small>${c.optional}</small></label><input id="f-ready" name="ready_date" type="date"></div>
            </div>
            <div class="field"><label for="f-notes">${c.notes} <small>${c.optional}</small></label><textarea id="f-notes" name="notes" rows="3" placeholder="${c.notesPh}"></textarea></div>
          </fieldset>

          <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
          <button class="btn btn-quote submit" type="submit">${c.submit}</button>
          <p class="privacy">${c.privacy}</p>
        </form>

        <div class="quote-ok" id="quote-ok" hidden>
          <div class="ok-mark">&#10003;</div>
          <h2>${c.okTitle}</h2>
          <p>${c.okText}</p>
          <a class="btn btn-quote" href="index.html">${c.okHome}</a>
        </div>
      </div>

      <aside class="qside">
        <div class="side-card dark">
          <h3>${c.nextTitle}</h3>
          <ol class="next">
${next}
          </ol>
        </div>
        <div class="side-card">
          <h3>${c.tipsTitle}</h3>
          <ul class="checklist one">
${tips}
          </ul>
        </div>
        <div class="side-card">
          <h3>${c.callTitle}</h3>
          <a class="btn btn-outline-dark" href="tel:${PHONE_LINK}">${c.call}: ${PHONE}</a>
        </div>
      </aside>
    </section>`;
}

module.exports = {
  en: { ...base.en, quote: quote(Q.en, 'en') },
  am: { ...base.am, quote: quote(Q.am, 'am') },
};
