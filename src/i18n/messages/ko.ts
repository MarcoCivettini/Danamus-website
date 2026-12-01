import type { Messages } from "./it";

const ko: Messages = {
  meta: {
    title: "Danamus · 탁구 경기에서 플레이만 다시 보세요",
    description:
      "휴대폰으로 경기를 촬영하면 Danamus가 랠리를 찾아 쉬는 시간을 잘라 냅니다. 분석은 사용자의 기기에서 이루어집니다. Mac과 Windows용 무료 베타, iPhone 버전 출시 예정.",
  },
  common: {
    skipToContent: "본문으로 건너뛰기",
    comingSoon: "출시 예정",
    beta: "베타",
    space: " ",
  },
  nav: {
    label: "주 메뉴",
    howItWorks: "사용 방법",
    audience: "추천 대상",
    pricing: "요금",
    download: "다운로드",
    homeTop: "Danamus, 맨 위로",
    home: "Danamus, 홈페이지",
  },
  footer: {
    label: "정보",
    faq: "자주 묻는 질문",
    pricing: "요금",
    privacy: "개인정보",
    terms: "이용약관",
    language: "언어",
  },
  cta: {
    otherVersions: "다른 버전",
    allVersions: "모든 버전",
    mac: "Mac용 다운로드",
    windows: "Windows용 다운로드",
    iphone: "iPhone용 다운로드",
  },
  hero: {
    headline: ["플레이만", "다시", "보세요."],
    nowrapFrom: 1,
    lead: "휴대폰을 삼각대에 세우고 경기를 촬영하세요. Danamus가 랠리를 찾아 쉬는 시간을 잘라 내니, 실제로 플레이한 포인트만 다시 볼 수 있습니다.",
    note: "Mac과 Windows용 무료 베타. iPhone 버전 출시 예정.",
  },
  problem: {
    eyebrow: "왜 Danamus인가",
    title: "20분짜리 영상에 플레이는 5분.",
    figures: [
      { value: "20분", label: "일반적인 경기 영상 길이" },
      { value: "5분", label: "실제로 플레이하는 시간" },
      { value: "약 1시간", label: "직접 편집하는 데 걸리는 시간" },
    ],
    body: "자신의 경기를 다시 보는 것은 내 플레이를 이해하는 가장 빠른 방법입니다. 서브가 어디서 흔들리는지, 언제 테이블에서 너무 멀리 서 있는지 알 수 있죠. 문제는 그 밖의 시간입니다. 랠리는 평균 3~4초에 불과하고, 포인트 사이에는 공 줍기, 휴식, 코트 교체가 있습니다. 녹화본 전체를 다시 보려면 5분을 보기 위해 15분을 기다려야 합니다.",
  },
  timeline: {
    duration: (m: number, s: number) => `${m}분 ${s}초`,
    figure: (match: string, total: string, play: string) =>
      `실제 경기, ${match}: 영상 ${total}, 플레이 ${play}. 나머지는 모두 쉬는 시간입니다.`,
    recording: "전체 녹화",
    playOnly: "플레이만",
    removed: (time: string) => `쉬는 시간 −${time}`,
    rallies: "랠리",
    pauses: "쉬는 시간",
    replay: "다시 보기",
    caption: (match: string) => `실제 경기: ${match}. 일반적인 경기처럼 플레이는 영상의 약 4분의 1입니다.`,
  },
  how: {
    eyebrow: "사용 방법",
    title: "전체 영상에서 플레이만.",
    lead: "Danamus가 거의 모든 것을 알아서 처리합니다. 완벽한 결과를 원한다면 편집기에서 세부 사항을 다듬으면 됩니다.",
    steps: [
      { title: "영상 선택", text: "휴대폰이나 컴퓨터에서 녹화 영상을 엽니다. 파일은 원래 위치에 그대로 있습니다." },
      { title: "테이블 표시", text: "테이블 주위로 모서리를 끌어 놓으면 분석이 그 영역만 보고 나머지 공간은 무시합니다." },
      {
        title: "Danamus가 랠리를 찾습니다",
        text: "모델이 프레임마다 공을 추적해 플레이와 쉬는 시간을 구분합니다. 그동안 다른 프로젝트 작업을 할 수 있습니다.",
        note: "분석은 사용자의 기기에서 이루어지므로 속도는 기기 성능에 따라 달라집니다.",
      },
      { title: "직접 다듬기", text: "각 랠리는 타임라인의 세그먼트입니다. 너무 일찍 잘렸다면 늘리고, 쉬는 시간이라면 제외하세요. 편집기는 탁구 경기를 위해 만들어졌습니다." },
      { title: "내보내기", text: "랠리만 담긴 영상을 사진 앱이나 디스크에 저장해 다시 보거나 친구에게 보낼 수 있습니다." },
    ],
    timesButton: "예상 분석 시간",
    timesTitle: "분석에 걸리는 시간",
    timesNote: "예상 시간이며, 영상의 길이와 해상도에 따라서도 달라집니다.",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "영상 길이의 약 절반" },
    { device: "Mac mini M4", time: "영상 길이의 약 3분의 1" },
    { device: "NVIDIA GTX 1660 Super 탑재 Windows PC", time: "영상 길이의 절반 미만" },
  ],
  audience: {
    eyebrow: "추천 대상",
    title: "휴대폰, 삼각대, 그리고 경기.",
    groups: [
      { title: "크리에이터", text: "편집에 저녁 시간을 쓰지 않고도 랠리로 채운 영상으로 탁구를 SNS에 소개하세요." },
      { title: "훈련하는 사람", text: "자신을 촬영해 포인트만 다시 보고, 다음 훈련 전에 무엇을 바꿔야 할지 파악하세요." },
      { title: "경기를 다시 보고 싶은 사람", text: "친구들과 한 경기의 베스트 포인트를 찾아 그날 저녁 바로 보내 주세요." },
    ],
  },
  privacy: {
    eyebrow: "내 기기에서",
    title: "경기는 온전히 당신의 것.",
    lead: "무료 요금제에서도 분석은 사용자의 휴대폰이나 컴퓨터에서 이루어집니다. 영상은 저희 서버를 거치지 않으며, 공유하기로 결정할 때만 기기 밖으로 나갑니다.",
    figure: "도식: 영상, 분석, 잘라 낸 영상이 모두 사용자의 휴대폰이나 컴퓨터에 남습니다. 서버에는 아무것도 업로드되지 않습니다.",
    device: "내 휴대폰 또는 컴퓨터",
    flow: ["영상", "분석", "잘라 낸 영상"],
    server: "서버",
    noUpload: "업로드 없음",
  },
  platforms: {
    title: "휴대폰에서도, 컴퓨터에서도.",
    lead: "촬영부터 내보내기까지 모두 휴대폰에서 할 수 있습니다. 큰 화면이 좋다면 Danamus는 Mac과 Windows에서도 사용할 수 있습니다.",
  },
  comparison: {
    eyebrow: "비교",
    title: "내 기기에서 분석해야 하는 이유.",
    caption: "Danamus와 온라인 분석 서비스 비교",
    others: "온라인 분석 서비스",
    rows: [
      { label: "분석", danamus: "무제한 무료", others: "영상 분량에 따라 유료" },
      { label: "업로드", danamus: "없음: 영상은 기기에 그대로", others: "영상 전체를 업로드해야 함" },
      { label: "분석 위치", danamus: "내 휴대폰 또는 컴퓨터", others: "서비스 업체의 서버" },
      { label: "대기", danamus: "바로 시작", others: "업로드 후 대기열" },
      { label: "편집기", danamus: "내장, 탁구 전용 설계", others: "범용이거나 없음" },
    ],
  },
  pricingTeaser: {
    eyebrow: "요금",
    title: "내 경기를 다시 보는 데는 무료.",
    lead: "무제한 분석, 편집기, 전체 영상 내보내기까지 모두 무료입니다. 자주 촬영하고 게시하는 분들을 위한 Pro 요금제도 곧 출시됩니다.",
    compare: "요금제 비교",
  },
  faq: {
    eyebrow: "자주 묻는 질문",
    title: "간단히 답해 드립니다.",
    items: (times: string) => [
      {
        q: "Danamus는 얼마인가요?",
        a: "Danamus는 무료이며 분석도 무제한입니다. 원하는 만큼 경기를 분석하고 다듬고 내보낼 수 있습니다. 앞으로 추가 기능이 있는 Pro 요금제가 나오지만 무료 요금제는 그대로 유지됩니다.",
      },
      {
        q: "분석은 얼마나 걸리나요?",
        a: `분석은 사용자의 기기에서 이루어지므로 속도는 기기 성능에 따라 달라집니다. 예상 시간: ${times}.`,
      },
      {
        q: "처음 실행할 때 앱이 열리지 않아요. 어떻게 하나요?",
        a: "Danamus는 베타 버전이며 아직 Apple과 Microsoft의 서명을 받지 않아 시스템이 경고를 표시합니다. Mac에서는 Danamus를 응용 프로그램 폴더로 옮겨 한 번 연 다음, 시스템 설정 → 개인정보 보호 및 보안에서 '그래도 열기'를 선택하세요. Windows에서는 'Windows의 PC 보호' 경고에서 '추가 정보'를 선택한 뒤 '실행'을 선택하세요.",
      },
      {
        q: "Danamus를 iPhone과 Android에서도 쓸 수 있나요?",
        a: "iPhone 버전은 곧 출시됩니다. Android 버전은 iPhone 버전 이후로 계획되어 있습니다. 지금은 어떤 휴대폰으로든 경기를 촬영해 Mac이나 Windows에서 분석할 수 있습니다.",
      },
    ],
  },
  finalCta: {
    title: "다음 경기는 쉬는 시간 없이 다시 보세요.",
    lead: "Mac과 Windows용 Danamus, 무료. iPhone 버전 출시 예정.",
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
  clip: { play: "영상 재생" },
  media: {
    placeholder: "임시 이미지이며 실제 캡처로 교체될 예정입니다.",
    alt: {
      "demo-match": "데모 편집기에 표시된 김금용 대 크리스티나 칼베리 경기 영상.",
      "demo-poster": "랠리 중인 김금용 대 크리스티나 칼베리 경기.",
      "clip-macos-editor": "영상: Mac 편집기에서 첫 번째 랠리가 재생된 뒤 세그먼트 목록에서 세 번째 랠리를 선택합니다.",
      "poster-macos-editor": "Mac용 Danamus: 김금용 대 크리스티나 칼베리 경기의 편집기, 타임라인에 19개의 랠리.",
      "ios-editor": "iPhone용 Danamus: 경기 영상, 타임라인, 세그먼트 1/11이 표시된 편집기.",
      "ios-fullscreen": "iPhone용 Danamus: 경기의 전체 화면 미리보기.",
    },
  },
  pricing: {
    title: "요금 · Danamus",
    description: "Danamus는 무료입니다. 분석, 편집기, 전체 영상 내보내기를 사용할 수 있습니다. Pro 요금제는 출시 예정입니다.",
    eyebrow: "요금",
    heading: "요금제를 선택하세요.",
    lead: "내 경기를 다시 보는 데는 Free 요금제로 충분합니다. Pro는 많이 촬영하고 게시하는 분들을 위한 도구를 더합니다.",
    download: "Danamus 다운로드",
    onDevice: "모든 요금제에서 분석은 사용자의 기기에서 이루어지며, 걸리는 시간은 사용하는 기기에 따라 크게 달라집니다.",
    vat: "가격에는 부가세가 포함되어 있습니다.",
    plans: {
      free: {
        intro: null,
        features: [
          "무제한 분석",
          "랠리 자동 감지",
          "랠리별로 다듬을 수 있는 편집기",
          "모든 랠리를 담은 영상 내보내기",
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
    unsigned: "Danamus는 베타 버전이며 아직 Apple과 Microsoft의 서명을 받지 않아 처음 실행할 때 시스템이 경고를 표시합니다. 다음과 같이 한 번만 열면 됩니다:",
    macSteps: [
      "다운로드한 파일을 열고 Danamus를 응용 프로그램 폴더로 끌어다 놓습니다.",
      "응용 프로그램 폴더에서 Danamus를 엽니다. Mac에서 앱을 확인할 수 없다고 표시되면 '완료'를 선택합니다.",
      "시스템 설정 → 개인정보 보호 및 보안을 열고 맨 아래로 스크롤한 뒤 '그래도 열기'를 선택합니다.",
    ],
    windowsSteps: [
      "다운로드한 파일을 엽니다.",
      "'Windows의 PC 보호'가 나타나면 '추가 정보'를 선택합니다.",
      "'실행'을 선택하고 설치를 진행합니다.",
    ],
    home: "홈으로 돌아가기",
  },
};

export default ko;
