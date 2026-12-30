import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { serve } from './serve.mjs';

let site, browser, page;
before(async () => {
  site = await serve();
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
});
after(async () => { await browser.close(); site.server.close(); });

const visible = () => page.locator('.store:visible');

test('directory filters combine and stay in the URL', async () => {
  await page.goto(`${site.base}/directory/`);
  const all = await visible().count();
  await page.selectOption('#mall', 'guagua');
  assert.equal(await page.textContent('#count'), '17 stores in Guagua');
  assert.ok(await visible().count() < all);
  await page.getByText('Food & drink', { exact: true }).first().click();
  assert.equal(new URL(page.url()).search, '?mall=guagua&cat=food');
  const filtered = await visible().count();
  await page.reload();
  assert.equal(await visible().count(), filtered);
  await page.fill('#q', 'zzzz');
  assert.ok(await page.isVisible('#empty'));
  await page.click('#clear');
  assert.equal(await visible().count(), all);
  await page.click('.az button[value="B"]');
  for (const name of await visible().locator('h3').allTextContents()) assert.match(name, /^(the )?b/i);
});

test('directory search ignores apostrophes and case, and the header search opens it', async () => {
  await page.goto(`${site.base}/`);
  await page.fill('#site-q', 'razons');
  await page.press('#site-q', 'Enter');
  await page.waitForURL('**/directory/?q=razons');
  assert.ok((await visible().locator('h3').allTextContents()).includes("Razon's of Guagua"));
});

test('a mall filter only shows photos taken at that mall', async () => {
  for (const mall of ['antipolo', 'pasay', 'bulacan', 'guagua']) {
    await page.goto(`${site.base}/directory/?mall=${mall}`);
    const wrong = await page.locator(`.store:visible img:visible:not([data-mall="${mall}"])`).count();
    assert.equal(wrong, 0, mall);
  }
});

test('leasing form keeps the old validation messages, order and posted fields', async () => {
  await page.goto(`${site.base}/leasing/inquiry/`);
  const alerts = [];
  page.on('dialog', (d) => { alerts.push(d.message()); d.accept(); });
  await page.click('#submit');
  assert.equal(alerts[0], 'The following error(s) occurred:\n' +
    ['lineofbusiness', 'name', 'position', 'telno', 'residence', 'cellno', 'email', 'tradename', 'merchandise', 'area', 'space'].map((n) => `- ${n} is required.\n`).join(''));
  assert.equal(await page.evaluate(() => document.activeElement.id), 'lineofbusiness');

  for (const id of ['lineofbusiness', 'name', 'position', 'residence', 'tradename', 'merchandise', 'area', 'space']) await page.fill(`#${id}`, 'x');
  await page.fill('#telno', 'abc');
  await page.fill('#cellno', '09171234567');
  await page.fill('#email', 'nobody');
  await page.click('#submit');
  assert.equal(alerts[1], 'The following error(s) occurred:\n- telno must contain a number.\n- email must contain an e-mail address.\n');

  await page.fill('#telno', '1234567');
  await page.fill('#email', 'a@b.ph');
  await page.check('#vmg');
  const [request] = await Promise.all([page.waitForRequest((r) => r.method() === 'POST'), page.click('#submit')]);
  assert.equal(request.url(), `${site.base}/leasing/inquiry/`);
  const body = new URLSearchParams(request.postData());
  assert.equal(body.get('cellno'), '09171234567');
  assert.equal(body.get('vmg'), 'on');
  assert.equal(body.get('submit'), 'SEND Email');
  assert.equal(alerts.length, 2);
});

test('menus work by keyboard and on phones', async () => {
  await page.goto(`${site.base}/`);
  const malls = page.locator('.has-panel > button');
  await malls.focus();
  await page.keyboard.press('Enter');
  assert.ok(await page.isVisible('#malls-panel'));
  await page.keyboard.press('Escape');
  assert.ok(await page.isHidden('#malls-panel'));
  assert.ok(await malls.evaluate((el) => el === document.activeElement));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('.menu-btn');
  assert.ok(await page.isVisible('#nav a[href="/malls/guagua/"]'));
  await page.keyboard.press('Escape');
  assert.ok(await page.isHidden('#nav'));
});

test('no page scrolls sideways on a phone', async () => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ['/', '/malls/', '/malls/antipolo/', '/malls/tanauan/', '/directory/', '/whats-new/', '/getting-there/', '/leasing/', '/leasing/inquiry/', '/about/', '/csr/', '/contact/', '/photo-credits/']) {
    await page.goto(site.base + path);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
  }
});
