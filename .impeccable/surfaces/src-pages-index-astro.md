---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/ProjectExplorer.astro"]
---

# Homepage surface brief

## Scope and mode
Experience：个人项目展示与技术写作首页，并连接独立的项目、博客和搜索页面。

## Audience, job, content and constraints
访客需要迅速了解站点主人的方向，找到项目或文章。初版使用明确可替换的示例资料；Astro 内容集合驱动项目和文章，原生 CSS 与少量 TypeScript 完成交互，移动端与键盘体验同等重要。

## Direction contract

THESIS: 一个可搜索、可持续更新的个人发布索引；拒绝只有营销口号、项目却无法深入浏览的首页。

OWN-WORLD: 浅灰蓝页面背景、白色低阴影卡片、科技蓝动作色、淡蓝到浅青的首屏；细分隔线、紧凑日期、圆角标签和自绘项目界面插画。暗色主题沿用同一层级关系。

STORY: 访客先理解“项目＋写作”的定位，可立即搜索；随后通过选项卡比较精选项目，再进入最近文章、Skills 和联系区域。项目与文章均有真实本地详情页。

FIRST VIEWPORT: 70px 吸顶导航；居中两行以内的个人标题、简短说明、680px 搜索框和热门关键词；首屏下缘开始露出精选项目标题。项目区采用左侧项目选项卡、右侧大画布和实现信息的组合。搜索是首要动作，项目选项卡支持方向键。

FORM: 用户明确选择的组合方向，A 的内容门户结构为骨架，融合 B 的项目切换画布；seed:d7aea44ee222f058。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
