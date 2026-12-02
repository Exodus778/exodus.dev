import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';

await fs.mkdir('test-results', { recursive: true });
const baseURL = process.env.SITE_URL || 'http://127.0.0.1:5173';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'], acceptDownloads: true });
const page = await context.newPage();
const errors = [];
const posts = [];
page.on('pageerror', error => errors.push(error.message));
page.on('request', request => { if (request.method() === 'POST') posts.push(request.url()); });
let passed = 0;
async function test(name, run) { await run(); passed++; console.log(`PASS ${name}`); }
const dialog = () => page.locator('dialog.project-dialog');
async function openProject(name, { prototype = false } = {}) {
  await page.getByRole('button', { name: `View ${name}`, exact: true }).click();
  await page.waitForFunction(() => document.querySelector('dialog.project-dialog').open);
  if (prototype) await dialog().getByRole('tab', { name: 'Interactive preview', exact: true }).click();
  return dialog();
}
async function closeProject() {
  await dialog().getByRole('button', { name: 'Close dialog', exact: true }).click();
  await page.waitForFunction(() => !document.querySelector('dialog.project-dialog').open);
}

try {
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  await test('Supplied EXODUS branding and portrait are used', async () => {
    assert.match(await page.title(), /EXODUS.*Full Stack Web Developer/);
    assert.equal(await page.getByRole('main').count(), 1);
    assert.match(await page.locator('.brand-name').getAttribute('src'), /exodus-wordmark/);
    assert.match(await page.locator('.brand-lockup').getAttribute('src'), /exodus-lockup/);
    assert.match(await page.locator('.hero-portrait').getAttribute('src'), /exodus-portrait-neon\.webp/);
    assert.match(await page.locator('link[rel="icon"]').getAttribute('href'), /exodus-mark/);
    assert.ok(!/EXGRAPHZ|3D Animator|Character Animation/.test(await page.locator('body').textContent()));
    assert.equal((await page.locator('h1').textContent()).replace(/\s+/g, ' ').trim(), 'Full Stack Developer');
    assert.match(await page.locator('.about-copy').evaluate(element => getComputedStyle(element).fontFamily), /Manrope/);
  });

  await test('Cinematic hero keeps its layered typography and depth', async () => {
    assert.equal(await page.locator('.hero-title-echo').count(), 18);
    assert.equal(await page.locator('.hero-card').count(), 6);
    const layers = await page.evaluate(() => [Number(getComputedStyle(document.querySelector('.hero-cards')).zIndex), Number(getComputedStyle(document.querySelector('.hero-portrait-wrap')).zIndex)]);
    assert.ok(layers[0] < layers[1], `hero cards (${layers[0]}) must sit behind the portrait (${layers[1]})`);
    assert.ok(await page.getByRole('link', { name: 'See the work', exact: true }).isVisible());
  });

  await test('Hero cards clear the portrait and scale down responsively', async () => {
    const visible = () => page.evaluate(() =>
      [...document.querySelectorAll('.hero-card')].filter(c => c.offsetParent !== null).length);
    const clearance = () => page.evaluate(() => {
      const pb = document.querySelector('.hero-portrait').getBoundingClientRect();
      const left = pb.left + pb.width * 0.21;
      const right = pb.right - pb.width * 0.21;
      let worst = 0;
      document.querySelectorAll('.hero-card').forEach((card) => {
        if (card.offsetParent === null) return;
        const b = card.getBoundingClientRect();
        worst = Math.max(worst, Math.min(b.right, right) - Math.max(b.left, left));
      });
      return worst;
    });

    for (const [width, expected] of [[1440, 6], [1024, 4], [768, 4], [414, 3], [360, 3]]) {
      await page.setViewportSize({ width, height: 950 });
      await page.waitForTimeout(450);
      assert.equal(await visible(), expected, `expected ${expected} cards at ${width}px`);
      assert.ok(await clearance() <= 4, `cards overlap the portrait at ${width}px`);
    }

    await page.setViewportSize({ width: 390, height: 900 });
    await page.waitForTimeout(450);
    const phoneCards = await page.evaluate(() =>
      [...document.querySelectorAll('.hero-card')]
        .filter(c => c.offsetParent !== null)
        .map(c => c.querySelector('header > span:last-child').textContent));
    assert.deepEqual(phoneCards.sort(), ['Application', 'Data', 'Safety']);

    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.waitForTimeout(400);
  });

  await test('Stack renders official brand marks in their official colours', async () => {
    const tiles = page.locator('.ts-tile');
    assert.equal(await tiles.count(), 10);
    const official = {
      React: '#61dafb',
      TypeScript: '#3178c6',
      'Tailwind CSS': '#06b6d4',
      Vite: '#9135ff',
      'Node.js': '#5fa04e',
      GraphQL: '#e10098',
      PostgreSQL: '#4169e1',
      Redis: '#ff4438',
      Docker: '#6172ff',
      Git: '#f03c2e',
    };
    for (const [title, hex] of Object.entries(official)) {
      const tile = tiles.filter({ hasText: title });
      const style = await tile.getAttribute('style');
      assert.match(style, new RegExp(`--brand:\\s*${hex}`, 'i'), `${title} missing official hex ${hex}`);
    }
    const restOpacity = await page.locator('.ts-mark > svg').first()
      .evaluate((el) => parseFloat(getComputedStyle(el).opacity));
    assert.ok(restOpacity >= 0.8, `brand marks too faint at rest: ${restOpacity}`);
  });

  await test('Stack motion layers are present and respect the grid', async () => {
    const field = await page.evaluate(() => {
      const links = document.querySelectorAll('.ts-links .ts-link').length;
      const packets = document.querySelectorAll('.ts-links .ts-packet').length;
      const grid = document.querySelector('.ts-grid').getBoundingClientRect();
      const svg = document.querySelector('.ts-links').getBoundingClientRect();
      return { links, packets, aurora: document.querySelectorAll('.ts-aurora > i').length,
        beam: Boolean(document.querySelector('.ts-beam')),
        alignedW: Math.abs(svg.width - grid.width) < 2,
        alignedH: Math.abs(svg.height - grid.height) < 2 };
    });
    assert.equal(field.links, 13);
    assert.equal(field.packets, 13);
    assert.equal(field.aurora, 3);
    assert.ok(field.beam, 'scan beam missing');
    assert.ok(field.alignedW && field.alignedH, 'link overlay does not match the grid box');
  });

  await test('Every page section is on the dark theme', async () => {
    const light = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('main > section, footer.developer-footer').forEach((section) => {
        const m = getComputedStyle(section).backgroundColor.match(/\d+/g);
        if (!m) return;
        const lum = (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) / 255;
        if (lum > 0.25) out.push(`${section.id || section.className}: ${lum.toFixed(2)}`);
      });
      return out;
    });
    assert.deepEqual(light, []);
  });

  await test('Desktop navigation reaches the right section', async () => {
    await page.locator('.desktop-navigation a[href="#about"]').click();
    await page.waitForFunction(() => Math.abs(document.querySelector('#about').getBoundingClientRect().top - 110) < 3);
    assert.equal(new URL(page.url()).hash, '#about');
    await page.waitForFunction(() => document.querySelector('.about-copy').classList.contains('in-view'));
  });

  await test('Project filters show the matching concept', async () => {
    const filters = page.getByRole('group', { name: 'Project category filters' });
    await filters.getByRole('button', { name: /^Commerce/ }).click();
    assert.equal(await page.locator('.projects-grid > .project-card').count(), 1);
    assert.equal(await page.locator('.project-title-line h3').textContent(), 'Form Store');
    await filters.getByRole('button', { name: /^Data/ }).click();
    assert.equal(await page.locator('.project-title-line h3').textContent(), 'Signal Analytics');
    await filters.getByRole('button', { name: /^All concepts/ }).click();
    assert.equal(await page.locator('.projects-grid > .project-card').count(), 3);
  });

  await test('Case study explains the concept and proposed architecture', async () => {
    await openProject('Orbit Workspace');
    assert.equal(await dialog().getByRole('tab', { name: 'Overview', exact: true }).getAttribute('aria-selected'), 'true');
    const text = await dialog().textContent();
    assert.match(text, /Proposed architecture/);
    assert.match(text, /not a connected backend/);
    assert.match(text, /local browser state/);
    assert.equal(await page.evaluate(() => document.body.style.position), 'fixed');
  });

  await test('Project tabs work with the keyboard', async () => {
    await dialog().getByRole('tab', { name: 'Overview', exact: true }).focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await dialog().getByRole('tab', { name: 'Interactive preview', exact: true }).getAttribute('aria-selected'), 'true');
    assert.ok(await dialog().locator('[data-demo="orbit"]').isVisible());
  });

  await test('Orbit tasks can be completed and filtered', async () => {
    const demo = dialog().locator('[data-demo="orbit"]');
    assert.equal(await demo.locator('.task-row').count(), 6);
    await demo.getByRole('button', { name: 'Complete Build the project overview', exact: true }).click();
    assert.equal(await demo.locator('.task-complete').count(), 3);
    await demo.getByRole('button', { name: 'Completed', exact: true }).click();
    assert.equal(await demo.locator('.task-row').count(), 3);
  });

  await test('Orbit accepts and saves a new task locally', async () => {
    const demo = dialog().locator('[data-demo="orbit"]');
    await demo.getByRole('button', { name: 'Add task', exact: true }).click();
    await demo.getByRole('textbox', { name: 'New task title', exact: true }).fill('Audit API error handling');
    await demo.locator('.orbit-add-form').getByRole('button', { name: 'Save task', exact: true }).click();
    assert.equal(await demo.locator('.task-row').count(), 7);
  });

  await test('Orbit state survives reopening the concept', async () => {
    await closeProject();
    await openProject('Orbit Workspace', { prototype: true });
    const demo = dialog().locator('[data-demo="orbit"]');
    assert.equal(await demo.locator('.task-row').count(), 7);
    await closeProject();
  });

  await test('Store collection filters are functional', async () => {
    await openProject('Form Store', { prototype: true });
    const demo = dialog().locator('[data-demo="form"]');
    assert.equal(await demo.locator('.form-product-card').count(), 3);
    await demo.getByRole('button', { name: 'Daily care', exact: true }).click();
    assert.equal(await demo.locator('.form-product-card').count(), 2);
    await demo.getByRole('button', { name: 'All', exact: true }).click();
    assert.equal(await demo.locator('.form-product-card').count(), 3);
  });

  await test('Store bag updates quantities and totals', async () => {
    const demo = dialog().locator('[data-demo="form"]');
    await demo.locator('.form-product-card').first().getByRole('button', { name: /Add .* to bag/ }).click();
    await demo.getByRole('button', { name: /Open shopping bag/ }).click();
    assert.ok(await demo.locator('.form-shopping-bag').isVisible());
    assert.match(await demo.locator('.form-bag-bottom strong').textContent(), /\$\d+/);
    await demo.locator('.form-quantity').getByRole('button', { name: /Increase/ }).first().click();
    assert.match(await demo.locator('.form-bag-bottom strong').textContent(), /\$\d+/);
  });

  await test('Demo checkout makes no false payment or order claims', async () => {
    const demo = dialog().locator('[data-demo="form"]');
    await demo.getByRole('button', { name: 'Demo checkout', exact: true }).click();
    assert.match(await demo.locator('.form-checkout-notice').textContent(), /No order has been placed and no payment is processed/);
    await demo.getByRole('button', { name: 'Close shopping bag', exact: true }).click();
    await closeProject();
  });

  await test('Analytics date ranges update the chart and sample values', async () => {
    await openProject('Signal Analytics', { prototype: true });
    const demo = dialog().locator('[data-demo="signal"]');
    const initialValues = await demo.locator('.signal-chart svg').getAttribute('data-period');
    await demo.getByRole('button', { name: '7 days', exact: true }).click();
    const newValues = await demo.locator('.signal-chart svg').getAttribute('data-period');
    assert.notEqual(initialValues, newValues);
  });

  await test('Analytics search and theme controls work', async () => {
    const demo = dialog().locator('[data-demo="signal"]');
    await demo.getByRole('textbox', { name: 'Search pages', exact: true }).fill('Pricing');
    assert.equal(await demo.locator('.signal-page-table > div').count(), 1);
    await demo.getByRole('button', { name: 'Use light dashboard theme', exact: true }).click();
    assert.ok(await demo.evaluate(element => element.classList.contains('signal-light')));
    await closeProject();
  });

  await test('Process questions expand and close accessibly', async () => {
    const questions = page.locator('.developer-faq-list');
    const buttons = questions.locator('.developer-faq-item > button');
    assert.equal(await buttons.count(), 5);
    await buttons.nth(1).click();
    assert.equal(await buttons.nth(1).getAttribute('aria-expanded'), 'true');
    assert.equal(await buttons.nth(0).getAttribute('aria-expanded'), 'false');
    await buttons.nth(1).click();
    assert.equal(await buttons.nth(1).getAttribute('aria-expanded'), 'false');
    await page.waitForFunction(() => [...document.querySelectorAll('.developer-faq-answer')].every(element => element.getBoundingClientRect().height < 1));
  });

  await test('Enquiry form validates required details', async () => {
    await page.locator('.nav-actions').getByRole('link', { name: "Let's talk", exact: true }).click();
    await page.waitForFunction(() => Math.abs(document.querySelector('#contact').getBoundingClientRect().top - 110) < 3);
    await page.getByRole('button', { name: 'Prepare enquiry', exact: true }).click();
    assert.equal(await page.locator('.project-enquiry-form input[name="name"]').evaluate(element => element.validity.valueMissing), true);
    assert.equal(await page.locator('dialog.enquiry-dialog').evaluate(element => element.open), false);
  });

  await test('Enquiry creates a reviewable draft without sending data', async () => {
    const form = page.locator('.project-enquiry-form');
    await form.getByRole('textbox', { name: 'Your name', exact: true }).fill('Alex Example');
    await form.getByRole('textbox', { name: 'Your email', exact: true }).fill('alex@example.com');
    await form.getByRole('textbox', { name: 'What are you thinking?', exact: true }).fill('I would like a responsive application with a clear client portal and a simple content workflow.');
    await form.getByRole('button', { name: 'Prepare enquiry', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('dialog.enquiry-dialog').open);
    const text = await page.getByRole('textbox', { name: 'Prepared project enquiry', exact: true }).inputValue();
    assert.match(text, /Alex Example/); assert.match(text, /alex@example.com/); assert.match(text, /clear client portal/);
    assert.deepEqual(posts, []);
  });

  await test('Draft can be copied and downloaded', async () => {
    const draft = page.locator('dialog.enquiry-dialog');
    await draft.getByRole('button', { name: 'Copy enquiry', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('.draft-status').textContent.includes('Your enquiry is copied'));
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /EXODUS project enquiry/);
    const downloadPromise = page.waitForEvent('download');
    await draft.getByRole('button', { name: 'Save brief', exact: true }).click();
    const download = await downloadPromise;
    assert.equal(download.suggestedFilename(), 'exodus-project-brief.txt');
    const text = await fs.readFile(await download.path(), 'utf8');
    assert.match(text, /alex@example.com/);
    await draft.getByRole('button', { name: 'Close dialog', exact: true }).click();
    await page.waitForFunction(() => !document.querySelector('dialog.enquiry-dialog').open);
    assert.deepEqual(posts, []);
  });

  await test('Back to top returns to the cinematic hero', async () => {
    await page.getByRole('button', { name: 'Scroll to top', exact: true }).click();
    await page.waitForFunction(() => scrollY < 2);
  });

  await test('Mobile navigation opens, locks scroll and navigates', async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
    await page.waitForFunction(() => document.body.style.position === 'fixed');
    assert.equal(await page.getByRole('button', { name: 'Close menu', exact: true }).getAttribute('aria-expanded'), 'true');
    await page.locator('#mobile-navigation a[href="#expertise"]').click();
    await page.waitForFunction(() => Math.abs(document.querySelector('#expertise').getBoundingClientRect().top - 110) < 3);
    assert.equal(await page.locator('#mobile-navigation').count(), 0);
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#mobile-navigation').count(), 0);
  });

  await test('Project previews and the shopping bag fit a phone viewport', async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openProject('Form Store', { prototype: true });
    const demo = dialog().locator('[data-demo="form"]');
    await demo.getByRole('button', { name: /Open shopping bag/, exact: true }).click();
    const previousScroll = await page.evaluate(() => document.querySelector('.project-dialog [data-demo="form"]').scrollTop);
    await demo.getByRole('button', { name: 'Close shopping bag', exact: true }).click();
    await page.waitForFunction(value => Math.abs(document.querySelector('.project-dialog [data-demo="form"]').scrollTop - value) < 3, previousScroll);
    await closeProject();
    await page.setViewportSize({ width: 1440, height: 1000 });
  });

  await test('Responsive layouts avoid horizontal overflow', async () => {
    for (const width of [320, 360, 390, 768, 900, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 });
      const box = await page.evaluate(() => ({ width: innerWidth, content: document.documentElement.scrollWidth }));
      assert.ok(box.content <= box.width, `Horizontal overflow at ${width}px: ${box.content}`);
    }
  });

  await test('Default public copy keeps the clean punctuation preference', async () => {
    const issues = await page.evaluate(() => {
      const forbidden = /[-\/\\‐-―−]/u;
      const issues = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement?.closest('script,style,textarea')) continue;
        const text = node.textContent.trim();
        if (text && forbidden.test(text)) issues.push(text);
      }
      return issues;
    });
    assert.deepEqual(issues, []);
  });

  await test('Images load and the browser reports no runtime errors', async () => {
    const broken = await page.evaluate(async () => {
      document.querySelectorAll('img').forEach(image => image.loading = 'eager');
      await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
      return [...document.images].filter(image => !image.complete || !image.naturalWidth).map(image => image.src);
    });
    assert.deepEqual(broken, []); assert.deepEqual(errors, []); assert.deepEqual(posts, []);
  });

  console.log(`\n${passed} checks passed.`);
} catch (error) {
  await page.screenshot({ path: 'test-results/developer-failure.png' });
  console.error(error);
  process.exitCode = 1;
} finally { await browser.close(); }
