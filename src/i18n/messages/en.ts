import type { Messages } from "./it";

const en: Messages = {
  meta: {
    "title": "Danamus · Free table tennis video editor that cuts dead time",
    "description": "Danamus finds the rallies in your table tennis (ping pong) match video and removes the breaks. Free analysis on your device, no upload. For Mac and Windows."
  },
  common: {
    skipToContent: "Skip to content",
    comingSoon: "Coming soon",
    beta: "Beta",
    space: " ",
  },
  nav: {
    "label": "Main",
    "howItWorks": "How it works",
    "features": "What you can do",
    "faq": "FAQ",
    "pricing": "Pricing",
    "homeTop": "Danamus, back to top",
    "home": "Danamus, home page"
  },
  footer: {
    "label": "Information",
    "download": "Download",
    "faq": "FAQ",
    "pricing": "Pricing",
    "privacy": "Privacy",
    "terms": "Terms",
    "language": "Language",
    "footage": "Footage, cut and cropped:"
  },
  cta: {
    "short": "Download",
    "generic": "Download free",
    "mac": "Download free for Mac",
    "windows": "Download free for Windows",
    "macNote": "Mac with Apple silicon",
    "other": "Other platforms",
    "send": "Send the link to my computer",
    "copied": "Link copied"
  },
  hero: {
    title: "All play. No breaks.",
    lead: "Your table tennis, cut automatically. Free, on your device.",
    try: "Try it: drag the timeline.",
  },
  how: {
    "title": "Three steps, no editing skills.",
    "steps": [
      {
        "title": "Choose the video",
        "text": "The one you recorded with your phone."
      },
      {
        "title": "Danamus finds the rallies",
        "text": "Mark the table, the analysis does the rest."
      },
      {
        "title": "Touch up and export",
        "text": "A video with only the play, ready to watch."
      }
    ],
    "shots": "App screens on iPhone, coming soon.",
    "timesButton": "Indicative analysis times",
    "timesTitle": "How long the analysis takes",
    "timesNote": "Indicative times: they also depend on the length and resolution of the video."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "about half the length of the video" },
    { device: "Mac mini M4", time: "about a third of the length of the video" },
    { device: "Windows PC with NVIDIA GTX 1660 Super", time: "less than half the length of the video" },
  ],
  features: {
    "title": "Keep your best points, share the good part.",
    "freeInBeta": "Free during the beta",
    "favorites": {
      "title": "Save favorites",
      "text": "Star the great rallies and find them all on one page.",
      "rally": "Rally",
      "star": "Favorite, rally"
    },
    "vertical": {
      "title": "Vertical videos for social",
      "text": "The 9:16 format follows the players, ready to post.",
      "example": "Example of a vertical export."
    },
    "more": [
      "Adjust every rally",
      "Smooth transitions",
      "Use the app while it exports",
      "Light and dark theme"
    ]
  },
  free: {
    "title": "Free. And your video stays with you.",
    "points": [
      {
        "title": "Free analysis",
        "text": "During the beta, as many matches as you like, no minutes to buy."
      },
      {
        "title": "No upload",
        "text": "Your video never goes through our servers."
      },
      {
        "title": "On your device",
        "text": "On Mac and Windows. iPhone coming soon."
      }
    ],
    "plans": "Compare plans"
  },
  comparison: {
    "title": "Danamus or an online service?",
    "caption": "Danamus compared with online analysis services",
    "others": "Online services",
    "rows": [
      {
        "label": "Cost of analysis",
        "danamus": "Free and unlimited in beta",
        "others": "Paid, often by the minute"
      },
      {
        "label": "Your video",
        "danamus": "Stays on your device",
        "others": "Has to be uploaded"
      },
      {
        "label": "Where it is analyzed",
        "danamus": "On your phone or computer",
        "others": "On their servers"
      },
      {
        "label": "Before it starts",
        "danamus": "No upload",
        "others": "You wait for the upload"
      }
    ]
  },
  faq: {
    title: "Frequently asked questions",
    items: (times: string) => [
      {
        q: "How much does Danamus cost?",
        a: "During the beta, analysis is free and unlimited. A Pro plan will come later: the free plan stays, but it may have limits.",
      },
      {
        q: "Is my video uploaded?",
        a: "No. The analysis runs on your device and the video leaves it only if you share it.",
      },
      {
        q: "Which devices does it run on?",
        a: "Mac with Apple silicon and Windows. iPhone is coming soon, Android is planned after that. You can record with any phone.",
      },
      {
        q: "How long does the analysis take?",
        a: "It depends on your device. Roughly: {times}.".replace("{times}", times),
      },
      {
        q: "Windows shows a warning: what do I do?",
        a: "The Windows beta is not signed yet. Choose \"More info\" and then \"Run anyway\".",
      },
    ],
  },
  finalCta: {
    "title": "Watch your next match without the breaks.",
    "lead": "Free for Mac and Windows."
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
  clip: { play: "Play the video", pause: "Pause the video" },
  media: {
    placeholder: "Placeholder, waiting for the real capture.",
    alt: {
      "match": "Video of a table tennis match with no breaks between rallies.",
      "how": "Danamus on iPhone: from choosing the video to the rallies found.",
      "how-poster": "Danamus on iPhone: from choosing the video to the rallies found.",
      "match-poster": "A rally in a table tennis match.",
    },
  },
  pricing: {
    title: "Pricing · Danamus",
    description: "Danamus is free during the beta: analysis, editor and export of the full video. The Pro plan is coming soon.",
    heading: "Choose your plan.",
    lead: "The Free plan is all you need to watch your matches again. Pro adds tools for people who record and publish a lot.",
    download: "Download Danamus",
    onDevice: "On every plan the analysis runs on your device, and how long it takes depends a lot on the device you use.",
    vat: "Prices include VAT.",
    plans: {
      free: {
        intro: null,
        features: [
          "Unlimited analyses during the beta",
          "Automatic rally detection",
          "Editor to fine-tune every rally",
          "Export of the video with all the rallies",
          "Favorites and vertical export, free during the beta",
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
    unsigned: "Danamus is in beta and not yet signed by Microsoft, so Windows shows a warning the first time you open it. Here is how to open it, just once:",
    windowsSteps: [
      "Open the downloaded file.",
      "If \"Windows protected your PC\" appears, choose \"More info\".",
      "Choose \"Run anyway\" and follow the installation.",
    ],
    home: "Back to home",
  },
  downloadAll: {
    "title": "Download Danamus · Mac and Windows",
    "description": "Download Danamus free for Mac and Windows. iPhone coming soon.",
    "heading": "Download Danamus",
    "lead": "Choose your system."
  },
};

export default en;
