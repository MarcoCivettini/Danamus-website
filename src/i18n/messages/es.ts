import type { Messages } from "./it";

const es: Messages = {
  meta: {
    title: "Danamus · Mira solo el juego de tus partidos de tenis de mesa",
    description:
      "Grabas el partido con el móvil, Danamus encuentra los peloteos y corta las pausas. El análisis se hace en tu dispositivo. Beta gratuita para Mac y Windows, iPhone muy pronto.",
  },
  common: {
    skipToContent: "Ir al contenido",
    comingSoon: "Muy pronto",
    beta: "Beta",
    space: " ",
  },
  nav: {
    label: "Principal",
    howItWorks: "Cómo funciona",
    audience: "Para quién es",
    pricing: "Precios",
    download: "Descargar",
    homeTop: "Danamus, volver al inicio",
    home: "Danamus, página principal",
  },
  footer: {
    label: "Información",
    faq: "Preguntas frecuentes",
    pricing: "Precios",
    privacy: "Privacidad",
    terms: "Términos",
    language: "Idioma",
  },
  cta: {
    otherVersions: "Otras versiones",
    allVersions: "Todas las versiones",
    mac: "Descargar para Mac",
    windows: "Descargar para Windows",
    iphone: "Descargar para iPhone",
  },
  hero: {
    headline: ["Mira", "solo", "el", "juego."],
    nowrapFrom: 2,
    lead: "Pon el móvil en el trípode y graba el partido. Danamus encuentra los peloteos y corta las pausas, así ves solo los puntos jugados.",
    note: "Beta gratuita para Mac y Windows. iPhone muy pronto.",
  },
  problem: {
    eyebrow: "Por qué Danamus",
    title: "Veinte minutos de vídeo, cinco de juego.",
    figures: [
      { value: "20 min", label: "el vídeo de un partido típico" },
      { value: "5 min", label: "el tiempo que se juega de verdad" },
      { value: "1 hora", label: "aproximadamente, para cortarlo a mano" },
    ],
    body: "Verte jugar es la forma más rápida de entender cómo juegas: dónde fallas el saque, cuándo te quedas demasiado lejos de la mesa. El problema es todo lo demás. Un peloteo dura de media 3 o 4 segundos, y entre punto y punto hay pelotas que recoger, pausas y cambios de lado. Volver a ver la grabación entera significa esperar quince minutos para ver cinco.",
  },
  timeline: {
    duration: (m: number, s: number) => `${m} ${m === 1 ? "minuto" : "minutos"} y ${s} segundos`,
    figure: (match: string, total: string, play: string) =>
      `Un partido real, ${match}: ${total} de vídeo, ${play} de juego. El resto son pausas.`,
    recording: "La grabación",
    playOnly: "Solo el juego",
    removed: (time: string) => `−${time} de pausas`,
    rallies: "Peloteos",
    pauses: "Pausas",
    replay: "Volver a ver",
    caption: (match: string) => `Un partido real: ${match}. El juego es cerca de una cuarta parte del vídeo, como en un partido típico.`,
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "Del vídeo entero al juego solo.",
    lead: "Danamus lo hace casi todo solo. Si quieres un resultado perfecto, retocas los detalles en el editor.",
    steps: [
      { title: "Elige el vídeo", text: "Abre la grabación desde el móvil o el ordenador. El archivo se queda donde está." },
      { title: "Marca la mesa", text: "Arrastras las esquinas alrededor de la mesa, así el análisis mira solo ahí e ignora el resto de la sala." },
      {
        title: "Danamus encuentra los peloteos",
        text: "El modelo sigue la pelota fotograma a fotograma y separa el juego de las pausas. Mientras tanto puedes trabajar en otros proyectos.",
        note: "El análisis se hace en tu dispositivo: la velocidad depende de su potencia.",
      },
      { title: "Retoca a mano", text: "Cada peloteo es un segmento en la línea de tiempo. Lo alargas si se cortó antes de tiempo y lo descartas si es una pausa. El editor está pensado para partidos de tenis de mesa." },
      { title: "Exporta", text: "Guardas un vídeo solo con los peloteos, en Fotos o en el disco, listo para volver a verlo o enviarlo a tus amigos." },
    ],
    timesButton: "Tiempos de análisis orientativos",
    timesTitle: "Cuánto dura el análisis",
    timesNote: "Tiempos orientativos: también dependen de la duración y la resolución del vídeo.",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "aproximadamente la mitad de la duración del vídeo" },
    { device: "Mac mini M4", time: "aproximadamente un tercio de la duración del vídeo" },
    { device: "PC con Windows y NVIDIA GTX 1660 Super", time: "menos de la mitad de la duración del vídeo" },
  ],
  audience: {
    eyebrow: "Para quién es",
    title: "Un móvil, un trípode, el partido.",
    groups: [
      { title: "Creadores", text: "Llevas el tenis de mesa a las redes con vídeos hechos de peloteos, sin pasarte la noche editando." },
      { title: "Quien entrena", text: "Te grabas, ves solo los puntos y entiendes qué cambiar antes del próximo entrenamiento." },
      { title: "Quien quiere volver a verse", text: "Encuentras los mejores puntos del partido con tus amigos y se los mandas esa misma noche." },
    ],
  },
  privacy: {
    eyebrow: "En tu dispositivo",
    title: "El partido sigue siendo tuyo.",
    lead: "El análisis se hace en tu móvil o en tu ordenador, también en el plan gratuito. El vídeo no pasa por nuestros servidores y solo sale del dispositivo cuando decides compartirlo.",
    figure: "Esquema: el vídeo, el análisis y el vídeo cortado se quedan en tu móvil u ordenador. No se sube nada a ningún servidor.",
    device: "Tu móvil u ordenador",
    flow: ["Vídeo", "Análisis", "Vídeo cortado"],
    server: "Servidor",
    noUpload: "Sin subidas",
  },
  platforms: {
    title: "En el móvil o en el ordenador.",
    lead: "Puedes hacerlo todo desde el móvil, de la grabación a la exportación. Si prefieres una pantalla grande, Danamus también funciona en Mac y Windows.",
  },
  comparison: {
    eyebrow: "Comparación",
    title: "Por qué analizar en tu dispositivo.",
    caption: "Danamus comparado con los servicios de análisis en línea",
    others: "Servicios de análisis en línea",
    rows: [
      { label: "Análisis", danamus: "Ilimitados y gratis", others: "De pago, según los minutos de vídeo" },
      { label: "Subida", danamus: "Ninguna: el vídeo se queda en el dispositivo", others: "Tienes que subir todo el vídeo" },
      { label: "Dónde se hace el análisis", danamus: "En tu móvil u ordenador", others: "En sus servidores" },
      { label: "Espera", danamus: "Empieza enseguida", others: "Primero la subida, luego la cola" },
      { label: "Editor", danamus: "Integrado, pensado para el tenis de mesa", others: "Genérico o inexistente" },
    ],
  },
  pricingTeaser: {
    eyebrow: "Precios",
    title: "Gratis para volver a ver tus partidos.",
    lead: "Análisis ilimitados, editor y exportación del vídeo completo, todo gratis. Para quien graba y publica a menudo llegará el plan Pro.",
    compare: "Comparar planes",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Las respuestas, en breve.",
    items: (times: string) => [
      {
        q: "¿Cuánto cuesta Danamus?",
        a: "Danamus es gratis, con análisis ilimitados: puedes analizar, retocar y exportar todos los partidos que quieras. Más adelante llegará un plan Pro con funciones extra; el plan gratuito se mantiene.",
      },
      {
        q: "¿Cuánto dura el análisis?",
        a: `El análisis se hace en tu dispositivo, así que la velocidad depende de su potencia. Tiempos orientativos: ${times}.`,
      },
      {
        q: "La app no se abre la primera vez: ¿qué hago?",
        a: "Danamus está en beta y todavía no está firmado por Apple y Microsoft, así que el sistema muestra un aviso. En el Mac arrastra Danamus a Aplicaciones, ábrelo una vez y luego ve a Ajustes del Sistema → Privacidad y seguridad y elige \"Abrir igualmente\". En Windows, en el aviso \"Windows protegió su PC\", elige \"Más información\" y luego \"Ejecutar de todas formas\".",
      },
      {
        q: "¿Danamus está disponible para iPhone y Android?",
        a: "La versión para iPhone llegará muy pronto. La de Android está prevista después de la de iPhone. Por ahora puedes grabar el partido con cualquier móvil y analizarlo en Mac o Windows.",
      },
    ],
  },
  finalCta: {
    title: "Tu próximo partido, míralo sin pausas.",
    lead: "Danamus para Mac y Windows, gratis. iPhone muy pronto.",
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
  clip: { play: "Reproducir el vídeo" },
  media: {
    placeholder: "Imagen provisional, a la espera de la captura real.",
    alt: {
      "demo-match": "Vídeo del partido Kim Kum Yong contra Christina Kallberg, en el editor de demostración.",
      "demo-poster": "El partido Kim Kum Yong contra Christina Kallberg durante un peloteo.",
      "clip-macos-editor": "Vídeo: en el editor del Mac el partido avanza por el primer peloteo y luego se elige el tercero en la lista de segmentos.",
      "poster-macos-editor": "Danamus en Mac: el editor del partido Kim Kum Yong contra Christina Kallberg, con los 19 peloteos en la línea de tiempo.",
      "ios-editor": "Danamus en iPhone: el editor con el vídeo del partido, la línea de tiempo y el segmento 1 de 11.",
      "ios-fullscreen": "Danamus en iPhone: la vista previa del partido a pantalla completa.",
    },
  },
  pricing: {
    title: "Precios · Danamus",
    description: "Danamus es gratis: análisis, editor y exportación del vídeo completo. El plan Pro llegará muy pronto.",
    eyebrow: "Precios",
    heading: "Elige tu plan.",
    lead: "El plan Free basta para volver a ver tus partidos. Pro añade herramientas para quien graba y publica mucho.",
    download: "Descargar Danamus",
    onDevice: "En todos los planes el análisis se hace en tu dispositivo, y su duración depende mucho del dispositivo que uses.",
    vat: "Precios con IVA incluido.",
    plans: {
      free: {
        intro: null,
        features: [
          "Análisis ilimitados",
          "Detección automática de los peloteos",
          "Editor para retocar cada peloteo",
          "Exportación del vídeo con todos los peloteos",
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
    unsigned: "Danamus está en beta y todavía no está firmado por Apple y Microsoft, así que la primera vez el sistema muestra un aviso. Se abre así, una sola vez:",
    macSteps: [
      "Abre el archivo descargado y arrastra Danamus a la carpeta Aplicaciones.",
      "Abre Danamus desde la carpeta Aplicaciones. Si el Mac dice que no puede verificar la app, elige \"OK\".",
      "Abre Ajustes del Sistema → Privacidad y seguridad, desplázate hasta el final y elige \"Abrir igualmente\".",
    ],
    windowsSteps: [
      "Abre el archivo descargado.",
      "Si aparece \"Windows protegió su PC\", elige \"Más información\".",
      "Elige \"Ejecutar de todas formas\" y sigue la instalación.",
    ],
    home: "Volver al inicio",
  },
};

export default es;
