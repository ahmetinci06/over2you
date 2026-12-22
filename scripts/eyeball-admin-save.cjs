// Admin product form — what the brand owner types is what gets saved.
// Mocks /api/* via page.route, nothing reaches the CMS. Tests:
//   1. No color → one click saves it as "Standart", product-level stock is sent
//   2. Color typed after "+ Renk Ekle" → one click saves it, blank extra row skipped
//   3. Prices typed the Turkish way: 4.499 → 4499, 3.999,50 → 3999.5
//   4. Missing/unreadable input → red box names it, nothing is sent
//   5. Editing an old product round-trips its prices
//   6. New product after a draft and a refused save → form opens as clean as the first time
//
// Run with astro preview on :4321 (npm run preview).
// Usage: node scripts/eyeball-admin-save.cjs
const { chromium } = require('playwright');

const BASE = 'http://localhost:4321';
const PASS = (m) => console.log('  ✓ ' + m);
const FAIL = (m) => { console.log('  ✗ ' + m); process.exitCode = 1; };
const check = (ok, m, got) => (ok ? PASS(m) : FAIL(`${m} — got ${JSON.stringify(got)}`));

const PHOTO = { name: 'foto.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64') };

// Every field the new-product form could inherit is set to something unusual.
const draftProduct = {
  id: 1, name: 'Taslak Ceket', price: 84.5, salePrice: 60, category: 'jackets', categories: ['jackets'],
  sizes: ['S', 'M'], badge: 'SALE', stock: 'low-stock', stockQty: 7, sizeStock: { S: 3 },
  outOfStock: true, draft: true, description: 'eski', images: [], images360: [], tags: ['eski'], sku: 'X1',
  colors: [{ id: 'siyah', name: 'SİYAH', hex: '#111111', stock: 3, priceOverride: 1234.5 }],
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'tr-TR' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  page.on('pageerror', e => FAIL('page error: ' + e.message));

  const sent = [];
  await page.addInitScript(() => localStorage.setItem('o2y_jwt', 'mock'));
  await page.route('**/api/**', route => {
    const req = route.request();
    const { pathname } = new URL(req.url());
    if (pathname.startsWith('/api/products') && req.method() !== 'GET') sent.push(req.postDataJSON());
    return route.fulfill({ json: { '/api/products': [draftProduct], '/api/orders': [] }[pathname] || {} });
  });
  await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle' });
  await page.click('.sidebar-link[data-tab="products"]');

  const newProduct = async (name, price) => {
    await page.click('#tab-products .btn:has-text("+ Add Product")');
    if (name) await page.fill('#p_name', name);
    if (price) await page.fill('#p_price', price);
  };
  const cancel = () => page.click('#productModal .btn:has-text("Cancel")');
  // Returns the product body the click sent, or undefined when nothing was sent.
  const save = async () => {
    sent.length = 0;
    await page.click('#saveProductBtn', { timeout: 1500 }).catch(() => FAIL('Save Product is not clickable'));
    await page.waitForTimeout(300);
    return sent[0];
  };
  const errorText = () => page.$eval('#saveError', el => (el.offsetParent ? el.textContent : ''));
  const formState = () => page.$$eval(
    '#productModal input:not([type="file"]), #productModal select, #productModal textarea, #productModal .chip',
    els => els.map(el => `${el.id || el.dataset.size || el.className}=${el.type === 'checkbox' ? el.checked : el.value ?? el.textContent}`)
  );

  console.log('Scenario 1: no color, stock typed under "Beden ve Stok"');
  await newProduct();
  const pristine = await formState();
  await page.fill('#p_name', 'Kot Pantolon');
  await page.fill('#p_price', '3300');
  await page.click('#productModal summary:has-text("Beden ve Stok")');
  await page.fill('#p_sizes', '31,32');
  await page.press('#p_sizes', 'Tab');
  await page.fill('#sizeStockGrid input[data-size="31"]', '2');
  let body = await save();
  check(body && body.colors.length === 1 && body.colors[0].name === 'Standart', 'one click saves it as "Standart"', body && body.colors);
  check(body && body.sizeStock && body.sizeStock['31'] === 2, 'stock of size 31 is sent', body && body.sizeStock);

  console.log('Scenario 2: color typed, extra blank row left behind');
  await newProduct('Kot Pantolon', '3300');
  await page.click('#productModal .btn:has-text("+ Renk Ekle")');
  await page.fill('#colorList input[type="text"]', 'siyah');
  body = await save();
  check(body && body.colors.map(c => c.name).join() === 'siyah', 'one click saves the color', body && body.colors);
  await newProduct('Kot Pantolon', '3300');
  await page.click('#productModal .btn:has-text("+ Renk Ekle")');
  await page.fill('#colorList input[type="text"]', 'siyah');
  await page.click('#productModal .btn:has-text("+ Renk Ekle")');
  body = await save();
  check(body && body.colors.map(c => c.name).join() === 'siyah', 'blank extra row is skipped', body && body.colors);

  console.log('Scenario 3: Turkish price formats');
  for (const [typed, want] of [['4.499', 4499], ['4.499,00', 4499], ['4499', 4499], ['4499,90', 4499.9], ['₺ 4.499 TL ', 4499], ['1.234.567', 1234567], ['84.5', 84.5]]) {
    await newProduct('Kot Pantolon', typed);
    body = await save();
    check(body && body.price === want, `"${typed}" is saved as ${want}`, body && body.price);
  }
  await newProduct('Kot Pantolon', '4.499');
  await page.fill('#p_salePrice', '3.999,50');
  check(await page.inputValue('#p_price') === '4499', 'the field shows 4499 once left', await page.inputValue('#p_price'));
  await page.click('#productModal .btn:has-text("+ Renk Ekle")');
  await page.fill('#colorList input[type="text"]', 'siyah');
  await page.check('#colorList .color-advanced-toggle input');
  await page.fill('#colorList input[placeholder^="Bu rengin fiyatı"]', '5.250');
  body = await save();
  check(body && body.salePrice === 3999.5, 'sale price "3.999,50" is saved as 3999.5', body && body.salePrice);
  check(body && body.colors[0].priceOverride === 5250, 'color price "5.250" is saved as 5250', body && body.colors[0]);

  console.log('Scenario 4: the red box names what is missing');
  const refused = async (label, re, fill) => {
    await newProduct('Kot Pantolon', '3300');
    await fill();
    body = await save();
    const text = await errorText();
    check(!body && re.test(text), `${label} → "${text}"`, { sent: !!body, text });
    await cancel();
  };
  await refused('no name', /Ürün adı/, () => page.fill('#p_name', ''));
  await refused('no price', /Fiyat/, () => page.fill('#p_price', ''));
  await refused('unreadable price', /Fiyat/, () => page.fill('#p_price', '4499 lira'));
  await refused('unreadable sale price', /İndirimli fiyat/, () => page.fill('#p_salePrice', '3.99.9'));
  await refused('unreadable color price', /Renk için yazılan fiyat/, async () => {
    await page.click('#productModal .btn:has-text("+ Renk Ekle")');
    await page.fill('#colorList input[type="text"]', 'siyah');
    await page.check('#colorList .color-advanced-toggle input');
    await page.fill('#colorList input[placeholder^="Bu rengin fiyatı"]', 'beş bin');
  });
  await refused('color stock without a color name', /renk adı/, async () => {
    await page.click('#productModal .btn:has-text("+ Renk Ekle")');
    await page.check('#colorList .color-advanced-toggle input');
    await page.fill('#colorList input[data-size="S"]', '2');
  });
  await refused('a single 360 photo', /360/, async () => {
    await page.click('#productModal summary:has-text("360°")');
    const chooser = page.waitForEvent('filechooser');
    await page.click('#img360Grid .img360-slot');
    await (await chooser).setFiles(PHOTO);
  });

  await newProduct('', '3300');
  await save();
  await page.fill('#p_name', 'Kot Pantolon');
  check(await errorText() === '', 'the box goes away once the form is edited', await errorText());
  await cancel();

  console.log('Scenario 5: an old product keeps its prices');
  await page.click('#productTableBody button:has-text("Edit")');
  body = await save();
  check(body && body.price === 84.5 && body.salePrice === 60 && body.colors[0].priceOverride === 1234.5, 'prices unchanged', body && [body.price, body.salePrice, body.colors[0]]);

  console.log('Scenario 6: new product after a draft and a refused save');
  await page.click('#productTableBody button:has-text("Edit")');
  await cancel();
  await newProduct();
  await save();
  await cancel();
  await newProduct();
  const after = await formState();
  const carried = after.filter((v, i) => v !== pristine[i]);
  check(after.length === pristine.length && carried.length === 0, 'nothing carried over', carried);
  check(await errorText() === '', 'no stale error', await errorText());

  await browser.close();
  console.log('\nExit code: ' + (process.exitCode || 0));
})();
