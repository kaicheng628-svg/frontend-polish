# Frontend Polish

[简体中文](README.zh-CN.md) · [Skill instructions](SKILL.md) · [FinTrack walkthrough](references/fintrack.md)

A Codex skill for improving an existing interface in place. Start with a screen people already use, identify what gets in the way of their next action, then make the smallest change that helps. Keep the product's identity, content and behavior intact.

| Before | After |
| --- | --- |
| ![FinTrack overview with a large page title and a tinted summary](references/before.png) | ![FinTrack overview with a prominent balance and a more compact sidebar](references/after.png) |

**Try finding the balance in each image.** In the second version the page title recedes, the balance stands out, and related figures sit closer together. The [spacing](references/spacing.png) and [navigation](references/navigation.png) diagrams show how those decisions were made. Both screens were built for this demonstration with the same fictional data. Brand names in the example do not imply affiliation.

## Install

For a new installation, clone this repository into your Codex skills directory.

```sh
git clone https://github.com/kaicheng628-svg/frontend-polish.git "${CODEX_HOME:-$HOME/.codex}/skills/frontend-polish"
```

If you downloaded a ZIP, extract it as a single folder named `frontend-polish` in the same directory. The file `frontend-polish/SKILL.md` should be directly inside that folder. Open your existing project in a new Codex session and invoke `$frontend-polish`. The detailed instructions and example notes are written in Chinese. You can prompt in English.

## Try it

**Review without editing**

> $frontend-polish Review the booking form on mobile. Rank the three biggest obstacles to choosing a time. Include evidence and a small fix for each. Leave the files unchanged.

**Make a scoped change**

> $frontend-polish Improve only the sidebar. Keep every destination, label and shortcut. Align nested items and counts, test collapsed and expanded states with the keyboard, and show matching before and after screenshots.

The skill starts from the current page and its existing styles. It checks the same task at the same viewport, zoom, data and interaction state before and after editing. It also checks relevant breakpoints, focus, rapid interactions and reduced motion where applicable. A screenshot alone supports visual feedback only.

## Compare screenshots offline

Run this example from the repository root with Node.js 18 or later. No npm install is required.

```sh
node scripts/compare.mjs references/before.png references/after.png comparison.html
```

Open `comparison.html` in a browser. Drag the divider or focus it and use the arrow keys. The buttons show the original (改前), split view (对比) and result (改后). The command requires two equal-sized PNGs and a new output filename. Both images are embedded in the HTML, so remove private data before sharing.

For layout measurements, use [measure.mjs](scripts/measure.mjs) in an existing Playwright or Puppeteer test. It reads element geometry and computed styles without collecting text or form values. See the [usage example](references/tools.md).

## License

[MIT](LICENSE). Icons in the FinTrack screenshots are covered by the [Lucide and Feather notices](THIRD_PARTY_NOTICES.md).
