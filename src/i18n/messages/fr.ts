import type { Messages } from "./it";

const fr: Messages = {
  meta: {
    title: "Danamus · Ne regardez que le jeu de vos matchs de tennis de table",
    description:
      "Vous filmez le match avec votre téléphone, Danamus trouve les échanges et coupe les pauses. L'analyse se fait sur votre appareil. Bêta gratuite pour Mac et Windows, iPhone bientôt disponible.",
  },
  common: {
    skipToContent: "Aller au contenu",
    comingSoon: "Bientôt disponible",
    beta: "Bêta",
    space: " ",
  },
  nav: {
    label: "Principale",
    howItWorks: "Comment ça marche",
    audience: "Pour qui",
    pricing: "Tarifs",
    download: "Télécharger",
    homeTop: "Danamus, retour en haut",
    home: "Danamus, page d'accueil",
  },
  footer: {
    label: "Informations",
    faq: "Questions fréquentes",
    pricing: "Tarifs",
    privacy: "Confidentialité",
    terms: "Conditions",
    language: "Langue",
  },
  cta: {
    otherVersions: "Autres versions",
    allVersions: "Toutes les versions",
    mac: "Télécharger pour Mac",
    windows: "Télécharger pour Windows",
    iphone: "Télécharger pour iPhone",
  },
  hero: {
    headline: ["Ne", "regardez", "que", "le", "jeu."],
    nowrapFrom: 3,
    lead: "Posez le téléphone sur un trépied et filmez le match. Danamus trouve les échanges et coupe les pauses, pour ne revoir que les points joués.",
    note: "Bêta gratuite pour Mac et Windows. iPhone bientôt disponible.",
  },
  problem: {
    eyebrow: "Pourquoi Danamus",
    title: "Vingt minutes de vidéo, cinq de jeu.",
    figures: [
      { value: "20 min", label: "la vidéo d'un match type" },
      { value: "5 min", label: "le temps de jeu réel" },
      { value: "1 heure", label: "environ, pour la couper à la main" },
    ],
    body: "Se revoir est le moyen le plus rapide de comprendre comment on joue : où le service se rate, quand on reste trop loin de la table. Le problème, c'est tout le reste. Un échange dure en moyenne 3 ou 4 secondes, et entre deux points il y a des balles à ramasser, des pauses et des changements de côté. Revoir tout l'enregistrement, c'est attendre quinze minutes pour en voir cinq.",
  },
  timeline: {
    duration: (m: number, s: number) => `${m} ${m === 1 ? "minute" : "minutes"} et ${s} secondes`,
    figure: (match: string, total: string, play: string) =>
      `Un vrai match, ${match} : ${total} de vidéo, ${play} de jeu. Le reste, ce sont des pauses.`,
    recording: "L'enregistrement",
    playOnly: "Le jeu seul",
    removed: (time: string) => `−${time} de pauses`,
    rallies: "Échanges",
    pauses: "Pauses",
    replay: "Revoir",
    caption: (match: string) => `Un vrai match : ${match}. Le jeu représente environ un quart de la vidéo, comme dans un match typique.`,
  },
  how: {
    eyebrow: "Comment ça marche",
    title: "De la vidéo complète au jeu seul.",
    lead: "Danamus fait presque tout tout seul. Si vous voulez un résultat parfait, vous peaufinez les détails dans l'éditeur.",
    steps: [
      { title: "Choisissez la vidéo", text: "Ouvrez l'enregistrement depuis votre téléphone ou votre ordinateur. Le fichier reste où il est." },
      { title: "Délimitez la table", text: "Faites glisser les coins autour de la table, pour que l'analyse ne regarde que là et ignore le reste de la salle." },
      {
        title: "Danamus trouve les échanges",
        text: "Le modèle suit la balle image par image et sépare le jeu des pauses. Pendant ce temps, vous pouvez travailler sur d'autres projets.",
        note: "L'analyse se fait sur votre appareil : sa vitesse dépend de sa puissance.",
      },
      { title: "Peaufinez à la main", text: "Chaque échange est un segment sur la timeline. Vous l'allongez s'il a été coupé trop tôt, vous l'écartez si c'est une pause. L'éditeur est pensé pour les matchs de tennis de table." },
      { title: "Exportez", text: "Vous enregistrez une vidéo avec seulement les échanges, dans Photos ou sur le disque, prête à être revue ou envoyée à vos amis." },
    ],
    timesButton: "Durées d'analyse indicatives",
    timesTitle: "Combien de temps dure l'analyse",
    timesNote: "Durées indicatives : elles dépendent aussi de la durée et de la résolution de la vidéo.",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "environ la moitié de la durée de la vidéo" },
    { device: "Mac mini M4", time: "environ un tiers de la durée de la vidéo" },
    { device: "PC Windows avec NVIDIA GTX 1660 Super", time: "moins de la moitié de la durée de la vidéo" },
  ],
  audience: {
    eyebrow: "Pour qui",
    title: "Un téléphone, un trépied, le match.",
    groups: [
      { title: "Créateurs", text: "Amenez le tennis de table sur les réseaux sociaux avec des vidéos faites d'échanges, sans passer la soirée à monter." },
      { title: "Ceux qui s'entraînent", text: "Vous vous filmez, ne revoyez que les points et comprenez quoi changer avant le prochain entraînement." },
      { title: "Ceux qui veulent se revoir", text: "Retrouvez les meilleurs points du match entre amis et envoyez-les le soir même." },
    ],
  },
  privacy: {
    eyebrow: "Sur votre appareil",
    title: "Le match reste à vous.",
    lead: "L'analyse se fait sur votre téléphone ou votre ordinateur, même avec l'offre gratuite. La vidéo ne passe pas par nos serveurs et ne quitte l'appareil que lorsque vous décidez de la partager.",
    figure: "Schéma : la vidéo, l'analyse et la vidéo coupée restent sur votre téléphone ou ordinateur. Rien n'est envoyé sur un serveur.",
    device: "Votre téléphone ou ordinateur",
    flow: ["Vidéo", "Analyse", "Vidéo coupée"],
    server: "Serveur",
    noUpload: "Aucun envoi",
  },
  platforms: {
    title: "Sur le téléphone ou l'ordinateur.",
    lead: "Vous pouvez tout faire depuis le téléphone, de l'enregistrement à l'export. Si vous préférez un grand écran, Danamus fonctionne aussi sur Mac et Windows.",
  },
  comparison: {
    eyebrow: "Comparaison",
    title: "Pourquoi analyser sur votre appareil.",
    caption: "Danamus comparé aux services d'analyse en ligne",
    others: "Services d'analyse en ligne",
    rows: [
      { label: "Analyses", danamus: "Illimitées et gratuites", others: "Payantes, selon les minutes de vidéo" },
      { label: "Envoi", danamus: "Aucun : la vidéo reste sur l'appareil", others: "Vous devez envoyer toute la vidéo" },
      { label: "Où se fait l'analyse", danamus: "Sur votre téléphone ou ordinateur", others: "Sur leurs serveurs" },
      { label: "Attente", danamus: "Démarre tout de suite", others: "D'abord l'envoi, puis la file d'attente" },
      { label: "Éditeur", danamus: "Intégré, pensé pour le tennis de table", others: "Générique ou absent" },
    ],
  },
  pricingTeaser: {
    eyebrow: "Tarifs",
    title: "Gratuit pour revoir vos matchs.",
    lead: "Analyses illimitées, éditeur et export de la vidéo complète, tout gratuitement. Une offre Pro arrivera pour ceux qui filment et publient souvent.",
    compare: "Comparer les offres",
  },
  faq: {
    eyebrow: "Questions fréquentes",
    title: "Les réponses, en bref.",
    items: (times: string) => [
      {
        q: "Combien coûte Danamus ?",
        a: "Danamus est gratuit, avec des analyses illimitées : vous pouvez analyser, peaufiner et exporter autant de matchs que vous voulez. Une offre Pro avec des fonctions en plus arrivera plus tard, l'offre gratuite restera.",
      },
      {
        q: "Combien de temps dure l'analyse ?",
        a: `L'analyse se fait sur votre appareil, sa vitesse dépend donc de sa puissance. Durées indicatives : ${times}.`,
      },
      {
        q: "L'app ne s'ouvre pas au premier lancement : que faire ?",
        a: "Danamus est en bêta et n'est pas encore signé par Apple et Microsoft, le système affiche donc un avertissement. Sur Mac, glissez Danamus dans Applications, ouvrez-le une fois, puis allez dans Réglages Système → Confidentialité et sécurité et choisissez « Ouvrir quand même ». Sur Windows, sur l'avertissement « Windows a protégé votre ordinateur », choisissez « Informations complémentaires » puis « Exécuter quand même ».",
      },
      {
        q: "Danamus est-il disponible pour iPhone et Android ?",
        a: "La version iPhone arrive bientôt. La version Android est prévue après l'iPhone. En attendant, vous pouvez filmer le match avec n'importe quel téléphone et l'analyser sur Mac ou Windows.",
      },
    ],
  },
  finalCta: {
    title: "Votre prochain match, revoyez-le sans les pauses.",
    lead: "Danamus pour Mac et Windows, gratuit. iPhone bientôt disponible.",
  },
  editorDemo: {
    label: "Démo de l'éditeur Danamus : un vrai match avec les échanges trouvés surlignés en vert. Vous pouvez mettre en pause et faire défiler la timeline.",
    status: "Aujourd'hui · Prêt",
    play: "Lire",
    pause: "Pause",
    export: "Exporter",
    segment: "Segment {i} sur {n}",
    segmentInText: "segment {i} sur {n}",
    pauseInText: "pause",
    timeline: "Timeline du match",
    position: "{time} sur {length}, {where}",
    startHere: "Début ici",
    endHere: "Fin ici",
  },
  clip: { play: "Lire la vidéo" },
  media: {
    placeholder: "Image provisoire, en attente de la vraie capture.",
    alt: {
      "demo-match": "Vidéo du match Kim Kum Yong contre Christina Kallberg, dans l'éditeur de démonstration.",
      "demo-poster": "Le match Kim Kum Yong contre Christina Kallberg pendant un échange.",
      "clip-macos-editor": "Vidéo : dans l'éditeur sur Mac, le match défile sur le premier échange, puis on choisit le troisième dans la liste des segments.",
      "poster-macos-editor": "Danamus sur Mac : l'éditeur du match Kim Kum Yong contre Christina Kallberg, avec les 19 échanges sur la timeline.",
      "ios-editor": "Danamus sur iPhone : l'éditeur avec la vidéo du match, la timeline et le segment 1 sur 11.",
      "ios-fullscreen": "Danamus sur iPhone : l'aperçu du match en plein écran.",
    },
  },
  pricing: {
    title: "Tarifs · Danamus",
    description: "Danamus est gratuit : analyse, éditeur et export de la vidéo complète. L'offre Pro arrive bientôt.",
    eyebrow: "Tarifs",
    heading: "Choisissez votre offre.",
    lead: "L'offre Free suffit pour revoir vos matchs. Pro ajoute des outils pour ceux qui filment et publient beaucoup.",
    download: "Télécharger Danamus",
    onDevice: "Avec toutes les offres, l'analyse se fait sur votre appareil, et sa durée dépend beaucoup de l'appareil utilisé.",
    vat: "Prix TTC.",
    plans: {
      free: {
        intro: null,
        features: [
          "Analyses illimitées",
          "Détection automatique des échanges",
          "Éditeur pour peaufiner chaque échange",
          "Export de la vidéo avec tous les échanges",
        ],
      },
      pro: {
        intro: "Tout ce qu'il y a dans Free, plus :",
        features: [
          "Export de chaque échange en clip séparé",
          "Analyse Pro, plus précise",
          "File d'analyse : ajoutez plusieurs vidéos et Danamus les traite l'une après l'autre",
          "Publication automatique sur YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "Brouillon : ce texte n'est pas encore définitif et sera revu avant publication.",
    updated: "Dernière mise à jour :",
    translationNotice: "Ceci est une traduction fournie pour plus de commodité. Seule la version italienne fait foi :",
    translationLink: "la lire en italien",
    privacyTitle: "Politique de confidentialité · Danamus",
    privacyDescription:
      "Comment le site et l'app Danamus traitent les données personnelles : l'analyse des vidéos se fait sur votre appareil, le site n'utilise pas de cookies et les statistiques d'utilisation de l'app sont facultatives.",
    privacyHeading: "Politique de confidentialité",
    termsTitle: "Conditions d'utilisation · Danamus",
    termsDescription: "Les conditions d'utilisation du site et de l'app Danamus.",
    termsHeading: "Conditions d'utilisation",
  },
  download: {
    title: (name: string) => `Téléchargement pour ${name} · Danamus`,
    description: (name: string) => `Téléchargement de Danamus pour ${name}.`,
    heading: "Le téléchargement a commencé",
    started: (name: string) => `Vous téléchargez Danamus pour ${name}. Si le téléchargement ne démarre pas,`,
    retry: "téléchargez-le ici",
    unsigned: "Danamus est en bêta et n'est pas encore signé par Apple et Microsoft, le système affiche donc un avertissement au premier lancement. Voici comment l'ouvrir, une seule fois :",
    macSteps: [
      "Ouvrez le fichier téléchargé et glissez Danamus dans le dossier Applications.",
      "Ouvrez Danamus depuis le dossier Applications. Si le Mac indique qu'il ne peut pas vérifier l'app, choisissez « OK ».",
      "Ouvrez Réglages Système → Confidentialité et sécurité, descendez en bas et choisissez « Ouvrir quand même ».",
    ],
    windowsSteps: [
      "Ouvrez le fichier téléchargé.",
      "Si « Windows a protégé votre ordinateur » s'affiche, choisissez « Informations complémentaires ».",
      "Choisissez « Exécuter quand même » et suivez l'installation.",
    ],
    home: "Retour à l'accueil",
  },
};

export default fr;
