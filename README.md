# 个人网站 · Astro

一个以项目展示和技术写作为主的静态个人网站。视觉结合了两个 HTML 原型：A 的内容门户与搜索，以及 B 的项目切换展示。

## 技术栈

- Astro：静态页面与动态路由
- TypeScript：内容 schema 和少量交互脚本
- Markdown：项目与文章内容
- 原生 CSS：主题变量、响应式布局和动效

不依赖客户端 UI 框架、数据库或 CMS。

## AI Skills

这里的 Skills 指给 AI Agent 使用的工作流，不是个人技术标签：

- `/skills/`：AI Skills 索引
- `/skills/narrative-mv/`：音乐叙事与独立审美验收框架
- `/skills/lyric-action-mv/`：从《崂山道士》项目沉淀的逐句动作与证据化制作流程

每个详情页保留完整正文，提供原始 `SKILL.md`、全部 references 和包含正确目录结构的 ZIP 包。下载不会自动安装或修改 Agent 配置。重新打包可运行 `.\scripts\package-ai-skills.ps1`；脚本使用 ZIP 标准正斜杠路径并校验包内条目。

Skills 已加入 `/search-index.json`，可按精确名称或“歌曲身份、逐句动作、审美验收”等用途关键词搜索，并使用 `AI Skill` 类型筛选。

首页采用“版本封面＋可切换展台”：大版本字、主张、规则步骤和少量真实 MV 画面构成视觉封面。点击文档行固定版本；悬停或聚焦仅临时预览，划走或失焦后恢复固定项。展台显示“已固定 / 临时预览”，不自动轮播、不抢占输入焦点。移动端改为紧凑封面，并尊重减少动态效果设置。

- 默认只展示当前版本，`status: archived` 的历史版不出现在当前列表中。
- `featured` 只决定初始展台，不写死 Lyric Action MV；没有 featured 时回退到首个当前 Skill。
- `series + previous` 表达版本链。当前为 Lyric Action MV（Narrative MV v2.0.0），历史为 Narrative MV v1.0.0。
- 关键词、领域和状态组合筛选支持结果计数、空状态、清空和 URL 恢复。历史筛选可切换 v1 展台。
- `stage` 可配置 tagline、steps、cover 和 coverPublic；没有配置时使用 Skill 摘要。`coverPublic: false` 的媒体不进入生产 HTML 或客户端 JSON。
- 详情页先显示 `src/data/skillGuides.ts` 中的五项优化档案，再显示当前完整 Skill 文档。v1 仅显示历史说明与完整原文，并链接回当前版本。
- 证据在详情页内联展开，公开链接始终可见；`public: false` 的项目媒体只在开发预览显示。公开分发边界仍按原项目记录处理。

项目关系集中维护在 `src/data/skillProjects.ts`：

- `used`：制作过程中使用
- `derived`：项目完成后沉淀
- `updated`：项目迭代中修订
- `reused`：后续项目复用

新增项目只需追加关联记录，Skill 详情页和项目案例页会从同一份数据生成关系说明。

## 本地预览《崂山道士》代码动画 MV

这是一个真实视频项目的草稿案例，采用“作品页＋制作复盘”双页结构：

- `/projects/laoshan-code-mv/`：最终成片与六章制作过程
- `/blog/laoshan-code-mv-retrospective/`：完整十章制作复盘

准备本地媒体并启动开发服务器：

```bash
node scripts/prepare-laoshan-media.mjs --source "C:\Users\EDY\Desktop\lsds"
npm run dev
```

媒体脚本只读取指定目录，生成 WebP 图片并复制最终成片与三支关键样片到 `public/media/laoshan/`。**这些精选媒体已随仓库携带，正常克隆和运行不需要原始 lsds 目录，也不需要安装 FFmpeg。**脚本同时写入 `provenance.json` 记录每项素材的来源和处理方式。

只有需要重新生成媒体时，才单独安装 FFmpeg 并提供原项目路径：

```bash
node scripts/prepare-laoshan-media.mjs --source "你的本地 lsds 路径"
```

如果已经存在完整媒体，不带 `--source` 运行脚本只会确认文件齐全，不会重复生成。

**授权边界：**两个内容文件均为 `draft: true`，开发服务器可见，生产构建排除其页面与搜索条目。但 Astro 会原样复制 `public/` 中的媒体，草稿不是访问控制；当前构建产物不能直接部署。确认音乐及公开发行授权、制作正式 Web 视频并选择托管方式后，再调整草稿和媒体策略。

## 本地运行

```bash
npm install
npm run dev
```

其他命令：

```bash
npm run check   # Astro 与 TypeScript 检查
npm run build   # 生成 dist/ 静态文件
npm run preview # 本地预览构建结果
```

## 修改个人资料

全站姓名、简介、邮箱、GitHub、导航和 Skills 集中在：

```text
src/data/site.ts
```

站点名称已确认为 Timeless J。邮箱、GitHub 和部分旧项目/文章仍是占位内容；崂山 MV 是真实项目的本地草稿。`src/data/site.ts` 中的 `isExampleContent` 控制页脚的示例提示。

## 新增博客

在 `src/content/blog/` 新建 `.md` 文件：

```md
---
title: 文章标题
description: 用于列表、搜索和 SEO 的简短摘要
pubDate: 2026-12-25
category: 前端工程 # 前端工程 / 设计交互 / 学习笔记
tags: [Astro, CSS]
draft: false
---

正文使用普通 Markdown。
```

文件名会成为文章 URL。例如 `my-post.md` 对应 `/blog/my-post/`。设置为 `draft: true` 的文章不会进入生产构建。

## 新增项目

在 `src/content/projects/` 新建 `.md` 文件：

```md
---
title: 项目名称
description: 一句话介绍项目价值
year: 2026
category: Web 应用 # Web 应用 / 效率工具 / 创意实验
tags: [Astro, TypeScript]
visual: flow # flow / mark / motion / shelf
featured: true
order: 1
# demo: https://your-real-demo.example
# repository: https://github.com/your-name/repository
# playable: true # 可选：在详情页按需嵌入 demo，必须同时填写 demo
---

在这里撰写项目背景、核心设计和实现思路。
```

- `featured: true` 且排在前三位的项目进入首页切换画布。
- `order` 控制项目排序。
- `visual` 选择内置 SVG 插画；新风格在 `src/components/ProjectVisual.astro` 中添加。`hlq` 是海战棋项目的定制预览，使用真实游戏截图。
- 不填写 `demo` 或 `repository` 时，详情页不会显示空按钮。
- 设置 `playable: true` 且填写 `demo` 后，项目封面会变为按需加载的站内试玩；未启用 JavaScript 或嵌入失败时仍可通过新窗口打开。

### 海战棋项目关联

`src/content/projects/hlq.md` 关联独立仓库 `https://github.com/tuhardy/hlq`，在线试玩来自 `https://tuhardy.github.io/hlq/`。主站不复制游戏逻辑，也不参与游戏部署；只有访客点击“站内试玩”后才创建 iframe。项目封面截图位于 `public/media/hlq/images/`，来源与处理记录见同项目下的 `provenance.json`。

## 页面与搜索

```text
/                  首页
/projects/         项目列表与分类筛选
/projects/<id>/    项目详情
/blog/             博客列表与分类筛选
/blog/<id>/        文章详情
/search/?q=Astro   全站搜索
/search-index.json 构建时自动生成的搜索索引
```

搜索索引与所有列表都读取内容集合，无需手动同步。

## 目录结构

```text
src/
├── components/   # 导航、项目、搜索、Skills 等组件
├── content/      # Markdown 项目和博客
├── data/         # 全站个人资料
├── layouts/      # 页面基础布局
├── pages/        # 路由与搜索索引端点
├── styles/       # 全局设计变量和基础样式
└── utils/        # 内容查询与日期格式化
```

`design-options/` 保留最初两个静态 HTML 方案，仅用于设计对比，不参与 Astro 构建。

## 部署

`npm run build` 输出的 `dist/` 可部署到 Vercel、Cloudflare Pages、Netlify 或其他静态托管平台。确定域名后，可在 `astro.config.mjs` 中补充 `site`，再按需加入 sitemap 与 RSS。
