# ![Lino Icons](./docs/cover.svg)

<!-- Once the repository and npm package are public, replace the first three badges with these live ones.
  <a href="https://github.com/guokaigdg/lino-icons/stargazers"><img src="https://img.shields.io/github/stars/guokaigdg/lino-icons?style=flat-square&amp;color=E9C46A" alt="GitHub stars"></a>
  <a href="https://www.npmjs.com/package/lino-icons"><img src="https://img.shields.io/npm/v/lino-icons?style=flat-square&amp;color=E76F51" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/lino-icons"><img src="https://img.shields.io/npm/dm/lino-icons?style=flat-square&amp;color=2A9D8F" alt="npm downloads"></a>
-->

<p align="center">
  <img src="https://img.shields.io/badge/stars-%E2%80%94-E9C46A?style=flat-square" alt="GitHub stars" title="No public star count yet">
  <a href="./package.json"><img src="https://img.shields.io/badge/version-v0.1.0-E76F51?style=flat-square" alt="Local package version 0.1.0"></a>
  <a href="#install"><img src="https://img.shields.io/badge/downloads-%E2%80%94-2A9D8F?style=flat-square" alt="npm downloads" title="No public monthly npm downloads yet"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-264653?style=flat-square" alt="MIT License"></a><br>
  <a href="#react"><img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&amp;logo=react&amp;logoColor=black" alt="React"></a>
  <a href="#vue"><img src="https://img.shields.io/badge/Vue-42B883?style=flat-square&amp;logo=vuedotjs&amp;logoColor=white" alt="Vue"></a>
  <a href="./examples/ThemeSwitch.tsx"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript"></a>
  <a href="https://hub.xerj.org/contributors/guokaigdg"><img src="https://hub.xerj.org/contributors/guokaigdg/badge.svg" alt="Contributors"></a>
</p>

<p align="center">
  <strong>413 round line icons</strong> · <a href="./icons">14 categories</a><br>
  24 × 24 grid · 2-unit strokes
</p>

<p align="center">
  <a href="./README.zh-CN.md"><strong>简体中文</strong></a> ·
  <a href="#install">Install</a> ·
  <a href="#react">React</a> ·
  <a href="#vue">Vue</a> ·
  <a href="#html">HTML</a> ·
  <a href="#svg-and-iconify">SVG</a>
</p>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#search"><img src="./icons/interface/search.svg" width="24" height="30" align="top" alt=""></picture> Find an icon

Paste the contents of [sun.svg](./icons/interface/sun.svg) or any [source SVG](./icons) into your page. Inline icons inherit the text color through `currentColor`. No installation required.

Get the three icons from the cover directly as SVGs — [Layers](./icons/design/layers.svg), [Pen tool](./icons/design/pen-tool.svg) and [Command](./icons/interface/command.svg).

<details>
<summary><strong>Offline gallery</strong> · Search, customize and download icons</summary>

In the repository root, use Node.js 22 or 24 to start the gallery.

```sh
npm ci
npm run preview
```

Visit [127.0.0.1:4173](http://127.0.0.1:4173/) or open the generated `site/index.html` directly.

1. Press <kbd>/</kbd> and search in English or Chinese. Try `sun` or `太阳`.
2. Adjust the size, stroke width and color, then select an icon.
3. Copy React, Vue, HTML or SVG code, or download the styled SVG.

Your browser saves favorites, language and theme locally.

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#download"><img src="./icons/interface/download.svg" width="24" height="30" align="top" alt=""></picture> <a name="install"></a>Install

In the **icon repository**, use Node.js 22 or 24 to build a local package.

```sh
npm ci
npm pack
```

Copy the archive created by `npm pack` into **your app** and install it there.

```sh
npm install ./lino-icons-0.1.0.tgz
```

React and Vue are optional peers. The web component and SVG renderer work without a framework.

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#orbit"><img src="./icons/nature/orbit.svg" width="24" height="30" align="top" alt=""></picture> <a name="react"></a>React

```tsx
import { SunIcon } from 'lino-icons/react';

export function LightModeButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" aria-label="Switch to light mode" onClick={onClick}>
      <SunIcon size={20} strokeWidth={1.75} />
    </button>
  );
}
```

React 17+ components forward refs to the root SVG. See the [React theme switcher](./examples/ThemeSwitch.tsx) for light, dark and system modes.

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#layers"><img src="./icons/design/layers.svg" width="24" height="30" align="top" alt=""></picture> <a name="vue"></a>Vue

```vue
<script setup lang="ts">
import { SunIcon } from 'lino-icons/vue';
</script>

<template>
  <SunIcon :size="20" :stroke-width="1.75" color="#5551ed" title="Light mode" />
</template>
```

Vue 3.3+ components pass attributes, classes, styles and listeners to the root SVG. See the [Vue theme switcher](./examples/ThemeSwitch.vue).

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#sliders"><img src="./icons/interface/sliders.svg" width="24" height="30" align="top" alt=""></picture> Component props

React and Vue share the same defaults. In Vue templates, write `strokeWidth` as `stroke-width`.

| Prop | Behavior and defaults |
| --- | --- |
| `size` | Sets width and height. Accepts a number or CSS length. Defaults to `24`. |
| `color` | Strokes and filled details inherit the text color unless you supply a color. |
| `strokeWidth` | Sets the stroke width in the 24 × 24 viewBox. Defaults to `2`. |
| `title` | Adds an SVG title and an accessible name when supplied. |

**Fixed stroke width** — Scaling an icon from 24 to 48 px doubles its default stroke from 2 to 4 px. Set `absoluteStrokeWidth` to `true` (default `false`) to keep it at 2 px. Use a positive numeric `size`.

**Accessibility** — Decorative icons are hidden from screen readers by default. Give a standalone icon a `title`, `aria-label` or `aria-labelledby`. For an icon-only button, label the button itself.

<details>
<summary>Individual imports, server rendering and TypeScript</summary>

Both adapters support tree-shakable ESM imports, CommonJS, TypeScript and server rendering. You can also import a single icon by filename.

```ts
import SunIcon from 'lino-icons/react/sun';
```

```ts
import { SunIcon } from 'lino-icons/vue/sun';
```

Older React 18 types and Vue 3.3 can both declare the global JSX namespace. If both apps share a repository, give each its own TypeScript configuration.

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#code"><img src="./icons/devices/code.svg" width="24" height="30" align="top" alt=""></picture> <a name="html"></a>HTML

Copy `dist/lino-icons.js` from the build next to your HTML file. This script registers all icons once and makes no network requests.

```html
<script defer src="./lino-icons.js"></script>
<lino-icon name="sun" size="20" stroke-width="1.75" label="Light mode"></lino-icon>
<lino-icon name="layers" size="32" color="#5551ed"></lino-icon>
```

Use `label` for a meaningful icon. The element also supports `absolute-stroke-width` and exposes the SVG as `::part(svg)`. See the [standalone HTML example](./examples/index.html).

<details>
<summary>Register only the icons your app uses</summary>

In an app that supports custom elements, skip the full script and register your selection at startup.

```ts
import { Sun, Moon, Monitor } from 'lino-icons';
import { defineLinoIcons } from 'lino-icons/web';

defineLinoIcons({ sun: Sun, moon: Moon, monitor: Monitor });
```

Repeated calls for the same tag have no effect. Pass a second argument such as `'app-icon'` to register another set. Some frameworks require you to enable custom elements in their configuration.

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#pen-tool"><img src="./icons/design/pen-tool.svg" width="24" height="30" align="top" alt=""></picture> <a name="svg-and-iconify"></a>SVG and Iconify

| Format | How to use it |
| --- | --- |
| SVG file | Copy a file from `dist/svg/` or import `lino-icons/svg/sun.svg` with an asset loader. SVGs in `<img>` tags use their own color. |
| SVG sprite | Serve `dist/sprite.svg` from the same origin and set `stroke-width` on the outer SVG. |
| Iconify | Import the local collection from `lino-icons/icons.json`. Its prefix is `lino`. |

```html
<svg width="24" height="24" stroke-width="2" aria-hidden="true">
  <use href="/sprite.svg#lino-sun"></use>
</svg>
```

### <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#braces"><img src="./icons/devices/braces.svg" width="20" height="25" align="top" alt=""></picture> Render an SVG string

`renderSvg` works in Node.js without a DOM and escapes attribute values. Pass only trusted icon data. The package also exports the `IconName` and `IconData` types.

```ts
import { Sun, renderSvg } from 'lino-icons';

const svg = renderSvg(Sun, { size: 32, title: 'Daylight' });
```

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#sun"><img src="./icons/interface/sun.svg" width="24" height="30" align="top" alt=""></picture> Behind the name

<details>
<summary><strong>Borrowing an “o” from the sun</strong> · Read the story</summary>

The first three icons were a [sun](./icons/interface/sun.svg), a crescent [moon](./icons/interface/moon.svg) and a [monitor](./icons/interface/monitor.svg). The library didn’t have a name yet, just the word **Line** scribbled in the top left corner of the canvas.

One night, the sun’s eight rays just didn’t look right. A little longer. A little shorter. After a while, the circle in the middle started to look a lot like a lowercase **o**.

One quick drag to the top left corner, and the circle took the place of the **e** in Line.

**Line → Lino**

The next morning, the new name looked better with every glance. The sun, though, was down to eight rays. So beside it went a little note.

> **“Keep the name. Give the sun its circle back.”**

The circle went back where it belonged. The name stuck.

Hundreds of icons later, a glance at the name in that corner still helps when a stroke doesn’t feel quite right.

**Lin** comes from *line*. The **o** was borrowed from the sun. Together, they’re a little reminder.

**Keep the lines crisp and the corners soft.**

The sun got its circle back long ago. But every time I write Lino, that last stroke draws it all over again.

Run `npm run preview` and open [About Lino](http://127.0.0.1:4173/#about) to watch the animation, or select `sun` in the gallery to read a note from the sun itself.

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#git-pull-request"><img src="./icons/devices/git-pull-request.svg" width="24" height="30" align="top" alt=""></picture> Contributing

Use [sun](./icons/interface/sun.svg), [moon](./icons/interface/moon.svg) and [monitor](./icons/interface/monitor.svg) as references for proportions and spacing. Keep stroke caps and joins round.

Run `npm test` to build the library, check types and test the icons. The [contribution guide](./CONTRIBUTING.md) covers the drawing grid, browser tests and manual deployment. Pushes to `main` automatically publish the gallery to GitHub Pages after all checks pass.

The icons and code are available under the [MIT license](./LICENSE).
