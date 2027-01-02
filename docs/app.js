const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)];
const { icons, categories, version } = library;
const byName = new Map(icons.map((icon) => [icon.name, icon]));
const root = document.documentElement,
  story = $('#story'),
  size = $('#size'),
  stroke = $('#stroke'),
  query = $('#q');
const favorites = new Set();
const save = (key, val) => {
  try {
    localStorage.setItem('lino-' + key, JSON.stringify(val));
  } catch {}
};
const read = (key, fallback) => {
  try {
    const current = localStorage.getItem('lino-' + key);
    if (current !== null) return JSON.parse(current) ?? fallback;
    // Copy pre-rename preferences once, leaving the older gallery's data intact.
    const previous = JSON.parse(localStorage.getItem('islet-' + key));
    if (previous !== null) save(key, previous);
    return previous ?? fallback;
  } catch {
    return fallback;
  }
};
const stored = read('favorites', []);
if (Array.isArray(stored))
  stored.forEach((name) => {
    if (byName.has(name)) favorites.add(name);
  });
let lang = read('language', 0) === 1 ? 1 : 0,
  mode = read('mode', 'system'),
  category = 'all',
  color = '',
  active,
  tab = 'SVG';
const t = (label) => label.split('|')[lang];
const preferDark = matchMedia('(prefers-color-scheme:dark)');
function svg(name, n = 18, w = 2, c = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${c ? ' color="' + c + '"' : ''} aria-hidden="true">${byName.get(name).body}</svg>`;
}
const setLabel = (el, text) => {
  el.title = text;
  el.setAttribute('aria-label', text);
};
const press = (el, on) => el.setAttribute('aria-pressed', String(on));
$$('[data-icon]').forEach((el) => (el.innerHTML = svg(el.dataset.icon)));
const menu = $('#menu');
function openMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('#links').classList.toggle('open', open);
  if (open) $('#browse').focus({ preventScroll: true });
}
menu.onclick = () => openMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (e) => {
  if (menu.getAttribute('aria-expanded') === 'true' && !menu.contains(e.target)) openMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    openMenu(false);
    menu.focus();
  }
});
$('#up').onclick = () => window.scrollTo(0, 0);
const observer = new IntersectionObserver(([entry]) => {
  if (!entry.target.isConnected) return observer.disconnect();
  const scrolled = story.hidden && !entry.isIntersecting && entry.boundingClientRect.top < 0;
  $('header').classList.toggle('scrolled', scrolled);
  $('#up').hidden = !scrolled;
});
observer.observe($('.search'));

if (!['light', 'dark', 'system'].includes(mode)) mode = 'system';
function theme() {
  root.dataset.mode = mode === 'system' ? (preferDark.matches ? 'dark' : 'light') : mode;
  for (const el of $$('[data-theme]')) press(el, el.dataset.theme === mode);
}
preferDark.addEventListener('change', theme);
$$('[data-theme]').forEach(
  (el) =>
    (el.onclick = () => {
      mode = el.dataset.theme;
      save('mode', mode);
      theme();
    }),
);
theme();

const swatches = ['', '#5551ed', '#3980e8', '#178878', '#ec961f', '#ee6147', '#dc548e'];
for (const value of swatches) {
  const b = document.createElement('button');
  b.dataset.color = value;
  b.style.setProperty('--swatch', value || 'var(--text)');
  b.style.backgroundColor = 'var(--swatch)';
  b.onclick = () => {
    color = value;
    paint();
  };
  $('#colors').insertBefore(b, $('.custom'));
}
function paint() {
  root.style.setProperty('--glyph', color || 'var(--text)');
  root.style.setProperty('--size', size.value + 'px');
  root.style.setProperty('--weight', stroke.value);
  for (const el of [size, stroke]) {
    $('#' + el.id + 'Val').textContent = el.value + ' px';
    el.style.setProperty('--percent', (100 * (el.value - el.min)) / (el.max - el.min) + '%');
  }
  for (const b of $$('[data-color]')) press(b, b.dataset.color === color);
  $('.custom').classList.toggle('active', !swatches.includes(color));
  $('.custom').style.setProperty('--swatch', color || 'var(--text)');
}
size.oninput = stroke.oninput = paint;
$('#tint').oninput = (e) => {
  color = e.target.value;
  paint();
};
$('#reset').onclick = () => {
  size.value = 24;
  stroke.value = 2;
  color = '';
  paint();
};
$('#options').onclick = (e) =>
  e.currentTarget.setAttribute('aria-expanded', String($('#controls').classList.toggle('open')));
for (const id of ['collapse', 'expand']) {
  $('#' + id).onclick = () => {
    $('#workspace').classList.toggle('collapsed', id === 'collapse');
    render();
    $(id === 'collapse' ? '#expand' : '#collapse').focus({ preventScroll: true });
  };
}
function setView(next) {
  $('#catalog').classList.toggle('compact', next === 'compact');
  for (const b of $$('[data-view]')) press(b, b.dataset.view === next);
}
for (const b of $$('[data-view]')) {
  b.onclick = () => {
    setView(b.dataset.view);
    save('view', b.dataset.view);
  };
}
setView(read('view', 'grid') === 'compact' ? 'compact' : 'grid');
paint();

const groupIcons = {
  all: 'grid',
  island: 'paw',
  interface: 'home',
  arrows: 'arrow-right',
  status: 'shield',
  people: 'users',
  files: 'folder',
  media: 'music',
  design: 'palette',
  devices: 'monitor',
  time: 'clock',
  commerce: 'shopping-bag',
  travel: 'compass',
  nature: 'leaf',
  tools: 'wrench',
};
const groups = ['all', ...Object.keys(categories)];
function groupName(key) {
  if (key === 'all') return t('全部图标|All icons');
  if (key === 'favorites') return t('我的收藏|Favorites');
  return categories[key][1 - lang];
}
function updateFavorites() {
  const badge = $('#favorites b');
  badge.hidden = favorites.size === 0;
  badge.textContent = favorites.size;
  $('#filter option[value="favorites"]').textContent = groupName('favorites') + ' · ' + favorites.size;
}
function navigation() {
  $('#categories').replaceChildren();
  $('#filter').replaceChildren();
  for (const key of groups) {
    const count = key === 'all' ? icons.length : icons.filter((i) => i.category === key).length;
    const btn = document.createElement('button');
    btn.innerHTML = svg(groupIcons[key] || 'grid') + '<span></span><b>' + count + '</b>';
    btn.querySelector('span').textContent = groupName(key);
    btn.dataset.key = key;
    btn.onclick = () => select(key);
    $('#categories').append(btn);
    $('#filter').add(new Option(groupName(key) + ' · ' + count, key));
  }
  $('#filter').add(new Option('', 'favorites'), 1);
  updateFavorites();
  $('#filter').value = category;
}
const featured = (
  'home search user settings heart star bell mail ' +
  'calendar clock folder bookmark camera image music headphones ' +
  'sun moon monitor globe layers pen-tool command code ' +
  'map-pin compass send share link copy download upload ' +
  'lock eye edit trash plus minus check x menu more-horizontal refresh filter grid layout sliders smile'
).split(' ');
const ordered = [
  ...featured.map((name) => byName.get(name)),
  ...icons.filter((i) => !featured.includes(i.name)),
];
const keywords = new Map(
  icons.map(({ name, id, category, label }) => [
    name,
    [name, id, label, ...categories[category]].join(' ').toLowerCase(),
  ]),
);
// Keep the SVG nodes when changing the search, category or sort order.
const tiles = new Map(
  icons.map(({ name }) => {
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML =
      `<button class="tile" data-name="${name}" title="${name}">${svg(name)}<span>${name}</span></button>` +
      `<button class="save" aria-pressed="${favorites.has(name)}">${svg('heart', 14)}</button>`;
    return [name, item];
  }),
);
function render() {
  const text = query.value.trim();
  const terms = text.toLowerCase().split(/\s+/);
  const found = ordered.filter((icon) => {
    if (category === 'favorites' && !favorites.has(icon.name)) return false;
    if (category !== 'all' && category !== 'favorites' && icon.category !== category) return false;
    return terms.every((term) => keywords.get(icon.name).includes(term));
  });
  if ($('#sort').value === 'az') found.sort((a, b) => a.name.localeCompare(b.name, 'en'));

  const savedOnly = category === 'favorites';
  updateActiveLinks();
  $('#clear').hidden = !query.value;
  $('#results').hidden =
    !text && !savedOnly && (category === 'all' || !$('#workspace').classList.contains('collapsed'));
  $('#count').textContent =
    (text ? t('搜索结果|Search results') : groupName(category)) + ' · ' + found.length;
  $('#empty').hidden = found.length > 0;
  const noFavorites = savedOnly && !favorites.size;
  $('#empty i').innerHTML = svg(noFavorites ? 'heart' : 'search', 36);
  $('#empty h2').textContent = noFavorites
    ? t('还没有收藏|No favorites yet')
    : t('没有匹配的图标|No matching icons');
  $('#empty p').textContent = noFavorites
    ? t('点击图标上的爱心，就能在这里找到它。|Select the heart on an icon to save it here.')
    : t('试试其他关键词，或在全部图标中查找。|Try another keyword or browse all icons.');
  $('#catalog').replaceChildren(...found.map(({ name }) => tiles.get(name)));
}
function showStart() {
  const y = $('#workspace').offsetTop - $('header').offsetHeight;
  if (window.scrollY > y) window.scrollTo(0, y);
}
function select(key) {
  leaveStory();
  category = key;
  $('#filter').value = key;
  query.value = '';
  render();
  showStart();
}
$('#filter').onchange = (e) => select(e.target.value);
$('#favorites').onclick = () => select(story.hidden && category === 'favorites' ? 'all' : 'favorites');
$('#empty button').onclick = $('#browse').onclick = () => select('all');
$('.brand').onclick = (e) => {
  e.preventDefault();
  select('all');
  window.scrollTo(0, 0);
};
query.oninput = render;
$('#sort').onchange = () => {
  render();
  showStart();
};
function search() {
  leaveStory();
  openMenu(false);
  window.scrollTo(0, 0);
  query.focus({ preventScroll: true });
  query.select();
}
$('#quick-search').onclick = search;
$('#clear').onclick = () => {
  query.value = '';
  render();
  query.focus();
};
document.addEventListener('keydown', (e) => {
  if (
    e.key === '/' &&
    !e.metaKey &&
    !e.ctrlKey &&
    !$('dialog[open]') &&
    document.activeElement !== query
  ) {
    e.preventDefault();
    search();
  }
});

const detail = $('#detail');
function showSnippet() {
  const { id, name } = active;
  const n = size.value,
    w = stroke.value,
    c = color ? ' color="' + color + '"' : '';
  const code = {
    SVG: svg(name, n, w, color),
    React: `import { ${id}Icon } from 'lino-icons/react';\n\n<${id}Icon size={${n}} strokeWidth={${w}}${c} />`,
    Vue: `<script setup>\nimport { ${id}Icon } from 'lino-icons/vue';\n<\/script>\n\n<template>\n  <${id}Icon :size="${n}" :stroke-width="${w}"${c} />\n</template>`,
    HTML: `<script src="./lino-icons.js" defer><\/script>\n<lino-icon name="${name}" size="${n}" stroke-width="${w}"${c}></lino-icon>`,
  };
  $('#snippet').textContent = code[tab];
  $('#snippet').parentNode.scrollTop = 0;
  $$('.tabs button').forEach((b) => press(b, b.textContent === tab));
}
for (const key of ['SVG', 'React', 'Vue', 'HTML']) {
  const b = document.createElement('button');
  b.textContent = key;
  b.onclick = () => {
    tab = key;
    showSnippet();
  };
  $('.tabs').append(b);
}
function toggleFavorite(name) {
  if (favorites.has(name)) favorites.delete(name);
  else favorites.add(name);
  save('favorites', [...favorites]);
  updateFavorites();
  press(tiles.get(name).querySelector('.save'), favorites.has(name));
  return favorites.has(name);
}
$('#catalog').onclick = (e) => {
  const item = e.target.closest('.item');
  if (!item) return;
  const { name } = item.querySelector('.tile').dataset;
  if (e.target.closest('.save')) {
    toggleFavorite(name);
    if (category === 'favorites') {
      const next = item.nextElementSibling || item.previousElementSibling;
      render();
      (next?.querySelector('.save') || $('#empty button')).focus({ preventScroll: true });
    }
    return;
  }
  active = byName.get(name);
  $('#icon-name').textContent = active.name;
  $('#sun-story').hidden = name !== 'sun';
  $('#preview').innerHTML =
    svg(active.name, 80, stroke.value) + '<span>' + size.value + ' px · ' + stroke.value + ' px</span>';
  press($('#fav'), favorites.has(active.name));
  clearTimeout(timer);
  $('#copy span').textContent = t($('#copy span').dataset.i);
  showSnippet();
  detail.showModal();
};
$('#fav').onclick = () => press($('#fav'), toggleFavorite(active.name));
detail.onclose = () => {
  if (category === 'favorites' && !favorites.has(active.name)) render();
};
$$('[data-close]').forEach((b) => (b.onclick = () => b.closest('dialog').close()));
$$('dialog').forEach(
  (d) =>
    (d.onclick = (e) => {
      const b = d.getBoundingClientRect();
      if (
        e.target === d &&
        (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      )
        d.close();
    }),
);
$('#download').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([svg(active.name, size.value, stroke.value, color)], { type: 'image/svg+xml' }),
  );
  a.download = active.name + '.svg';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
let timer;
$('#copy').onclick = async () => {
  let copied = true;
  try {
    await navigator.clipboard.writeText($('#snippet').textContent);
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('#snippet'));
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copied = document.execCommand('copy');
    if (copied) selection.removeAllRanges();
  }
  const label = $('#copy span');
  label.textContent = copied ? t('已复制|Copied') : t('请手动复制|Copy manually');
  clearTimeout(timer);
  timer = setTimeout(() => (label.textContent = t(label.dataset.i)), 1600);
};
$('#guide').onclick = () => $('#help').showModal();
$('#design').onclick = () => $('#spec').showModal();
$('#version').textContent = 'v' + version;

// Trace the displayed arc in SVG coordinates so the circle lands on the same baseline at any size.
$('#story-sun').insertAdjacentHTML('beforeend', byName.get('sun').body);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function stopStory() {
  $('.wordmark').getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
}
function playStory() {
  stopStory();
  if (reducedMotion.matches) return;
  const arc = $('#orbit');
  const distance = arc.getTotalLength();
  const flight = Array.from({ length: 81 }, (_, index) => {
    const progress = index / 80;
    const { x, y } = arc.getPointAtLength(distance * progress);
    // Pull the ring back as it clears the dot on the i.
    const scale = 1 + 0.18 * progress - 0.52 * Math.sin(Math.PI * progress);
    return {
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
      strokeWidth: 18 + 4 * progress,
    };
  });
  const travel = { delay: 750, duration: 2200, easing: 'ease-in-out', fill: 'backwards' };
  const circle = $('#borrowed');
  circle.animate(flight, travel);
  circle.animate({ stroke: ['var(--sun-ink)', 'var(--accent)'] }, travel);
  $('#letter-e').animate(
    { opacity: [1, 0], transform: ['none', 'translateY(16px) scale(.82)'] },
    { delay: 2070, duration: 290, easing: 'ease-in', fill: 'backwards' },
  );
  $('#story-sun circle').animate(
    { opacity: [0, 1, 1], transform: ['scale(.1)', 'scale(1.08)', 'scale(1)'] },
    { delay: 3070, duration: 560, easing: 'ease-out', fill: 'backwards' },
  );
}
$$('#replay, .story-replay').forEach((el) => (el.onclick = playStory));
reducedMotion.addEventListener('change', (event) => {
  if (event.matches) stopStory();
});

// A separate history entry keeps the story shareable, even in the single offline file.
function updateActiveLinks() {
  press($('#browse'), story.hidden && category !== 'favorites');
  $$('[data-key]').forEach((b) => press(b, story.hidden && b.dataset.key === category));
  if (story.hidden) $('#about-link').removeAttribute('aria-current');
  else $('#about-link').setAttribute('aria-current', 'page');
}
function updateTitle() {
  document.title = story.hidden
    ? t('Lino Icons · 开源线性图标库|Lino Icons · Open-source line icons')
    : t('关于 Lino|About Lino') + ' · ' + $('#story-title').textContent;
}
let galleryScroll = 0;
let returnFocus;
function showPage() {
  const about = location.hash === '#about';
  if (about === !story.hidden) return;
  openMenu(false);
  $('dialog[open]')?.close();
  if (about) {
    galleryScroll = window.scrollY;
    returnFocus = document.activeElement;
    $('header').classList.remove('scrolled');
    $('#up').hidden = true;
  }
  $('#gallery').hidden = about;
  story.hidden = !about;
  updateActiveLinks();
  updateTitle();
  if (about) {
    window.scrollTo(0, 0);
    $('#story-title').focus({ preventScroll: true });
    playStory();
  } else {
    stopStory();
    window.scrollTo(0, galleryScroll);
    const target = returnFocus?.getClientRects().length ? returnFocus : $('#q');
    target.focus({ preventScroll: true });
  }
}
function leaveStory() {
  if (story.hidden) return;
  location.hash = '';
  showPage();
}
window.addEventListener('hashchange', showPage);

function translate() {
  root.lang = lang ? 'en' : 'zh-CN';
  $$('[data-i]').forEach((el) => (el.textContent = t(el.dataset.i)));
  [
    ['#guide', '使用指南|Guide'],
    ['#menu', '菜单|Menu'],
    ['#links', '主导航|Main navigation'],
    ['#favorites', '我的收藏|Favorites'],
    ['#categories', '图标分类|Categories'],
    ['#options', '图标样式|Style'],
    ['#collapse', '收起分类|Hide categories'],
    ['#expand', '展开分类|Show categories'],
    ['#reset', '重置样式|Reset style'],
    ['#clear', '清空搜索|Clear search'],
    ['#quick-search', '搜索图标|Search icons'],
    ['#up', '回到顶部|Back to top'],
    ['.tabs', '代码格式|Code format'],
    ['.views', '视图|View'],
    ['[data-view="grid"]', '网格视图|Grid view'],
    ['[data-view="compact"]', '紧凑视图|Compact view'],
    ['#lang', 'English|中文'],
    ['#fav', '收藏|Favorite'],
    ['#filter', '分类|Category'],
    ['#sort', '排序|Sort'],
    ['#themes', '外观|Appearance'],
    ['#help', '使用指南|Guide'],
  ].forEach(([selector, title]) => setLabel($(selector), t(title)));
  $('#lang span').textContent = t('English|中文');
  $$('[data-theme]').forEach((el, i) =>
    setLabel(el, t(['浅色模式|Light', '深色模式|Dark', '跟随系统|System'][i])),
  );
  $$('[data-close]').forEach((el) => setLabel(el, t('关闭|Close')));
  $$('[data-color]').forEach((el) => setLabel(el, el.dataset.color || t('跟随文本颜色|Current color')));
  for (const [name, item] of tiles)
    setLabel(item.querySelector('.save'), t('收藏|Favorite') + ' ' + name);
  updateTitle();
  $('#description').innerHTML = t(
    `${icons.length} 枚开源线性图标<span>支持 React、Vue 和 SVG</span>|${icons.length} open-source line icons <span>for React, Vue and SVG</span>`,
  );
  query.placeholder = t('搜索图标名称或关键词…|Search by name or keyword…');
  query.setAttribute('aria-label', t('搜索图标|Search icons'));
  $('#helpText').innerHTML =
    '<h3>' +
    t('使用单枚图标|Use a single icon') +
    '</h3>' +
    t(
      '搜索图标，调整尺寸、描边和颜色，然后点击图标复制代码或下载 SVG。|Find an icon and adjust its size, stroke and color. Select it to copy code or download the SVG.',
    ) +
    '<h3>' +
    t('安装图标库|Install the library') +
    '</h3>' +
    t('在图标库根目录运行以下命令。|Run these commands in the library repository.') +
    '<pre>npm ci\nnpm pack</pre>' +
    t(
      '将生成的压缩包复制到应用目录，运行安装命令。|Copy the archive into your app directory and install it there.',
    ) +
    '<pre>npm install ./lino-icons-' +
    version +
    '.tgz</pre>' +
    t(
      '纯 HTML 项目只需复制 dist/lino-icons.js，也可以直接下载单枚 SVG。按 / 聚焦搜索框，按 Esc 关闭弹窗。|For HTML, copy dist/lino-icons.js or download individual SVGs. Press / to search and Esc to dismiss a dialog.',
    ) +
    '<p>Lino Icons v' +
    version +
    ' · MIT · © 2026 guokaigdg</p>';
  navigation();
  render();
}
$('#lang').onclick = () => {
  lang = 1 - lang;
  save('language', lang);
  translate();
};
translate();
showPage();
