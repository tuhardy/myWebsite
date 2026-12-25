---
title: Mark 写作工作台
description: 为技术写作者设计的 Markdown 编辑与内容管理界面，减少写作时的工具干扰。
year: 2026
category: 效率工具
tags: [Astro, Markdown, 内容集合]
visual: mark
featured: true
order: 2
---

*这是一个用于展示网站内容结构的示例项目。*

## 为什么是内容优先

个人博客最困难的部分通常不是搭建，而是持续写作。Mark 的概念是让文章文件成为唯一数据源，减少在多个后台和页面之间同步内容的成本。

## 内容模型

每篇文章由 frontmatter 和正文组成。标题、摘要、日期、分类与标签受到类型约束，正文仍然使用普通的 Markdown。

```md
---
title: 我的文章标题
description: 一句话说明文章解决了什么问题
pubDate: 2026-12-18
category: 前端工程
tags: [Astro, Markdown]
---
```

## 自动生成页面

列表页、文章详情页和搜索索引都从同一个内容集合生成。新增文章时，只需要新增一个 Markdown 文件，不需要修改路由或页面组件。

## 可维护性

写作格式保持通用，未来即使更换网站框架，正文也不需要跟着迁移。样式和交互只属于展示层。
