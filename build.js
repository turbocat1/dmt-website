const fs = require('fs');

const content = require('./content-quote.js');
const FILES = ['index', 'about', 'services', 'quote', 'contact'];

const L = {
  en: {
    lang: 'en', root: '', switchPrefix: 'am/', switchLabel: 'አማርኛ',
    company: 'DMT Business and Logistics PLC',
    nav: { index: 'Home', about: 'About', services: 'Services', quote: 'Request a Quote', contact: 'Contact' },
    call: 'Call us',
    placeholder: 'This page is a placeholder. Content comes in the next steps.',
    footerTag: 'Freight forwarding and customs clearance in Addis Ababa, Ethiopia.',
    rights: 'All rights reserved.',
  },
  am: {
    lang: 'am', root: '../', switchPrefix: '../', switchLabel: 'English',
    company: 'DMT Business and Logistics PLC',
    nav: { index: 'መነሻ', about: 'ስለ እኛ', services: 'አገልግሎቶች', quote: 'የዋጋ ጥያቄ', contact: 'ያግኙን' },
    call: 'ይደውሉ',
    placeholder: 'ይህ ገጽ ጊዜያዊ ነው። ይዘቱ በቀጣይ ደረጃዎች ይጨመራል።',
    footerTag: 'በአዲስ አበባ፣ ኢትዮጵያ የጭነት ማስተላለፍና የጉምሩክ ማስፈጸሚያ አገልግሎት።',
    rights: 'መብቱ በሕግ የተጠበቀ ነው።',
  },
};

const PHONE = '+251 000 000 000'; // placeholder: replace with the real number
const PHONE_LINK = '+251000000000';

function layout(t, file, body) {
  const links = FILES.map(f => {
    const cls = f === 'quote' ? 'btn btn-quote' : (f === file ? 'active' : '');
    return `<li><a class="${cls}" href="${f}.html">${t.nav[f]}</a></li>`;
  }).join('\n          ');

  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.nav[file]} | ${t.company}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Noto+Sans+Ethiopic:wght@400;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Noto+Serif+Ethiopic:wght@600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${t.root}assets/css/style.css">
  <link rel="stylesheet" href="${t.root}assets/css/warm.css">
  <link rel="stylesheet" href="${t.root}assets/css/anim.css">
  <link rel="stylesheet" href="${t.root}assets/css/services.css">
  <link rel="stylesheet" href="${t.root}assets/css/about.css">
  <link rel="stylesheet" href="${t.root}assets/css/quote.css">
  <link rel="stylesheet" href="${t.root}assets/css/mobile.css">
  <script>document.documentElement.classList.add('js')</script>
</head>
<body class="page-${file}">
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="index.html"><img src="${t.root}assets/img/logo.svg" alt="${t.company}" height="48"></a>
      <button class="menu-toggle" aria-label="Menu" aria-expanded="false">&#9776;</button>
      <nav class="main-nav" id="main-nav">
        <ul>
          ${links}
          <li><a class="lang-switch" href="${t.switchPrefix}${file}.html">${t.switchLabel}</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main>
${body}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong>${t.company}</strong>
        <p>${t.footerTag}</p>
      </div>
      <div>
        <p>${t.call}: <a href="tel:${PHONE_LINK}">${PHONE}</a></p>
      </div>
    </div>
    <div class="container footer-bottom">&copy; ${new Date().getFullYear()} ${t.company}. ${t.rights}</div>
  </footer>

  <div class="mobile-bar">
    <a class="mb-call" href="tel:${PHONE_LINK}">${t.call}</a>
    <a class="mb-quote" href="quote.html">${t.nav.quote}</a>
  </div>

  <script src="${t.root}assets/js/main.js"></script>
</body>
</html>
`;
}

for (const key of Object.keys(L)) {
  const t = L[key];
  for (const file of FILES) {
    const body = (content[key] && content[key][file]) || `    <section class="container section">
      <h1>${t.nav[file]}</h1>
      <p>${t.placeholder}</p>
    </section>`;
    const out = (key === 'en' ? '' : 'am/') + file + '.html';
    fs.writeFileSync(out, layout(t, file, body));
    console.log('wrote', out);
  }
}
