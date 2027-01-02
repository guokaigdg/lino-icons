# Contributing to Lino Icons

## Draw an icon

See the [icon style guide](./docs/icon-style.md) (中文) in the source repository for reference drawings, an SVG template and guidance on using the Lino Icons brand.

1. Start with a copy of a nearby SVG in `icons/<category>`. Use a unique lowercase kebab-case filename. Every filename becomes a public import path.
2. Keep the 24-unit viewBox and root attributes. Design for 2-unit strokes with round terminals and joins. Aim for the inner 20 × 20 area. All centerlines must fit between 1.5 and 22.5 to leave space for the maximum gallery stroke.
3. Use paths, circles, ellipses or rounded rectangles. Expand transforms into coordinates. A filled detail is a circle with `fill="currentColor" stroke="none"`. Avoid nested elements, scripts, styling, external content and IDs.
4. Add Chinese terms and optional English synonyms to `labels.json`. Check the icon next to its siblings at 16, 24 and 48 pixels in both themes. Submit only work you have the right to license under MIT.

## Verify changes

Use Node.js 22 or 24. Run `npm ci`, then `npm test`. This validates sources, compiles the adapters, checks types, server-renders every icon with React and Vue and checks tree shaking. To test in a browser, run the following after building.

```sh
npx playwright-core install chromium
npm run test:browser
```

Alternatively set `CHROME_PATH` to an existing Chrome executable. Open `site/index.html` directly or run `npm run preview` to browse. The gallery is assembled from `docs/` during the build. The build regenerates `dist/` and `site/index.html`. Commit source files only.

Please write English commit subjects. Include light and dark previews when proposing a new drawing.

## Distribution

Run `npm pack` for a local tarball. Test it in a consuming project and review its file list before release. Update package metadata, README paths and change notes for the chosen version. Check the registry name and repository owner before the first public release.

Select **GitHub Actions** as the Pages source in the repository settings. Pushing to `main` starts **Publish gallery** automatically. To publish manually, open **Actions → Publish gallery → Run workflow** and select `main`.

Both paths run the same checks on Node.js 22 and 24, including the browser tests and a dry run of `npm pack`. Once both jobs pass, GitHub Pages deploys the `site/` directory built by the Node.js 24 job. Pull requests and pushes to other branches or tags run checks only. Publishing the npm package remains a separate step.
