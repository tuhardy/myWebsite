export interface UpgradeGuideItem {
  id: string;
  title: string;
  pain: string;
  before: string;
  after: string;
  evidence: { title: string; href: string; public?: boolean }[];
}

export interface SkillGuide {
  title: string;
  intro: string;
  painPoints: string[];
  items: UpgradeGuideItem[];
}

export const skillGuides: Record<string, SkillGuide> = {
  'lyric-action-mv': {
    title: '为什么从 v1 升级到 v2',
    intro: '歌曲本身有具体的人物、事件和动作，但通用创作框架不能保证这些内容在 MV 中真正发生。v2 把发现的问题改写成可执行、可验证的规则，让“歌曲内容”与“画面证据”对应起来。',
    painPoints: [
      '抽象画面可以套到很多歌曲，却没有这首歌自己的身份。',
      '人物在动，但歌词里的动作没有发生，接触与结果也难以复查。',
      '字幕、批准片段和审查成本没有被清楚地管理。',
    ],
    items: [
      {
        id: 'identity',
        title: '先证明画面属于这首歌',
        pain: '通用修炼、突破或梦想的画面，换一首歌也可能成立，歌曲内容无法被辨认。',
        before: 'v1 先理解音乐与创作意图，再通过高难度连续样段验证形式，但没有把“歌曲身份识别”设为独立通过条件。',
        after: 'v2 要求先做约 20–30 秒歌曲身份样片，至少出现三个歌曲专属事件，并由独立审查者或用户确认，再扩展全片。',
        evidence: [
          { title: '歌曲身份 tracer 规则', href: '/skills/lyric-action-mv/#1-先做歌曲身份-tracer', public: true },
          { title: '29–59 秒歌曲身份样片（本地预览）', href: '/media/laoshan/video/identity-sample.mp4', public: false },
        ],
      },
      {
        id: 'actions',
        title: '不只让人物动，而让歌词事件发生',
        pain: '只有 nod、flow、sway 时，人物在运动，歌词却没有可见结果；盘、杯、手、麦还可能只是“差不多接触”。',
        before: 'v1 已要求动作可读和接触几何检查，但没有逐句动作契约，也没有把长段停滞列为独立缺陷。',
        after: 'v2 为每句记录动作、接触、结果和镜头，要求 before/contact/after 帧与连续片段；停滞、同构图反复或只有微晃都要给出处理结论。',
        evidence: [
          { title: '逐句动作契约模板', href: '/skills/lyric-action-mv/references/event-contract.md', public: true },
          { title: '酒席接触修正样片（本地预览）', href: '/media/laoshan/video/banquet.mp4', public: false },
        ],
      },
      {
        id: 'time',
        title: '把画面、字幕和时间证据分开',
        pain: '字幕可能随运镜移动或被二次淡出，BPM 也不能替代歌词显示时间。',
        before: 'v1 已要求真实分析和校准，但字幕、音频特征与场景控制仍可能耦合。',
        after: 'v2 分开管理 audioFeatures、captionAnchors、vocalAnchors，字幕独立于世界相机和场景透明度，并为每项数据记录来源、区间语义、容差和验证状态。',
        evidence: [
          { title: 'v2 的证据地图', href: '/skills/lyric-action-mv/#0-建立证据地图', public: true },
          { title: '复盘中的时间轴修正（本地预览）', href: '/blog/laoshan-code-mv-retrospective/#三完整时间轴先锁住时间再安排画面', public: false },
        ],
      },
      {
        id: 'baseline',
        title: '保护已批准内容，只重审受影响部分',
        pain: '后续修改可能覆盖已经批准的动作，旧帧、旧哈希和新结论容易混用。',
        before: 'v1 已要求批准后锁定画面与缓存隔离，但批准主要是一个整体结论。',
        after: 'v2 保存独立视频、源码、时间数据和哈希，记录批准范围；源变化只让对应镜头回到待审，不使无关镜头一起失效。',
        evidence: [
          { title: '分阶段验收清单', href: '/skills/lyric-action-mv/references/review-gates.md', public: true },
          { title: '歌曲身份批准样片（本地预览）', href: '/media/laoshan/video/identity-sample.mp4', public: false },
        ],
      },
      {
        id: 'review-cost',
        title: '控制审查成本，但不隐藏剩余问题',
        pain: '反复冷启动、重复读图和无限修改会消耗上下文与时间，却不一定增加有效信息。',
        before: 'v1 要求反复修改、重渲和复审直到通过，不因耗时或版本数停止。',
        after: 'v2 默认每个闸门使用一个独立审查者，自动修改最多两轮；仍有分歧就停止自动迭代，列出已试方案、剩余问题和需要用户决定的事项。',
        evidence: [
          { title: 'Token 与执行预算说明', href: '/skills/lyric-action-mv/references/token-budget.md', public: true },
        ],
      },
    ],
  },
};
