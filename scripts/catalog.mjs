import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { DOMParser } from '@xmldom/xmldom';
import svgpath from 'svgpath';

export const read = (file) => readFileSync(file, 'utf8');
export const { categories, icons: labels } = JSON.parse(read('labels.json'));
const header = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: '24',
  height: '24',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '2',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
};
const shapes = {
  path: ['d'],
  rect: ['x', 'y', 'width', 'height', 'rx'],
  circle: ['cx', 'cy', 'r'],
  ellipse: ['cx', 'cy', 'rx', 'ry'],
};
const attrs = (node) => Object.fromEntries(Array.from(node.attributes, (a) => [a.name, a.value]));
const elements = (node) =>
  Array.from(node.childNodes).filter((child) => {
    if (child.nodeType === 3 && !child.data.trim()) return false;
    assert.equal(child.nodeType, 1, 'Only SVG elements are allowed');
    return true;
  });

export function parseIcon(source) {
  assert(!/[!&?]/.test(source), 'No declarations or entities');
  const doc = new DOMParser({
    onError: (_, msg) => {
      throw Error(msg);
    },
  }).parseFromString(source, 'image/svg+xml');
  const root = doc.documentElement;
  assert.equal(root.tagName, 'svg');
  assert.deepEqual(attrs(root), header);
  const nodes = elements(root).map((node) => {
    const tag = node.tagName;
    assert(Object.hasOwn(shapes, tag) && !node.childNodes.length, 'Unknown or nested SVG node');
    const props = attrs(node);
    const keys = [...shapes[tag]];
    if (tag === 'circle' && props.fill === 'currentColor' && props.stroke === 'none')
      keys.push('fill', 'stroke');
    assert.deepEqual(Object.keys(props).sort(), keys.sort());
    for (const [key, value] of Object.entries(props)) {
      if (key === 'd') {
        assert(/^M[\dMmLlHhVvCcSsQqTtAaZz., +\-]+$/.test(value));
        assert(!svgpath(value).err, `Invalid path ${value}`);
      } else if (key !== 'fill' && key !== 'stroke') {
        assert(/^(?:\d+\.?\d*|\.\d+)$/.test(value) && Number(value) <= 24, 'Invalid coordinate');
      }
    }
    return [tag, props];
  });
  assert(nodes.length > 0, 'Empty SVG');
  return nodes;
}

export function catalog() {
  const all = [],
    names = new Set(),
    paths = new Map();
  for (const cat of readdirSync('icons').filter((n) => !n.startsWith('.')))
    assert(Object.hasOwn(categories, cat), cat);
  for (const category of Object.keys(categories)) {
    for (const file of readdirSync(`icons/${category}`)
      .filter((n) => !n.startsWith('.'))
      .sort()) {
      const name = file.replace(/\.svg$/, '');
      assert(/^[a-z][a-z0-9]*(-[a-z][a-z0-9]*)*\.svg$/.test(file), file);
      const id = name.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase());
      assert(!names.has(id) && labels[name], `Missing label or duplicate name: ${name}`);
      names.add(id);
      const source = read(`icons/${category}/${file}`);
      let data;
      try {
        data = parseIcon(source);
      } catch (err) {
        throw Error(`Invalid icon: ${name}`, { cause: err });
      }
      const hash = JSON.stringify(data);
      assert(!paths.has(hash), `Repeated drawing: ${name} & ${paths.get(hash)}`);
      paths.set(hash, name);
      const body = source
        .slice(source.indexOf('>') + 1, source.indexOf('</svg>'))
        .trim()
        .replace(/>\s+</g, '><');
      all.push({ name, id, category, label: labels[name], source, body, data });
    }
  }
  assert.equal(all.length, Object.keys(labels).length, 'Unused labels');
  return all;
}
