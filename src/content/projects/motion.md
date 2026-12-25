---
title: Motion Lab
description: 探索滚动、物理运动与微交互的一组轻量前端实验，强调反馈而非视觉堆砌。
year: 2025
category: 创意实验
tags: [CSS, JavaScript, 动效设计]
visual: motion
featured: true
order: 3
---

*这是一个用于展示网站内容结构的示例项目。*

## 动效的目标

这组实验不追求让页面处处运动，而是研究三个具体问题：操作是否得到反馈、元素之间的空间关系是否清楚、连续操作是否被打断。

## 统一的动效语言

项目使用少量的时长和 easing 变量，避免每个组件各自定义一套节奏。进入动画从可见状态开始，不让内容依赖动画结束才能阅读。

```css
:root {
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --duration-fast: 160ms;
  --duration-scene: 360ms;
}
```

## 尊重减少动态效果

当系统开启“减少动态效果”时，移除不必要的位移和滚动动画，但保留即时的状态反馈。所有内容默认都可以访问。

## 性能边界

优先动画化 transform 与 opacity，避免持续触发布局。复杂场景只在进入视口后运行，离开后立即停止。
