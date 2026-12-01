import type { Messages } from "./it";

const ja: Messages = {
  meta: {
    title: "Danamus · 卓球の試合を、ラリーだけで見返そう",
    description:
      "スマートフォンで試合を撮影すると、Danamus がラリーを見つけて休止時間をカットします。解析はお使いのデバイス上で行われます。Mac と Windows 向けの無料ベータ版を公開中、iPhone 版も近日公開。",
  },
  common: {
    skipToContent: "本文へスキップ",
    comingSoon: "近日公開",
    beta: "ベータ",
    space: "",
  },
  nav: {
    label: "メイン",
    howItWorks: "使い方",
    audience: "こんな人に",
    pricing: "料金",
    download: "ダウンロード",
    homeTop: "Danamus、ページの先頭へ",
    home: "Danamus、トップページ",
  },
  footer: {
    label: "インフォメーション",
    faq: "よくある質問",
    pricing: "料金",
    privacy: "プライバシー",
    terms: "利用規約",
    language: "言語",
  },
  cta: {
    otherVersions: "その他のバージョン",
    allVersions: "すべてのバージョン",
    mac: "Mac 版をダウンロード",
    windows: "Windows 版をダウンロード",
    iphone: "iPhone 版をダウンロード",
  },
  hero: {
    headline: ["見返すのは、", "プレーだけ。"],
    nowrapFrom: 1,
    lead: "スマートフォンを三脚に立てて試合を撮影。Danamus がラリーを見つけて休止時間をカットするので、実際にプレーしたポイントだけを見返せます。",
    note: "Mac と Windows 向けの無料ベータ版。iPhone 版は近日公開。",
  },
  problem: {
    eyebrow: "Danamus を選ぶ理由",
    title: "20分の動画のうち、プレーは5分。",
    figures: [
      { value: "20分", label: "一般的な試合の動画の長さ" },
      { value: "5分", label: "実際にプレーしている時間" },
      { value: "約1時間", label: "手作業で編集するのにかかる時間" },
    ],
    body: "自分のプレーを見返すことは、自分のプレーを理解するいちばんの近道です。サーブのどこがうまくいかないのか、いつ台から離れすぎているのか。問題はそれ以外の時間です。ラリーは平均3〜4秒しか続かず、ポイントの合間にはボール拾いや休憩、チェンジエンドがあります。録画をすべて見返すと、5分のプレーを見るために15分待つことになります。",
  },
  timeline: {
    duration: (m: number, s: number) => `${m}分${s}秒`,
    figure: (match: string, total: string, play: string) =>
      `実際の試合（${match}）：動画は${total}、プレーは${play}。残りはすべて休止時間です。`,
    recording: "録画全体",
    playOnly: "プレーのみ",
    removed: (time: string) => `休止時間 −${time}`,
    rallies: "ラリー",
    pauses: "休止",
    replay: "もう一度見る",
    caption: (match: string) => `実際の試合：${match}。一般的な試合と同じく、プレーは動画の約4分の1です。`,
  },
  how: {
    eyebrow: "使い方",
    title: "動画全体から、プレーだけへ。",
    lead: "Danamus がほとんどを自動でこなします。仕上がりを完璧にしたいときは、エディタで細部を調整できます。",
    steps: [
      { title: "動画を選ぶ", text: "スマートフォンやパソコンから録画を開きます。ファイルは元の場所に置いたままです。" },
      { title: "台を指定する", text: "台の周りに四隅をドラッグすると、解析はその範囲だけを見て、部屋のほかの部分は無視します。" },
      {
        title: "Danamus がラリーを検出",
        text: "モデルがボールを1フレームずつ追跡し、プレーと休止を分けます。その間、ほかのプロジェクトの作業もできます。",
        note: "解析はお使いのデバイス上で行われるため、速度はデバイスの性能によって変わります。",
      },
      { title: "手作業で仕上げる", text: "ラリーはそれぞれタイムライン上のセグメントになります。切れるのが早すぎたら延ばし、休止なら外します。エディタは卓球の試合のために作られています。" },
      { title: "書き出す", text: "ラリーだけの動画を写真アプリやディスクに保存。見返すのにも、友だちに送るのにもすぐ使えます。" },
    ],
    timesButton: "解析時間の目安",
    timesTitle: "解析にかかる時間",
    timesNote: "あくまで目安です。動画の長さや解像度によっても変わります。",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "動画の長さの約半分" },
    { device: "Mac mini M4", time: "動画の長さの約3分の1" },
    { device: "Windows PC（NVIDIA GTX 1660 Super 搭載）", time: "動画の長さの半分未満" },
  ],
  audience: {
    eyebrow: "こんな人に",
    title: "スマホと三脚があれば、試合が撮れる。",
    groups: [
      { title: "クリエイター", text: "ラリーだけの動画で卓球を SNS に。夜を編集作業に費やす必要はありません。" },
      { title: "練習している人", text: "自分を撮影してポイントだけを見返し、次の練習までに何を変えるべきかがわかります。" },
      { title: "試合を振り返りたい人", text: "友だちとの試合のベストポイントを見つけて、その日の夜のうちに送れます。" },
    ],
  },
  privacy: {
    eyebrow: "あなたのデバイス上で",
    title: "試合はあなたのもの。",
    lead: "解析は無料プランでも、お使いのスマートフォンやパソコン上で行われます。動画が当社のサーバーを経由することはなく、共有すると決めたときだけデバイスの外に出ます。",
    figure: "図：動画、解析、カット済みの動画はすべてお使いのスマートフォンやパソコンの中にとどまります。サーバーには何もアップロードされません。",
    device: "あなたのスマホやパソコン",
    flow: ["動画", "解析", "カット済み動画"],
    server: "サーバー",
    noUpload: "アップロードなし",
  },
  platforms: {
    title: "スマホでも、パソコンでも。",
    lead: "撮影から書き出しまで、すべてスマートフォンで完結します。大きな画面が好みなら、Danamus は Mac と Windows でも使えます。",
  },
  comparison: {
    eyebrow: "比較",
    title: "デバイス上で解析する理由。",
    caption: "Danamus とオンライン解析サービスの比較",
    others: "オンライン解析サービス",
    rows: [
      { label: "解析", danamus: "無制限・無料", others: "動画の分数に応じて有料" },
      { label: "アップロード", danamus: "不要：動画はデバイスに残ります", others: "動画全体をアップロードする必要あり" },
      { label: "解析する場所", danamus: "あなたのスマホやパソコン", others: "サービス側のサーバー" },
      { label: "待ち時間", danamus: "すぐに開始", others: "アップロードのあと、順番待ち" },
      { label: "エディタ", danamus: "内蔵、卓球のために設計", others: "汎用的、またはなし" },
    ],
  },
  pricingTeaser: {
    eyebrow: "料金",
    title: "試合を見返すなら、無料。",
    lead: "無制限の解析、エディタ、動画全体の書き出しまで、すべて無料。頻繁に撮影・投稿する人向けに Pro プランも登場予定です。",
    compare: "プランを比較",
  },
  faq: {
    eyebrow: "よくある質問",
    title: "よくある質問に、簡潔にお答えします。",
    items: (times: string) => [
      {
        q: "Danamus の料金は？",
        a: "Danamus は無料で、解析は無制限です。好きなだけ試合を解析、調整、書き出しできます。今後、追加機能のある Pro プランが登場しますが、無料プランはそのまま残ります。",
      },
      {
        q: "解析にはどのくらいかかりますか？",
        a: `解析はお使いのデバイス上で行われるため、速度はデバイスの性能によって変わります。目安：${times}。`,
      },
      {
        q: "初回起動時にアプリが開きません。どうすればいいですか？",
        a: "Danamus はベータ版で、まだ Apple と Microsoft の署名がないため、システムが警告を表示します。Mac では Danamus を「アプリケーション」に移動して一度開き、「システム設定」→「プライバシーとセキュリティ」で「このまま開く」を選んでください。Windows では「Windows によって PC が保護されました」という警告で「詳細情報」を選び、「実行」を選んでください。",
      },
      {
        q: "Danamus は iPhone や Android で使えますか？",
        a: "iPhone 版は近日公開予定です。Android 版は iPhone 版のあとを予定しています。今はどのスマートフォンでも試合を撮影して、Mac か Windows で解析できます。",
      },
    ],
  },
  finalCta: {
    title: "次の試合は、休止なしで見返そう。",
    lead: "Mac と Windows 向けの Danamus、無料。iPhone 版は近日公開。",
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
  clip: { play: "動画を再生" },
  media: {
    placeholder: "仮の画像です（実際のキャプチャに差し替え予定）。",
    alt: {
      "demo-match": "デモ用エディタに表示された、キム・クムヨン対クリスティーナ・カルベリの試合の動画。",
      "demo-poster": "ラリー中のキム・クムヨン対クリスティーナ・カルベリの試合。",
      "clip-macos-editor": "動画：Mac のエディタで最初のラリーが再生され、そのあとセグメント一覧から3つ目が選ばれます。",
      "poster-macos-editor": "Mac 版 Danamus：キム・クムヨン対クリスティーナ・カルベリの試合のエディタ。タイムラインに19本のラリー。",
      "ios-editor": "iPhone 版 Danamus：試合の動画、タイムライン、セグメント 1 / 11 を表示したエディタ。",
      "ios-fullscreen": "iPhone 版 Danamus：試合の全画面プレビュー。",
    },
  },
  pricing: {
    title: "料金 · Danamus",
    description: "Danamus は無料：解析、エディタ、動画全体の書き出しが使えます。Pro プランは近日公開。",
    eyebrow: "料金",
    heading: "プランを選ぶ。",
    lead: "試合を見返すなら Free プランで十分です。Pro は、たくさん撮影・投稿する人のためのツールを追加します。",
    download: "Danamus をダウンロード",
    onDevice: "どのプランでも解析はお使いのデバイス上で行われ、かかる時間は使うデバイスによって大きく変わります。",
    vat: "価格は税込みです。",
    plans: {
      free: {
        intro: null,
        features: [
          "解析は無制限",
          "ラリーの自動検出",
          "ラリーを1本ずつ調整できるエディタ",
          "すべてのラリーを含む動画の書き出し",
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
    unsigned: "Danamus はベータ版で、まだ Apple と Microsoft の署名がないため、初回起動時にシステムが警告を表示します。次の手順で開けます（初回のみ）：",
    macSteps: [
      "ダウンロードしたファイルを開き、Danamus を「アプリケーション」フォルダにドラッグします。",
      "「アプリケーション」フォルダから Danamus を開きます。Mac がアプリを検証できないと表示したら、「完了」を選びます。",
      "「システム設定」→「プライバシーとセキュリティ」を開き、いちばん下までスクロールして「このまま開く」を選びます。",
    ],
    windowsSteps: [
      "ダウンロードしたファイルを開きます。",
      "「Windows によって PC が保護されました」と表示されたら、「詳細情報」を選びます。",
      "「実行」を選び、インストールを進めます。",
    ],
    home: "トップページに戻る",
  },
};

export default ja;
