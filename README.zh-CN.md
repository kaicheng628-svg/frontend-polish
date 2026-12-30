# Frontend Polish

[English](README.md) · [技能说明](SKILL.md) · [FinTrack 改稿过程](references/fintrack.md)

这是一个给 Codex 用的前端优化技能。它从现有页面出发，先找出妨碍阅读和操作的细节，再局部调整。沿用项目已有组件和样式，保留品牌、文案、数据及原有功能。

| 改前 | 改后 |
| --- | --- |
| ![初稿中页名和余额都很醒目，概览区有大面积底色](references/before.png) | ![终稿突出余额，收拢相关数字的间距，侧栏各级入口对齐](references/after.png) |

**试着在两张图中找到账户余额。** 终稿收小页名，突出余额，把相关数字放得更近。可以打开[间距标注](references/spacing.png)和[导航标注](references/navigation.png)查看具体调整。两版面板均为演示制作，使用同一组虚构数据，示例中出现的品牌与本项目无关联。

## 安装

首次使用时，将仓库克隆到 Codex 的技能目录。

```sh
git clone https://github.com/kaicheng628-svg/frontend-polish.git "${CODEX_HOME:-$HOME/.codex}/skills/frontend-polish"
```

也可以下载 ZIP，解压后把文件夹命名为 `frontend-polish`，放到同一目录。确认打开文件夹就能看到 `SKILL.md`。在 Codex 中打开已有项目，开启新会话并输入 `$frontend-polish` 即可使用。

## 两种用法

**只做审查**

> $frontend-polish 看一下手机端预约表单，按影响列出选择时间时最容易遇到的三个问题，标出位置、依据和最小改法。不要改文件。

**直接修改指定区域**

> $frontend-polish 只优化现有侧边栏。保留入口、文案和快捷键，对齐子项和计数。用键盘测试展开与收起，再给我看同尺寸的前后截图。

对照时固定视口、缩放、数据和交互状态。复查相关断点、焦点、快速切换和减少动态效果设置。只有截图时，审查结论限于能看见的内容。

## 本地看前后对比

在仓库根目录运行以下命令。需要 Node.js 18 或更高版本，无需安装 npm 依赖。

```sh
node scripts/compare.mjs references/before.png references/after.png comparison.html
```

用浏览器打开 `comparison.html`，拖动分隔线，或让分隔线获得焦点后按方向键。换成自己的图片时，请准备两张尺寸相同的 PNG，输出文件名不能与已有文件重名。生成的 HTML 内嵌两张原图，分享前请先给截图脱敏。

如果已有 Playwright 或 Puppeteer 测试，可以按[工具说明](references/tools.md)调用 [measure.mjs](scripts/measure.mjs) 量取布局。它读取元素位置、尺寸和样式，不采集页面文字或表单内容。

## 许可

项目采用 [MIT 许可证](LICENSE)。示例图中的图标适用 [Lucide 和 Feather 的许可声明](THIRD_PARTY_NOTICES.md)。
