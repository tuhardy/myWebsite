# Token 预算、材料上限与熔断

本清单控制模型消耗，不降低视频分辨率、连续动作审查或最终技术验收。

## 默认配置

```yaml
reviewMode: targeted
newAgentOnlyFor: independent_verdict_or_independent_creation
shotReviewBatchSize: 8
independentReviewersPerGate: 1
maxAutomaticRevisionRounds: 2
skipUnchangedApprovedHashes: true
technicalChecks: scriptFirst
fullFilmAestheticReview: finalOnly
sessionHandoff: STATE.md
onBudgetExceeded: stop_and_report
onUnresolvedCreativeConflict: askUser
```

这些是流程默认值，可按项目规模调整；调整后记录原因，不能在执行中无说明地取消上限。

## 何时开新代理

可以：

- 歌曲身份或最终审美需要独立 verdict；
- 两个任务真正独立，且并行收益高于上下文交接成本；
- 需要不受制作者结论影响的复审。

留在主流程：

- 查文件、改代码、修导入、抽帧、看日志；
- 单代理 Workflow 没有独立判断价值时；
- 同一实现连续修复，需要保留当前上下文时。

## 一轮 evidence pack

每批审查默认包含：

```text
1 张压缩联系图
3–5 张关键帧：动作前／接触／结果／接点
1 段连续视频
1 份事件 JSON
1 份自动检查摘要，只列失败项与警告
本轮变更的 shotId、sourceHash、approvedVersion
```

局部接触问题提供局部裁切；大源码通过搜索定位后按行范围读取。联系图用于定位，连续视频用于动作 verdict，避免同一证据重复提供。

## 脚本优先

以下检查先由程序完成：

- 完整解码、规格、帧数、时长和非预期黑帧候选；
- 帧差／感知哈希找出长段静止候选；
- 文字区间、SVG／XML 解析和入口 smoke；
- 源与素材哈希、缓存身份、批准版本；
- 音轨互相关与接点帧比较。

帧差只能筛选候选，不能自动判定艺术失败。模型只查看候选区间的连续片段和必要关键帧。

## 差异审查与缓存

- 只审本轮变更 `shotId`、受影响接点和新增事件。
- `sourceHash + approvedVersion` 未变化且已批准的镜头跳过。
- 阶段修改不触发整片审美重审；最终整片仍进行一次完整工程和独立审美验收。
- 任何视觉源变化使对应旧 verdict 失效，但不能让无关镜头的 verdict 一并失效。

## 两轮熔断

每个质量闸门默认最多两轮自动修改。仍未通过时输出：

1. 未通过的具体镜头与证据；
2. 已尝试的修改及结果；
3. 属于技术缺陷还是创作分歧；
4. 可选方案及各自成本；
5. 需要用户决定的问题。

技术缺陷可在明确修复路径下继续；创作分歧交用户选择。不得通过减少检查、隐藏失败或无限自动循环结束任务。

## 阶段会话交接

在身份样段、分段制作、最终验收和长篇总结之间，使用简短 `STATE.md`：

```text
当前目标
最终采用版本与源哈希
用户已批准的 shotId / approvedVersion
本轮修改区间
必须保留的接点
自动检查失败项
剩余问题与下一步
产物路径
```

新阶段只携带状态文件和本轮 evidence pack，不复制完整聊天历史。

## 消耗记录

按阶段记录：

- 去重输出 token；
- 新代理数与各自任务；
- Read 次数、图片读取次数、不同图片数；
- cache-create / cache-read，注明它们不直接等于费用；
- 自动返工轮数与人工决策次数；
- 渲染时间、重渲帧数和最终验收范围。

超限时停止并报告实际数字、原因和可选缩减方式，不承诺未实测的节省比例。
