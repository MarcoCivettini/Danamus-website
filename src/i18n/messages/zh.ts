import type { Messages } from "./it";

const zh: Messages = {
  meta: {
    title: "Danamus · 乒乓球比赛，只看精彩对打",
    description:
      "用手机录下比赛，Danamus 自动找出每个回合并剪掉暂停时间。分析在你的设备上完成。Mac 和 Windows 版免费测试中，iPhone 版即将推出。",
  },
  common: {
    skipToContent: "跳到正文",
    comingSoon: "即将推出",
    beta: "测试版",
    space: "",
  },
  nav: {
    label: "主导航",
    howItWorks: "使用方法",
    audience: "适合谁",
    pricing: "价格",
    download: "下载",
    homeTop: "Danamus，回到顶部",
    home: "Danamus，首页",
  },
  footer: {
    label: "信息",
    faq: "常见问题",
    pricing: "价格",
    privacy: "隐私",
    terms: "条款",
    language: "语言",
  },
  cta: {
    otherVersions: "其他版本",
    allVersions: "所有版本",
    mac: "下载 Mac 版",
    windows: "下载 Windows 版",
    iphone: "下载 iPhone 版",
  },
  hero: {
    headline: ["只看", "比赛本身。"],
    nowrapFrom: 1,
    lead: "把手机架在三脚架上录下比赛。Danamus 找出每个回合并剪掉暂停时间，让你只看真正打过的球。",
    note: "Mac 和 Windows 版免费测试中。iPhone 版即将推出。",
  },
  problem: {
    eyebrow: "为什么选择 Danamus",
    title: "二十分钟的视频，只有五分钟在打球。",
    figures: [
      { value: "20 分钟", label: "一场普通比赛的视频时长" },
      { value: "5 分钟", label: "真正在打球的时间" },
      { value: "约 1 小时", label: "手动剪辑所需的时间" },
    ],
    body: "回看自己的比赛，是了解自己打法最快的方式：发球哪里出了问题，什么时候离球台太远。问题在于其余的时间。一个回合平均只有 3 到 4 秒，分与分之间还要捡球、休息、交换场地。完整回看录像，意味着要等十五分钟才能看到五分钟的比赛。",
  },
  timeline: {
    duration: (m: number, s: number) => `${m} 分 ${s} 秒`,
    figure: (match: string, total: string, play: string) =>
      `一场真实的比赛，${match}：视频 ${total}，比赛 ${play}，其余都是暂停时间。`,
    recording: "完整录像",
    playOnly: "只看比赛",
    removed: (time: string) => `暂停时间 −${time}`,
    rallies: "回合",
    pauses: "暂停",
    replay: "重播",
    caption: (match: string) => `一场真实的比赛：${match}。与一般比赛一样，比赛内容约占视频的四分之一。`,
  },
  how: {
    eyebrow: "使用方法",
    title: "从完整视频到纯粹的比赛。",
    lead: "Danamus 几乎能自动完成所有工作。如果想要完美的效果，可以在编辑器里微调细节。",
    steps: [
      { title: "选择视频", text: "在手机或电脑上打开录像。文件仍保留在原来的位置。" },
      { title: "标出球台", text: "拖动四个角框住球台，分析只看这个区域，忽略房间的其他部分。" },
      {
        title: "Danamus 找出回合",
        text: "模型逐帧追踪乒乓球，把比赛和暂停区分开。在此期间你可以处理其他项目。",
        note: "分析在你的设备上进行：速度取决于设备的性能。",
      },
      { title: "手动微调", text: "每个回合都是时间轴上的一个片段。如果剪得太早就把它延长，如果是暂停就把它去掉。编辑器专为乒乓球比赛设计。" },
      { title: "导出", text: "保存一个只包含回合的视频，存到相册或硬盘，随时回看或发给朋友。" },
    ],
    timesButton: "分析时间参考",
    timesTitle: "分析需要多久",
    timesNote: "仅供参考：时间还取决于视频的时长和分辨率。",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "约为视频时长的一半" },
    { device: "Mac mini M4", time: "约为视频时长的三分之一" },
    { device: "配备 NVIDIA GTX 1660 Super 的 Windows 电脑", time: "不到视频时长的一半" },
  ],
  audience: {
    eyebrow: "适合谁",
    title: "一部手机，一个三脚架，一场比赛。",
    groups: [
      { title: "内容创作者", text: "用全是精彩回合的视频把乒乓球带上社交媒体，不必整晚剪辑。" },
      { title: "训练中的球员", text: "录下自己，只看得分回合，在下次训练前弄清楚要改进什么。" },
      { title: "想回看比赛的人", text: "和朋友一起找出比赛中最精彩的球，当晚就发给他们。" },
    ],
  },
  privacy: {
    eyebrow: "在你的设备上",
    title: "比赛只属于你。",
    lead: "即使是免费方案，分析也在你的手机或电脑上进行。视频不会经过我们的服务器，只有在你决定分享时才会离开设备。",
    figure: "示意图：视频、分析和剪辑后的视频都保留在你的手机或电脑上。不会上传任何内容到服务器。",
    device: "你的手机或电脑",
    flow: ["视频", "分析", "剪辑后的视频"],
    server: "服务器",
    noUpload: "无需上传",
  },
  platforms: {
    title: "手机和电脑都能用。",
    lead: "从录制到导出，所有操作都能在手机上完成。如果你更喜欢大屏幕，Danamus 也支持 Mac 和 Windows。",
  },
  comparison: {
    eyebrow: "对比",
    title: "为什么要在自己的设备上分析。",
    caption: "Danamus 与在线分析服务的对比",
    others: "在线分析服务",
    rows: [
      { label: "分析", danamus: "无限次，免费", others: "按视频分钟数收费" },
      { label: "上传", danamus: "无需上传：视频留在设备上", others: "必须上传整个视频" },
      { label: "分析在哪里进行", danamus: "在你的手机或电脑上", others: "在他们的服务器上" },
      { label: "等待", danamus: "立即开始", others: "先上传，再排队" },
      { label: "编辑器", danamus: "内置，专为乒乓球设计", others: "通用或没有" },
    ],
  },
  pricingTeaser: {
    eyebrow: "价格",
    title: "回看自己的比赛，完全免费。",
    lead: "无限次分析、编辑器和完整视频导出，全部免费。为经常录制和发布视频的用户准备的 Pro 方案即将推出。",
    compare: "比较方案",
  },
  faq: {
    eyebrow: "常见问题",
    title: "简要解答。",
    items: (times: string) => [
      {
        q: "Danamus 多少钱？",
        a: "Danamus 免费，分析次数不限：你可以随意分析、微调和导出任意多场比赛。将来会推出带有更多功能的 Pro 方案，免费方案会继续保留。",
      },
      {
        q: "分析需要多久？",
        a: `分析在你的设备上进行，所以速度取决于设备的性能。参考时间：${times}。`,
      },
      {
        q: "第一次启动时应用打不开，怎么办？",
        a: "Danamus 处于测试阶段，尚未获得 Apple 和 Microsoft 的签名，因此系统会显示警告。在 Mac 上，把 Danamus 拖到“应用程序”，打开一次，然后前往“系统设置”→“隐私与安全性”，选择“仍要打开”。在 Windows 上，遇到“Windows 已保护你的电脑”警告时，选择“更多信息”，然后选择“仍要运行”。",
      },
      {
        q: "Danamus 支持 iPhone 和 Android 吗？",
        a: "iPhone 版即将推出，Android 版计划在 iPhone 版之后推出。目前你可以用任何手机录制比赛，然后在 Mac 或 Windows 上分析。",
      },
    ],
  },
  finalCta: {
    title: "下一场比赛，不看暂停只看球。",
    lead: "Danamus 支持 Mac 和 Windows，免费。iPhone 版即将推出。",
  },
  editorDemo: {
    label: "Danamus 编辑器演示：一场真实的比赛，找到的回合以绿色标出。你可以暂停并拖动时间轴。",
    status: "今天 · 已完成",
    play: "播放",
    pause: "暂停",
    export: "导出",
    segment: "第 {i} 段，共 {n} 段",
    segmentInText: "第 {i} 段，共 {n} 段",
    pauseInText: "暂停",
    timeline: "比赛时间轴",
    position: "{time} / {length}，{where}",
    startHere: "从这里开始",
    endHere: "到这里结束",
  },
  clip: { play: "播放视频" },
  media: {
    placeholder: "占位图，等待真实截图。",
    alt: {
      "demo-match": "演示编辑器中金琴英对克里斯蒂娜·卡尔贝里的比赛视频。",
      "demo-poster": "金琴英对克里斯蒂娜·卡尔贝里的比赛，正在进行一个回合。",
      "clip-macos-editor": "视频：在 Mac 编辑器中，比赛播放到第一个回合，然后从片段列表中选择第三个回合。",
      "poster-macos-editor": "Mac 版 Danamus：金琴英对克里斯蒂娜·卡尔贝里比赛的编辑器，时间轴上有 19 个回合。",
      "ios-editor": "iPhone 版 Danamus：编辑器显示比赛视频、时间轴和第 1 段（共 11 段）。",
      "ios-fullscreen": "iPhone 版 Danamus：比赛的全屏预览。",
    },
  },
  pricing: {
    title: "价格 · Danamus",
    description: "Danamus 免费：分析、编辑器和完整视频导出。Pro 方案即将推出。",
    eyebrow: "价格",
    heading: "选择你的方案。",
    lead: "回看自己的比赛，Free 方案就足够了。Pro 为经常录制和发布视频的用户增加了更多工具。",
    download: "下载 Danamus",
    onDevice: "所有方案的分析都在你的设备上进行，所需时间很大程度上取决于你使用的设备。",
    vat: "价格已含增值税。",
    plans: {
      free: {
        intro: null,
        features: [
          "无限次分析",
          "自动识别回合",
          "可逐个微调回合的编辑器",
          "导出包含所有回合的视频",
        ],
      },
      pro: {
        intro: "包含 Free 的全部功能，另外还有：",
        features: [
          "把每个回合导出为单独的片段",
          "更精确的 Pro 分析",
          "分析队列：添加多个视频，Danamus 会依次处理",
          "自动上传到 YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "草稿：本文尚未定稿，发布前会再次审阅。",
    updated: "最后更新：",
    translationNotice: "本文为方便阅读而提供的译文，以意大利语版本为准：",
    translationLink: "阅读意大利语原文",
    privacyTitle: "隐私声明 · Danamus",
    privacyDescription:
      "Danamus 网站和应用如何处理个人数据：视频分析在你的设备上进行，网站不使用 Cookie，应用的使用统计是可选的。",
    privacyHeading: "隐私声明",
    termsTitle: "服务条款 · Danamus",
    termsDescription: "使用 Danamus 网站和应用的条件。",
    termsHeading: "服务条款",
  },
  download: {
    title: (name: string) => `下载 ${name} 版 · Danamus`,
    description: (name: string) => `下载 ${name} 版 Danamus。`,
    heading: "下载已开始",
    started: (name: string) => `正在下载 ${name} 版 Danamus。如果下载没有开始，`,
    retry: "请点此下载",
    unsigned: "Danamus 处于测试阶段，尚未获得 Apple 和 Microsoft 的签名，因此首次启动时系统会显示警告。按以下步骤打开，只需一次：",
    macSteps: [
      "打开下载的文件，把 Danamus 拖到“应用程序”文件夹。",
      "从“应用程序”文件夹打开 Danamus。如果 Mac 提示无法验证该应用，选择“完成”。",
      "打开“系统设置”→“隐私与安全性”，滚动到底部，选择“仍要打开”。",
    ],
    windowsSteps: [
      "打开下载的文件。",
      "如果出现“Windows 已保护你的电脑”，选择“更多信息”。",
      "选择“仍要运行”，然后按提示完成安装。",
    ],
    home: "返回首页",
  },
};

export default zh;
