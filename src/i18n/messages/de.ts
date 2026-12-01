import type { Messages } from "./it";

const de: Messages = {
  meta: {
    title: "Danamus · Sieh dir nur das Spiel deiner Tischtennismatches an",
    description:
      "Du nimmst das Match mit dem Handy auf, Danamus findet die Ballwechsel und schneidet die Pausen heraus. Die Analyse läuft auf deinem Gerät. Kostenlose Beta für Mac und Windows, iPhone folgt bald.",
  },
  common: {
    skipToContent: "Zum Inhalt springen",
    comingSoon: "Bald verfügbar",
    beta: "Beta",
    space: " ",
  },
  nav: {
    label: "Hauptnavigation",
    howItWorks: "So funktioniert's",
    audience: "Für wen",
    pricing: "Preise",
    download: "Download",
    homeTop: "Danamus, zurück nach oben",
    home: "Danamus, Startseite",
  },
  footer: {
    label: "Informationen",
    faq: "Häufige Fragen",
    pricing: "Preise",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    language: "Sprache",
  },
  cta: {
    otherVersions: "Weitere Versionen",
    allVersions: "Alle Versionen",
    mac: "Für Mac herunterladen",
    windows: "Für Windows herunterladen",
    iphone: "Für iPhone herunterladen",
  },
  hero: {
    headline: ["Sieh", "nur", "das", "Spiel."],
    nowrapFrom: 2,
    lead: "Stell das Handy aufs Stativ und nimm das Match auf. Danamus findet die Ballwechsel und schneidet die Pausen heraus, sodass du nur die gespielten Punkte siehst.",
    note: "Kostenlose Beta für Mac und Windows. iPhone folgt bald.",
  },
  problem: {
    eyebrow: "Warum Danamus",
    title: "Zwanzig Minuten Video, fünf Minuten Spiel.",
    figures: [
      { value: "20 Min.", label: "Video eines typischen Matches" },
      { value: "5 Min.", label: "wird wirklich gespielt" },
      { value: "1 Std.", label: "ungefähr, um es von Hand zu schneiden" },
    ],
    body: "Sich selbst zuzusehen ist der schnellste Weg zu verstehen, wie du spielst: wo dein Aufschlag schiefgeht, wann du zu weit vom Tisch stehst. Das Problem ist alles andere. Ein Ballwechsel dauert im Schnitt 3 bis 4 Sekunden, und zwischen den Punkten werden Bälle eingesammelt, Pausen gemacht und Seiten gewechselt. Die ganze Aufnahme anzusehen heißt, fünfzehn Minuten zu warten, um fünf zu sehen.",
  },
  timeline: {
    duration: (m: number, s: number) => `${m} ${m === 1 ? "Minute" : "Minuten"} und ${s} Sekunden`,
    figure: (match: string, total: string, play: string) =>
      `Ein echtes Match, ${match}: ${total} Video, ${play} Spiel. Der Rest sind Pausen.`,
    recording: "Die Aufnahme",
    playOnly: "Nur das Spiel",
    removed: (time: string) => `−${time} Pausen`,
    rallies: "Ballwechsel",
    pauses: "Pausen",
    replay: "Nochmal",
    caption: (match: string) => `Ein echtes Spiel: ${match}. Gespielt wird etwa ein Viertel des Videos, wie in einem typischen Spiel.`,
  },
  how: {
    eyebrow: "So funktioniert's",
    title: "Vom ganzen Video zum reinen Spiel.",
    lead: "Danamus erledigt fast alles allein. Wenn du ein perfektes Ergebnis willst, feilst du im Editor an den Details.",
    steps: [
      { title: "Video wählen", text: "Öffne die Aufnahme auf dem Handy oder Computer. Die Datei bleibt, wo sie ist." },
      { title: "Tisch markieren", text: "Ziehe die Ecken um den Tisch, damit die Analyse nur dort hinschaut und den Rest des Raums ignoriert." },
      {
        title: "Danamus findet die Ballwechsel",
        text: "Das Modell verfolgt den Ball Bild für Bild und trennt das Spiel von den Pausen. Währenddessen kannst du an anderen Projekten arbeiten.",
        note: "Die Analyse läuft auf deinem Gerät: Die Geschwindigkeit hängt von seiner Leistung ab.",
      },
      { title: "Von Hand nachbessern", text: "Jeder Ballwechsel ist ein Segment auf der Timeline. Du verlängerst es, wenn es zu früh abgeschnitten wurde, oder verwirfst es, wenn es eine Pause ist. Der Editor ist für Tischtennismatches gemacht." },
      { title: "Exportieren", text: "Du speicherst ein Video nur mit den Ballwechseln, in Fotos oder auf der Festplatte, bereit zum Anschauen oder zum Verschicken an Freunde." },
    ],
    timesButton: "Ungefähre Analysezeiten",
    timesTitle: "Wie lange die Analyse dauert",
    timesNote: "Ungefähre Zeiten: Sie hängen auch von Länge und Auflösung des Videos ab.",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "etwa die Hälfte der Videolänge" },
    { device: "Mac mini M4", time: "etwa ein Drittel der Videolänge" },
    { device: "Windows-PC mit NVIDIA GTX 1660 Super", time: "weniger als die Hälfte der Videolänge" },
  ],
  audience: {
    eyebrow: "Für wen",
    title: "Ein Handy, ein Stativ, das Match.",
    groups: [
      { title: "Creator", text: "Bring Tischtennis in die sozialen Medien, mit Videos aus Ballwechseln, ohne den Abend mit Schneiden zu verbringen." },
      { title: "Wer trainiert", text: "Du nimmst dich auf, siehst nur die Punkte und erkennst, was du vor dem nächsten Training ändern solltest." },
      { title: "Wer sich nochmal sehen will", text: "Finde die besten Punkte des Matches mit deinen Freunden und schick sie ihnen noch am selben Abend." },
    ],
  },
  privacy: {
    eyebrow: "Auf deinem Gerät",
    title: "Das Match gehört dir.",
    lead: "Die Analyse läuft auf deinem Handy oder Computer, auch im kostenlosen Tarif. Das Video geht nicht über unsere Server und verlässt das Gerät nur, wenn du es teilen willst.",
    figure: "Schema: Das Video, die Analyse und das geschnittene Video bleiben auf deinem Handy oder Computer. Nichts wird auf einen Server hochgeladen.",
    device: "Dein Handy oder Computer",
    flow: ["Video", "Analyse", "Geschnittenes Video"],
    server: "Server",
    noUpload: "Kein Upload",
  },
  platforms: {
    title: "Auf dem Handy oder am Computer.",
    lead: "Du kannst alles auf dem Handy erledigen, von der Aufnahme bis zum Export. Wenn du einen großen Bildschirm bevorzugst, läuft Danamus auch auf Mac und Windows.",
  },
  comparison: {
    eyebrow: "Vergleich",
    title: "Warum auf deinem Gerät analysieren.",
    caption: "Danamus im Vergleich mit Online-Analysediensten",
    others: "Online-Analysedienste",
    rows: [
      { label: "Analysen", danamus: "Unbegrenzt und kostenlos", others: "Kostenpflichtig, nach Videominuten" },
      { label: "Upload", danamus: "Keiner: Das Video bleibt auf dem Gerät", others: "Du musst das ganze Video hochladen" },
      { label: "Wo die Analyse läuft", danamus: "Auf deinem Handy oder Computer", others: "Auf ihren Servern" },
      { label: "Wartezeit", danamus: "Startet sofort", others: "Erst der Upload, dann die Warteschlange" },
      { label: "Editor", danamus: "Integriert, für Tischtennis gemacht", others: "Allgemein oder nicht vorhanden" },
    ],
  },
  pricingTeaser: {
    eyebrow: "Preise",
    title: "Kostenlos, um deine Matches nochmal zu sehen.",
    lead: "Unbegrenzte Analysen, Editor und Export des ganzen Videos, alles kostenlos. Für alle, die oft aufnehmen und veröffentlichen, kommt der Pro-Tarif.",
    compare: "Tarife vergleichen",
  },
  faq: {
    eyebrow: "Häufige Fragen",
    title: "Die Antworten, kurz gefasst.",
    items: (times: string) => [
      {
        q: "Was kostet Danamus?",
        a: "Danamus ist kostenlos, mit unbegrenzten Analysen: Du kannst so viele Matches analysieren, bearbeiten und exportieren, wie du willst. Später kommt ein Pro-Tarif mit zusätzlichen Funktionen, der kostenlose Tarif bleibt.",
      },
      {
        q: "Wie lange dauert die Analyse?",
        a: `Die Analyse läuft auf deinem Gerät, daher hängt die Geschwindigkeit von seiner Leistung ab. Ungefähre Zeiten: ${times}.`,
      },
      {
        q: "Die App öffnet sich beim ersten Start nicht: Was tun?",
        a: "Danamus ist in der Beta und noch nicht von Apple und Microsoft signiert, daher zeigt das System eine Warnung. Ziehe Danamus auf dem Mac in den Ordner Programme, öffne es einmal, gehe dann zu Systemeinstellungen → Datenschutz & Sicherheit und wähle „Dennoch öffnen“. Wähle unter Windows bei der Warnung „Der Computer wurde durch Windows geschützt“ zuerst „Weitere Informationen“ und dann „Trotzdem ausführen“.",
      },
      {
        q: "Gibt es Danamus für iPhone und Android?",
        a: "Die iPhone-Version kommt bald. Die Android-Version ist nach dem iPhone geplant. Bis dahin kannst du das Match mit jedem Handy aufnehmen und auf Mac oder Windows analysieren.",
      },
    ],
  },
  finalCta: {
    title: "Dein nächstes Match, ganz ohne Pausen.",
    lead: "Danamus für Mac und Windows, kostenlos. iPhone folgt bald.",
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
  clip: { play: "Video abspielen" },
  media: {
    placeholder: "Platzhalter, bis die echte Aufnahme vorliegt.",
    alt: {
      "demo-match": "Video des Matches Kim Kum Yong gegen Christina Kallberg im Demo-Editor.",
      "demo-poster": "Das Match Kim Kum Yong gegen Christina Kallberg während eines Ballwechsels.",
      "clip-macos-editor": "Video: Im Editor auf dem Mac läuft das Match beim ersten Ballwechsel, dann wird der dritte aus der Segmentliste gewählt.",
      "poster-macos-editor": "Danamus auf dem Mac: der Editor des Matches Kim Kum Yong gegen Christina Kallberg, mit den 19 Ballwechseln auf der Timeline.",
      "ios-editor": "Danamus auf dem iPhone: der Editor mit dem Matchvideo, der Timeline und Segment 1 von 11.",
      "ios-fullscreen": "Danamus auf dem iPhone: die Vorschau des Matches im Vollbild.",
    },
  },
  pricing: {
    title: "Preise · Danamus",
    description: "Danamus ist kostenlos: Analyse, Editor und Export des ganzen Videos. Der Pro-Tarif folgt bald.",
    eyebrow: "Preise",
    heading: "Wähle deinen Tarif.",
    lead: "Der Free-Tarif reicht, um deine Matches nochmal zu sehen. Pro bietet zusätzliche Werkzeuge für alle, die viel aufnehmen und veröffentlichen.",
    download: "Danamus herunterladen",
    onDevice: "In allen Tarifen läuft die Analyse auf deinem Gerät, und ihre Dauer hängt stark vom verwendeten Gerät ab.",
    vat: "Preise inklusive MwSt.",
    plans: {
      free: {
        intro: null,
        features: [
          "Unbegrenzte Analysen",
          "Automatische Erkennung der Ballwechsel",
          "Editor zum Nachbessern jedes Ballwechsels",
          "Export des Videos mit allen Ballwechseln",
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
    unsigned: "Danamus ist in der Beta und noch nicht von Apple und Microsoft signiert, daher zeigt das System beim ersten Start eine Warnung. So öffnest du die App, nur ein einziges Mal:",
    macSteps: [
      "Öffne die heruntergeladene Datei und ziehe Danamus in den Ordner Programme.",
      "Öffne Danamus aus dem Ordner Programme. Wenn der Mac meldet, dass er die App nicht überprüfen kann, wähle „Fertig“.",
      "Öffne Systemeinstellungen → Datenschutz & Sicherheit, scrolle ganz nach unten und wähle „Dennoch öffnen“.",
    ],
    windowsSteps: [
      "Öffne die heruntergeladene Datei.",
      "Wenn „Der Computer wurde durch Windows geschützt“ erscheint, wähle „Weitere Informationen“.",
      "Wähle „Trotzdem ausführen“ und folge der Installation.",
    ],
    home: "Zurück zur Startseite",
  },
};

export default de;
