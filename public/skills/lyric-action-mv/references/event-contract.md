# 逐句动作契约模板

只在歌词驱动画面时使用。可以保存为 JSON、表格或源码注册表，但字段语义必须一致。

## 单事件模板

```json
{
  "id": "stable-event-id",
  "text": "核准文字",
  "start": 0.0,
  "end": 1.2,
  "timeBasis": "captionAnchor | vocalAnchor | unverified",
  "toleranceSeconds": 0.04,
  "action": "主体如何开始动作",
  "contact": {
    "actorPoint": "手腕／杯沿／道具尖端等",
    "targetPoint": "被接触对象的对应点",
    "requiredOcclusion": "谁在前、谁在后",
    "support": "接触后的支撑或持有关系"
  },
  "result": "可见的结束状态及保持区间",
  "shot": "保证动作与结果可读的镜头",
  "protectedJoins": ["不得破坏的前后接点"],
  "evidence": {
    "clip": "实际连续样片",
    "before": "动作前帧",
    "contact": "接触帧",
    "after": "结果帧"
  },
  "verdict": "UNREVIEWED | NOT_APPROVED | APPROVED"
}
```

## 强制检查

- `end > start`，所有区间采用 `[start,end)`；相邻事件的空白与交叠是有意设计。
- `timeBasis` 反映真实来源。字幕显示区间不能改名为唱句或逐字发声区间。
- `result` 描述画面状态变化，不能只写“更有动感”“增强冲击”。
- 有物件交互时，`contact` 必须有可定位几何；没有交互的抽象事件可写 `contact: null`，但仍需动作和结果。
- 镜头与字幕分层，文字在区间外消失；场景淡变不得无意叠加第二次文字淡变。
- `evidence` 指向实际文件，源码存在不构成视觉通过。
- 每次修改后清空该事件旧 verdict，重新渲染受影响范围并复审。

## 段落完成条件

目标范围内每个事件都有完成的事件契约，且不存在只有 `nod / sway / flow`、没有可见结果的占位事件。所有接触事件都有接触前、接触中、结果后三类帧和一段连续视频。
