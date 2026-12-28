---
version: 1
slug: "src-pages-skills-index-astro"
primary_target: "src/pages/skills/index.astro"
related_targets: ["src/components/SkillStage.astro","src/components/OptimizationGuide.astro"]
---

# AI Skills surface brief

## Scope and mode
Read + Experience：可切换版本封面展台、轻量文档索引，以及先展示优化思考的 Skill 详情页。

## Audience, job, content and constraints
首页用于快速浏览与查找当前 Skill；详情页用于理解 v1→v2 的优化动机、规则差异和证据，再阅读当前完整文档。Lyric Action MV 是 Narrative MV v2.0.0，narrative-mv 是 v1.0.0 历史档案。展台必须由数据驱动，未来 Skill 可复用；不得为某个 Skill 写死独立结构。草稿媒体只在开发预览显示。

## Direction contract

THESIS: 首页以版本封面制造记忆点，详情页以优化思考建立理解；比较服务于解释为什么修改，而不是展示关系复杂度。

OWN-WORLD: 沿用浅灰蓝背景、白色表面和科技蓝。展台采用大版本字、规则线、局部色块与少量真实 MV 画面，约占桌面首屏 35–40%，不是营销 Hero。下方为紧凑文档行。详情页为阅读型优化档案：左侧导读、右侧五项升级，证据内联展开，随后是 v2 完整文档。

STORY: 首屏看到当前版本名称、用途、版本状态和一句主张。悬停、点击或键盘选择其他 Skill 时，展台切换但不丢失输入焦点。筛选改变可见文档，当前展台随首个可见项更新。详情页先解释核心痛点与五项升级，再进入完整文档，最后到达历史版本。

FIRST VIEWPORT: 紧凑导航下是可切换版本封面：大版本号、Skill 名称、主张、规则步骤与当前状态，主行动为查看优化与文档；下方立即出现搜索、领域/状态筛选和首批文档行。手机展台变为紧凑封面，内容不依赖悬停。没有默认自动轮播或整页动画。

FORM: 用户确认“A，版本封面＋可切换展台，开始实现”；seed: none (pinned) — “A，版本封面＋可切换展台，开始实现”。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
