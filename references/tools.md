# 可选的本地核对工具

路径相对本技能目录。按项目现有测试条件选用，不需要为这两个工具安装浏览器或框架。脚本本身不修改项目或上传文件。

## 量取布局

在已有 Playwright 或 Puppeteer 测试中，等目标页面和数据进入待测状态，再调用 [measure.mjs](../scripts/measure.mjs)。把示例路径和选择器换成实际位置。修改前后使用相同参数。

```js
import { measure } from './scripts/measure.mjs'

await page.evaluate(() => document.fonts.ready.then(() => true))
const metrics = await page.evaluate(measure, {
  root: 'main',
  selectors: ['h1', '.toolbar', '.results', '.results button'],
  limit: 8
})
console.log(metrics)
```

以视口左上角为原点，数值单位为 CSS 像素。`root` 须匹配唯一的可测容器，`selectors` 相对这个容器查询，默认量直接子元素。`limit` 限制每个选择器返回的可见布局框数量。只把自己选定的 CSS 选择器交给它。输出不采集页面文案、表单内容或图片。

- 用相邻元素的 `y` 减去上一个元素的 `bottom` 得到纵向间距。对齐检查可以比较 `x` 或 `right`。先判断是否同列、同层级，再决定是否修正。
- `overflowX` 是元素的内容宽度超出自身可用宽度的量。横向滚动列表可能是有意设计，子项超出容器也可能不体现为自身溢出。对照实际画面和页面级溢出判断。
- 未命中选择器、隐藏项和数量截断都要检查。布局框无法证明可点击、无遮挡或对比度合格，还要看实图并操作。

## 查看前后变化

只有要做同位置对比时才运行 [compare.mjs](../scripts/compare.mjs)，需 Node.js 18 或更高版本和两张同尺寸 PNG。优先使用同一视口截图。整页高度不同就按相同视口重新截取，不拉伸图片凑尺寸。

```sh
node /path/to/frontend-polish/scripts/compare.mjs before.png after.png comparison.html
```

在浏览器中打开生成的离线 HTML，拖动分隔线检查变化。文件会嵌入两张原图，交付前确认截图没有不应共享的信息。已有输出不会被覆盖，换新文件名即可。
