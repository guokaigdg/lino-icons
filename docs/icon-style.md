# Lino Icons 图标风格指南

![Lino Icons 图标网格与品牌标识](./cover.svg)

Lino Icons 是独立的开源线性图标库。**轮廓清晰、转角圆润、留白充足**是各分类共用的标准。 先画出一眼就能认出的轮廓，再用少量细节表现个性。缩到 16 px、去掉颜色后，图标仍应容易辨认。

## 选一枚相近的图标作参照

| 参考图标 | 新图标可以沿用的画法 |
| --- | --- |
| [太阳](../icons/interface/sun.svg) · [月亮](../icons/interface/moon.svg) | 太阳的短光线与中心圆之间留出空隙。月亮只用两段圆弧形成轮廓。 |
| [显示器](../icons/interface/monitor.svg) · [相机](../icons/media/camera.svg) | 设备用圆角外框。显示器用 `rx="3"` 和两笔底座，相机用一个圆表示镜头。 |
| [图层](../icons/design/layers.svg) · [快捷键](../icons/interface/command.svg) | 图层的三条下边缘彼此平行。快捷键的四个转角使用相同半径，保持上下、左右对称。 |
| [文件](../icons/files/file.svg) · [查找文件](../icons/files/file-search.svg) | 沿用折角和圆角外框，只在内部增加一个足以表达操作的符号。 |
| [钢笔](../icons/design/pen-tool.svg) | 用斜线确定笔尖方向，笔尖的切口对准圆孔，避免小尺寸下的多余细节。 |

例如画「查找文件夹」时，可以先复制文件夹外框，再参考「查找文件」里的放大镜。缩小到 16 px 后，检查镜柄和右下边框是否仍有间隙。

## 源 SVG

以 [camera.svg](../icons/media/camera.svg) 为例。新建文件时保留根元素及其全部属性，替换内部图形。

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M2 10q0-3 3-3h2l2-3h6l2 3h2q3 0 3 3v7q0 3-3 3H5q-3 0-3-3Z" />
  <circle cx="12" cy="13" r="3.6" />
</svg>
```

- **尺寸和留白**　围绕 `(12, 12)` 安排重心，主体尽量落在中央 20 × 20 区域。实际轮廓的中心线在两个轴上都要落在 `1.5–22.5` 内，给最大 3 单位描边留出空间。
- **线条和填充**　统一使用 2 单位描边，端点与转角均为 `round`。只给眼睛等小圆点设置 `fill="currentColor" stroke="none"`。用留白区分前后关系。
- **图形元素**　根元素下直接使用 `path(d)`、`circle(cx, cy, r)`、`ellipse(cx, cy, rx, ry)` 或 `rect(x, y, width, height, rx)`。路径以大写 `M` 开始。将变换展开到坐标中，移除分组、样式、ID、注释和外部引用。具体校验见 [catalog.mjs](../scripts/catalog.mjs)。

## 品牌与展示

官网和 [README 封面](./cover.svg) 以 Lino Icons 自身的[几何标识](./mark.svg)、无衬线字标和绘制网格为主。示例优先选择常用界面图标，分类题材不决定品牌风格。

- **颜色**　浅色下使用近黑色 `#14151c` 和蓝紫色 `#5551ed`，深色下使用 `#f6f7fc` 和 `#a19aff`。蓝紫色用于标识、选中状态和重点示例。
- **构图**　封面画布为 1200 × 336。左侧放标识与名称，右侧的 24 × 24 网格展示图层、钢笔和快捷键。手机窄屏只展示钢笔，搜索框独占一行。
- **源文件**　官网从图标库读取原图形。网格、选框、尺寸标注和旋转由展示层绘制。`icons/` 中的 SVG 保持正向、单色，颜色跟随 `currentColor`。

## 新增图标检查清单

1. 在 [图标目录](../icons) 和 [搜索词表](../labels.json) 中查重。选择已有分类，使用全库唯一的小写连字符文件名，如 `file-search.svg`。每段以字母开头，文件名会生成公开导入路径和组件名 `FileSearchIcon`。
2. 在 `labels.json` 的 `icons` 中加入同名键和中文关键词，可补充英文同义词，例如 `"file-search": "查找文件"`。核对两份 README 的图标和分类数量。
3. 按[贡献指南](../CONTRIBUTING.md)运行 `npm test` 和 `npm run test:browser`。前者检查格式、重复图形和各端输出，后者检查实际绘制边界。
4. 打开构建生成的 `site/index.html`，用中英文搜索新图标。将它和参考图标一起收藏，在“我的收藏”中切换浅色和深色。16 px 看轮廓，24 px 比较视觉大小和重心，48 px 检查曲线衔接。把描边调到 3，确认边缘没有裁切、关键空隙仍然清晰。

## 下次可以这样描述

> 按 Lino Icons 风格新增「查找文件夹」，放入文件阅读分类。参考 `folder` 的外框和 `file-search` 的放大镜，保持 24 × 24 的单色圆头线稿。同步搜索词，并在浅色和深色下与同类图标并排检查。
