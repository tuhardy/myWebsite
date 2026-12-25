# 个人网站 · Astro

一个以项目展示和技术写作为主的静态个人网站。视觉结合了两个 HTML 原型：A 的内容门户与搜索，以及 B 的项目切换展示。

## 技术栈

- Astro：静态页面与动态路由
- TypeScript：内容 schema 和少量交互脚本
- Markdown：项目与文章内容
- 原生 CSS：主题变量、响应式布局和动效

不依赖客户端 UI 框架、数据库或 CMS。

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

当前姓名、邮箱、项目和文章都是示例，部署前请替换。`src/data/site.ts` 中的 `isExampleContent` 控制页脚的示例提示。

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
---

在这里撰写项目背景、核心设计和实现思路。
```

- `featured: true` 且排在前三位的项目进入首页切换画布。
- `order` 控制项目排序。
- `visual` 选择内置 SVG 插画；新风格在 `src/components/ProjectVisual.astro` 中添加。
- 不填写 `demo` 或 `repository` 时，详情页不会显示空按钮。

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
