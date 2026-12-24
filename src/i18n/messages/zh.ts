import type { Messages } from "./it";

const zh: Messages = {
  meta: {
    "title": "Danamus · 免费剪掉乒乓球视频里的停顿",
    "description": "Danamus 在你的乒乓球比赛视频中找出回合并去掉停顿。分析免费，在你的设备上运行，无需上传。支持 Mac 和 Windows。"
  },
  common: {
    skipToContent: "跳到正文",
    comingSoon: "即将推出",
    beta: "测试版",
    space: "",
  },
  nav: {
    "label": "主导航",
    "howItWorks": "使用方法",
    "features": "能做什么",
    "faq": "常见问题",
    "pricing": "价格",
    "homeTop": "Danamus，回到顶部",
    "home": "Danamus，首页"
  },
  footer: {
    "label": "信息",
    "download": "下载",
    "faq": "常见问题",
    "pricing": "价格",
    "privacy": "隐私",
    "terms": "条款",
    "language": "语言",
    "footage": "视频素材（经剪切和裁剪）："
  },
  cta: {
    "short": "下载",
    "generic": "免费下载",
    "mac": "免费下载 Mac 版",
    "windows": "免费下载 Windows 版",
    "macNote": "Apple 芯片 Mac",
    "other": "其他平台",
    "send": "把链接发到电脑",
    "copied": "链接已复制"
  },
  hero: {
    title: "只看对打，没有停顿。",
    lead: "自动剪辑你的乒乓球视频。免费，在你的设备上。",
    try: "试试看：拖动时间轴。",
  },
  how: {
    "title": "三步完成，不用剪辑。",
    "steps": [
      {
        "title": "选择视频",
        "text": "就是你用手机拍的那段。"
      },
      {
        "title": "自动找出回合",
        "text": "框出球台，其余交给分析。"
      },
      {
        "title": "微调并导出",
        "text": "得到只有对打的视频。"
      }
    ],
    "shots": "以上为 iPhone 版应用界面（即将推出）。",
    "timesButton": "分析时间参考",
    "timesTitle": "分析需要多久",
    "timesNote": "仅供参考：时间还取决于视频的时长和分辨率。"
  },
  analysisTimes: [
    { device: "iPhone 13", time: "约为视频时长的一半" },
    { device: "Mac mini M4", time: "约为视频时长的三分之一" },
    { device: "配备 NVIDIA GTX 1660 Super 的 Windows 电脑", time: "不到视频时长的一半" },
  ],
  features: {
    "title": "留下精彩得分，只分享好看的部分。",
    "freeInBeta": "测试期间免费",
    "favorites": {
      "title": "收藏精彩回合",
      "text": "给好球点亮星标，在一个页面里全部找到。",
      "rally": "回合",
      "star": "收藏回合"
    },
    "vertical": {
      "title": "适合社交平台的竖屏视频",
      "text": "9:16 画面跟随球员，导出即可发布。",
      "example": "竖屏导出示例。"
    },
    "more": [
      "逐个回合调整",
      "平滑过渡",
      "导出时仍可使用应用",
      "浅色和深色主题"
    ]
  },
  free: {
    "title": "免费。视频始终在你手里。",
    "points": [
      {
        "title": "分析免费",
        "text": "测试期间想分析多少场都行，无需购买分钟数。"
      },
      {
        "title": "无需上传",
        "text": "你的视频不会经过我们的服务器。"
      },
      {
        "title": "在你的设备上",
        "text": "支持 Mac 和 Windows。iPhone 即将推出。"
      }
    ],
    "plans": "比较方案"
  },
  comparison: {
    "title": "Danamus 还是在线服务？",
    "caption": "Danamus 与在线分析服务对比",
    "others": "在线服务",
    "rows": [
      {
        "label": "分析费用",
        "danamus": "测试期间免费、不限量",
        "others": "收费，常按分钟计"
      },
      {
        "label": "你的视频",
        "danamus": "留在你的设备上",
        "others": "需要上传"
      },
      {
        "label": "在哪里分析",
        "danamus": "你的手机或电脑",
        "others": "对方的服务器"
      },
      {
        "label": "开始之前",
        "danamus": "无需上传",
        "others": "等待上传"
      }
    ]
  },
  faq: {
    title: "常见问题",
    items: (times: string) => [
      {
        q: "Danamus 收费吗？",
        a: "测试期间分析免费且不限量。以后会推出 Pro 方案：免费方案保留，但可能设有限制。",
      },
      {
        q: "我的视频会上传吗？",
        a: "不会。分析在你的设备上进行，只有你分享时视频才会离开设备。",
      },
      {
        q: "支持哪些设备？",
        a: "Apple 芯片 Mac 和 Windows。iPhone 即将推出，Android 计划在之后。任何手机都可以用来拍摄。",
      },
      {
        q: "分析需要多久？",
        a: "取决于你的设备。大致为：{times}。".replace("{times}", times),
      },
      {
        q: "Windows 弹出警告怎么办？",
        a: "Windows 测试版尚未签名。请选择“更多信息”，然后点“仍要运行”。",
      },
    ],
  },
  finalCta: {
    "title": "下一场比赛，没有停顿地回看。",
    "lead": "Mac 和 Windows 免费使用。"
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
  clip: { play: "播放视频", pause: "暂停视频" },
  media: {
    placeholder: "占位图，等待真实截图。",
    alt: {
      "match": "回合之间没有停顿的乒乓球比赛视频。",
      "how": "iPhone 上的 Danamus：从选择视频到找出回合。",
      "how-poster": "iPhone 上的 Danamus：从选择视频到找出回合。",
      "match-poster": "乒乓球比赛中的一个回合。",
    },
  },
  pricing: {
    title: "价格 · Danamus",
    description: "测试期间 Danamus 免费：分析、编辑器和完整视频导出。Pro 方案即将推出。",
    heading: "选择你的方案。",
    lead: "回看自己的比赛，Free 方案就足够了。Pro 为经常录制和发布视频的用户增加了更多工具。",
    download: "下载 Danamus",
    onDevice: "所有方案的分析都在你的设备上进行，所需时间很大程度上取决于你使用的设备。",
    vat: "价格已含增值税。",
    plans: {
      free: {
        intro: null,
        features: [
          "无限次分析（测试期间）",
          "自动识别回合",
          "可逐个微调回合的编辑器",
          "导出包含所有回合的视频",
          "收藏与竖屏导出（测试期间免费）",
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
    unsigned: "Danamus 处于测试阶段，尚未获得 Microsoft 的签名，因此首次启动时 Windows 会显示警告。按以下步骤打开，只需一次：",
    windowsSteps: [
      "打开下载的文件。",
      "如果出现“Windows 已保护你的电脑”，选择“更多信息”。",
      "选择“仍要运行”，然后按提示完成安装。",
    ],
    home: "返回首页",
  },
  downloadAll: {
    "title": "下载 Danamus · Mac 和 Windows",
    "description": "免费下载 Mac 版和 Windows 版 Danamus。iPhone 即将推出。",
    "heading": "下载 Danamus",
    "lead": "请选择你的系统。"
  },
};

export default zh;
