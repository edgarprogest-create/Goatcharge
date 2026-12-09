// Writes the Portuguese text into parceiros.html so crawlers see it without JS.
// The page script still swaps the language on load. Re-run after editing the T dictionary:
//   node tools/prefill-parceiros.cjs
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const F = path.join(__dirname, '..', 'parceiros.html');
(async () => {
  let html = fs.readFileSync(F, 'utf8');
  // empty the elements first so re-runs start clean
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\sdata-(?:t|list)="[A-Za-z0-9]+"[^>]*>)[\s\S]*?(<\/\2>)/g, '$1$3')
             .replace(/(<div class="perks" data-perks>)[\s\S]*?(<\/div>\s*<\/section>|<\/div>(?=\s*<\/div>))/, '$1$2');
  const b = await chromium.launch(); const p = await b.newPage({ locale: 'pt-PT' });
  await p.route(/googleapis|gstatic/, (r) => r.abort());
  await p.setContent(html, { waitUntil: 'load' });
  const vals = await p.evaluate(() => {
    const o = {};
    document.querySelectorAll('[data-t]').forEach((e) => { o['t:' + e.dataset.t] = e.innerHTML; });
    document.querySelectorAll('[data-list]').forEach((e) => { o['l:' + e.dataset.list] = e.innerHTML; });
    o.perks = document.querySelector('[data-perks]').innerHTML;
    return o;
  });
  await b.close();
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\sdata-t="([A-Za-z0-9]+)"[^>]*>)(<\/\2>)/g, (m, open, tag, k, close) => open + (vals['t:' + k] || '') + close);
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\sdata-list="([A-Za-z0-9]+)"[^>]*>)(<\/\2>)/g, (m, open, tag, k, close) => open + (vals['l:' + k] || '') + close);
  html = html.replace('<div class="perks" data-perks></div>', '<div class="perks" data-perks>' + vals.perks + '</div>');
  fs.writeFileSync(F, html);
  console.log('prefilled', Object.keys(vals).length, 'blocks');
})();
