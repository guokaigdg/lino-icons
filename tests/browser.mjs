import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { catalog } from '../scripts/catalog.mjs';

test('catalog filters, stroke margins, mobile and the standalone browser bundle', async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.setDefaultTimeout(4000);
  await page.goto(pathToFileURL(resolve('site/index.html')).href);
  const count = catalog().length;
  assert.equal(await page.innerText('h1'), 'Lino Icons');
  assert.match(await page.title(), /^Lino Icons/);
  assert.equal(await page.locator('.tile').count(), count);
  const clipped = await page.locator('.tile').evaluateAll((tiles) =>
    tiles
      .filter((tile) => {
        const { x, y, width, height } = tile.querySelector('svg').getBBox();
        return x < 1.499 || y < 1.499 || x + width > 22.501 || y + height > 22.501;
      })
      .map((tile) => tile.dataset.name),
  );
  assert.deepEqual(clipped, []);
  await page.fill('#q', '月亮');
  await page.click('[data-name=moon]');
  await page.click('.tabs button:text-is("React")');
  assert.match(await page.innerText('#snippet'), /import { MoonIcon } from 'lino-icons\/react'/);
  await page.click('.tabs button:text-is("Vue")');
  assert.match(await page.innerText('#snippet'), /import { MoonIcon } from 'lino-icons\/vue'/);
  await page.click('.tabs button:text-is("HTML")');
  assert.match(await page.innerText('#snippet'), /\.\/lino-icons\.js[\s\S]*<lino-icon name="moon"/);
  await page.click('#fav');
  await page.keyboard.press('Escape');
  await page.click('[data-key=favorites]');
  assert.equal(await page.locator('.tile').count(), 1);
  await page.click('[data-theme=dark]');
  await page.click('#lang');
  assert.match(await page.title(), /^Lino Icons · Open-source/);
  await page.setViewportSize({ width: 375, height: 740 });
  await page.selectOption('#filter', 'all');
  assert.equal(await page.evaluate(() => document.body.scrollWidth), 375);
  await page.setContent('<lino-icon name="sun" size="32" label="Day"></lino-icon>');
  const bundle = resolve('dist/lino-icons.js');
  await page.addScriptTag({ path: bundle });
  await page.addScriptTag({ path: bundle });
  const svg = page.locator('lino-icon svg');
  assert.equal(await svg.getAttribute('width'), '32');
  assert.equal(await svg.getAttribute('aria-label'), 'Day');
  await page.evaluate(() => document.querySelector('lino-icon').setAttribute('name', 'monitor'));
  assert.equal(await page.locator('lino-icon rect').count(), 1);
  await page.evaluate(() => document.querySelector('lino-icon').setAttribute('name', 'constructor'));
  assert.equal(await svg.count(), 0);
  assert.deepEqual(errors, []);
});

test('gallery imports previous preferences without overwriting later Lino choices', async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  await page.goto(pathToFileURL(resolve('site/index.html')).href);
  await page.evaluate(() => {
    localStorage.setItem('islet-favorites', JSON.stringify(['sun']));
    localStorage.setItem('islet-mode', JSON.stringify('dark'));
    localStorage.setItem('lino-mode', JSON.stringify('light'));
  });
  await page.reload();
  assert.equal(await page.getAttribute('html', 'data-mode'), 'light');
  await page.click('#favorites');
  assert.deepEqual(await page.locator('.tile').allTextContents(), ['sun']);
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('lino-favorites'))), ['sun']);
  await page.click('[data-name=sun]');
  await page.click('#fav');
  await page.reload();
  await page.click('#favorites');
  assert.equal(await page.locator('.tile').count(), 0);
});

test('offline gallery keeps favorites and view, and exports the selected style on mobile', async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  page.setDefaultTimeout(4000);
  await page.goto(pathToFileURL(resolve('site/index.html')).href);
  const logo = page.locator('.brand img');
  assert.match(await logo.getAttribute('src'), /^data:image\/svg\+xml,/);
  assert.ok(await logo.evaluate((img) => img.naturalWidth > 0));
  assert.equal(await page.getAttribute('link[rel="icon"]', 'href'), await logo.getAttribute('src'));

  await page.click('[data-key=island]');
  const island = catalog().filter((icon) => icon.category === 'island');
  assert.equal(await page.locator('.tile').count(), island.length);
  await page.click('#collapse');
  assert.equal(await page.isVisible('#categories'), false);
  await page.click('#expand');
  await page.keyboard.press('/');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'q');
  await page.keyboard.type('sea turtle');
  const turtle = page.locator('[data-name="sea-turtle"]');
  await turtle.hover();
  await page.click('[data-name="sea-turtle"] + .save');
  assert.equal(await page.isVisible('#detail'), false);
  await page.click('#clear');
  await page.click('[data-view="compact"]');
  await page.reload();
  assert.equal(await page.getAttribute('[data-view="compact"]', 'aria-pressed'), 'true');
  await page.click('#favorites');
  assert.deepEqual(await page.locator('.tile').allTextContents(), ['sea-turtle']);
  await page.click('[data-view="grid"]');

  await page.setViewportSize({ width: 375, height: 760 });
  await page.click('#menu');
  await page.click('#design');
  assert.equal(await page.isVisible('#spec'), true);
  await page.keyboard.press('Escape');
  await page.click('#options');
  await page.locator('#size').press('End');
  await page.locator('#stroke').press('Home');
  await page.click('[data-color="#178878"]');
  await turtle.click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#download')]);
  assert.equal(download.suggestedFilename(), 'sea-turtle.svg');
  const svg = await readFile(await download.path(), 'utf8');
  assert.match(svg, /width="48" height="48"/);
  assert.match(svg, /stroke-width="1"/);
  assert.match(svg, /color="#178878"/);
  assert.equal(svg, await page.textContent('#snippet'));
  await page.keyboard.press('Escape');
  await page.click('#reset');
  assert.equal(await page.inputValue('#size'), '24');
  assert.equal(await page.inputValue('#stroke'), '2');
  assert.equal(await page.getAttribute('[data-color=""]', 'aria-pressed'), 'true');
});

test('the bilingual sun story works offline, from the gallery and as a direct link', async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, reducedMotion: 'no-preference' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.setDefaultTimeout(4000);
  const gallery = pathToFileURL(resolve('site/index.html')).href;
  await page.goto(gallery);
  await page.click('[data-name=moon]');
  assert.equal(await page.isVisible('#sun-story'), false);
  await page.keyboard.press('Escape');
  await page.fill('#q', '太阳');
  await page.click('[data-name=sun]');
  assert.match(await page.innerText('#sun-story'), /我曾经把自己的圆借给了 Lino/);
  await page.click('#sun-story a');
  await page.waitForSelector('#story');
  assert.equal(page.url(), gallery + '#about');
  assert.equal(await page.isVisible('#detail'), false);
  assert.equal(await page.isVisible('#gallery'), false);
  assert.equal(await page.getAttribute('#about-link', 'aria-current'), 'page');
  assert.match(await page.innerText('#story blockquote'), /名字留下，圆还给太阳/);
  const wordmark = page.locator('.wordmark');
  const checkPlayback = async () => {
    assert.ok(await page.locator('#borrowed').evaluate((el) => el.getAnimations().length > 0));
    // Finish this run so it can't mask a missed click on the next control.
    await wordmark.evaluate((svg) => {
      for (const animation of svg.getAnimations({ subtree: true })) animation.finish();
    });
  };
  await checkPlayback();
  await page.click('#story-sun');
  await checkPlayback();
  const { width, height } = await wordmark.boundingBox();
  // Click the hollow center of the final “o” in the 720 × 300 viewBox.
  await wordmark.click({ position: { x: (603 / 720) * width, y: (171 / 300) * height } });
  await checkPlayback();
  await page.click('#replay');
  await checkPlayback();
  await page.click('#lang');
  assert.match(await page.title(), /^About Lino/);
  assert.match(await page.innerText('#story blockquote'), /Give the sun its circle back/);
  await page.goBack();
  await page.waitForSelector('#gallery');
  assert.equal(await page.inputValue('#q'), '太阳');
  await page.click('[data-name=sun]');
  assert.match(await page.innerText('#sun-story'), /I once lent my circle to Lino/);
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.click('#menu');
  await page.click('#about-link');
  await page.waitForSelector('#story');
  await page.reload();
  assert.equal(await page.isVisible('#story'), true);
  assert.equal(await page.isVisible('#replay'), false);
  await wordmark.click();
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  assert.equal(await page.evaluate(() => document.body.scrollWidth), 360);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.press('#replay', 'Enter');
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
  await checkPlayback();
  await page.click('#back-to-icons');
  await page.waitForSelector('#gallery');
  assert.deepEqual(errors, []);
});
