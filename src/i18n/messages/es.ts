import type { Messages } from "./it";

const es: Messages = {
  meta: {
    "title": "Danamus · Corta gratis las pausas de tus vídeos de ping pong",
    "description": "Danamus encuentra los peloteos en el vídeo de tu partido de tenis de mesa (ping pong) y quita las pausas. Análisis gratis en tu dispositivo, sin subidas. Para Mac y Windows."
  },
  common: {
    skipToContent: "Ir al contenido",
    comingSoon: "Muy pronto",
    beta: "Beta",
    space: " ",
  },
  nav: {
    "label": "Principal",
    "howItWorks": "Cómo funciona",
    "features": "Qué puedes hacer",
    "faq": "Preguntas",
    "pricing": "Precios",
    "homeTop": "Danamus, volver al inicio",
    "home": "Danamus, página principal"
  },
  footer: {
    "label": "Información",
    "download": "Descargar",
    "faq": "Preguntas frecuentes",
    "pricing": "Precios",
    "privacy": "Privacidad",
    "terms": "Términos",
    "language": "Idioma",
    "footage": "Imágenes, cortadas y recortadas:"
  },
  cta: {
    "short": "Descargar",
    "generic": "Descargar gratis",
    "mac": "Descargar gratis para Mac",
    "windows": "Descargar gratis para Windows",
    "macNote": "Mac con chip de Apple",
    "other": "Otras plataformas",
    "send": "Enviar el enlace al ordenador",
    "copied": "Enlace copiado"
  },
  hero: {
    title: "Solo juego. Cero pausas.",
    lead: "Tu ping pong cortado automáticamente. Gratis, en tu dispositivo.",
    try: "Pruébalo: desliza la línea de tiempo.",
  },
  how: {
    "title": "Tres pasos, sin editar vídeo.",
    "steps": [
      {
        "title": "Elige el vídeo",
        "text": "El que grabaste con el móvil."
      },
      {
        "title": "Danamus encuentra los peloteos",
        "text": "Marcas la mesa y el análisis hace el resto."
      },
      {
        "title": "Retoca y exporta",
        "text": "Un vídeo solo con el juego, listo para ver."
      }
    ],
    "shots": "Pantallas de la app en iPhone, muy pronto.",
    "timesButton": "Tiempos de análisis orientativos",
    "timesTitle": "Cuánto dura el análisis",
    "timesNote": "Tiempos orientativos: también dependen de la duración y la resolución del vídeo."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "aproximadamente la mitad de la duración del vídeo" },
    { device: "Mac mini M4", time: "aproximadamente un tercio de la duración del vídeo" },
    { device: "PC con Windows y NVIDIA GTX 1660 Super", time: "menos de la mitad de la duración del vídeo" },
  ],
  features: {
    "title": "Guarda tus mejores puntos y comparte lo bueno.",
    "freeInBeta": "Gratis durante la beta",
    "favorites": {
      "title": "Guarda favoritos",
      "text": "Una estrella en los buenos peloteos y los tienes todos en una página.",
      "rally": "Peloteo",
      "star": "Favorito, peloteo"
    },
    "vertical": {
      "title": "Vídeos verticales para redes",
      "text": "El formato 9:16 sigue a los jugadores, listo para publicar.",
      "example": "Ejemplo de exportación vertical."
    },
    "more": [
      "Ajusta cada peloteo",
      "Transiciones suaves",
      "Usa la app mientras exporta",
      "Tema claro y oscuro"
    ]
  },
  free: {
    "title": "Gratis. Y el vídeo se queda contigo.",
    "points": [
      {
        "title": "Análisis gratis",
        "text": "Durante la beta, todos los partidos que quieras, sin comprar minutos."
      },
      {
        "title": "Sin subidas",
        "text": "Tu vídeo no pasa por nuestros servidores."
      },
      {
        "title": "En tu dispositivo",
        "text": "En Mac y Windows. iPhone muy pronto."
      }
    ],
    "plans": "Comparar planes"
  },
  comparison: {
    "title": "¿Danamus o un servicio online?",
    "caption": "Danamus frente a los servicios de análisis en línea",
    "others": "Servicios online",
    "rows": [
      {
        "label": "Coste del análisis",
        "danamus": "Gratis y sin límites en beta",
        "others": "De pago, a menudo por minutos"
      },
      {
        "label": "Tu vídeo",
        "danamus": "Se queda en tu dispositivo",
        "others": "Hay que subirlo"
      },
      {
        "label": "Dónde se analiza",
        "danamus": "En tu móvil u ordenador",
        "others": "En sus servidores"
      },
      {
        "label": "Antes de empezar",
        "danamus": "Sin subidas",
        "others": "Esperas la subida"
      }
    ]
  },
  faq: {
    title: "Preguntas frecuentes",
    items: (times: string) => [
      {
        q: "¿Cuánto cuesta Danamus?",
        a: "Durante la beta el análisis es gratis e ilimitado. Más adelante habrá un plan Pro: el gratuito se mantiene, pero podrá tener límites.",
      },
      {
        q: "¿Se sube mi vídeo a internet?",
        a: "No. El análisis se hace en tu dispositivo y el vídeo solo sale si lo compartes.",
      },
      {
        q: "¿En qué dispositivos funciona?",
        a: "Mac con chip de Apple y Windows. iPhone llega pronto y Android está previsto después. Puedes grabar con cualquier móvil.",
      },
      {
        q: "¿Cuánto tarda el análisis?",
        a: "Depende de tu dispositivo. Orientativamente: {times}.".replace("{times}", times),
      },
      {
        q: "Windows muestra un aviso: ¿qué hago?",
        a: "La beta para Windows aún no está firmada. Elige \"Más información\" y luego \"Ejecutar de todas formas\".",
      },
    ],
  },
  finalCta: {
    "title": "Mira tu próximo partido sin pausas.",
    "lead": "Gratis para Mac y Windows."
  },
  editorDemo: {
    label: "Demo del editor de Danamus: un partido real con los peloteos encontrados resaltados en verde. Puedes pausar y desplazar la línea de tiempo.",
    status: "Hoy · Listo",
    play: "Reproducir",
    pause: "Pausa",
    export: "Exportar",
    segment: "Segmento {i} de {n}",
    segmentInText: "segmento {i} de {n}",
    pauseInText: "pausa",
    timeline: "Línea de tiempo del partido",
    position: "{time} de {length}, {where}",
    startHere: "Empezar aquí",
    endHere: "Terminar aquí",
  },
  clip: { play: "Reproducir el vídeo", pause: "Pausar el vídeo" },
  media: {
    placeholder: "Imagen provisional, a la espera de la captura real.",
    alt: {
      "match": "Vídeo de un partido de tenis de mesa sin pausas entre peloteos.",
      "how": "Danamus en iPhone: desde elegir el vídeo hasta los peloteos.",
      "how-poster": "Danamus en iPhone: desde elegir el vídeo hasta los peloteos.",
      "match-poster": "Un peloteo de un partido de tenis de mesa.",
    },
  },
  pricing: {
    title: "Precios · Danamus",
    description: "Durante la beta Danamus es gratis: análisis, editor y exportación del vídeo completo. El plan Pro llegará muy pronto.",
    heading: "Elige tu plan.",
    lead: "El plan Free basta para volver a ver tus partidos. Pro añade herramientas para quien graba y publica mucho.",
    download: "Descargar Danamus",
    onDevice: "En todos los planes el análisis se hace en tu dispositivo, y su duración depende mucho del dispositivo que uses.",
    vat: "Precios con IVA incluido.",
    plans: {
      free: {
        intro: null,
        features: [
          "Análisis ilimitados durante la beta",
          "Detección automática de los peloteos",
          "Editor para retocar cada peloteo",
          "Exportación del vídeo con todos los peloteos",
          "Favoritos y exportación vertical, gratis durante la beta",
        ],
      },
      pro: {
        intro: "Todo lo que hay en Free, y además:",
        features: [
          "Exportación de cada peloteo como clip independiente",
          "Análisis Pro, más preciso",
          "Cola de análisis: añade varios vídeos y Danamus los procesa uno tras otro",
          "Subida automática a YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "Borrador: este texto todavía no es definitivo y se revisará antes de su publicación.",
    updated: "Última actualización:",
    translationNotice: "Esta es una traducción ofrecida por comodidad. Prevalece la versión en italiano:",
    translationLink: "leerla en italiano",
    privacyTitle: "Política de privacidad · Danamus",
    privacyDescription:
      "Cómo tratan los datos personales el sitio y la app Danamus: el análisis de los vídeos se hace en tu dispositivo, el sitio no usa cookies y las estadísticas de uso de la app son opcionales.",
    privacyHeading: "Política de privacidad",
    termsTitle: "Términos del servicio · Danamus",
    termsDescription: "Las condiciones para usar el sitio y la app Danamus.",
    termsHeading: "Términos del servicio",
  },
  download: {
    title: (name: string) => `Descarga para ${name} · Danamus`,
    description: (name: string) => `Descarga de Danamus para ${name}.`,
    heading: "La descarga ha empezado",
    started: (name: string) => `Estás descargando Danamus para ${name}. Si la descarga no empieza,`,
    retry: "descárgalo aquí",
    unsigned: "Danamus está en beta y todavía no está firmado por Microsoft, así que la primera vez Windows muestra un aviso. Se abre así, una sola vez:",
    windowsSteps: [
      "Abre el archivo descargado.",
      "Si aparece \"Windows protegió su PC\", elige \"Más información\".",
      "Elige \"Ejecutar de todas formas\" y sigue la instalación.",
    ],
    home: "Volver al inicio",
  },
  downloadAll: {
    "title": "Descargar Danamus · Mac y Windows",
    "description": "Descarga Danamus gratis para Mac y Windows. iPhone muy pronto.",
    "heading": "Descargar Danamus",
    "lead": "Elige tu sistema."
  },
};

export default es;
