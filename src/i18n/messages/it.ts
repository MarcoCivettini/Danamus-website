/**
 * Italian catalog: the source language of the site (spec: site-localization).
 * Every other catalog is typed `Messages`, so a missing text fails the build.
 */
const it = {
  meta: {
    "title": "Danamus · Taglia le pause dai video di ping pong, gratis",
    "description": "Danamus trova gli scambi nel video della tua partita di ping pong (tennistavolo) e toglie le pause. Analisi gratis sul tuo dispositivo, nessun caricamento. Per Mac e Windows."
  },
  common: {
    skipToContent: "Vai al contenuto",
    comingSoon: "In arrivo",
    beta: "Beta",
    /** Space between words (none in Chinese and Japanese). */
    space: " ",
  },
  nav: {
    "label": "Principale",
    "howItWorks": "Come funziona",
    "features": "Cosa ci fai",
    "faq": "Domande",
    "pricing": "Prezzi",
    "homeTop": "Danamus, torna all'inizio",
    "home": "Danamus, pagina principale"
  },
  footer: {
    "label": "Informazioni",
    "download": "Download",
    "faq": "Domande frequenti",
    "pricing": "Prezzi",
    "privacy": "Privacy",
    "terms": "Termini",
    "language": "Lingua",
    "footage": "Riprese, tagliate e ritagliate:"
  },
  cta: {
    "short": "Scarica",
    "generic": "Scarica gratis",
    "mac": "Scarica gratis per Mac",
    "windows": "Scarica gratis per Windows",
    "macNote": "Mac con chip Apple",
    "other": "Altre piattaforme",
    "send": "Invia il link al computer",
    "copied": "Link copiato"
  },
  hero: {
    title: "Solo il gioco. Zero pause.",
    lead: "Il tuo ping pong tagliato in automatico. Gratis, sul tuo dispositivo.",
    try: "Provala: scorri la timeline.",
  },
  how: {
    "title": "Tre passi, niente montaggio.",
    "steps": [
      {
        "title": "Scegli il video",
        "text": "Quello che hai registrato con il telefono."
      },
      {
        "title": "Danamus trova gli scambi",
        "text": "Segni il tavolo, al resto pensa l'analisi."
      },
      {
        "title": "Ritocca ed esporta",
        "text": "Un video con solo il gioco, pronto da rivedere."
      }
    ],
    "shots": "Schermate dell'app su iPhone, in arrivo.",
    "timesButton": "Tempi di analisi indicativi",
    "timesTitle": "Quanto dura l'analisi",
    "timesNote": "Tempi indicativi: dipendono anche dalla durata e dalla risoluzione del video."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "circa metà della durata del video" },
    { device: "Mac mini M4", time: "circa un terzo della durata del video" },
    { device: "PC Windows con NVIDIA GTX 1660 Super", time: "meno della metà della durata del video" },
  ],
  features: {
    "title": "Tieni i punti migliori, condividi il bello.",
    "freeInBeta": "Gratis durante la beta",
    "favorites": {
      "title": "Salva i preferiti",
      "text": "Una stella sugli scambi belli e li ritrovi tutti in una pagina.",
      "rally": "Scambio",
      "star": "Preferito, scambio"
    },
    "vertical": {
      "title": "Video verticali per i social",
      "text": "Il formato 9:16 segue i giocatori, pronto da pubblicare.",
      "example": "Esempio di export verticale."
    },
    "more": [
      "Ritocchi ogni scambio",
      "Transizioni morbide",
      "Usi l'app mentre esporta",
      "Tema chiaro e scuro"
    ]
  },
  free: {
    "title": "Gratis. E il video resta con te.",
    "points": [
      {
        "title": "Analisi gratis",
        "text": "Durante la beta, tutte le partite che vuoi, senza minuti da comprare."
      },
      {
        "title": "Niente upload",
        "text": "Il video non passa dai nostri server."
      },
      {
        "title": "Sul tuo dispositivo",
        "text": "Su Mac e Windows. iPhone in arrivo."
      }
    ],
    "plans": "Confronta i piani"
  },
  comparison: {
    "title": "Danamus o un servizio online?",
    "caption": "Danamus a confronto con i servizi di analisi online",
    "others": "Servizi online",
    "rows": [
      {
        "label": "Costo dell'analisi",
        "danamus": "Gratis e senza limiti in beta",
        "others": "A pagamento, spesso a minuti"
      },
      {
        "label": "Il tuo video",
        "danamus": "Resta sul tuo dispositivo",
        "others": "Va caricato online"
      },
      {
        "label": "Dove si analizza",
        "danamus": "Sul tuo telefono o computer",
        "others": "Sui loro server"
      },
      {
        "label": "Prima di iniziare",
        "danamus": "Nessun caricamento",
        "others": "Attendi il caricamento"
      }
    ]
  },
  faq: {
    title: "Domande frequenti",
    items: (times: string) => [
      {
        q: "Quanto costa Danamus?",
        a: "Durante la beta l'analisi è gratis e senza limiti. In futuro arriverà un piano Pro: quello gratuito resta, ma potrà avere dei limiti.",
      },
      {
        q: "Il mio video viene caricato online?",
        a: "No. L'analisi avviene sul tuo dispositivo e il video esce solo se lo condividi tu.",
      },
      {
        q: "Su quali dispositivi funziona?",
        a: "Mac con chip Apple e Windows. iPhone è in arrivo, Android è previsto dopo. Puoi registrare con qualsiasi telefono.",
      },
      {
        q: "Quanto dura l'analisi?",
        a: "Dipende dal tuo dispositivo. Indicativamente: {times}.".replace("{times}", times),
      },
      {
        q: "Windows mostra un avviso: cosa faccio?",
        a: "La beta per Windows non è ancora firmata. Scegli \"Ulteriori informazioni\" e poi \"Esegui comunque\".",
      },
    ],
  },
  finalCta: {
    "title": "La prossima partita, rivedila senza pause.",
    "lead": "Gratis per Mac e Windows."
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
  clip: { play: "Riproduci il video", pause: "Metti in pausa il video" },
  media: {
    placeholder: "Segnaposto, in attesa della cattura reale.",
    alt: {
      "match": "Video di una partita di ping pong senza pause tra uno scambio e l'altro.",
      "how": "Danamus su iPhone: dalla scelta del video agli scambi trovati.",
      "how-poster": "Danamus su iPhone: dalla scelta del video agli scambi trovati.",
      "match-poster": "Uno scambio di una partita di ping pong.",
    },
  },
  pricing: {
    title: "Prezzi · Danamus",
    description: "Durante la beta Danamus è gratis: analisi, editor ed export del video completo. Il piano Pro è in arrivo.",
    heading: "Scegli il piano.",
    lead: "Il piano Free basta per rivedere le tue partite. Pro aggiunge strumenti per chi registra e pubblica tanto.",
    download: "Scarica Danamus",
    onDevice: "In tutti i piani l'analisi avviene sul tuo dispositivo, e la sua durata dipende molto dal dispositivo che usi.",
    vat: "Prezzi IVA inclusa.",
    plans: {
      free: {
        intro: null as string | null,
        features: [
          "Analisi illimitate durante la beta",
          "Analisi automatica degli scambi",
          "Editor per rifinire ogni scambio",
          "Esportazione del video con tutti gli scambi",
          "Preferiti ed export verticale, gratis durante la beta",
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
    unsigned: "Danamus è in beta e non è ancora firmato da Microsoft, quindi al primo avvio di Windows il sistema mostra un avviso. Si apre così, una volta sola:",
    windowsSteps: [
      "Apri il file scaricato.",
      "Se compare \"Windows ha protetto il PC\", scegli \"Ulteriori informazioni\".",
      "Scegli \"Esegui comunque\" e segui l'installazione.",
    ],
    home: "Torna alla home",
  },
  downloadAll: {
    "title": "Scarica Danamus · Mac e Windows",
    "description": "Scarica Danamus gratis per Mac e Windows. iPhone in arrivo.",
    "heading": "Scarica Danamus",
    "lead": "Scegli il tuo sistema."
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
