const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 860 } });
    p.setDefaultTimeout(5000);
    const base = 'http://localhost:4217',
      errors = [],
      scripts = [];
    p.on('pageerror', (e) => errors.push(String(e)));
    p.on('request', (r) => {
      if (r.resourceType() === 'script') scripts.push(r.url());
    });
    const see = (s) => p.getByText(s, { exact: true }).first().waitFor(),
      click = (s) => p.getByText(s, { exact: true }).first().click(),
      count = async (n) =>
        p.waitForFunction((n) => document.querySelectorAll('article').length === n, n);
    const snap = async (name) =>
      p.screenshot({ path: 'screenshots/' + name + '.png', fullPage: true });
    await p.route('**/*', (r) => {
      const name = new URL(r.request().url()).pathname.slice(1);
      return r.fulfill({
        path: 'dist/eventhub-rayen/browser/' + (name.includes('.') ? name : 'index.html'),
      });
    });
    await p.goto(base);
    await see('Creative Coding Lab');
    assert.equal(p.url(), base + '/events');
    await count(6);
    assert.equal(await p.locator('.current').innerText(), 'Events');
    assert(await p.evaluate(() => [...document.images].every((i) => i.naturalWidth)));
    await snap('catalog');
    await p.locator('.saved').click();
    await see('No events available');
    await click('Show all events');
    await click('Workshop');
    await count(2);
    await p.locator('.heart').first().click();
    await p.locator('.saved').click();
    await count(1);
    assert.match(await p.locator('.saved').innerText(), /\(1\)/);
    await p.locator('article a').click();
    await see('Creative Coding Lab');
    assert.equal(p.url(), base + '/events/1');
    await snap('details');
    await click('Events');
    await count(6);
    assert.equal(await p.locator('.heart.active').count(), 1);
    await p.locator('.heart.active').click();
    await p.waitForSelector('.heart.active', { state: 'detached' });
    assert.match(await p.locator('.saved').innerText(), /\(0\)/);
    const before = scripts.length;
    await click('About');
    await see('About EventHub');
    assert.equal(await p.locator('.current').innerText(), 'About');
    console.log('About requests', scripts.slice(before));
    assert(scripts.length > before);
    const after = scripts.length;
    await click('Events');
    await count(6);
    await click('About');
    await see('About EventHub');
    assert.equal(scripts.length, after);
    for (const [url, msg] of [
      ['/events/999', 'Event not found'],
      ['/events/abc', 'Event not found'],
      ['/missing', 'Page not found'],
    ]) {
      await p.goto(base + url);
      await see(msg);
    }
    await p.setViewportSize({ width: 375, height: 812 });
    await p.locator('main a').click();
    await click('Sport');
    await count(1);
    await p.locator('.heart').click();
    await p.waitForSelector('.heart.active');
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= 375));
    await snap('mobile');
    assert.deepEqual(errors, []);
    console.log('PASS');
  } finally {
    await browser.close();
  }
})();
