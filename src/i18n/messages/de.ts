import type { Messages } from "./it";

const de: Messages = {
  meta: {
    "title": "Danamus · Kostenlos Pausen aus Tischtennisvideos schneiden",
    "description": "Danamus findet die Ballwechsel in deinem Tischtennisvideo und entfernt die Pausen. Kostenlose Analyse auf deinem Gerät, kein Upload. Für Mac und Windows."
  },
  common: {
    skipToContent: "Zum Inhalt springen",
    comingSoon: "Bald verfügbar",
    beta: "Beta",
    space: " ",
  },
  nav: {
    "label": "Hauptnavigation",
    "howItWorks": "So funktioniert's",
    "features": "Was du damit machst",
    "faq": "Fragen",
    "pricing": "Preise",
    "homeTop": "Danamus, zurück nach oben",
    "home": "Danamus, Startseite"
  },
  footer: {
    "label": "Informationen",
    "download": "Download",
    "faq": "Häufige Fragen",
    "pricing": "Preise",
    "privacy": "Datenschutz",
    "terms": "Nutzungsbedingungen",
    "language": "Sprache",
    "footage": "Videomaterial, gekürzt und zugeschnitten:"
  },
  cta: {
    "short": "Download",
    "generic": "Kostenlos herunterladen",
    "mac": "Kostenlos für Mac laden",
    "windows": "Kostenlos für Windows laden",
    "macNote": "Mac mit Apple-Chip",
    "other": "Andere Plattformen",
    "send": "Link an den Computer senden",
    "copied": "Link kopiert"
  },
  hero: {
    title: "Nur Spiel. Keine Pausen.",
    lead: "Dein Tischtennis, automatisch geschnitten. Kostenlos, auf deinem Gerät.",
    try: "Probier es aus: zieh die Timeline.",
  },
  how: {
    "title": "Drei Schritte, ohne Videoschnitt.",
    "steps": [
      {
        "title": "Video wählen",
        "text": "Das, was du mit dem Handy aufgenommen hast."
      },
      {
        "title": "Danamus findet die Ballwechsel",
        "text": "Tisch markieren, den Rest macht die Analyse."
      },
      {
        "title": "Nachbessern und exportieren",
        "text": "Ein Video nur mit dem Spiel, fertig zum Anschauen."
      }
    ],
    "shots": "App-Ansichten auf dem iPhone, bald verfügbar.",
    "timesButton": "Ungefähre Analysezeiten",
    "timesTitle": "Wie lange die Analyse dauert",
    "timesNote": "Ungefähre Zeiten: Sie hängen auch von Länge und Auflösung des Videos ab."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "etwa die Hälfte der Videolänge" },
    { device: "Mac mini M4", time: "etwa ein Drittel der Videolänge" },
    { device: "Windows-PC mit NVIDIA GTX 1660 Super", time: "weniger als die Hälfte der Videolänge" },
  ],
  features: {
    "title": "Behalte die besten Punkte, teile das Beste.",
    "freeInBeta": "Kostenlos in der Beta",
    "favorites": {
      "title": "Favoriten speichern",
      "text": "Markiere starke Ballwechsel mit einem Stern und finde alle auf einer Seite.",
      "rally": "Ballwechsel",
      "star": "Favorit, Ballwechsel"
    },
    "vertical": {
      "title": "Hochkantvideos für Social Media",
      "text": "Das 9:16-Format folgt den Spielern, fertig zum Posten.",
      "example": "Beispiel für einen Hochkant-Export."
    },
    "more": [
      "Jeden Ballwechsel anpassen",
      "Weiche Übergänge",
      "App beim Export weiter nutzen",
      "Helles und dunkles Design"
    ]
  },
  free: {
    "title": "Kostenlos. Und dein Video bleibt bei dir.",
    "points": [
      {
        "title": "Kostenlose Analyse",
        "text": "Während der Beta so viele Matches, wie du willst, ohne Minutenpakete."
      },
      {
        "title": "Kein Upload",
        "text": "Dein Video läuft nie über unsere Server."
      },
      {
        "title": "Auf deinem Gerät",
        "text": "Für Mac und Windows. iPhone folgt bald."
      }
    ],
    "plans": "Tarife vergleichen"
  },
  comparison: {
    "title": "Danamus oder ein Online-Dienst?",
    "caption": "Danamus im Vergleich zu Online-Analysediensten",
    "others": "Online-Dienste",
    "rows": [
      {
        "label": "Kosten der Analyse",
        "danamus": "In der Beta kostenlos und ohne Limit",
        "others": "Kostenpflichtig, oft nach Minuten"
      },
      {
        "label": "Dein Video",
        "danamus": "Bleibt auf deinem Gerät",
        "others": "Muss hochgeladen werden"
      },
      {
        "label": "Wo analysiert wird",
        "danamus": "Auf Handy oder Computer",
        "others": "Auf deren Servern"
      },
      {
        "label": "Bevor es losgeht",
        "danamus": "Kein Upload",
        "others": "Du wartest auf den Upload"
      }
    ]
  },
  faq: {
    title: "Häufige Fragen",
    items: (times: string) => [
      {
        q: "Was kostet Danamus?",
        a: "Während der Beta ist die Analyse kostenlos und unbegrenzt. Später kommt ein Pro-Tarif: Der kostenlose bleibt, kann aber Limits bekommen.",
      },
      {
        q: "Wird mein Video hochgeladen?",
        a: "Nein. Die Analyse läuft auf deinem Gerät, und das Video verlässt es nur, wenn du es teilst.",
      },
      {
        q: "Auf welchen Geräten läuft es?",
        a: "Mac mit Apple-Chip und Windows. iPhone folgt bald, Android ist danach geplant. Aufnehmen kannst du mit jedem Handy.",
      },
      {
        q: "Wie lange dauert die Analyse?",
        a: "Das hängt von deinem Gerät ab. Ungefähr: {times}.".replace("{times}", times),
      },
      {
        q: "Windows zeigt eine Warnung: was tun?",
        a: "Die Windows-Beta ist noch nicht signiert. Wähle „Weitere Informationen“ und dann „Trotzdem ausführen“.",
      },
    ],
  },
  finalCta: {
    "title": "Sieh dein nächstes Match ohne Pausen.",
    "lead": "Kostenlos für Mac und Windows."
  },
  editorDemo: {
    label: "Demo des Danamus-Editors: ein echtes Match, die gefundenen Ballwechsel sind grün markiert. Du kannst pausieren und die Timeline verschieben.",
    status: "Heute · Fertig",
    play: "Abspielen",
    pause: "Pause",
    export: "Exportieren",
    segment: "Segment {i} von {n}",
    segmentInText: "Segment {i} von {n}",
    pauseInText: "Pause",
    timeline: "Timeline des Matches",
    position: "{time} von {length}, {where}",
    startHere: "Hier beginnen",
    endHere: "Hier enden",
  },
  clip: { play: "Video abspielen", pause: "Video anhalten" },
  media: {
    placeholder: "Platzhalter, bis die echte Aufnahme vorliegt.",
    alt: {
      "match": "Video eines Tischtennismatches ohne Pausen zwischen den Ballwechseln.",
      "how": "Danamus auf dem iPhone: von der Videowahl zu den Ballwechseln.",
      "how-poster": "Danamus auf dem iPhone: von der Videowahl zu den Ballwechseln.",
      "match-poster": "Ein Ballwechsel in einem Tischtennismatch.",
    },
  },
  pricing: {
    title: "Preise · Danamus",
    description: "Während der Beta ist Danamus kostenlos: Analyse, Editor und Export des ganzen Videos. Der Pro-Tarif folgt bald.",
    heading: "Wähle deinen Tarif.",
    lead: "Der Free-Tarif reicht, um deine Matches nochmal zu sehen. Pro bietet zusätzliche Werkzeuge für alle, die viel aufnehmen und veröffentlichen.",
    download: "Danamus herunterladen",
    onDevice: "In allen Tarifen läuft die Analyse auf deinem Gerät, und ihre Dauer hängt stark vom verwendeten Gerät ab.",
    vat: "Preise inklusive MwSt.",
    plans: {
      free: {
        intro: null,
        features: [
          "Unbegrenzte Analysen während der Beta",
          "Automatische Erkennung der Ballwechsel",
          "Editor zum Nachbessern jedes Ballwechsels",
          "Export des Videos mit allen Ballwechseln",
          "Favoriten und Hochkant-Export, in der Beta kostenlos",
        ],
      },
      pro: {
        intro: "Alles aus Free, dazu:",
        features: [
          "Export einzelner Ballwechsel als separate Clips",
          "Pro-Analyse, noch genauer",
          "Analyse-Warteschlange: Füge mehrere Videos hinzu und Danamus verarbeitet sie nacheinander",
          "Automatischer Upload auf YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "Entwurf: Dieser Text ist noch nicht endgültig und wird vor der Veröffentlichung überarbeitet.",
    updated: "Zuletzt aktualisiert:",
    translationNotice: "Dies ist eine Übersetzung zur besseren Verständlichkeit. Maßgeblich ist die italienische Fassung:",
    translationLink: "auf Italienisch lesen",
    privacyTitle: "Datenschutzerklärung · Danamus",
    privacyDescription:
      "Wie die Website und die App Danamus mit personenbezogenen Daten umgehen: Die Videoanalyse läuft auf deinem Gerät, die Website verwendet keine Cookies und die Nutzungsstatistiken der App sind freiwillig.",
    privacyHeading: "Datenschutzerklärung",
    termsTitle: "Nutzungsbedingungen · Danamus",
    termsDescription: "Die Bedingungen für die Nutzung der Website und der App Danamus.",
    termsHeading: "Nutzungsbedingungen",
  },
  download: {
    title: (name: string) => `Download für ${name} · Danamus`,
    description: (name: string) => `Danamus für ${name} herunterladen.`,
    heading: "Der Download hat begonnen",
    started: (name: string) => `Du lädst Danamus für ${name} herunter. Falls der Download nicht startet,`,
    retry: "lade es hier herunter",
    unsigned: "Danamus ist in der Beta und noch nicht von Microsoft signiert, daher zeigt Windows beim ersten Start eine Warnung. So öffnest du die App, nur ein einziges Mal:",
    windowsSteps: [
      "Öffne die heruntergeladene Datei.",
      "Wenn „Der Computer wurde durch Windows geschützt“ erscheint, wähle „Weitere Informationen“.",
      "Wähle „Trotzdem ausführen“ und folge der Installation.",
    ],
    home: "Zurück zur Startseite",
  },
  downloadAll: {
    "title": "Danamus herunterladen · Mac und Windows",
    "description": "Danamus kostenlos für Mac und Windows herunterladen. iPhone folgt bald.",
    "heading": "Danamus herunterladen",
    "lead": "Wähle dein System."
  },
};

export default de;
