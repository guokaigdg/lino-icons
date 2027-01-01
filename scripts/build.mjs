import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { buildSync, transformSync } from 'esbuild';
import { catalog, read, categories } from './catalog.mjs';

const icons = catalog();
const require = createRequire(import.meta.url);
const json = JSON.stringify;
const save = (path, content) => writeFileSync(path, content + '\n');
const write = (path, content) => save('dist/' + path, content);
const { version } = JSON.parse(read('package.json'));
rmSync('dist', { recursive: true, force: true });
for (const dir of ['dist/core', 'dist/vue', 'dist/react', 'dist/svg', 'site'])
  mkdirSync(dir, { recursive: true });
execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', 'tsconfig.build.json'], {
  stdio: 'inherit',
});

for (const id of ['core', 'react', 'vue']) {
  const file = 'src/' + id;
  const cjs = transformSync(read('dist/' + file + '.js').replaceAll('./core.js', './core.cjs'), {
    format: 'cjs',
    target: 'es2020',
  });
  write(file + '.cjs', cjs.code);
  const core = id === 'core';
  const suffix = core ? '' : 'Icon';
  const exports = core ? ['renderSvg'] : ['createIcon'];
  const types = core ? ['IconNode', 'IconData', 'IconOptions'] : ['IconComponent', 'IconProps'];
  const helper = `../src/${id}`;
  const barrel = [`export { ${exports} } from '${helper}.js';`];
  const dts = [...barrel, `export type { ${types.join(', ')} } from '${helper}.js';`];
  const cjsBarrel = [`exports.${exports} = require('${helper}.cjs').${exports};`];
  for (const { name, id: base, data } of icons) {
    const symbol = base + suffix;
    const path = `${id}/${name}`;
    const definition = json(data);
    const esm = core
      ? `export const ${symbol} = ${definition};`
      : `import { createIcon } from '${helper}.js';
import { ${base} } from '../core/${name}.js';
export const ${symbol} = /* @__PURE__ */ createIcon('${symbol}', ${base});`;
    const cjsDef = core
      ? definition
      : `require('${helper}.cjs').createIcon('${symbol}', require('../core/${name}.cjs').${base})`;
    write(path + '.js', esm + `\nexport default ${symbol};`);
    write(path + '.cjs', `exports.default = exports.${symbol} = ${cjsDef};`);
    write(
      path + '.d.ts',
      `export declare const ${symbol}: import('${helper}.js').${core ? 'IconData' : 'IconComponent'};\nexport default ${symbol};`,
    );
    const entry = `export { ${symbol} } from './${name}.js';`;
    barrel.push(entry);
    dts.push(entry);
    cjsBarrel.push(
      `Object.defineProperty(exports, '${symbol}', {enumerable: true, get: () => require('./${name}.cjs').${symbol}});`,
    );
  }
  if (core) dts.push(`export type IconName = ${icons.map((i) => json(i.name)).join(' | ')};`);
  write(id + '/index.js', barrel.join('\n'));
  write(id + '/index.d.ts', dts.join('\n'));
  write(id + '/index.cjs', cjsBarrel.join('\n'));
}

const outline = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const parts = [],
  iconify = {},
  defs = {};
for (const { name, category, body, data, source } of icons) {
  write('svg/' + name + '.svg', source.trim());
  parts.push(`<symbol id="lino-${name}" viewBox="0 0 24 24" ${outline}>${body}</symbol>`);
  iconify[name] = { body: `<g ${outline} stroke-width="2">${body}</g>` };
  defs[name] = data;
}
write('sprite.svg', `<svg xmlns="http://www.w3.org/2000/svg">\n${parts.join('\n')}\n</svg>`);
write(
  'icons.json',
  json({
    prefix: 'lino',
    width: 24,
    height: 24,
    icons: iconify,
    categories: Object.fromEntries(
      Object.entries(categories).map(([key, [en]]) => [
        en,
        icons.filter((i) => i.category === key).map((i) => i.name),
      ]),
    ),
  }),
);
for (const ext of ['js', 'd.ts'])
  write('web.' + ext, `export { defineLinoIcons } from './src/web.js';`);
buildSync({
  stdin: {
    contents: `import {defineLinoIcons} from './dist/web.js';defineLinoIcons(${json(defs)});`,
    resolveDir: process.cwd(),
  },
  banner: { js: `/*! Lino Icons ${version} | MIT | guokaigdg */` },
  format: 'iife',
  bundle: true,
  minify: true,
  target: 'es2020',
  outfile: 'dist/lino-icons.js',
});

const library = {
  version,
  categories,
  icons: icons.map(({ name, category, id, body, label }) => ({ name, category, id, body, label })),
};
save(
  'site/index.html',
  read('docs/index.html')
    .replace('<!-- ABOUT -->', () => read('docs/about.html'))
    .replaceAll('./mark.svg', 'data:image/svg+xml,' + encodeURIComponent(read('docs/mark.svg')))
    .replace('/* STYLES */', () => read('docs/style.css'))
    .replace('/* LIBRARY */', () => json(library).replaceAll('<', '\\u003c'))
    .replace('/* SCRIPT */', () => read('docs/app.js')),
);
console.log(
  `Lino Icons ${version}: ${icons.length} icons in ${Object.keys(categories).length} categories`,
);
