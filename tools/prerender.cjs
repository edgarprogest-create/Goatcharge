// Static HTML for search engines and AI crawlers.
//
//   python3 tools/bundle.py build && node tools/prerender.cjs
//
// The webapp in index.html only draws its text after JavaScript unpacks the
// bundle, so crawlers that do not run JS see an empty page. This script opens
// the brand pages in a headless browser, copies the rendered HTML and puts it
// straight into the files Cloudflare Pages serves:
//
//   index.html        →  /             (brand home, PT)
//   franchising.html  →  /franchising  (franchise page, PT)
//   pedir-estacao.html, solucoes.html, powerbank-sharing.html and
//   powerbanks-para-<tipo>.html → SEO landing pages with a contact form
//
// It also adds title, description, canonical, Open Graph and JSON-LD.
// Visitors still get the full app: it replaces this static copy once loaded.
// QR / rental visits (?s=, /s/…, Stripe return, paid order on the phone) hide
// the static copy so they never see the home page flash.
// Re-run after every `bundle.py build`. Needs Playwright (preinstalled here).
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://goatcharge.com';

const SOL = {
  cafes: ['Carregamento de telemóveis para cafés', 'Estação de powerbanks grátis para o teu café. Os clientes carregam o telemóvel e ficam mais tempo. Instalação e manutenção por nossa conta.'],
  restaurantes: ['Carregamento de telemóveis para restaurantes', 'Estação de powerbanks grátis para restaurantes. Os clientes carregam o telemóvel à mesa e o restaurante recebe uma parte de cada aluguer.'],
  bares: ['Carregamento de telemóveis para bares e discotecas', 'Estação de powerbanks grátis para bares e discotecas. Bateria até ao fecho para os teus clientes e receita em cada aluguer.'],
  hoteis: ['Powerbanks para hotéis e alojamento local', 'Estação de powerbanks para hotéis e alojamento local. Os hóspedes alugam uma powerbank na receção com Apple Pay, Google Pay ou cartão.'],
  ginasios: ['Estação de powerbanks para ginásios', 'Estação de powerbanks grátis para ginásios. Os sócios treinam com bateria e o ginásio recebe uma parte de cada aluguer.'],
  eventos: ['Aluguer de powerbanks para eventos e festivais', 'Estações de powerbanks para eventos e festivais em Portugal. Pagamento sem dinheiro e devolução em qualquer estação do recinto.'],
};
const PAGES = [
  {
    route: '/', file: 'index.html', url: SITE + '/',
    title: 'Aluguer de powerbanks e powerbank sharing em Portugal | GOAT Charge',
    desc: 'Powerbank sharing em Portugal, sem app e sem conta: lê o QR, paga com Apple Pay, Google Pay ou cartão, leva a bateria e devolve em qualquer estação GOAT Charge.',
  },
  {
    route: '/franchising', file: 'franchising.html', url: SITE + '/franchising',
    title: 'Franchising de powerbanks desde 800 € por estação | GOAT Charge',
    desc: 'Cria o teu negócio de powerbank sharing com a GOAT Charge. Franchising a partir de 800 € por estação, com tecnologia presente em mais de 120 países, pagamentos, equipa de IT e assistência 24h/7d.',
  },
  {
    route: '/pedir-estacao', file: 'pedir-estacao.html', url: SITE + '/pedir-estacao',
    title: 'Pede uma estação de powerbanks grátis para o teu espaço | GOAT Charge',
    desc: 'Estação de carregamento de telemóveis grátis para cafés, restaurantes, bares, hotéis, ginásios e eventos. Instalamos, tratamos da manutenção e recebes uma parte de cada aluguer.',
  },
  {
    route: '/solucoes', file: 'solucoes.html', url: SITE + '/solucoes',
    title: 'Estações de powerbanks para cafés, bares, hotéis e eventos | GOAT Charge',
    desc: 'Vê como uma estação de powerbanks GOAT Charge funciona em cafés, restaurantes, bares, hotéis, ginásios e eventos. Grátis para o espaço.',
  },
  {
    route: '/powerbank-sharing', file: 'powerbank-sharing.html', url: SITE + '/powerbank-sharing',
    title: 'Powerbank sharing em Portugal: aluga uma powerbank | GOAT Charge',
    desc: 'O que é powerbank sharing e como funciona: aluga uma powerbank numa estação, usa e devolve. Sem app, com Apple Pay, Google Pay ou cartão.',
  },
  ...Object.entries(SOL).map(([slug, [t, d]]) => ({
    route: '/powerbanks-para-' + slug, file: 'powerbanks-para-' + slug + '.html', url: SITE + '/powerbanks-para-' + slug,
    title: t + ' | GOAT Charge', desc: d,
  })),
];

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'GOAT Charge',
  alternateName: ['GoatCharge', 'Goat Charge'],
  url: SITE + '/',
  logo: SITE + '/og.png',
  image: SITE + '/og.png',
  description: 'Rede portuguesa de powerbank sharing com estações no Porto, em Lisboa e noutras localidades: aluguer de powerbanks sem app e sem conta, pagamento com Apple Pay, Google Pay ou cartão e devolução em qualquer estação. Técnicos parceiros em todos os distritos de Portugal continental. Fundada no Porto em 2024.',
  foundingDate: '2024',
  foundingLocation: { '@type': 'Place', name: 'Portugal' },
  areaServed: [{ '@type': 'Country', name: 'Portugal' }, { '@type': 'City', name: 'Porto' }, { '@type': 'City', name: 'Lisboa' }, 'Europe'],
  email: 'goatenergypartners@gmail.com',
  telephone: '+351 916 488 599',
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: '+351 916 488 599', email: 'goatenergypartners@gmail.com', availableLanguage: ['Portuguese', 'Spanish', 'English'] }],
  address: { '@type': 'PostalAddress', streetAddress: 'Apartado 003517, EC Bonfim', postalCode: '4300-999', addressLocality: 'Porto', addressCountry: 'PT' },
  knowsAbout: ['aluguer de powerbanks', 'powerbank sharing', 'powerbank sharing em Portugal', 'powerbank sharing no Porto', 'powerbank sharing em Lisboa', 'alugar powerbank sem app', 'rede appless de powerbanks', 'monitorização de baterias', 'carregamento de telemóveis', 'franchising de powerbanks'],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function headBlock(p, extra = {}) {
  const ld = [ORG];
  if (p.url === SITE + '/') ld.push({
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'GOAT Charge',
    alternateName: ['GoatCharge', 'Goat Charge'], url: SITE + '/', inLanguage: 'pt-PT',
  });
  ld.push({
    '@context': 'https://schema.org', '@type': 'WebPage', name: p.title, url: p.url, description: p.desc,
    inLanguage: 'pt-PT', isPartOf: { '@type': 'WebSite', name: 'GOAT Charge', url: SITE + '/' },
  });
  // FAQ and breadcrumbs are read from the rendered page, so they always match it.
  if (extra.faq && extra.faq.length) ld.push({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: extra.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  });
  if (extra.crumbs && extra.crumbs.length > 1) ld.push({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: extra.crumbs.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(href ? { item: SITE + href } : { item: p.url }) })),
  });
  return `<!--gc:head-->
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}">
  <link rel="canonical" href="${p.url}">
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="GOAT Charge">
  <meta property="og:locale" content="pt_PT">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.desc)}">
  <meta property="og:url" content="${p.url}">
  <meta property="og:image" content="${SITE}/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.title)}">
  <meta name="twitter:description" content="${esc(p.desc)}">
  <meta name="twitter:image" content="${SITE}/og.png">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700;800&display=swap">
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
  <style>
    html:not(.gc-app) body { display: block; align-items: initial; justify-content: initial; }
    html:not(.gc-app) #__bundler_thumbnail, html:not(.gc-app) #__bundler_loading { display: none; }
    .gc-app #gc-pre { display: none; }
  </style>
  <!--/gc:head-->`;
}

// Runs before anything is drawn: rental visits keep the old splash screen.
const GATE = `<script>(function(){var l=location,a=/[?&](s|redirect_status)=/.test(l.search)||/^\\/s\\//.test(l.pathname)||l.hash.length>1;try{var o=JSON.parse(localStorage.getItem('goat_order')||'null');if(o&&o.paid)a=true}catch(e){}if(a)document.documentElement.className+=' gc-app'})()</script>`;

function strip(html) {
  html = html.replace(/<!--gc:head-->[\s\S]*?<!--\/gc:head-->\s*/g, '');
  html = html.replace(/<!--gc:pre-->[\s\S]*?<!--\/gc:pre-->\s*/g, '');
  return html;
}

function build(base, p, snapshot, extra) {
  const headEnd = base.indexOf('</head>');
  let head = base.slice(0, headEnd), rest = base.slice(headEnd);
  head = head.replace(/<html[^>]*>/, '<html lang="pt">');
  head = head.replace(/\s*<title>[\s\S]*?<\/title>/, '');
  head = head.replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');
  head = head.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  ' + headBlock(p, extra));
  rest = rest.replace('<body>', `<body>\n<!--gc:pre-->${GATE}\n<div id="gc-pre">${snapshot}</div>\n<!--/gc:pre-->`);
  return head + rest;
}

(async () => {
  const base = strip(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'));
  const srv = http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x');
    const f = path.join(ROOT, u.pathname);
    if (u.pathname !== '/' && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200); return r.end(fs.readFileSync(f)); }
    r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(base);
  }).listen(0);
  const port = srv.address().port;
  const b = await chromium.launch();
  for (const p of PAGES) {
    const ctx = await b.newContext({ locale: 'pt-PT', viewport: { width: 1280, height: 900 } });
    const pg = await ctx.newPage();
    await pg.route(/stripe\.com|worker\.goatcharge\.com/, (r) => r.abort());
    await pg.goto(`http://localhost:${port}${p.route}`);
    await pg.waitForSelector('#root .bh', { timeout: 60000 });
    await pg.waitForTimeout(500);
    const snap = await pg.evaluate(() => document.getElementById('root').innerHTML);
    const extra = await pg.evaluate(() => ({
      faq: [...document.querySelectorAll('#root .bh-faq details')].map((d) => [d.querySelector('summary').textContent.trim(), d.querySelector('p').textContent.trim()]),
      crumbs: [...document.querySelectorAll('#root .bh-crumbs a, #root .bh-crumbs > span:not([aria-hidden])')].map((a) => [a.textContent.trim(), a.getAttribute('href')]),
    }));
    if (!snap.includes('GOAT')) throw new Error('empty snapshot for ' + p.route);
    fs.writeFileSync(path.join(ROOT, p.file), build(base, p, snap, extra));
    console.log('wrote', p.file, Math.round(snap.length / 1024) + ' KB of HTML');
    await ctx.close();
  }
  await b.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
