import type { Messages } from "./it";

const ko: Messages = {
  meta: {
    "title": "Danamus · 탁구 영상의 쉬는 시간을 무료로 잘라내기",
    "description": "Danamus는 탁구 경기 영상에서 랠리를 찾아 쉬는 시간을 없앱니다. 분석은 무료이며 내 기기에서 실행되고 업로드가 없습니다. Mac과 Windows 지원."
  },
  common: {
    skipToContent: "본문으로 건너뛰기",
    comingSoon: "출시 예정",
    beta: "베타",
    space: " ",
  },
  nav: {
    "label": "주 메뉴",
    "howItWorks": "사용 방법",
    "features": "할 수 있는 것",
    "faq": "자주 묻는 질문",
    "pricing": "요금",
    "homeTop": "Danamus, 맨 위로",
    "home": "Danamus, 홈페이지"
  },
  footer: {
    "label": "정보",
    "download": "다운로드",
    "faq": "자주 묻는 질문",
    "pricing": "요금",
    "privacy": "개인정보",
    "terms": "이용약관",
    "language": "언어",
    "footage": "사용 영상(자르고 편집함):"
  },
  cta: {
    "short": "다운로드",
    "generic": "무료 다운로드",
    "mac": "Mac용 무료 다운로드",
    "windows": "Windows용 무료 다운로드",
    "macNote": "Apple 칩 Mac",
    "other": "다른 플랫폼",
    "send": "컴퓨터로 링크 보내기",
    "copied": "링크를 복사했습니다"
  },
  hero: {
    title: "플레이만. 쉬는 시간 없이.",
    lead: "탁구 영상을 자동으로 편집. 무료로, 내 기기에서.",
    try: "타임라인을 움직여 보세요.",
  },
  how: {
    "title": "편집 없이 세 단계.",
    "steps": [
      {
        "title": "영상 선택",
        "text": "휴대폰으로 촬영한 영상을 고릅니다."
      },
      {
        "title": "랠리 자동 검출",
        "text": "탁구대만 표시하면 나머지는 분석이 합니다."
      },
      {
        "title": "다듬고 내보내기",
        "text": "플레이만 담긴 영상이 완성됩니다."
      }
    ],
    "shots": "iPhone 앱 화면입니다(출시 예정).",
    "timesButton": "예상 분석 시간",
    "timesTitle": "분석에 걸리는 시간",
    "timesNote": "예상 시간이며, 영상의 길이와 해상도에 따라서도 달라집니다."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "영상 길이의 약 절반" },
    { device: "Mac mini M4", time: "영상 길이의 약 3분의 1" },
    { device: "NVIDIA GTX 1660 Super 탑재 Windows PC", time: "영상 길이의 절반 미만" },
  ],
  features: {
    "title": "좋은 득점은 남기고, 멋진 장면만 공유하세요.",
    "freeInBeta": "베타 기간 무료",
    "favorites": {
      "title": "즐겨찾기 저장",
      "text": "멋진 랠리에 별을 달면 한 페이지에 모입니다.",
      "rally": "랠리",
      "star": "즐겨찾기, 랠리"
    },
    "vertical": {
      "title": "SNS용 세로 영상",
      "text": "9:16 화면이 선수를 따라가 바로 올릴 수 있습니다.",
      "example": "세로 내보내기 예시."
    },
    "more": [
      "랠리별 조정",
      "부드러운 전환",
      "내보내는 동안에도 앱 사용",
      "라이트·다크 테마"
    ]
  },
  free: {
    "title": "무료. 영상은 내 곁에.",
    "points": [
      {
        "title": "무료 분석",
        "text": "베타 기간에는 원하는 만큼. 분 단위 구매가 없습니다."
      },
      {
        "title": "업로드 없음",
        "text": "영상은 당사 서버를 거치지 않습니다."
      },
      {
        "title": "내 기기에서",
        "text": "Mac과 Windows 지원. iPhone 출시 예정."
      }
    ],
    "plans": "요금제 비교"
  },
  comparison: {
    "title": "Danamus와 온라인 서비스 비교",
    "caption": "Danamus와 온라인 분석 서비스 비교",
    "others": "온라인 서비스",
    "rows": [
      {
        "label": "분석 비용",
        "danamus": "베타 기간 무료, 제한 없음",
        "others": "유료, 주로 분 단위"
      },
      {
        "label": "내 영상",
        "danamus": "내 기기에 남음",
        "others": "업로드해야 함"
      },
      {
        "label": "분석 위치",
        "danamus": "내 휴대폰 또는 컴퓨터",
        "others": "업체 서버"
      },
      {
        "label": "시작하기 전",
        "danamus": "업로드 없음",
        "others": "업로드를 기다림"
      }
    ]
  },
  faq: {
    title: "자주 묻는 질문",
    items: (times: string) => [
      {
        q: "Danamus는 유료인가요?",
        a: "베타 기간에는 분석이 무료이며 제한이 없습니다. 이후 Pro 요금제가 나올 예정입니다. 무료 요금제는 유지되지만 제한이 생길 수 있습니다.",
      },
      {
        q: "영상이 업로드되나요?",
        a: "아니요. 분석은 내 기기에서 이루어지며, 공유하지 않는 한 영상은 나가지 않습니다.",
      },
      {
        q: "어떤 기기에서 되나요?",
        a: "Apple 칩 Mac과 Windows입니다. iPhone은 곧 출시되며 Android는 그 이후 예정입니다. 촬영은 어떤 휴대폰이든 됩니다.",
      },
      {
        q: "분석은 얼마나 걸리나요?",
        a: "기기에 따라 다릅니다. 대략: {times}.".replace("{times}", times),
      },
      {
        q: "Windows 경고가 뜨면?",
        a: "Windows 베타는 아직 서명되지 않았습니다. \"추가 정보\"를 누른 뒤 \"실행\"을 선택하세요.",
      },
    ],
  },
  finalCta: {
    "title": "다음 경기는 쉬는 시간 없이 보세요.",
    "lead": "Mac과 Windows에서 무료."
  },
  editorDemo: {
    label: "Danamus 편집기 데모: 실제 경기에서 찾은 랠리가 초록색으로 표시됩니다. 일시 정지하거나 타임라인을 스크롤할 수 있습니다.",
    status: "오늘 · 완료",
    play: "재생",
    pause: "일시 정지",
    export: "내보내기",
    segment: "세그먼트 {i}/{n}",
    segmentInText: "세그먼트 {i}/{n}",
    pauseInText: "쉬는 시간",
    timeline: "경기 타임라인",
    position: "{time} / {length}, {where}",
    startHere: "여기서 시작",
    endHere: "여기서 끝",
  },
  clip: { play: "영상 재생", pause: "영상 일시정지" },
  media: {
    placeholder: "임시 이미지이며 실제 캡처로 교체될 예정입니다.",
    alt: {
      "match": "랠리 사이의 쉬는 시간이 없는 탁구 경기 영상.",
      "how": "iPhone의 Danamus: 영상 선택부터 랠리 검출까지.",
      "how-poster": "iPhone의 Danamus: 영상 선택부터 랠리 검출까지.",
      "match-poster": "탁구 경기의 랠리.",
    },
  },
  pricing: {
    title: "요금 · Danamus",
    description: "베타 기간에 Danamus는 무료입니다. 분석, 편집기, 전체 영상 내보내기를 사용할 수 있습니다. Pro 요금제는 출시 예정입니다.",
    heading: "요금제를 선택하세요.",
    lead: "내 경기를 다시 보는 데는 Free 요금제로 충분합니다. Pro는 많이 촬영하고 게시하는 분들을 위한 도구를 더합니다.",
    download: "Danamus 다운로드",
    onDevice: "모든 요금제에서 분석은 사용자의 기기에서 이루어지며, 걸리는 시간은 사용하는 기기에 따라 크게 달라집니다.",
    vat: "가격에는 부가세가 포함되어 있습니다.",
    plans: {
      free: {
        intro: null,
        features: [
          "무제한 분석(베타 기간)",
          "랠리 자동 감지",
          "랠리별로 다듬을 수 있는 편집기",
          "모든 랠리를 담은 영상 내보내기",
          "즐겨찾기와 세로 내보내기(베타 기간 무료)",
        ],
      },
      pro: {
        intro: "Free의 모든 기능에 더해:",
        features: [
          "랠리별 개별 클립 내보내기",
          "더 정밀한 Pro 분석",
          "분석 대기열: 여러 영상을 추가하면 Danamus가 차례로 처리",
          "YouTube 자동 업로드",
        ],
      },
    },
  },
  legal: {
    draft: "초안: 이 문서는 아직 확정되지 않았으며 게시 전에 검토될 예정입니다.",
    updated: "최종 업데이트:",
    translationNotice: "이 문서는 편의를 위해 제공되는 번역본입니다. 효력은 이탈리아어 원문에 있습니다:",
    translationLink: "이탈리아어로 읽기",
    privacyTitle: "개인정보 처리방침 · Danamus",
    privacyDescription:
      "Danamus 웹사이트와 앱의 개인정보 처리 방식: 영상 분석은 사용자의 기기에서 이루어지고, 사이트는 쿠키를 사용하지 않으며, 앱의 사용 통계는 선택 사항입니다.",
    privacyHeading: "개인정보 처리방침",
    termsTitle: "이용약관 · Danamus",
    termsDescription: "Danamus 웹사이트와 앱의 이용 조건.",
    termsHeading: "이용약관",
  },
  download: {
    title: (name: string) => `${name}용 다운로드 · Danamus`,
    description: (name: string) => `${name}용 Danamus 다운로드.`,
    heading: "다운로드가 시작되었습니다",
    started: (name: string) => `${name}용 Danamus를 다운로드하고 있습니다. 다운로드가 시작되지 않으면`,
    retry: "여기에서 다운로드하세요",
    unsigned: "Danamus는 베타 버전이며 아직 Microsoft의 서명을 받지 않아 처음 실행할 때 Windows가 경고를 표시합니다. 다음과 같이 한 번만 열면 됩니다:",
    windowsSteps: [
      "다운로드한 파일을 엽니다.",
      "'Windows의 PC 보호'가 나타나면 '추가 정보'를 선택합니다.",
      "'실행'을 선택하고 설치를 진행합니다.",
    ],
    home: "홈으로 돌아가기",
  },
  downloadAll: {
    "title": "Danamus 다운로드 · Mac, Windows",
    "description": "Mac과 Windows용 Danamus를 무료로 받으세요. iPhone 출시 예정.",
    "heading": "Danamus 다운로드",
    "lead": "사용하는 시스템을 고르세요."
  },
};

export default ko;
