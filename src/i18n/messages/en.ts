import type { Messages } from "./it";

const en: Messages = {
  meta: {
    title: "Danamus · Watch only the play of your table tennis matches",
    description:
      "Record the match with your phone, Danamus finds the rallies and cuts the breaks. The analysis runs on your device. Free beta for Mac and Windows, iPhone coming soon.",
  },
  common: {
    skipToContent: "Skip to content",
    comingSoon: "Coming soon",
    beta: "Beta",
    space: " ",
  },
  nav: {
    label: "Main",
    howItWorks: "How it works",
    audience: "Who it's for",
    pricing: "Pricing",
    download: "Download",
    homeTop: "Danamus, back to top",
    home: "Danamus, home page",
  },
  footer: {
    label: "Information",
    faq: "FAQ",
    pricing: "Pricing",
    privacy: "Privacy",
    terms: "Terms",
    language: "Language",
  },
  cta: {
    otherVersions: "Other versions",
    allVersions: "All versions",
    mac: "Download for Mac",
    windows: "Download for Windows",
    iphone: "Download for iPhone",
  },
  hero: {
    headline: ["Watch", "only", "the", "play."],
    nowrapFrom: 2,
    lead: "Put your phone on a tripod and record the match. Danamus finds the rallies and cuts the breaks, so you watch only the points played.",
    note: "Free beta for Mac and Windows. iPhone coming soon.",
  },
  problem: {
    eyebrow: "Why Danamus",
    title: "Twenty minutes of video, five of play.",
    figures: [
      { value: "20 min", label: "the video of a typical match" },
      { value: "5 min", label: "the time actually spent playing" },
      { value: "1 hour", label: "roughly, to cut it by hand" },
    ],
    body: "Watching yourself is the fastest way to understand how you play: where your serve goes wrong, when you stand too far from the table. The problem is everything else. A rally lasts 3 or 4 seconds on average, and between points there are balls to pick up, breaks and changes of ends. Watching the whole recording means waiting fifteen minutes to see five.",
  },
  timeline: {
    duration: (m: number, s: number) => `${m} ${m === 1 ? "minute" : "minutes"} and ${s} seconds`,
    figure: (match: string, total: string, play: string) =>
      `A real match, ${match}: ${total} of video, ${play} of play. The rest is breaks.`,
    recording: "The recording",
    playOnly: "Play only",
    removed: (time: string) => `−${time} of breaks`,
    rallies: "Rallies",
    pauses: "Breaks",
    replay: "Replay",
    caption: (match: string) => `A real match: ${match}. Play is about a quarter of the video, as in a typical match.`,
  },
  how: {
    eyebrow: "How it works",
    title: "From the full video to the play alone.",
    lead: "Danamus does almost everything on its own. If you want a perfect result, you fine-tune the details in the editor.",
    steps: [
      { title: "Choose the video", text: "Open the recording from your phone or computer. The file stays where it is." },
      { title: "Mark the table", text: "Drag the corners around the table, so the analysis looks only there and ignores the rest of the room." },
      {
        title: "Danamus finds the rallies",
        text: "The model follows the ball frame by frame and separates play from breaks. Meanwhile you can work on other projects.",
        note: "The analysis runs on your device: its speed depends on how powerful it is.",
      },
      { title: "Fine-tune by hand", text: "Each rally is a segment on the timeline. Extend it if it was cut too early, discard it if it is a break. The editor is designed for table tennis matches." },
      { title: "Export", text: "Save a video with only the rallies, to your Photos or your disk, ready to watch or to send to your friends." },
    ],
    timesButton: "Indicative analysis times",
    timesTitle: "How long the analysis takes",
    timesNote: "Indicative times: they also depend on the length and resolution of the video.",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "about half the length of the video" },
    { device: "Mac mini M4", time: "about a third of the length of the video" },
    { device: "Windows PC with NVIDIA GTX 1660 Super", time: "less than half the length of the video" },
  ],
  audience: {
    eyebrow: "Who it's for",
    title: "A phone, a tripod, the match.",
    groups: [
      { title: "Creators", text: "Bring table tennis to social media with videos made of rallies, without spending the evening editing." },
      { title: "Players in training", text: "Record yourself, watch only the points and see what to change before your next session." },
      { title: "Anyone who wants to watch again", text: "Find the best points of the match with your friends and send them the same evening." },
    ],
  },
  privacy: {
    eyebrow: "On your device",
    title: "The match stays yours.",
    lead: "The analysis runs on your phone or computer, even on the free plan. The video never goes through our servers and leaves your device only when you decide to share it.",
    figure: "Diagram: the video, the analysis and the cut video stay on your phone or computer. Nothing is uploaded to a server.",
    device: "Your phone or computer",
    flow: ["Video", "Analysis", "Cut video"],
    server: "Server",
    noUpload: "No upload",
  },
  platforms: {
    title: "On your phone or your computer.",
    lead: "You can do everything from your phone, from recording to export. If you prefer a big screen, Danamus also runs on Mac and Windows.",
  },
  comparison: {
    eyebrow: "Comparison",
    title: "Why analyze on your device.",
    caption: "Danamus compared with online analysis services",
    others: "Online analysis services",
    rows: [
      { label: "Analyses", danamus: "Unlimited and free", others: "Paid, by the minute of video" },
      { label: "Upload", danamus: "None: the video stays on your device", others: "You have to upload the whole video" },
      { label: "Where the analysis runs", danamus: "On your phone or computer", others: "On their servers" },
      { label: "Waiting", danamus: "Starts right away", others: "First the upload, then the queue" },
      { label: "Editor", danamus: "Built in, designed for table tennis", others: "Generic or missing" },
    ],
  },
  pricingTeaser: {
    eyebrow: "Pricing",
    title: "Free to watch your matches again.",
    lead: "Unlimited analyses, editor and export of the full video, all free. A Pro plan is coming for people who record and publish often.",
    compare: "Compare plans",
  },
  faq: {
    eyebrow: "FAQ",
    title: "The answers, in short.",
    items: (times: string) => [
      {
        q: "How much does Danamus cost?",
        a: "Danamus is free, with unlimited analyses: you can analyze, fine-tune and export as many matches as you like. A Pro plan with extra features will come later; the free plan stays.",
      },
      {
        q: "How long does the analysis take?",
        a: `The analysis runs on your device, so its speed depends on how powerful it is. Indicative times: ${times}.`,
      },
      {
        q: "The app won't open the first time: what do I do?",
        a: "Danamus is in beta and not yet signed by Apple and Microsoft, so the system shows a warning. On a Mac, drag Danamus to Applications, open it once, then go to System Settings → Privacy & Security and choose \"Open Anyway\". On Windows, on the \"Windows protected your PC\" warning, choose \"More info\" and then \"Run anyway\".",
      },
      {
        q: "Is Danamus available for iPhone and Android?",
        a: "The iPhone version is coming soon. The Android version is planned after iPhone. For now you can record the match with any phone and analyze it on Mac or Windows.",
      },
    ],
  },
  finalCta: {
    title: "Your next match, watch it without the breaks.",
    lead: "Danamus for Mac and Windows, free. iPhone coming soon.",
  },
  editorDemo: {
    label: "Demo of the Danamus editor: a real match with the rallies found highlighted in green. You can pause and scroll the timeline.",
    status: "Today · Ready",
    play: "Play",
    pause: "Pause",
    export: "Export",
    segment: "Segment {i} of {n}",
    segmentInText: "segment {i} of {n}",
    pauseInText: "break",
    timeline: "Match timeline",
    position: "{time} of {length}, {where}",
    startHere: "Start here",
    endHere: "End here",
  },
  clip: { play: "Play the video" },
  media: {
    placeholder: "Placeholder, waiting for the real capture.",
    alt: {
      "demo-match": "Video of the match Kim Kum Yong versus Christina Kallberg, in the demo editor.",
      "demo-poster": "The match Kim Kum Yong versus Christina Kallberg during a rally.",
      "clip-macos-editor": "Video: in the editor on Mac the match plays the first rally, then the third is picked from the list of segments.",
      "poster-macos-editor": "Danamus on Mac: the editor of the match Kim Kum Yong versus Christina Kallberg, with the 19 rallies on the timeline.",
      "ios-editor": "Danamus on iPhone: the editor with the match video, the timeline and segment 1 of 11.",
      "ios-fullscreen": "Danamus on iPhone: the full-screen preview of the match.",
    },
  },
  pricing: {
    title: "Pricing · Danamus",
    description: "Danamus is free: analysis, editor and export of the full video. The Pro plan is coming soon.",
    eyebrow: "Pricing",
    heading: "Choose your plan.",
    lead: "The Free plan is all you need to watch your matches again. Pro adds tools for people who record and publish a lot.",
    download: "Download Danamus",
    onDevice: "On every plan the analysis runs on your device, and how long it takes depends a lot on the device you use.",
    vat: "Prices include VAT.",
    plans: {
      free: {
        intro: null,
        features: [
          "Unlimited analyses",
          "Automatic rally detection",
          "Editor to fine-tune every rally",
          "Export of the video with all the rallies",
        ],
      },
      pro: {
        intro: "Everything in Free, plus:",
        features: [
          "Export of each rally as a separate clip",
          "Pro analysis, more accurate",
          "Analysis queue: add several videos and Danamus processes them one after another",
          "Automatic upload to YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "Draft: this text is not final yet and will be reviewed before publication.",
    updated: "Last updated:",
    translationNotice: "This is a translation provided for convenience. The Italian version is the one that prevails:",
    translationLink: "read it in Italian",
    privacyTitle: "Privacy notice · Danamus",
    privacyDescription:
      "How the Danamus website and app handle personal data: video analysis runs on your device, the site uses no cookies and the app's usage statistics are optional.",
    privacyHeading: "Privacy notice",
    termsTitle: "Terms of service · Danamus",
    termsDescription: "The conditions for using the Danamus website and app.",
    termsHeading: "Terms of service",
  },
  download: {
    title: (name: string) => `Download for ${name} · Danamus`,
    description: (name: string) => `Download Danamus for ${name}.`,
    heading: "Your download has started",
    started: (name: string) => `You are downloading Danamus for ${name}. If the download doesn't start,`,
    retry: "download it here",
    unsigned: "Danamus is in beta and not yet signed by Apple and Microsoft, so the system shows a warning the first time you open it. Here is how to open it, just once:",
    macSteps: [
      "Open the downloaded file and drag Danamus to the Applications folder.",
      "Open Danamus from the Applications folder. If the Mac says it cannot verify the app, choose \"Done\".",
      "Open System Settings → Privacy & Security, scroll to the bottom and choose \"Open Anyway\".",
    ],
    windowsSteps: [
      "Open the downloaded file.",
      "If \"Windows protected your PC\" appears, choose \"More info\".",
      "Choose \"Run anyway\" and follow the installation.",
    ],
    home: "Back to home",
  },
};

export default en;
