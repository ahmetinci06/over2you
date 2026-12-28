// Sections (erkek / 1* / kadın), store page and social links.
// Mocks data/products.json and data/settings.json, so the catalog in the repo does not
// matter. Tests:
//   1. Menu: same order on desktop and phone, every link opens a page
//   2. Desktop header fits from 1000 px up, in TR and EN
//   3. Home slides and tiles follow the same order and open the section pages; photos
//      load, logo and button of every slide are on the screen from phone to desktop, and
//      a touch screen swipes both ways without leaving the page
//   4. A section page lists only the products ticked for it; an empty one says "yakında"
//   5. Phone menu leaves out categories without products, language toggle is reachable
//   6. Panel's Instagram / TikTok values become working links; empty ones stay hidden
//   7. Store page: map, directions and phone point at the shop
//
// Run with astro preview on :4321 (npm run preview).
// Usage: node scripts/eyeball-sections.cjs
const { chromium } = require('playwright');
const legal = require('../src/data/legal-vars.json');
const store = require('../src/data/store.json');

const BASE = 'http://localhost:4321';
const PASS = (m) => console.log('  ✓ ' + m);
const FAIL = (m) => { console.log('  ✗ ' + m); process.exitCode = 1; };
const check = (ok, m, got) => (ok ? PASS(m) : FAIL(`${m} — got ${JSON.stringify(got)}`));

const product = (id, name, extra) => ({
  id, name, price: 1000 + id, category: 'jeans', sizes: ['M'], images: [], badge: null,
  colors: [{ id: 'standart', name: 'Standart', hex: '#111111' }], ...extra,
});
const PRODUCTS = [
  product(1, 'Erkek Kot', { sections: ['erkek'] }),
  product(2, 'Ortak Ceket', { sections: ['erkek', 'kadin'], category: 'jackets' }),
  product(3, 'Bölümsüz Kot'),
  product(4, 'Taslak Kot', { sections: ['1yildiz'], draft: true }),
  product(5, 'Silinmiş Kot', { sections: ['1yildiz'], deletedAt: '2026-12-01T00:00:00Z' }),
];
const SECTION_NAMES = ['ERKEK', '1*', 'KADIN'];
const SECTION_LINKS = ['/erkek', '/1yildiz', '/kadin'];

(async () => {
  const browser = await chromium.launch();
  let settings = {};
  const open = async (path, viewport, device) => {
    const ctx = await browser.newContext({ viewport, locale: 'tr-TR', ...device });
    const page = await ctx.newPage();
    page.on('pageerror', e => FAIL(`${path} page error: ${e.message}`));
    await page.route(/google\.com|instagram\.com/, route => route.abort());
    await page.route('**/data/products.json', route => route.fulfill({ json: PRODUCTS }));
    await page.route('**/data/settings.json', route => route.fulfill({ json: settings }));
    const ready = page.addInitScript(() => window.addEventListener('o2y:products-ready', () => { window.__ready = true; }));
    await ready;
    await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__ready);
    return page;
  };
  const DESKTOP = { width: 1280, height: 800 };
  const PHONE = { width: 390, height: 844 };
  const texts = (page, sel) => page.$$eval(sel, els => els.map(el => el.textContent.trim()));
  const paths = (page, sel) => page.$$eval(sel, els => els.map(el => el.getAttribute('href')));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  console.log('Scenario 1: menu');
  let page = await open('/', DESKTOP);
  const top = await texts(page, '.header .nav-link');
  check(same(top, ['YENİ GELENLER', 'TÜM ÜRÜNLER', ...SECTION_NAMES, 'MAĞAZAMIZ', 'HAKKIMIZDA']), 'desktop order', top);
  const drawer = await texts(page, '#mainNavList > li > .mobile-nav-link');
  check(same(drawer, top), 'phone menu has the same order', drawer);
  for (const href of new Set(await paths(page, '.header .nav-link, .footer a[href^="/"]'))) {
    const res = await page.request.get(BASE + href);
    check(res.ok(), `${href} opens`, res.status());
  }
  const dead = await page.$$eval('.header a, .footer a, .media-grid a, .slideshow a', els => els.filter(a => !a.hidden && ['#', null].includes(a.getAttribute('href'))).length);
  check(dead === 0, 'no visible link leads nowhere', dead);

  console.log('Scenario 2: header fits');
  for (const width of [1000, 1100, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    for (const lang of ['tr', 'en']) {
      await page.evaluate(l => window.o2yApplyLang(l), lang);
      const gap = await page.$$eval('.header .nav-link, .header .logo-text, .header .lang-switch, .header .icon-btn', els => {
        const boxes = els.map(el => el.getBoundingClientRect()).filter(b => b.width).sort((a, b) => a.left - b.left);
        return Math.min(...boxes.slice(1).map((b, i) => b.left - boxes[i].right));
      });
      check(gap >= 15, `${width} px, ${lang}`, gap);
    }
  }
  await page.setViewportSize(PHONE);
  check(await page.locator('.header .nav-link:visible').count() === 0, 'no text links in the phone header', await texts(page, '.header .nav-link:visible'));

  console.log('Scenario 3: home page');
  await page.evaluate(() => window.o2yApplyLang('tr'));
  for (const [what, sel, want] of [['slides', '.slide-btn', ['/shop?sort=newest', ...SECTION_LINKS]], ['tiles', '.media-grid-item', SECTION_LINKS]]) {
    check(same(await paths(page, sel), want), `${what} open the right pages in order`, await paths(page, sel));
  }
  check(same(await texts(page, '.media-grid-item'), SECTION_NAMES), 'tile titles', await texts(page, '.media-grid-item'));
  const broken = await page.$$eval('.slide img, .media-grid img', imgs => Promise.all(imgs.map(async img => {
    img.loading = 'eager';
    return img.decode().then(() => null, () => img.src);
  })).then(srcs => srcs.filter(Boolean)));
  check(broken.length === 0, 'banner photos load', broken);
  settings = { logoText: 'OLD TEXT' };
  for (const viewport of [{ width: 320, height: 568 }, PHONE, { width: 844, height: 390 }, { width: 768, height: 1024 }, DESKTOP]) {
    page = await open('/', viewport);
    const off = [];
    for (let i = 0; i < await page.locator('.slide').count(); i++) {
      await page.locator('.slideshow-dot').nth(i).click();
      await page.waitForTimeout(700);
      const [logo, btn] = await page.locator('.slide').nth(i).evaluate(el => ['.slide-wordmark', '.slide-btn'].map(sel => el.querySelector(sel).getBoundingClientRect().toJSON()));
      if (logo.left < 0 || logo.right > viewport.width || logo.width < 180 || logo.top < 40 || logo.bottom > btn.top || btn.bottom > viewport.height) off.push([i, logo, btn]);
    }
    check(off.length === 0, `logo and button of every slide are on a ${viewport.width}x${viewport.height} screen`, off);
  }
  check(await page.isVisible('.header .logo-text svg[aria-label="OVER2YOU"]'), 'header logo stays the drawing after the settings load', await texts(page, '.header .logo-text'));
  settings = {};
  page = await open('/', { width: 844, height: 390 }, { hasTouch: true, isMobile: true });
  check(await page.locator('.slideshow-arrow:visible').count() === 0, 'no arrows on a touch screen', true);
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x, y: 240 }] : [] });
  const seen = [];
  for (const [from, to] of [[700, 200], [700, 200], [200, 700]]) {
    await touch('touchStart', from);
    await touch('touchMove', (from + to) / 2);
    await touch('touchMove', to);
    await touch('touchEnd');
    await page.waitForTimeout(700);
    seen.push(await page.$$eval('.slideshow-dot', dots => dots.findIndex(dot => dot.classList.contains('active'))));
  }
  check(same(seen, [1, 2, 1]), 'swipes move one slide forward and back', seen);

  console.log('Scenario 4: section pages');
  for (const [path, want] of [['/erkek', ['Erkek Kot', 'Ortak Ceket']], ['/kadin', ['Ortak Ceket']]]) {
    page = await open(path, PHONE);
    const names = await texts(page, '#sectionGrid .product-name');
    check(same(names, want), `${path} lists ${want.join(', ')}`, names);
    const count = await page.innerText('#sectionCount');
    check(count === `${want.length} ürün`, 'count matches', count);
    check(await page.isHidden('#sectionEmpty'), 'no "yakında" text', true);
  }
  page = await open('/1yildiz', PHONE);
  check(await page.innerText('h1') === '1*', 'title is written 1*', await page.innerText('h1'));
  check(await page.isVisible('#sectionEmpty') && await page.isHidden('#sectionCount'), 'draft and deleted products do not fill it: "yakında" shows', await page.innerText('#sectionEmpty'));

  console.log('Scenario 5: phone menu categories');
  await page.click('#menuToggle');
  await page.waitForTimeout(400);
  const cats = await texts(page, '.cat-thumb:visible > span');
  check(same(cats, ['TÜM ÜRÜNLER', 'KOT', 'JACKETS']), 'only categories with products', cats);
  const toggle = await page.locator('.mobile-lang-toggle').boundingBox();
  check(toggle.y + toggle.height <= PHONE.height, 'language toggle is on the screen', toggle);
  await page.click('.mobile-lang-toggle');
  check(await page.getAttribute('html', 'lang') === 'en', 'and switches to English', await page.getAttribute('html', 'lang'));

  console.log('Scenario 6: social links');
  const socials = () => page.$$eval('.footer-social-link', els => els.map(a => [a.dataset.social, a.hidden ? null : a.href]));
  check(same(await socials(), [['instagram', null], ['tiktok', null]]), 'nothing set → no icons, X is gone', await socials());
  for (const [network, typed, want] of [
    ['instagram', '@example.name', 'https://www.instagram.com/example.name'],
    ['instagram', 'https://www.instagram.com/example?igsh=abc', 'https://www.instagram.com/example'],
    ['instagram', 'instagram.com/example/', 'https://instagram.com/example/'],
    ['instagram', 'instagram.com', ''],
    ['tiktok', 'example', 'https://www.tiktok.com/@example'],
    ['tiktok', 'https://vm.tiktok.com/ZM1abc/', 'https://vm.tiktok.com/ZM1abc/'],
    ['tiktok', 'https://example.com/tiktok.com', ''],
    ['instagram', 'javascript:alert(1)', ''],
  ]) {
    const got = await page.evaluate(([n, v]) => window.O2Y.socialUrl(n, v), [network, typed]);
    check(got === want, `${network} "${typed}" → ${want || 'hidden'}`, got);
  }
  settings = { instagram: '@example', tiktok: '@example' };
  page = await open('/about', DESKTOP);
  check(same(await socials(), [['instagram', 'https://www.instagram.com/example'], ['tiktok', 'https://www.tiktok.com/@example']]), 'both icons show once set', await socials());
  check(await page.isVisible('#aboutInstagram .about-btn'), 'about page shows the Instagram block', false);
  const box = await page.getAttribute('#instagramFrame .instagram-media', 'data-instgrm-permalink');
  check(box === 'https://www.instagram.com/example/', "Instagram's box gets the profile address", box);
  settings = {};
  page = await open('/about', DESKTOP);
  check(await page.isHidden('#aboutInstagram'), 'no Instagram address → no block', true);

  console.log('Scenario 7: store page');
  page = await open('/magazamiz', PHONE);
  const place = store.mapQuery || legal.COMPANY_ADDRESS;
  const targets = await page.$$eval('.store-btn, .store-map', els => els.map(el => new URL(el.href || el.src).searchParams).map(q => q.get('destination') || q.get('query') || q.get('q')));
  check(targets.length === 3 && targets.every(t => t === place), 'map and both buttons point at the shop', targets);
  check(await page.isVisible('.store-tr') === !!store.hours.tr, 'hours show only when they are known', store.hours);
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(wide <= 0, 'page is not wider than the phone', wide);

  await browser.close();
})();
