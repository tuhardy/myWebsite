---
title: 晴海舰队 · 海战棋
description: 一部手机即可轮流游玩的双人海战棋，包含拖拽布船、隐私交接和完整的命中与击沉判定。
year: 2026
category: 创意实验
tags: [TypeScript, 原生 JavaScript, 游戏交互]
visual: hlq
featured: true
order: 0
repository: https://github.com/tuhardy/hlq
demo: https://tuhardy.github.io/hlq/
playable: true
---

## 一部手机，两位船长

晴海舰队是一款运行在浏览器中的本地双人海战棋。两位玩家在同一部设备上依次布置舰队、交接设备并轮流攻击，不需要注册或下载。玩具港湾风格的画面将部署、命中、击沉和胜利结算串成一局完整的对战。

## 玩法与体验

- 支持拖拽部署、位置调整、点选预览、旋转和随机布船。
- P1 与 P2 分别完成布船，通过隐私交接避免看到对方阵型。
- 命中后继续行动，未命中则交换回合，击沉全部敌舰后进入结算。
- 对局结束展示攻击次数、命中数和击沉数，并可以直接再来一局。
- 独立的演示模式使用标注数据，不会进入正常对局流程。

## 实现思路

界面使用 HTML、CSS 和原生 JavaScript，通过 ES Module 加载独立的 TypeScript 规则引擎。引擎不依赖 DOM 或浏览器 API，界面只通过 `GameSession` 和 `viewFor(player)` 获取当前玩家可见的数据，从模型层隔离对方舰队坐标。

规则引擎使用 Node 内置测试运行器进行单元测试。编译产物随项目一起部署，因此在线版本不需要服务端，也不依赖构建平台才能运行。

## 当前边界

当前版本不包含存档、账号或联网对战。主站只负责项目展示和按需嵌入试玩，游戏仍由独立仓库维护，并部署在 GitHub Pages。
