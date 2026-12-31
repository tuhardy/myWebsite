---
version: 1
slug: "src-components-playabledemo-astro"
primary_target: "src/components/PlayableDemo.astro"
related_targets: ["src/pages/projects/[...slug].astro","src/components/ProjectVisual.astro","src/content/projects/hlq.md"]
---

# HLQ project showcase and playable demo surface brief

## Scope and mode
Experience + Read：在现有 Astro 项目详情结构中展示真实的“晴海舰队 · 海战棋”，让访客先看到真实游戏画面，再按需加载站内试玩，最后阅读玩法、架构和当前边界。游戏代码与部署继续独立维护。

## Audience, job, content and constraints
访客需要快速判断作品是否值得体验，并在不离开案例页的情况下开始游戏；移动端竖屏体验优先。内容仅使用 hlq README 与在线页面已经验证的事实，不声称联网、存档、账号或键盘无障碍能力。游戏资源只在明确点击后加载，始终保留新窗口入口。

## Direction contract
THESIS: 真实游戏是项目的第一证据，先试玩再读实现；拒绝只放源码外链或无关的通用插画。

OWN-WORLD: 沿用主站浅灰蓝背景、白色内容表面、科技蓝动作和细分隔线；海战主题的青绿、暖黄只存在于项目封面与独立游戏画面内。

STORY: 访客先看到真实手机截图组成的项目封面，点击“站内试玩”后原位加载游戏，可随时新窗口打开，随后阅读双人轮流对战、隐私交接、纯 TypeScript 规则引擎和当前功能边界。

FIRST VIEWPORT: 吸顶导航下是居中的项目标题、事实标签与动作按钮；下方宽封面左侧说明游戏身份和核心玩法，右侧展示真实竖屏截图。主按钮定位到试玩区，点击后封面原位切换为有足够纵向空间的游戏，不在首屏自动请求游戏资源。

FORM: 现有项目详情页的就地试玩扩展；seed: none (pinned) — “按推荐方案实现项目展示和站内试玩”，并明确沿用现有网站设计，不重做主站。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
