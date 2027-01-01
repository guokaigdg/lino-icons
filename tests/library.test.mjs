import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { gzipSync } from 'node:zlib';
import { buildSync } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import * as react from 'lino-icons/react';
import * as vue from 'lino-icons/vue';
import * as core from 'lino-icons';
import { defineLinoIcons } from 'lino-icons/web';
import { catalog, read, parseIcon } from '../scripts/catalog.mjs';

const require = createRequire(import.meta.url);
const icons = catalog();
const reactSvg = (icon, props) => renderToStaticMarkup(createElement(icon, props));
const vueSvg = (icon, props) => renderToString(h(icon, props));

test('reference geometry remains unchanged', () => {
  assert.equal(
    core.Sun[1][1].d,
    'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  );
  assert.deepEqual(core.Sun[0], ['circle', { cx: '12', cy: '12', r: '4' }]);
  assert.equal(core.Moon[0][1].d, 'M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1Z');
  assert.deepEqual(core.Monitor, [
    ['rect', { x: '2.5', y: '4', width: '19', height: '13', rx: '3' }],
    ['path', { d: 'M12 17v3m-4 0h8' }],
  ]);
});
test('each distribution contains all icons and server-renders the same geometry', async () => {
  const collection = require('lino-icons/icons.json');
  const sprite = read(require.resolve('lino-icons/sprite.svg'));
  assert.equal(collection.prefix, 'lino');
  assert.equal(Object.keys(collection.icons).length, icons.length);
  assert.equal(sprite.match(/<symbol /g).length, icons.length);
  for (const { name, id, data, body, source } of icons) {
    const key = id + 'Icon';
    assert.deepEqual(core[id], data);
    assert.deepEqual(require('lino-icons/icons/' + name)[id], data);
    assert.equal(read(require.resolve('lino-icons/svg/' + name + '.svg')), source);
    assert.ok(collection.icons[name].body.includes(body));
    assert.ok(sprite.includes('id="lino-' + name + '"'));
    for (const svg of [reactSvg(react[key]), await vueSvg(vue[key]), core.renderSvg(core[id])]) {
      assert.match(svg, /aria-hidden="true"/);
      assert.match(svg, /stroke-width="2"/);
      for (const [tag, attrs] of data) {
        assert.ok(svg.includes('<' + tag));
        for (const [k, v] of Object.entries(attrs)) assert.ok(svg.includes(`${k}="${v}"`));
      }
    }
  }
});
test('titles are escaped, accessibility works and size can preserve stroke thickness', async () => {
  const options = { size: 48, color: '#228877', absoluteStrokeWidth: true, title: '<day & night>' };
  for (const svg of [
    reactSvg(react.SunIcon, options),
    await vueSvg(vue.SunIcon, options),
    core.renderSvg(core.Sun, options),
  ]) {
    assert.match(svg, /role="img"/);
    assert.match(svg, /aria-label="&lt;day &amp; night&gt;"/);
    assert.match(svg, /<title>&lt;day &amp; night&gt;<\/title>/);
    assert.doesNotMatch(svg, /aria-hidden/);
    assert.match(svg, /stroke-width="1"/);
    assert.match(svg, /color="#228877"/);
  }
  const labelled = { 'aria-labelledby': 'outside', class: 'test' };
  for (const markup of [
    reactSvg(react.SunIcon, { 'aria-labelledby': 'outside' }),
    await vueSvg(vue.SunIcon, labelled),
  ]) {
    assert.doesNotMatch(markup, /aria-hidden/);
    assert.match(markup, /aria-labelledby="outside"/);
  }
  assert.doesNotMatch(core.renderSvg(core.Sun, { color: '" onload="x' }), / onload="/);
  assert.doesNotThrow(() => defineLinoIcons({ sun: core.Sun }));
});
test('rejects unsafe and malformed source art', () => {
  const svg = icons[0].source;
  for (const content of [
    '<script/>',
    '<path onclick="x" d="M1 1"/>',
    '<path d="M0 1Q"/>',
    '<image href="x"/>',
    '<g/>',
  ])
    assert.throws(() => parseIcon(svg.replace('</svg>', content + '</svg>')));
});
for (const adapter of ['react', 'vue']) {
  test(adapter + ' supports individual, CommonJS and tree-shaken ESM imports', async () => {
    const pkg = 'lino-icons/' + adapter;
    assert.equal(require(pkg).SunIcon, require(pkg + '/sun').SunIcon);
    assert.equal((await import(pkg + '/sun')).default, (await import(pkg)).SunIcon);
    const result = buildSync({
      stdin: { contents: `export {SunIcon} from '${pkg}';`, resolveDir: process.cwd() },
      bundle: true,
      external: ['react', 'vue'],
      minify: true,
      format: 'esm',
      write: false,
      metafile: true,
    });
    const sources = Object.keys(Object.values(result.metafile.outputs)[0].inputs);
    assert.deepEqual(
      sources.filter((f) => f.includes('/core/') && !f.endsWith('index.js')),
      ['dist/core/sun.js'],
    );
    assert.ok(!result.outputFiles[0].text.includes(core.Moon[0][1].d));
    console.log(
      adapter,
      'SunIcon (gzipped, peer external)',
      gzipSync(result.outputFiles[0].contents).length,
      'bytes',
    );
  });
}
