# Lino Icons

Lino Icons 是独立的开源线性图标库。官网、README 和示例使用项目自身的标识与视觉规范。图标题材只用于分类和检索，不能从上级目录名或某一分类推断品牌归属或设计主题。

新增或修改图标时，先读 [图标风格指南](./docs/icon-style.md) 和 [贡献指南](./CONTRIBUTING.md)。用户说“沿用之前的风格”或“按 README 风格画”时，默认遵循这套规范。

- 用 `sun`、`moon`、`monitor` 校准比例和留白，再选同类图标对照。
- 保持 24 × 24 网格、2 单位圆头圆角描边和单色 `currentColor`。品牌色、辅助线、选框和旋转只用于展示。
- 在 `icons/<category>/` 绘制源 SVG，同步 `labels.json`。数量变化时更新中英文 README。构建会生成 `dist/` 和 `site/index.html`，无需手改。
- 图标改动后运行 `npm test` 和 `npm run test:browser`，并在浅色、深色下对照检查 16、24、48 px 的效果。
