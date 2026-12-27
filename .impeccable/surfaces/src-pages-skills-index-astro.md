---
version: 1
slug: "src-pages-skills-index-astro"
primary_target: "src/pages/skills/index.astro"
related_targets: ["src/pages/skills/[...slug].astro","src/components/Skills.astro"]
---

# AI Skills surface brief

## Scope and mode
Read：AI 工作流 Skill 索引与完整文档页，并在首页、主导航和全站搜索中提供入口。

## Audience, job, content and constraints
访客需要找到实际用于 MV 项目的 AI Skills，而不是站点主人的个人技术标签。来源为 lsds/skills/narrative-mv 和 lyric-action-mv，保留完整正文与 references 链接；与真实 MV 案例关联，但不能暗示 Skills 会自动运行或已获得安装。

## Direction contract

THESIS: Skills 是可阅读、可检索、可复用的 AI 工作流，不是个人熟练度展示。

OWN-WORLD: 完全沿用现有浅灰蓝背景、白色内容表面、科技蓝动作色和文章排版；以名称、用途、标签和方向箭头区分条目，不添加技术进度条或图标卡片矩阵。

STORY: 首页看到两个实际 AI Skill，点击进入索引或文档；全站搜索能按 narrative-mv、lyric-action-mv 及用途关键词找到它们。文档页说明用途、完整约束、参考文件和对应 MV 项目，并提供原始 SKILL.md。

FIRST VIEWPORT: PageHero 明确标题“AI Skills”和用途说明，下方立即出现 narrative-mv 与 lyric-action-mv 两个真实入口。主行动是打开 Skill 文档，不需要动画。

FORM: 用户明确纠正“skills 是 AI 用的 skills，不是我用的”，并要求能搜索到 MV 使用的 Skill；seed: none (pinned) — “我说的是skills是ai用的skills，不是我用的，而且做这个mv用的skill我怎么在这个网站搜不到”。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
