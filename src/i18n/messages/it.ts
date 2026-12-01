/**
 * Italian catalog: the source language of the site (spec: site-localization).
 * Every other catalog is typed `Messages`, so a missing text fails the build.
 */
const it = {
  meta: {
    title: "Danamus · Rivedi solo il gioco delle tue partite di ping pong",
    description:
      "Registri la partita con il telefono, Danamus trova gli scambi e taglia le pause. L'analisi avviene sul tuo dispositivo. Beta gratuita per Mac e Windows, iPhone in arrivo.",
  },
  common: {
    skipToContent: "Vai al contenuto",
    comingSoon: "In arrivo",
    beta: "Beta",
    /** Space between words (none in Chinese and Japanese). */
    space: " ",
  },
  nav: {
    label: "Principale",
    howItWorks: "Come funziona",
    audience: "Per chi è",
    pricing: "Prezzi",
    download: "Scarica",
    homeTop: "Danamus, torna all'inizio",
    home: "Danamus, pagina principale",
  },
  footer: {
    label: "Informazioni",
    faq: "Domande frequenti",
    pricing: "Prezzi",
    privacy: "Privacy",
    terms: "Termini",
    language: "Lingua",
  },
  cta: {
    otherVersions: "Altre versioni",
    allVersions: "Tutte le versioni",
    mac: "Scarica per Mac",
    windows: "Scarica per Windows",
    iphone: "Scarica per iPhone",
  },
  hero: {
    /** Words of the headline; from `nowrapFrom` on they stay on one line. */
    headline: ["Rivedi", "solo", "il", "gioco."],
    nowrapFrom: 2,
    lead: "Metti il telefono sul cavalletto e registra la partita. Danamus trova gli scambi e taglia le pause, così rivedi solo i punti giocati.",
    note: "Beta gratuita per Mac e Windows. iPhone in arrivo.",
  },
  problem: {
    eyebrow: "Perché Danamus",
    title: "Venti minuti di video, cinque di gioco.",
    figures: [
      { value: "20 min", label: "il video di una partita tipica" },
      { value: "5 min", label: "il tempo in cui si gioca davvero" },
      { value: "1 ora", label: "circa, per tagliarlo a mano" },
    ],
    body: "Riguardarti è il modo più rapido per capire come giochi: dove sbagli il servizio, quando resti troppo lontano dal tavolo. Il problema è tutto il resto. Uno scambio dura in media 3 o 4 secondi, e tra un punto e l'altro ci sono palline da raccogliere, pause e cambi di campo. Riguardare la registrazione intera vuol dire aspettare quindici minuti per vederne cinque.",
  },
  timeline: {
    duration: (m: number, s: number) => `${m} ${m === 1 ? "minuto" : "minuti"} e ${s} secondi`,
    figure: (match: string, total: string, play: string) =>
      `Una partita vera, ${match}: ${total} di video, ${play} di gioco. Il resto sono pause.`,
    recording: "La registrazione",
    playOnly: "Solo il gioco",
    removed: (time: string) => `−${time} di pause`,
    rallies: "Scambi",
    pauses: "Pause",
    replay: "Rivedi",
    caption: (match: string) => `Una partita vera: ${match}. Il gioco è circa un quarto del video, come in una partita tipica.`,
  },
  how: {
    eyebrow: "Come funziona",
    title: "Dal video intero al solo gioco.",
    lead: "Danamus fa quasi tutto da solo. Se vuoi un risultato perfetto, ritocchi i dettagli nell'editor.",
    steps: [
      { title: "Scegli il video", text: "Apri la registrazione dal telefono o dal computer. Il file resta dove si trova." },
      { title: "Segna il tavolo", text: "Trascini gli angoli attorno al tavolo, così l'analisi guarda solo lì e ignora il resto della stanza." },
      {
        title: "Danamus trova gli scambi",
        text: "Il modello segue la pallina fotogramma per fotogramma e separa il gioco dalle pause. Intanto puoi lavorare su altri progetti.",
        note: "L'analisi avviene sul tuo dispositivo: la velocità dipende dalla sua potenza.",
      },
      { title: "Rifinisci a mano", text: "Ogni scambio è un segmento sulla timeline. Lo allunghi se è stato tagliato presto, lo scarti se è una pausa. L'editor è pensato per le partite di ping pong." },
      { title: "Esporta", text: "Salvi un video con solo gli scambi, nel Rullino o sul disco, pronto da rivedere o da mandare agli amici." },
    ],
    timesButton: "Tempi di analisi indicativi",
    timesTitle: "Quanto dura l'analisi",
    timesNote: "Tempi indicativi: dipendono anche dalla durata e dalla risoluzione del video.",
  },
  /** Indicative analysis times (landing-page), as a share of the video length. */
  analysisTimes: [
    { device: "iPhone 13", time: "circa metà della durata del video" },
    { device: "Mac mini M4", time: "circa un terzo della durata del video" },
    { device: "PC Windows con NVIDIA GTX 1660 Super", time: "meno della metà della durata del video" },
  ],
  audience: {
    eyebrow: "Per chi è",
    title: "Un telefono, un cavalletto, la partita.",
    groups: [
      { title: "Creator", text: "Porti il ping pong sui social con video fatti di scambi, senza passare la serata a montare." },
      { title: "Chi si allena", text: "Ti registri, rivedi solo i punti e capisci cosa cambiare prima del prossimo allenamento." },
      { title: "Chi vuole rivedersi", text: "Ritrovi i punti migliori della partita con gli amici e glieli mandi la sera stessa." },
    ],
  },
  privacy: {
    eyebrow: "Sul tuo dispositivo",
    title: "La partita resta tua.",
    lead: "L'analisi avviene sul tuo telefono o sul tuo computer, anche nel piano gratuito. Il video non passa dai nostri server ed esce dal dispositivo solo quando decidi di condividerlo.",
    figure: "Schema: il video, l'analisi e il video tagliato restano sul tuo telefono o computer. Niente viene caricato su un server.",
    device: "Il tuo telefono o computer",
    flow: ["Video", "Analisi", "Video tagliato"],
    server: "Server",
    noUpload: "Nessun upload",
  },
  platforms: {
    title: "Sul telefono o sul computer.",
    lead: "Puoi fare tutto dal telefono, dalla registrazione all'export. Se preferisci uno schermo grande, Danamus funziona anche su Mac e Windows.",
  },
  comparison: {
    eyebrow: "Confronto",
    title: "Perché analizzare sul tuo dispositivo.",
    caption: "Danamus a confronto con i servizi di analisi online",
    others: "Servizi di analisi online",
    rows: [
      { label: "Analisi", danamus: "Illimitate e gratis", others: "A pagamento, in base ai minuti di video" },
      { label: "Caricamento", danamus: "Nessuno: il video resta sul dispositivo", others: "Devi caricare tutto il video" },
      { label: "Dove avviene l'analisi", danamus: "Sul tuo telefono o computer", others: "Sui loro server" },
      { label: "Attesa", danamus: "Parte subito", others: "Prima il caricamento, poi la coda" },
      { label: "Editor", danamus: "Integrato, pensato per il ping pong", others: "Generico o assente" },
    ],
  },
  pricingTeaser: {
    eyebrow: "Prezzi",
    title: "Gratis per rivedere le tue partite.",
    lead: "Analisi illimitate, editor ed esportazione del video completo, tutto gratis. Per chi registra e pubblica spesso arriverà il piano Pro.",
    compare: "Confronta i piani",
  },
  faq: {
    eyebrow: "Domande frequenti",
    title: "Le risposte, in breve.",
    items: (times: string) => [
      {
        q: "Quanto costa Danamus?",
        a: "Danamus è gratis, con analisi illimitate: puoi analizzare, rifinire ed esportare tutte le partite che vuoi. In futuro arriverà un piano Pro con funzioni in più, il piano gratuito resta.",
      },
      {
        q: "Quanto dura l'analisi?",
        a: `L'analisi avviene sul tuo dispositivo, quindi la velocità dipende dalla sua potenza. Tempi indicativi: ${times}.`,
      },
      {
        q: "Al primo avvio l'app non si apre: cosa faccio?",
        a: "Danamus è in beta e non è ancora firmato da Apple e Microsoft, quindi il sistema mostra un avviso. Sul Mac trascina Danamus in Applicazioni, aprilo una volta, poi vai in Impostazioni di Sistema → Privacy e sicurezza e scegli \"Apri comunque\". Su Windows, sull'avviso \"Windows ha protetto il PC\", scegli \"Ulteriori informazioni\" e poi \"Esegui comunque\".",
      },
      {
        q: "Danamus è disponibile per iPhone e Android?",
        a: "La versione per iPhone è in arrivo. Quella per Android è prevista dopo iPhone. Per ora puoi registrare la partita con qualsiasi telefono e analizzarla su Mac o Windows.",
      },
    ],
  },
  finalCta: {
    title: "La prossima partita, rivedila senza pause.",
    lead: "Danamus per Mac e Windows, gratis. iPhone in arrivo.",
  },
  editorDemo: {
    label: "Demo dell'editor di Danamus: una partita vera con gli scambi trovati evidenziati in verde. Puoi mettere in pausa e scorrere la timeline.",
    status: "Oggi · Pronto",
    play: "Riproduci",
    pause: "Pausa",
    export: "Esporta",
    /** Templates filled in by the demo script: {i}, {n}, {time}, {length}, {where}. */
    segment: "Segmento {i} di {n}",
    /** The current segment inside the slider's spoken value. */
    segmentInText: "segmento {i} di {n}",
    pauseInText: "pausa",
    timeline: "Timeline della partita",
    /** Spoken value of the timeline slider: "01:20 di 02:20, segmento 3 di 11". */
    position: "{time} di {length}, {where}",
    startHere: "Inizia qui",
    endHere: "Finisci qui",
  },
  clip: { play: "Riproduci il video" },
  media: {
    placeholder: "Segnaposto, in attesa della cattura reale.",
    /** Alternative texts of the media the site shows (src/data/media.ts requiredMedia). */
    alt: {
      "demo-match": "Video della partita Kim Kum Yong contro Christina Kallberg, nell'editor dimostrativo.",
      "demo-poster": "La partita Kim Kum Yong contro Christina Kallberg durante uno scambio.",
      "clip-macos-editor": "Video: nell'editor su Mac la partita scorre sul primo scambio, poi si sceglie il terzo dalla lista dei segmenti.",
      "poster-macos-editor": "Danamus su Mac: l'editor della partita Kim Kum Yong contro Christina Kallberg, con i 19 scambi sulla timeline.",
      "ios-editor": "Danamus su iPhone: l'editor con il video della partita, la timeline e il segmento 1 di 11.",
      "ios-fullscreen": "Danamus su iPhone: l'anteprima della partita a schermo intero.",
    },
  },
  pricing: {
    title: "Prezzi · Danamus",
    description: "Danamus è gratis: analisi, editor ed export del video completo. Il piano Pro è in arrivo.",
    eyebrow: "Prezzi",
    heading: "Scegli il piano.",
    lead: "Il piano Free basta per rivedere le tue partite. Pro aggiunge strumenti per chi registra e pubblica tanto.",
    download: "Scarica Danamus",
    onDevice: "In tutti i piani l'analisi avviene sul tuo dispositivo, e la sua durata dipende molto dal dispositivo che usi.",
    vat: "Prezzi IVA inclusa.",
    plans: {
      free: {
        intro: null as string | null,
        features: [
          "Analisi illimitate",
          "Analisi automatica degli scambi",
          "Editor per rifinire ogni scambio",
          "Esportazione del video con tutti gli scambi",
        ],
      },
      pro: {
        intro: "Tutto quello che c'è in Free, più:" as string | null,
        features: [
          "Esportazione dei singoli scambi come clip separate",
          "Analisi Pro, più precisa",
          "Coda di analisi: aggiungi più video e Danamus li elabora uno dopo l'altro",
          "Caricamento automatico su YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "Bozza: questo testo non è ancora definitivo e verrà rivisto prima della pubblicazione.",
    updated: "Ultimo aggiornamento:",
    /** Shown on top of the translated legal pages; empty in Italian. */
    translationNotice: "",
    translationLink: "",
    privacyTitle: "Informativa privacy · Danamus",
    privacyDescription:
      "Come il sito e l'app Danamus trattano i dati personali: l'analisi dei video avviene sul tuo dispositivo, il sito non usa cookie e le statistiche d'uso dell'app sono facoltative.",
    privacyHeading: "Informativa privacy",
    termsTitle: "Termini di servizio · Danamus",
    termsDescription: "Le condizioni per usare il sito e l'app Danamus.",
    termsHeading: "Termini di servizio",
  },
  download: {
    title: (name: string) => `Download per ${name} · Danamus`,
    description: (name: string) => `Download di Danamus per ${name}.`,
    heading: "Il download è partito",
    started: (name: string) => `Stai scaricando Danamus per ${name}. Se il download non parte,`,
    retry: "scaricalo da qui",
    unsigned: "Danamus è in beta e non è ancora firmato da Apple e Microsoft, quindi al primo avvio il sistema mostra un avviso. Si apre così, una volta sola:",
    macSteps: [
      "Apri il file scaricato e trascina Danamus nella cartella Applicazioni.",
      "Apri Danamus dalla cartella Applicazioni. Se il Mac dice che non può verificare l'app, scegli \"Fine\".",
      "Apri Impostazioni di Sistema → Privacy e sicurezza, scorri in fondo e scegli \"Apri comunque\".",
    ],
    windowsSteps: [
      "Apri il file scaricato.",
      "Se compare \"Windows ha protetto il PC\", scegli \"Ulteriori informazioni\".",
      "Scegli \"Esegui comunque\" e segui l'installazione.",
    ],
    home: "Torna alla home",
  },
};

export default it;

/** Shape every catalog must have: the Italian one with its texts widened to string. */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends (...args: infer A) => infer R
      ? (...args: A) => Widen<R>
      : T extends readonly (infer U)[]
        ? Widen<U>[]
        : T extends object
          ? { [K in keyof T]: Widen<T[K]> }
          : T;
export type Messages = Widen<typeof it>;
