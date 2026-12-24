import type { Messages } from "./it";

const ja: Messages = {
  meta: {
    "title": "Danamus · 卓球動画の休止時間を無料でカット",
    "description": "Danamus は卓球の試合動画からラリーを見つけ、休止時間を取り除きます。解析は無料で、お使いのデバイス上で実行。アップロード不要。Mac と Windows 対応。"
  },
  common: {
    skipToContent: "本文へスキップ",
    comingSoon: "近日公開",
    beta: "ベータ",
    space: "",
  },
  nav: {
    "label": "メイン",
    "howItWorks": "使い方",
    "features": "できること",
    "faq": "よくある質問",
    "pricing": "料金",
    "homeTop": "Danamus、ページの先頭へ",
    "home": "Danamus、トップページ"
  },
  footer: {
    "label": "インフォメーション",
    "download": "ダウンロード",
    "faq": "よくある質問",
    "pricing": "料金",
    "privacy": "プライバシー",
    "terms": "利用規約",
    "language": "言語",
    "footage": "使用映像（カット・トリミング済み）："
  },
  cta: {
    "short": "ダウンロード",
    "generic": "無料でダウンロード",
    "mac": "Mac 版を無料ダウンロード",
    "windows": "Windows 版を無料ダウンロード",
    "macNote": "Apple シリコン搭載 Mac",
    "other": "その他のプラットフォーム",
    "send": "パソコンにリンクを送る",
    "copied": "リンクをコピーしました"
  },
  hero: {
    title: "プレーだけ。休止なし。",
    lead: "卓球動画を自動でカット。無料で、デバイス上で。",
    try: "タイムラインを動かして試せます。",
  },
  how: {
    "title": "編集いらずの3ステップ。",
    "steps": [
      {
        "title": "動画を選ぶ",
        "text": "スマートフォンで撮った動画を。"
      },
      {
        "title": "ラリーを自動検出",
        "text": "台を指定すれば、あとは解析におまかせ。"
      },
      {
        "title": "仕上げて書き出す",
        "text": "プレーだけの動画ができます。"
      }
    ],
    "shots": "iPhone 版アプリの画面です（近日公開）。",
    "timesButton": "解析時間の目安",
    "timesTitle": "解析にかかる時間",
    "timesNote": "あくまで目安です。動画の長さや解像度によっても変わります。"
  },
  analysisTimes: [
    { device: "iPhone 13", time: "動画の長さの約半分" },
    { device: "Mac mini M4", time: "動画の長さの約3分の1" },
    { device: "Windows PC（NVIDIA GTX 1660 Super 搭載）", time: "動画の長さの半分未満" },
  ],
  features: {
    "title": "名場面を残して、いいところだけ共有。",
    "freeInBeta": "ベータ期間中は無料",
    "favorites": {
      "title": "お気に入りに保存",
      "text": "良いラリーに星を付ければ、1ページにまとまります。",
      "rally": "ラリー",
      "star": "お気に入り、ラリー"
    },
    "vertical": {
      "title": "SNS 向けの縦型動画",
      "text": "9:16 の画面が選手を追いかけ、そのまま投稿できます。",
      "example": "縦型書き出しの例。"
    },
    "more": [
      "ラリーごとに調整",
      "なめらかな切り替え",
      "書き出し中もアプリを使える",
      "ライトとダークのテーマ"
    ]
  },
  free: {
    "title": "無料。動画はあなたの手元に。",
    "points": [
      {
        "title": "解析は無料",
        "text": "ベータ期間中は何試合でも。分単位の購入は不要です。"
      },
      {
        "title": "アップロード不要",
        "text": "動画が当社のサーバーを通ることはありません。"
      },
      {
        "title": "デバイス上で解析",
        "text": "Mac と Windows に対応。iPhone は近日公開。"
      }
    ],
    "plans": "プランを比較"
  },
  comparison: {
    "title": "Danamus かオンラインサービスか",
    "caption": "Danamus とオンライン解析サービスの比較",
    "others": "オンラインサービス",
    "rows": [
      {
        "label": "解析の料金",
        "danamus": "ベータ期間中は無料・無制限",
        "others": "有料（分単位が多い）"
      },
      {
        "label": "あなたの動画",
        "danamus": "デバイスに残る",
        "others": "アップロードが必要"
      },
      {
        "label": "解析する場所",
        "danamus": "スマホやパソコン上",
        "others": "事業者のサーバー"
      },
      {
        "label": "開始まで",
        "danamus": "アップロードなし",
        "others": "アップロードを待つ"
      }
    ]
  },
  faq: {
    title: "よくある質問",
    items: (times: string) => [
      {
        q: "料金はかかりますか？",
        a: "ベータ期間中、解析は無料で無制限です。今後 Pro プランを予定しています。無料プランは残りますが、制限が設けられる場合があります。",
      },
      {
        q: "動画はアップロードされますか？",
        a: "いいえ。解析はデバイス上で行われ、共有しない限り動画は外に出ません。",
      },
      {
        q: "対応デバイスは？",
        a: "Apple シリコン搭載 Mac と Windows です。iPhone は近日公開、Android はその後の予定です。撮影はどのスマートフォンでもかまいません。",
      },
      {
        q: "解析にはどのくらいかかりますか？",
        a: "デバイスによります。目安：{times}。".replace("{times}", times),
      },
      {
        q: "Windows に警告が出たら？",
        a: "Windows 版ベータはまだ署名されていません。「詳細情報」を選び、「実行」を押してください。",
      },
    ],
  },
  finalCta: {
    "title": "次の試合は、休止なしで見返そう。",
    "lead": "Mac と Windows で無料。"
  },
  editorDemo: {
    label: "Danamus エディタのデモ：実際の試合で、検出されたラリーが緑色で表示されています。一時停止やタイムラインのスクロールができます。",
    status: "今日 · 完了",
    play: "再生",
    pause: "一時停止",
    export: "書き出す",
    segment: "セグメント {i} / {n}",
    segmentInText: "セグメント {i} / {n}",
    pauseInText: "休止",
    timeline: "試合のタイムライン",
    position: "{time} / {length}、{where}",
    startHere: "ここから開始",
    endHere: "ここで終了",
  },
  clip: { play: "動画を再生", pause: "動画を一時停止" },
  media: {
    placeholder: "仮の画像です（実際のキャプチャに差し替え予定）。",
    alt: {
      "match": "ラリーの間の休止がない卓球の試合動画。",
      "how": "iPhone の Danamus：動画の選択からラリー検出まで。",
      "how-poster": "iPhone の Danamus：動画の選択からラリー検出まで。",
      "match-poster": "卓球の試合のラリー。",
    },
  },
  pricing: {
    title: "料金 · Danamus",
    description: "ベータ期間中の Danamus は無料：解析、エディタ、動画全体の書き出しが使えます。Pro プランは近日公開。",
    heading: "プランを選ぶ。",
    lead: "試合を見返すなら Free プランで十分です。Pro は、たくさん撮影・投稿する人のためのツールを追加します。",
    download: "Danamus をダウンロード",
    onDevice: "どのプランでも解析はお使いのデバイス上で行われ、かかる時間は使うデバイスによって大きく変わります。",
    vat: "価格は税込みです。",
    plans: {
      free: {
        intro: null,
        features: [
          "解析は無制限（ベータ期間中）",
          "ラリーの自動検出",
          "ラリーを1本ずつ調整できるエディタ",
          "すべてのラリーを含む動画の書き出し",
          "お気に入りと縦型書き出し（ベータ期間中は無料）",
        ],
      },
      pro: {
        intro: "Free のすべての機能に加えて：",
        features: [
          "ラリーごとに個別のクリップとして書き出し",
          "より高精度な Pro 解析",
          "解析キュー：複数の動画を追加すると、Danamus が順番に処理",
          "YouTube への自動アップロード",
        ],
      },
    },
  },
  legal: {
    draft: "下書き：この文書はまだ確定版ではなく、公開前に見直されます。",
    updated: "最終更新日：",
    translationNotice: "この文書は参考のための翻訳です。効力を持つのはイタリア語版です：",
    translationLink: "イタリア語で読む",
    privacyTitle: "プライバシーポリシー · Danamus",
    privacyDescription:
      "Danamus のウェブサイトとアプリにおける個人データの取り扱い：動画の解析はお使いのデバイス上で行われ、サイトは Cookie を使用せず、アプリの利用統計は任意です。",
    privacyHeading: "プライバシーポリシー",
    termsTitle: "利用規約 · Danamus",
    termsDescription: "Danamus のウェブサイトとアプリの利用条件。",
    termsHeading: "利用規約",
  },
  download: {
    title: (name: string) => `${name} 版のダウンロード · Danamus`,
    description: (name: string) => `${name} 版 Danamus のダウンロード。`,
    heading: "ダウンロードを開始しました",
    started: (name: string) => `${name} 版 Danamus をダウンロードしています。ダウンロードが始まらない場合は、`,
    retry: "こちらからダウンロード",
    unsigned: "Danamus はベータ版で、まだ Microsoft の署名がないため、初回起動時に Windows が警告を表示します。次の手順で開けます（初回のみ）：",
    windowsSteps: [
      "ダウンロードしたファイルを開きます。",
      "「Windows によって PC が保護されました」と表示されたら、「詳細情報」を選びます。",
      "「実行」を選び、インストールを進めます。",
    ],
    home: "トップページに戻る",
  },
  downloadAll: {
    "title": "Danamus をダウンロード · Mac と Windows",
    "description": "Mac と Windows 向けの Danamus を無料ダウンロード。iPhone は近日公開。",
    "heading": "Danamus をダウンロード",
    "lead": "お使いのシステムを選んでください。"
  },
};

export default ja;
