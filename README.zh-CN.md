# ![Lino Icons](./docs/cover.svg)

<!-- 仓库公开、npm 包发布后，用下面三行替换星数、版本和下载量徽章。
  <a href="https://github.com/guokaigdg/lino-icons/stargazers"><img src="https://img.shields.io/github/stars/guokaigdg/lino-icons?style=flat-square&amp;color=E9C46A" alt="GitHub stars"></a>
  <a href="https://www.npmjs.com/package/lino-icons"><img src="https://img.shields.io/npm/v/lino-icons?style=flat-square&amp;color=E76F51" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/lino-icons"><img src="https://img.shields.io/npm/dm/lino-icons?style=flat-square&amp;color=2A9D8F" alt="npm downloads"></a>
-->

<p align="center">
  <img src="https://img.shields.io/badge/stars-%E2%80%94-E9C46A?style=flat-square" alt="GitHub stars" title="仓库尚无公开星数">
  <a href="./package.json"><img src="https://img.shields.io/badge/version-v0.1.0-E76F51?style=flat-square" alt="本地包版本 0.1.0"></a>
  <a href="#安装"><img src="https://img.shields.io/badge/downloads-%E2%80%94-2A9D8F?style=flat-square" alt="npm downloads" title="暂无公开的 npm 月下载量"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-264653?style=flat-square" alt="MIT License"></a><br>
  <a href="#react"><img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&amp;logo=react&amp;logoColor=black" alt="React"></a>
  <a href="#vue"><img src="https://img.shields.io/badge/Vue-42B883?style=flat-square&amp;logo=vuedotjs&amp;logoColor=white" alt="Vue"></a>
  <a href="./examples/ThemeSwitch.tsx"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript"></a>
  <a href="https://hub.xerj.org/contributors/guokaigdg"><img src="https://hub.xerj.org/contributors/guokaigdg/badge.svg" alt="Contributors"></a>
</p>

<p align="center">
  <strong>413 枚圆角线性图标</strong> · <a href="./icons">14 个分类</a><br>
  24 × 24 网格 · 2 单位描边
</p>

<p align="center">
  <a href="./README.md"><strong>English</strong></a> ·
  <a href="#安装">安装</a> ·
  <a href="#react">React</a> ·
  <a href="#vue">Vue</a> ·
  <a href="#html">HTML</a> ·
  <a href="#svg-与-iconify">SVG</a>
</p>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#search"><img src="./icons/interface/search.svg" width="24" height="30" align="top" alt=""></picture> 挑选图标

将 [sun.svg](./icons/interface/sun.svg) 或其他 [SVG 源文件](./icons)的内容直接粘贴到页面中，无需安装。内联图标会通过 `currentColor` 继承文字颜色。

点击[图层](./icons/design/layers.svg)、[钢笔](./icons/design/pen-tool.svg)或[快捷键](./icons/interface/command.svg)，即可查看封面上对应的 SVG 源文件。

<details>
<summary><strong>离线预览</strong> · 搜索图标、调整样式和下载 SVG</summary>

在仓库根目录使用 Node.js 22 或 24 启动预览。

```sh
npm ci
npm run preview
```

访问 [127.0.0.1:4173](http://127.0.0.1:4173/)，或直接打开构建生成的 `site/index.html`。

1. 按 <kbd>/</kbd> 搜索中英文关键词，例如 `太阳` 或 `sun`。
2. 调整尺寸、描边和颜色，点击要使用的图标。
3. 复制 React、Vue、HTML 或 SVG 代码，也可以下载调整后的 SVG。

浏览器会在本地保存收藏、语言和外观偏好。

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#download"><img src="./icons/interface/download.svg" width="24" height="30" align="top" alt=""></picture> <a name="安装"></a>安装

在**图标库根目录**使用 Node.js 22 或 24 构建并打包。

```sh
npm ci
npm pack
```

将 `npm pack` 生成的压缩包复制到**应用目录**，在该目录中运行安装命令。

```sh
npm install ./lino-icons-0.1.0.tgz
```

React 和 Vue 是可选的对等依赖。Web 组件和 SVG 渲染函数都可以脱离框架使用。

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#orbit"><img src="./icons/nature/orbit.svg" width="24" height="30" align="top" alt=""></picture> <a name="react"></a>React

```tsx
import { SunIcon } from 'lino-icons/react';

export function LightModeButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" aria-label="切换到浅色模式" onClick={onClick}>
      <SunIcon size={20} strokeWidth={1.75} />
    </button>
  );
}
```

组件支持 React 17+，会将 ref 转发到根 SVG 元素。浅色、深色和跟随系统三种模式的用法见 [React 外观切换器](./examples/ThemeSwitch.tsx)。

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#layers"><img src="./icons/design/layers.svg" width="24" height="30" align="top" alt=""></picture> <a name="vue"></a>Vue

```vue
<script setup lang="ts">
import { SunIcon } from 'lino-icons/vue';
</script>

<template>
  <SunIcon :size="20" :stroke-width="1.75" color="#5551ed" title="浅色模式" />
</template>
```

组件支持 Vue 3.3+，会将属性、类名、样式和事件监听器传给根 SVG 元素。完整用法见 [Vue 外观切换器](./examples/ThemeSwitch.vue)。

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#sliders"><img src="./icons/interface/sliders.svg" width="24" height="30" align="top" alt=""></picture> 组件参数

React 和 Vue 的默认值相同。Vue 模板可以使用短横线写法，例如把 `strokeWidth` 写成 `stroke-width`。

| 参数 | 用途和默认值 |
| --- | --- |
| `size` | 同时设置宽高，可传数字或 CSS 长度，默认为 `24`。 |
| `color` | 设置线条和实心细节的颜色，默认继承文字颜色。 |
| `strokeWidth` | 设置 24 × 24 坐标系中的描边宽度，默认为 `2`。 |
| `title` | 传入时添加 SVG 标题和可访问名称。 |

**固定描边宽度**　图标从 24 px 放大到 48 px 时，默认描边会从 2 px 增至 4 px。将 `absoluteStrokeWidth` 从默认的 `false` 改为 `true`，并为 `size` 传入正数，即可保持 2 px 的描边。

**无障碍**　装饰性图标默认对读屏软件隐藏。独立传达含义的图标应设置 `title`、`aria-label` 或 `aria-labelledby`。按钮只有图标时，请为按钮本身设置名称。

<details>
<summary>单图标导入、服务端渲染和 TypeScript</summary>

两个框架都支持 ESM 按需导入、CommonJS、TypeScript 和服务端渲染。也可以按文件名直接导入单个图标。

```ts
import SunIcon from 'lino-icons/react/sun';
```

```ts
import { SunIcon } from 'lino-icons/vue/sun';
```

旧版 React 18 类型和 Vue 3.3 都可能声明全局 JSX 命名空间。如果两个应用共用仓库，请为它们分别配置 TypeScript。

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#code"><img src="./icons/devices/code.svg" width="24" height="30" align="top" alt=""></picture> <a name="html"></a>HTML

把构建生成的 `dist/lino-icons.js` 复制到 HTML 文件所在的目录。脚本只需引入一次，会注册全部图标，无需额外的网络请求。

```html
<script defer src="./lino-icons.js"></script>
<lino-icon name="sun" size="20" stroke-width="1.75" label="浅色模式"></lino-icon>
<lino-icon name="layers" size="32" color="#5551ed"></lino-icon>
```

用 `label` 为有独立含义的图标命名。自定义元素支持 `absolute-stroke-width`，也可以通过 `::part(svg)` 设置内部 SVG 的样式。参见 [HTML 示例](./examples/index.html)。

<details>
<summary>只注册应用需要的图标</summary>

在支持自定义元素的应用中，可以跳过全量脚本，在应用入口注册所需图标。

```ts
import { Sun, Moon, Monitor } from 'lino-icons';
import { defineLinoIcons } from 'lino-icons/web';

defineLinoIcons({ sun: Sun, moon: Moon, monitor: Monitor });
```

同一标签只有首次注册生效。需要另一组图标时，可通过第二个参数指定新标签名，例如 `'app-icon'`。部分框架需要在配置中启用自定义元素。

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#pen-tool"><img src="./icons/design/pen-tool.svg" width="24" height="30" align="top" alt=""></picture> <a name="svg-与-iconify"></a>SVG 与 Iconify

| 格式 | 使用方式 |
| --- | --- |
| SVG 文件 | 从 `dist/svg/` 复制文件，或用资源加载器引入 `lino-icons/svg/sun.svg`。通过 `<img>` 加载时，图标保留自身颜色。 |
| SVG 精灵 | 将 `dist/sprite.svg` 放到同源静态目录，在外层 SVG 上设置 `stroke-width`。 |
| Iconify | 从 `lino-icons/icons.json` 导入本地图标集，前缀为 `lino`。 |

```html
<svg width="24" height="24" stroke-width="2" aria-hidden="true">
  <use href="/sprite.svg#lino-sun"></use>
</svg>
```

### <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#braces"><img src="./icons/devices/braces.svg" width="20" height="25" align="top" alt=""></picture> 生成 SVG 字符串

`renderSvg` 在 Node.js 中无需 DOM 即可运行。它会转义属性值，请只传入可信的图标数据。包还导出了 `IconName` 和 `IconData` 类型。

```ts
import { Sun, renderSvg } from 'lino-icons';

const svg = renderSvg(Sun, { size: 32, title: '白天' });
```

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#sun"><img src="./icons/interface/sun.svg" width="24" height="30" align="top" alt=""></picture> 名字的由来

<details>
<summary><strong>向太阳借了个「o」</strong> · 展开读故事</summary>

最早画的三枚图标，是一轮[太阳](./icons/interface/sun.svg)、一弯[月亮](./icons/interface/moon.svg)和一台[显示器](./icons/interface/monitor.svg)。那会儿还没想好图标库叫什么，就随手在画稿左上角写了个 **Line**。

有天夜里，太阳的八道光芒怎么画都不太满意。调长一点，又调短一点。盯着看了半天，忽然觉得中间那个圆特别像个小写的 **o**。

于是把它拖到左上角，换掉了 Line 末尾的 **e**。

**Line → Lino**

第二天早上再打开画稿，越看越喜欢这个新名字。可那颗太阳只剩下八道光芒了。于是，在旁边给自己留了句话。

> **“名字留下，圆还给太阳。”**

把圆放回原处，名字就这么定了。

后来又画了几百枚图标。偶尔拿不准一笔该怎么画，就看看左上角的名字。

**Lin** 来自 *line*，**o** 借自太阳。放在一起，恰好是个提醒。

**线条画得利落些，转角画得温柔些。**

圆早就还给太阳了。可每次写下 Lino，我都会在最后把它再画一遍。

运行 `npm run preview` 后，打开[关于 Lino](http://127.0.0.1:4173/#about)观看动画。也可以在图标库里点开 `sun`，读读太阳留下的话。

</details>

## <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/readme-dark.svg#git-pull-request"><img src="./icons/devices/git-pull-request.svg" width="24" height="30" align="top" alt=""></picture> 参与贡献

绘制新图标时，用[太阳](./icons/interface/sun.svg)、[月亮](./icons/interface/moon.svg)和[显示器](./icons/interface/monitor.svg)校准比例和留白，保持线条端点和转角圆润。

运行 `npm test` 构建图标库、检查类型并测试图标。[贡献指南](./CONTRIBUTING.md)介绍了绘制规范、浏览器测试和手动部署流程。推送到 `main` 分支后，所有检查通过即自动将图标预览页发布到 GitHub Pages。

图标和代码均采用 [MIT 许可证](./LICENSE)。
