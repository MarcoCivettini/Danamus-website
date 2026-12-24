import type { Messages } from "./it";

const fr: Messages = {
  meta: {
    "title": "Danamus · Coupez gratuitement les pauses de vos vidéos de ping-pong",
    "description": "Danamus trouve les échanges dans la vidéo de votre match de tennis de table (ping-pong) et retire les pauses. Analyse gratuite sur votre appareil, sans envoi. Pour Mac et Windows."
  },
  common: {
    skipToContent: "Aller au contenu",
    comingSoon: "Bientôt disponible",
    beta: "Bêta",
    space: " ",
  },
  nav: {
    "label": "Principale",
    "howItWorks": "Comment ça marche",
    "features": "Ce qu'on en fait",
    "faq": "Questions",
    "pricing": "Tarifs",
    "homeTop": "Danamus, retour en haut",
    "home": "Danamus, page d'accueil"
  },
  footer: {
    "label": "Informations",
    "download": "Télécharger",
    "faq": "Questions fréquentes",
    "pricing": "Tarifs",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "language": "Langue",
    "footage": "Images, coupées et recadrées :"
  },
  cta: {
    "short": "Télécharger",
    "generic": "Télécharger gratuitement",
    "mac": "Télécharger gratuitement pour Mac",
    "windows": "Télécharger gratuitement pour Windows",
    "macNote": "Mac avec puce Apple",
    "other": "Autres plateformes",
    "send": "Envoyer le lien à mon ordinateur",
    "copied": "Lien copié"
  },
  hero: {
    title: "Que du jeu. Zéro pause.",
    lead: "Votre ping-pong monté automatiquement. Gratuit, sur votre appareil.",
    try: "Essayez : faites défiler la timeline.",
  },
  how: {
    "title": "Trois étapes, sans montage.",
    "steps": [
      {
        "title": "Choisissez la vidéo",
        "text": "Celle filmée avec votre téléphone."
      },
      {
        "title": "Danamus trouve les échanges",
        "text": "Délimitez la table, l'analyse fait le reste."
      },
      {
        "title": "Retouchez et exportez",
        "text": "Une vidéo avec seulement le jeu, prête à revoir."
      }
    ],
    "shots": "Écrans de l'app sur iPhone, bientôt disponible.",
    "timesButton": "Durées d'analyse indicatives",
    "timesTitle": "Combien de temps dure l'analyse",
    "timesNote": "Durées indicatives : elles dépendent aussi de la durée et de la résolution de la vidéo."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "environ la moitié de la durée de la vidéo" },
    { device: "Mac mini M4", time: "environ un tiers de la durée de la vidéo" },
    { device: "PC Windows avec NVIDIA GTX 1660 Super", time: "moins de la moitié de la durée de la vidéo" },
  ],
  features: {
    "title": "Gardez vos plus beaux points, partagez le meilleur.",
    "freeInBeta": "Gratuit pendant la bêta",
    "favorites": {
      "title": "Enregistrez vos favoris",
      "text": "Une étoile sur les beaux échanges et vous les retrouvez sur une page.",
      "rally": "Échange",
      "star": "Favori, échange"
    },
    "vertical": {
      "title": "Vidéos verticales pour les réseaux",
      "text": "Le format 9:16 suit les joueurs, prêt à publier.",
      "example": "Exemple d'export vertical."
    },
    "more": [
      "Chaque échange ajustable",
      "Transitions douces",
      "L'app reste libre pendant l'export",
      "Thème clair et sombre"
    ]
  },
  free: {
    "title": "Gratuit. Et votre vidéo reste chez vous.",
    "points": [
      {
        "title": "Analyse gratuite",
        "text": "Pendant la bêta, autant de matchs que vous voulez, sans minutes à acheter."
      },
      {
        "title": "Aucun envoi",
        "text": "Votre vidéo ne passe jamais par nos serveurs."
      },
      {
        "title": "Sur votre appareil",
        "text": "Sur Mac et Windows. iPhone bientôt."
      }
    ],
    "plans": "Comparer les offres"
  },
  comparison: {
    "title": "Danamus ou un service en ligne ?",
    "caption": "Danamus face aux services d'analyse en ligne",
    "others": "Services en ligne",
    "rows": [
      {
        "label": "Coût de l'analyse",
        "danamus": "Gratuite et sans limite en bêta",
        "others": "Payante, souvent à la minute"
      },
      {
        "label": "Votre vidéo",
        "danamus": "Reste sur votre appareil",
        "others": "Doit être envoyée"
      },
      {
        "label": "Lieu de l'analyse",
        "danamus": "Sur votre téléphone ou ordinateur",
        "others": "Sur leurs serveurs"
      },
      {
        "label": "Avant de commencer",
        "danamus": "Aucun envoi",
        "others": "Vous attendez l'envoi"
      }
    ]
  },
  faq: {
    title: "Questions fréquentes",
    items: (times: string) => [
      {
        q: "Combien coûte Danamus ?",
        a: "Pendant la bêta, l'analyse est gratuite et illimitée. Une offre Pro arrivera : l'offre gratuite restera, mais pourra avoir des limites.",
      },
      {
        q: "Ma vidéo est-elle envoyée en ligne ?",
        a: "Non. L'analyse se fait sur votre appareil et la vidéo n'en sort que si vous la partagez.",
      },
      {
        q: "Sur quels appareils ça marche ?",
        a: "Mac avec puce Apple et Windows. iPhone arrive bientôt, Android est prévu ensuite. Vous pouvez filmer avec n'importe quel téléphone.",
      },
      {
        q: "Combien de temps dure l'analyse ?",
        a: "Cela dépend de votre appareil. À titre indicatif : {times}.".replace("{times}", times),
      },
      {
        q: "Windows affiche un avertissement : que faire ?",
        a: "La bêta Windows n'est pas encore signée. Choisissez « Informations complémentaires » puis « Exécuter quand même ».",
      },
    ],
  },
  finalCta: {
    "title": "Revoyez votre prochain match sans les pauses.",
    "lead": "Gratuit pour Mac et Windows."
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
  clip: { play: "Lire la vidéo", pause: "Mettre la vidéo en pause" },
  media: {
    placeholder: "Image provisoire, en attente de la vraie capture.",
    alt: {
      "match": "Vidéo d'un match de tennis de table sans pauses entre les échanges.",
      "how": "Danamus sur iPhone : du choix de la vidéo aux échanges trouvés.",
      "how-poster": "Danamus sur iPhone : du choix de la vidéo aux échanges trouvés.",
      "match-poster": "Un échange d'un match de tennis de table.",
    },
  },
  pricing: {
    title: "Tarifs · Danamus",
    description: "Pendant la bêta, Danamus est gratuit : analyse, éditeur et export de la vidéo complète. L'offre Pro arrive bientôt.",
    heading: "Choisissez votre offre.",
    lead: "L'offre Free suffit pour revoir vos matchs. Pro ajoute des outils pour ceux qui filment et publient beaucoup.",
    download: "Télécharger Danamus",
    onDevice: "Avec toutes les offres, l'analyse se fait sur votre appareil, et sa durée dépend beaucoup de l'appareil utilisé.",
    vat: "Prix TTC.",
    plans: {
      free: {
        intro: null,
        features: [
          "Analyses illimitées pendant la bêta",
          "Détection automatique des échanges",
          "Éditeur pour peaufiner chaque échange",
          "Export de la vidéo avec tous les échanges",
          "Favoris et export vertical, gratuits pendant la bêta",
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
    unsigned: "Danamus est en bêta et n'est pas encore signé par Microsoft, Windows affiche donc un avertissement au premier lancement. Voici comment l'ouvrir, une seule fois :",
    windowsSteps: [
      "Ouvrez le fichier téléchargé.",
      "Si « Windows a protégé votre ordinateur » s'affiche, choisissez « Informations complémentaires ».",
      "Choisissez « Exécuter quand même » et suivez l'installation.",
    ],
    home: "Retour à l'accueil",
  },
  downloadAll: {
    "title": "Télécharger Danamus · Mac et Windows",
    "description": "Téléchargez Danamus gratuitement pour Mac et Windows. iPhone bientôt disponible.",
    "heading": "Télécharger Danamus",
    "lead": "Choisissez votre système."
  },
};

export default fr;
