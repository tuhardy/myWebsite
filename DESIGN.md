---
name: "Astro Personal Site"
description: "A calm, searchable personal index for projects and technical writing."
colors:
  bg: "#f6f8fb"
  surface: "#ffffff"
  surface-soft: "#f0f4f9"
  text: "#172033"
  muted: "#58677c"
  faint: "#667085"
  line: "#e4eaf2"
  line-strong: "#cbd6e4"
  blue: "#0965d8"
  blue-soft: "#eaf3ff"
  action: "#0965d8"
  action-hover: "#0756ba"
  on-action: "#ffffff"
  header: "rgba(255, 255, 255, 0.9)"
  selection: "#cfe4ff"
  code-bg: "#eef2f7"
  syntax-bg: "#24292e"
  syntax-text: "#e1e4e8"
  dark-bg: "#101722"
  dark-surface: "#182231"
  dark-surface-soft: "#222e3e"
  dark-text: "#edf3fb"
  dark-muted: "#adbbcd"
  dark-faint: "#93a3b8"
  dark-line: "#2d3b4e"
  dark-line-strong: "#46576d"
  dark-blue: "#80b7ff"
  dark-blue-soft: "#1b3554"
  dark-header: "rgba(16, 23, 34, 0.9)"
  dark-selection: "#2a527f"
  dark-code-bg: "#222e3e"
typography:
  display:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(34px, 4.2vw, 54px)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  page-display:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(36px, 5vw, 52px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  article-display:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(32px, 5vw, 48px)"
    fontWeight: 700
    lineHeight: 1.28
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(24px, 3vw, 30px)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.03em"
  project-title:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1.7
    letterSpacing: "-0.02em"
  title:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.7
    letterSpacing: "-0.015em"
  body:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  prose:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.9
  input:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.7
  button:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "14px"
    fontWeight: 650
    lineHeight: 1.7
  nav:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "14px"
    fontWeight: 550
    lineHeight: 1.7
  label:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.7
  label-strong:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "13px"
    fontWeight: 650
    lineHeight: 1.7
  tag:
    fontFamily: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif'
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: '"SFMono-Regular", Consolas, "Liberation Mono", monospace'
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  code: "5px"
  tag: "6px"
  small: "8px"
  control: "10px"
  inner: "12px"
  md: "14px"
  lg: "18px"
  pill: "999px"
spacing:
  gutter-mobile: "14px"
  gutter-desktop: "20px"
  gap-compact: "8px"
  gap-control: "12px"
  gap-group: "24px"
  section-mobile: "54px"
  section-desktop: "72px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 19px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.on-action}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 19px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 19px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.blue}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 19px"
  button-icon:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0px"
    height: "38px"
    width: "38px"
  input-search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.input}"
    rounded: "{rounded.pill}"
    padding: "7px 7px 7px 20px"
    width: "100%"
  card-project:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
  tag:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.blue}"
    typography: "{typography.tag}"
    rounded: "{rounded.tag}"
    padding: "3px 10px"
  filter-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "7px 15px"
  filter-chip-active:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.blue}"
    typography: "{typography.label-strong}"
    rounded: "{rounded.pill}"
    padding: "7px 15px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.nav}"
    padding: "22px 0px"
  nav-link-active:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    typography: "{typography.nav}"
    padding: "22px 0px"
  project-tab:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.inner}"
    padding: "19px 15px"
  project-tab-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.inner}"
    padding: "19px 15px"
  article-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    padding: "22px 20px"
---

# Design System: Astro Personal Site

## Overview

**Creative North Star: "The Quiet Build Index"**

这是一套以可搜索内容为骨架的个人发布系统：浅灰蓝画布承载白色内容表面，科技蓝只负责交互与关键强调，首屏用淡蓝到浅青的局部渐变建立识别度。视觉表达服务于项目比较、文章阅读和持续维护，而不是用重型效果抢夺内容注意力。

界面密度中等偏紧凑。大标题使用明显的负字距，正文保持宽松行高；日期、年份和编号使用等宽字体，标签、分类和筛选器保持小尺度。桌面端通过分栏和大画布展示项目，移动端依次转为横向选项卡、单列表和精简列表行，而不是简单缩小桌面布局。

**Key Characteristics:**
- 浅灰蓝背景、白色卡片和细蓝灰分隔线构成基础层级。
- 科技蓝动作色与独立的深色悬停色贯穿两套主题。
- 首页居中搜索与项目选项卡加大画布是主要识别特征。
- 负字距标题、宽松正文和等宽元数据形成清晰阅读层次。
- 自绘 SVG 项目插画、短促状态动效和完整键盘反馈服务于内容浏览。

## Colors

界面只有一个主强调色：科技蓝。其余界面色都是冷调中性色或该强调色的浅底；项目插画中的绿、紫、橙只存在于局部 SVG 作品内，不构成第二套界面动作色。

### Primary
- **Action Blue** (`colors.action`): 主按钮、品牌标记和主要提交动作；浅色与深色主题都保持这一填充色，并搭配 `colors.on-action`。
- **Deep Action Blue** (`colors.action-hover`): 主按钮悬停色，独立于文字链接的蓝色，在两个主题中都不改为浅蓝。
- **Interactive Blue** (`colors.blue`): 链接、分类、选中筛选器、聚焦边框和图标悬停；深色主题改用 `colors.dark-blue` 以保持文字与图标可读性。
- **Pale Action Wash** (`colors.blue-soft`): 标签、选中状态、联系面板和列表悬停的浅底；深色主题为 `colors.dark-blue-soft`。
- **Selection Blue** (`colors.selection`): 文本选区背景；深色主题为 `colors.dark-selection`。

### Neutral
- **Mist Blue** (`colors.bg`): 全站页面底色；深色主题使用 `colors.dark-bg`。
- **Card White** (`colors.surface`): 卡片、列表容器、页脚、输入框和选中选项卡；深色主题使用 `colors.dark-surface`。
- **Panel Mist** (`colors.surface-soft`): 项目选项卡栏等内嵌分区；深色主题使用 `colors.dark-surface-soft`。
- **Ink Navy / Slate Blue / Cool Grey** (`colors.text`, `colors.muted`, `colors.faint`): 分别承担标题与正文、次要说明、日期与弱提示；对应深色角色为 `colors.dark-text`, `colors.dark-muted`, `colors.dark-faint`。
- **Hairline Blue / Strong Hairline** (`colors.line`, `colors.line-strong`): 常规边界与虚线空状态、滚动条等较强边界；对应深色角色为 `colors.dark-line`, `colors.dark-line-strong`。
- **Frosted White / Frosted Midnight** (`colors.header`, `colors.dark-header`): 吸顶导航的半透明底色，配合背景模糊而不是实心投影。
- **Code Mist / Night Code Surface** (`colors.code-bg`, `colors.dark-code-bg`): 行内代码及未覆盖背景代码块的底色。
- **GitHub Dark Code / Code Frost** (`colors.syntax-bg`, `colors.syntax-text`): Astro 构建产物中 Shiki `github-dark` 代码块的内联背景与前景；它们不随站点主题切换。

首页与列表页页头使用局部淡蓝—白—浅青渐变；首页另叠加低透明径向色团、48px 网格和双圆轨道。暗色主题以深蓝和深青渐变保持同一层级。卡片、按钮和正文区域不使用这些背景渐变。

### Named Rules
**The Action Separation Rule.** 文字交互蓝可以随深色主题变浅，填充按钮的 `action`、`action-hover` 与白色前景保持独立；不要用 `dark-blue` 替换实心按钮背景。

**The Local Atmosphere Rule.** 渐变、网格、轨道和多彩插画只出现在页头或项目作品中；内容表面继续使用语义化的背景、线条和动作色。

## Typography

**Display Font:** PingFang SC / Microsoft YaHei / Noto Sans CJK SC（回退到 system-ui、-apple-system、sans-serif）
**Body Font:** 与 Display 相同的本地中文无衬线栈
**Label/Mono Font:** SFMono-Regular / Consolas / Liberation Mono（回退到 monospace）

**Character:** 标题紧凑、重量明确，正文和文章行高宽松；等宽字体只用于日期、年份、编号与代码。当前没有加载外部 Webfont，标题与正文使用同一字体栈。

### Hierarchy
- **Display**（800，`clamp(34px, 4.2vw, 54px)`，1.2，-0.04em）：首页居中的主标题，第二段文字用交互蓝强调。
- **Page Display**（700，`clamp(36px, 5vw, 52px)`，1.2，-0.04em）：项目、博客和搜索页头；项目详情使用同风格但峰值为 54px。
- **Article Display**（700，`clamp(32px, 5vw, 48px)`，1.28，-0.04em）：博客详情标题，H1 之后依次放置分类/日期、摘要和标签；项目详情采用相同的 H1 后分类/年份顺序。
- **Headline**（700，`clamp(24px, 3vw, 30px)`，1.3，-0.03em）：区块标题；移动端固定为 24px。
- **Project Title / Card Title**（700，23px / 18px）：项目画布信息标题与项目卡标题，分别使用 -0.02em / -0.015em 字距。
- **Body**（400，16px，1.7）：基础界面文本；辅助说明通常为 13–15px，首页简介为 17px、移动端 15px。
- **Prose**（400，16px，1.9）：文章正文，最大宽度 70ch；H2 为 26px/1.4/-0.025em，H3 为 20px。
- **Label / Tag**（13px / 12px）：筛选、状态和弱提示使用 13px；非交互标签为 12px/1.5，没有全大写变换。
- **Meta**（400，12px，等宽，表格数字）：文章日期、项目年份、选项卡编号；分类文字仍用无衬线字体。

### Named Rules
**The Quiet Metadata Rule.** 元数据保持 12–13px，并降低颜色层级；日期与数字使用等宽字体和 `tabular-nums`，不要与标题争夺注意力。

**The Reading Measure Rule.** 长文正文使用 16px/1.9 与 70ch 上限，标题保持负字距；不要为了填满宽容器而拉宽正文行。

## Layout

宽内容容器最大 1180px，阅读容器最大 820px；桌面两侧各保留 20px 最小页边距，在 680px 及以下改为 14px。首页 Hero 内容限宽 850px，搜索区限宽 680px；首页内容顶部间距为 48px、移动端 32px。常规区块上间距为 72px、移动端 54px，页脚与主内容间距为 80px。

吸顶导航最小高度为 70px，在 760px 及以下为 60px。首页写作区按 `minmax(0,1.65fr) minmax(280px,.8fr)` 分栏、间距 24px，860px 以下堆叠。项目卡网格为 3 列、22px 间距，960px 以下 2 列，600px 以下 1 列且间距 16px。项目总览、博客和搜索内容顶部为 40px，600px 以下 28px。

精选项目浏览器桌面采用 310px 选项卡栏加自适应画布，900px 以下缩为 250px；720px 以下改为单列，选项卡转为可横向滚动且每项至少 205px。项目画布比例为 16/8.6，移动端 16/10；项目卡封面为 16/9，项目详情大图为 16/8.4、移动端 16/10。列表页 Hero 最小高度 245px，600px 以下 205px。

文章行桌面为 100px 日期列、弹性正文列和 20px 箭头列，显示分类时加入 110px 分类列；680px 以下日期移到标题上方，隐藏摘要与分类。搜索结果行采用 58px 类型列、弹性正文列和自动动作列，600px 以下改为 48px 类型列并隐藏摘要和动作文字。

### Named Rules
**The Two Containers Rule.** 展示网格使用 1180px 容器，博客与搜索等阅读任务使用 820px 容器；长文内部继续保持 70ch，而不是另造更宽的正文列。

**The Reflow Rule.** 响应式变化优先重排信息：分栏堆叠、选项卡横滚、辅助文字隐藏；不要只按比例缩小桌面组件。

## Elevation & Depth

系统采用细边框、色调分层和低扩散阴影的混合方式。大多数卡片静止时使用低阴影，悬停或项目详情大图使用较高阴影；导航通过半透明背景和 16px 模糊浮于内容上。没有拟物高光或厚重层叠。

### Shadow Vocabulary
- **Surface Low**（`0 8px 24px rgba(31, 55, 88, 0.06)`）：项目卡、文章列表、Skills 和移动菜单的静止阴影；深色主题为 `0 8px 24px rgba(0, 0, 0, 0.18)`。
- **Surface High**（`0 16px 38px rgba(31, 77, 130, 0.11)`）：项目卡悬停、项目详情大图和 Toast；深色主题为 `0 16px 38px rgba(0, 0, 0, 0.26)`。
- **Search Rest**（`0 12px 30px rgba(42,83,128,.1)`）：首页胶囊搜索框。
- **Action Hover**（`0 9px 20px rgba(9, 101, 216, 0.2)`）：主按钮悬停；次按钮悬停明确取消阴影。
- **Brand Mark**（`0 5px 12px rgba(9,101,216,.2)`）：36px 品牌代码标记；移动端标记为 32px。
- **Selected Tab**（`0 5px 14px rgba(34,66,105,.06)`）：当前项目选项卡，仅用于区分选中层。

### Named Rules
**The Low-By-Default Rule.** 内容卡片静止时使用 Surface Low 和 1px `line` 边框；Surface High 只用于悬停、Toast 或项目详情主视觉，不要给每个分区叠加高阴影。

## Shapes

外容器的圆角大于内部控件：精选项目、联系面板和详情大图为 18px；普通卡片与列表容器为 14px；选项卡、画布和代码块为 12px；按钮、图标按钮与 Toast 为 10px。小箭头按钮和移动导航项为 8px，标签为 6px，行内代码为 5px。移动端品牌标记使用 9px。

胶囊形（999px）只用于首页搜索框及其提交按钮、筛选 chips；独立搜索页输入框使用 14px 圆角。项目封面和 Explorer 外框都裁切内容，SVG 插画保留自身局部圆角。Hero 轨道使用正圆和 1px 描边，不进入普通内容卡片。

### Named Rules
**The Nested Radius Rule.** 圆角沿层级递减：18/14px 外容器、12px 内画布、10px 控件、6px 标签；不要把所有元素统一成同一种胶囊形。

## Components

### Buttons
- **Shape:** 10px 圆角，最小高度 42px，内边距 10px 19px；导航联系按钮为 38px 高、8px 17px。
- **Primary:** `action` 背景、`on-action` 前景、14px/650；悬停改为 `action-hover`，上移 1px，并使用 Action Hover 阴影。
- **Secondary:** `surface` 背景、`text` 前景和 1px `line` 边框；悬停边框与文字改为 `blue`，保留 1px 上移但取消阴影。
- **Icon:** 38×38px、10px 圆角和 1px 边框，图标为 19px；悬停变蓝并上移 1px。
- **Focus / Disabled:** 全局键盘焦点为 3px、58% 交互蓝混合色、4px 偏移；禁用按钮使用 0.55 透明度和禁用光标。状态过渡为 0.2s。

### Chips
- **Tag:** 非交互技术标签，浅蓝底、蓝字、6px 圆角、12px/1.5，内边距 3px 10px，标签组间距 7px。
- **Filter:** 36px 最小高度的胶囊按钮，内边距 7px 15px；选中通过 `aria-pressed="true"` 获得浅蓝底、蓝边、蓝字和 650 字重。
- **Behavior:** 普通标签不承担筛选行为；筛选器同时更新结果与 `aria-live` 状态文字，空结果显示 1px 强线虚框的 Empty State。

### Cards / Containers
- **Project Card:** 14px 外圆角、白表面、1px 细线和 Surface Low；正文区域内边距为 19px 20px 20px，560px 以下为 16px。悬停上移 4px、边框混入 25% 蓝色、切换到 Surface High，封面 SVG 在 0.45s 内放大至 1.025。
- **Article List:** 多行文章共享一个 14px 白容器，行之间只用 1px 分隔线；悬停行使用 `blue-soft`，箭头右移 3px。
- **Version Cover:** 22px 外圆角、约 320px 桌面最小高度，左侧主张与规则步骤、右侧版本封面或深色版本水印。大版本字只作装饰，不承担信息含义；点击固定版本，悬停/聚焦临时预览，划走/失焦恢复固定项，并显示“已固定 / 临时预览”。切换保持内容可见，100ms 内完成且 reduced-motion 下立即更新。680px 以下封面置顶并压缩高度。
- **Skill Index:** 紧凑文档行而非大卡片，依次呈现名称/摘要、领域/版本/状态和独立详情链接。预览按钮无 JS 时禁用，增强后支持悬停、聚焦和点击；筛选只改变可见行与展台，不移动输入焦点，空结果隐藏展台。
- **Optimization Guide:** 桌面为 180px 左侧导读与右侧阅读列，包含核心痛点及五项升级，证据用原生 details 内联展开；900px 以下导读折叠且正文保持完整。当前完整文档始终位于优化档案之后。
- **Home Skills Panel:** 14px 白卡片与 24px 内边距，最多两条当前 Skill 行，不混入 archived 历史版或个人技术熟练度分组。
- **Contact:** 18px 圆角、浅蓝底和混入 16% 蓝色的边框，桌面为 32px 36px 内边距；720px 以下堆叠并改为 25px。

### Inputs / Fields
- **Homepage Search:** 最大宽度 680px 的胶囊组合框，左内边距 20px、其余 7px；输入框为 15px，提交按钮为胶囊主按钮。聚焦父框时边框变蓝，并出现 4px、12% 蓝色混合环和 `0 14px 32px rgba(42,83,128,.12)` 阴影。
- **Skill Filters:** 搜索框最小高度 44px，领域与状态使用原生 select，默认只显示当前版本。筛选状态同步到 URL，结果数使用 polite live region；无结果隐藏展台并提供清空，增强控件无 JS 时隐藏。
- **Focus:** 输入自身轮廓被移除，焦点由父级 `:focus-within` 清晰表达；占位符使用 `faint` 且保持不透明。
- **States:** 即时搜索提供加载、结果计数、无结果和索引错误状态；错误状态提供重试按钮，无 JavaScript 时保留导航说明。

### Navigation
- **Desktop:** 70px 吸顶导航，半透明 `header` 背景、16px 背景模糊和底部细线。当前链接为蓝色，并有居中的 16×3px 短下划线。
- **Mobile:** 760px 以下高度 60px，隐藏联系按钮，菜单展开为四等分列；当前项使用浅蓝背景而不再显示下划线。390px 以下再隐藏 GitHub 图标。
- **Keyboard:** 打开菜单后焦点进入第一个链接，Escape 关闭并把焦点还给菜单按钮；跨越 761px 时关闭移动菜单。全局提供跳到主要内容链接。
- **Theme:** 默认浅色，按钮在浅色/深色之间手动切换并写入 `localStorage`；没有自动跟随操作系统主题的实现。主题按钮的可访问名称随当前状态更新。

### Project Explorer
- **Structure:** 18px 圆角白容器，左侧选项卡使用 `surface-soft`，右侧为单一可见大画布和项目信息。选项卡使用 `role="tablist"`，仅当前项进入 Tab 顺序。
- **Selected:** 白底、1px 细线、Selected Tab 阴影，编号与箭头变蓝；未选中项透明，悬停时仅出现 70% 白表面混合色。
- **Motion:** 切换面板以 0.35s、`cubic-bezier(.16,1,.3,1)` 从 0.5 透明度和 6px 位移进入；画布悬停放最大 1.02。
- **Keyboard / Fallback:** 支持四方向键、Home、End 和循环选择；无 JavaScript 时隐藏选项卡并展开全部项目面板。移动端选项卡横滚并使用 proximity scroll snap。

### Project Artwork
- **Style:** 四个本地 SVG 变体以 720×380 viewBox 绘制界面概念图，采用扁平几何、局部圆角和每作品独立配色；SVG 具有角色与项目相关可访问名称。
- **Use:** 同一作品组件复用于首页大画布、项目卡和详情页，裁切比例由容器承担。插画色不替代全站语义动作色。

### Article Body
- **Reading:** 正文为 `muted`、16px/1.9、70ch，标题与重点文字回到 `text`，正文链接使用蓝色下划线。
- **Code:** 行内代码为等宽 0.88em、5px 圆角和 `code-bg`；普通 pre 内边距 20px、12px 圆角并可横向滚动。构建后的 Shiki 块固定使用 `syntax-bg` / `syntax-text`。
- **Quote:** 浅蓝底、1px 细线、10px 圆角，内边距 12px 20px，不使用大尺寸引号装饰。

### Motion & Accessibility
- **State Motion:** 常规颜色、位移和阴影过渡为 0.2s；项目卡为 0.25s，SVG 缩放为 0.45s。箭头反馈移动 3px，按钮上移 1px，卡片上移 4px，Toast 从 12px 下方淡入并在 2.4s 后隐藏。
- **Reduced Motion:** `prefers-reduced-motion: reduce` 下关闭平滑滚动，把所有动画和过渡压至 0.01ms，并将动画迭代设为 1。
- **Global Focus:** 所有可交互元素共享 3px 焦点环与 4px 偏移；搜索框是仅有的父级聚焦组合模式，不能移除焦点而不提供等价替代。
- **Content Structure:** 页面具备跳过链接、语义标题、状态直播区和装饰元素隐藏；移动导航与项目选项卡的焦点行为是组件规范的一部分。

## Do's and Don'ts

### Do:
- **Do** 使用语义颜色变量表达背景、表面、正文、弱文字和边框，并保持 `action` 与文字 `blue` 在深色主题中的分工。
- **Do** 用 1px `line` 边框和 Surface Low 建立静止卡片层级，把 Surface High 留给悬停与项目主视觉。
- **Do** 在展示任务中使用 1180px 容器、阅读任务中使用 820px 容器，并让长文保持 70ch。
- **Do** 为新增交互保留 3px/4px 偏移焦点环、键盘状态、状态直播区和减少动态效果适配。
- **Do** 让项目插画沿用本地 SVG 与项目相关替代文本，并通过容器比例控制裁切。

### Don't:
- **Don't** 用深色主题的浅蓝 `dark-blue` 作为实心主按钮背景，或让主按钮悬停色退化为同一个浅蓝。
- **Don't** 把项目插画中的绿、紫、橙提升为全站分类色或第二套动作色。
- **Don't** 把非交互 Tag 与具有 `aria-pressed` 状态的筛选 Chip 混为同一种行为。
- **Don't** 移除输入或按钮焦点轮廓而不在父级提供同等清晰的 `:focus-within` / `:focus-visible` 状态。
- **Don't** 引入新的持续动画或滚动效果而不保留全局减少动态效果行为。
