import { chromium } from 'playwright';
import fs from 'node:fs/promises';

await fs.mkdir('.reference/developer', { recursive: true });
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const results = {};
try {
  for (const [name, viewport] of [['desktop', { width: 1440, height: 1000 }], ['mobile', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.SITE_URL || 'http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll('[data-reveal]').forEach(element => element.classList.add('in-view'));
      document.querySelectorAll('img').forEach(image => image.loading = 'eager');
      await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
    });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `.reference/developer/${name}-hero.png` });
    for (const id of ['about', 'work', 'expertise', 'process', 'contact']) {
      await page.locator(`#${id}`).evaluate(element => window.scrollTo({ top: element.getBoundingClientRect().top + scrollY - 110, behavior: 'instant' }));
      await page.waitForTimeout(100);
      await page.screenshot({ path: `.reference/developer/${name}-${id}.png` });
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: `.reference/developer/${name}-full.png`, fullPage: true });
    results[name] = { errors, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), sections: await page.locator('main > section, footer').evaluateAll(elements => elements.map(element => ({ id: element.id, y: element.getBoundingClientRect().top + scrollY, height: element.getBoundingClientRect().height }))) };
    await page.close();
  }
  await fs.writeFile('.reference/developer/layout.json', JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally { await browser.close(); }
