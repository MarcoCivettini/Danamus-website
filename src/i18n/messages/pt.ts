import type { Messages } from "./it";

const pt: Messages = {
  meta: {
    "title": "Danamus · Corte de graça as pausas dos vídeos de pingue-pongue",
    "description": "O Danamus encontra as trocas de bola no vídeo da sua partida de tênis de mesa (ping pong) e tira as pausas. Análise grátis no seu dispositivo, sem upload. Para Mac e Windows."
  },
  common: {
    skipToContent: "Ir para o conteúdo",
    comingSoon: "Em breve",
    beta: "Beta",
    space: " ",
  },
  nav: {
    "label": "Principal",
    "howItWorks": "Como funciona",
    "features": "O que dá para fazer",
    "faq": "Perguntas",
    "pricing": "Preços",
    "homeTop": "Danamus, voltar ao topo",
    "home": "Danamus, página inicial"
  },
  footer: {
    "label": "Informações",
    "download": "Baixar",
    "faq": "Perguntas frequentes",
    "pricing": "Preços",
    "privacy": "Privacidade",
    "terms": "Termos",
    "language": "Idioma",
    "footage": "Imagens, cortadas e reenquadradas:"
  },
  cta: {
    "short": "Baixar",
    "generic": "Baixar grátis",
    "mac": "Baixar grátis para Mac",
    "windows": "Baixar grátis para Windows",
    "macNote": "Mac com chip Apple",
    "other": "Outras plataformas",
    "send": "Enviar o link ao computador",
    "copied": "Link copiado"
  },
  hero: {
    title: "Só jogo. Zero pausas.",
    lead: "Seu tênis de mesa cortado automaticamente. Grátis, no seu dispositivo.",
    try: "Experimente: arraste a linha do tempo.",
  },
  how: {
    "title": "Três passos, sem edição complicada.",
    "steps": [
      {
        "title": "Escolha o vídeo",
        "text": "Aquele que você gravou com o celular."
      },
      {
        "title": "O Danamus encontra as trocas de bola",
        "text": "Você marca a mesa e a análise faz o resto."
      },
      {
        "title": "Ajuste e exporte",
        "text": "Um vídeo só com o jogo, pronto para rever."
      }
    ],
    "shots": "Telas do app no iPhone, em breve.",
    "timesButton": "Tempos de análise aproximados",
    "timesTitle": "Quanto tempo leva a análise",
    "timesNote": "Tempos aproximados: também dependem da duração e da resolução do vídeo."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "cerca de metade da duração do vídeo" },
    { device: "Mac mini M4", time: "cerca de um terço da duração do vídeo" },
    { device: "PC Windows com NVIDIA GTX 1660 Super", time: "menos da metade da duração do vídeo" },
  ],
  features: {
    "title": "Guarde os melhores pontos e compartilhe o que importa.",
    "freeInBeta": "Grátis durante o beta",
    "favorites": {
      "title": "Salve favoritos",
      "text": "Uma estrela nas boas trocas de bola e você acha todas numa página.",
      "rally": "Troca",
      "star": "Favorito, troca"
    },
    "vertical": {
      "title": "Vídeos verticais para as redes",
      "text": "O formato 9:16 acompanha os jogadores, pronto para publicar.",
      "example": "Exemplo de exportação vertical."
    },
    "more": [
      "Ajuste cada troca",
      "Transições suaves",
      "Use o app enquanto exporta",
      "Tema claro e escuro"
    ]
  },
  free: {
    "title": "Grátis. E o vídeo fica com você.",
    "points": [
      {
        "title": "Análise grátis",
        "text": "Durante o beta, quantas partidas quiser, sem comprar minutos."
      },
      {
        "title": "Sem upload",
        "text": "Seu vídeo não passa pelos nossos servidores."
      },
      {
        "title": "No seu dispositivo",
        "text": "No Mac e no Windows. iPhone em breve."
      }
    ],
    "plans": "Comparar planos"
  },
  comparison: {
    "title": "Danamus ou um serviço online?",
    "caption": "Danamus comparado a serviços de análise online",
    "others": "Serviços online",
    "rows": [
      {
        "label": "Custo da análise",
        "danamus": "Grátis e sem limites no beta",
        "others": "Paga, muitas vezes por minuto"
      },
      {
        "label": "Seu vídeo",
        "danamus": "Fica no seu dispositivo",
        "others": "Precisa ser enviado"
      },
      {
        "label": "Onde é analisado",
        "danamus": "No seu celular ou computador",
        "others": "Nos servidores deles"
      },
      {
        "label": "Antes de começar",
        "danamus": "Sem upload",
        "others": "Você espera o envio"
      }
    ]
  },
  faq: {
    title: "Perguntas frequentes",
    items: (times: string) => [
      {
        q: "Quanto custa o Danamus?",
        a: "Durante o beta, a análise é grátis e ilimitada. No futuro haverá um plano Pro: o gratuito continua, mas poderá ter limites.",
      },
      {
        q: "Meu vídeo é enviado para a internet?",
        a: "Não. A análise acontece no seu dispositivo e o vídeo só sai se você compartilhar.",
      },
      {
        q: "Em quais dispositivos funciona?",
        a: "Mac com chip Apple e Windows. O iPhone vem em breve e o Android está previsto depois. Você pode gravar com qualquer celular.",
      },
      {
        q: "Quanto tempo leva a análise?",
        a: "Depende do seu dispositivo. Aproximadamente: {times}.".replace("{times}", times),
      },
      {
        q: "O Windows mostra um aviso: o que faço?",
        a: "O beta para Windows ainda não é assinado. Escolha \"Mais informações\" e depois \"Executar assim mesmo\".",
      },
    ],
  },
  finalCta: {
    "title": "Reveja sua próxima partida sem pausas.",
    "lead": "Grátis para Mac e Windows."
  },
  editorDemo: {
    label: "Demonstração do editor do Danamus: uma partida de verdade com as trocas de bola encontradas destacadas em verde. Você pode pausar e rolar a linha do tempo.",
    status: "Hoje · Pronto",
    play: "Reproduzir",
    pause: "Pausar",
    export: "Exportar",
    segment: "Segmento {i} de {n}",
    segmentInText: "segmento {i} de {n}",
    pauseInText: "pausa",
    timeline: "Linha do tempo da partida",
    position: "{time} de {length}, {where}",
    startHere: "Começar aqui",
    endHere: "Terminar aqui",
  },
  clip: { play: "Reproduzir o vídeo", pause: "Pausar o vídeo" },
  media: {
    placeholder: "Imagem provisória, aguardando a captura real.",
    alt: {
      "match": "Vídeo de uma partida de tênis de mesa sem pausas entre as trocas de bola.",
      "how": "Danamus no iPhone: da escolha do vídeo às trocas de bola.",
      "how-poster": "Danamus no iPhone: da escolha do vídeo às trocas de bola.",
      "match-poster": "Uma troca de bola em uma partida de tênis de mesa.",
    },
  },
  pricing: {
    title: "Preços · Danamus",
    description: "Durante o beta o Danamus é grátis: análise, editor e exportação do vídeo completo. O plano Pro chega em breve.",
    heading: "Escolha seu plano.",
    lead: "O plano Free basta para rever suas partidas. O Pro adiciona ferramentas para quem grava e publica muito.",
    download: "Baixar o Danamus",
    onDevice: "Em todos os planos a análise acontece no seu dispositivo, e a duração depende muito do dispositivo que você usa.",
    vat: "Preços com impostos incluídos.",
    plans: {
      free: {
        intro: null,
        features: [
          "Análises ilimitadas durante o beta",
          "Detecção automática das trocas de bola",
          "Editor para ajustar cada troca de bola",
          "Exportação do vídeo com todas as trocas de bola",
          "Favoritos e exportação vertical, grátis durante o beta",
        ],
      },
      pro: {
        intro: "Tudo o que tem no Free, e mais:",
        features: [
          "Exportação de cada troca de bola como clipe separado",
          "Análise Pro, mais precisa",
          "Fila de análise: adicione vários vídeos e o Danamus processa um depois do outro",
          "Envio automático para o YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "Rascunho: este texto ainda não é definitivo e será revisado antes da publicação.",
    updated: "Última atualização:",
    translationNotice: "Esta é uma tradução oferecida por conveniência. Prevalece a versão em italiano:",
    translationLink: "ler em italiano",
    privacyTitle: "Aviso de privacidade · Danamus",
    privacyDescription:
      "Como o site e o app Danamus tratam os dados pessoais: a análise dos vídeos acontece no seu dispositivo, o site não usa cookies e as estatísticas de uso do app são opcionais.",
    privacyHeading: "Aviso de privacidade",
    termsTitle: "Termos de serviço · Danamus",
    termsDescription: "As condições para usar o site e o app Danamus.",
    termsHeading: "Termos de serviço",
  },
  download: {
    title: (name: string) => `Download para ${name} · Danamus`,
    description: (name: string) => `Download do Danamus para ${name}.`,
    heading: "O download começou",
    started: (name: string) => `Você está baixando o Danamus para ${name}. Se o download não começar,`,
    retry: "baixe aqui",
    unsigned: "O Danamus está em beta e ainda não é assinado pela Microsoft, então na primeira vez o Windows mostra um aviso. Ele se abre assim, uma única vez:",
    windowsSteps: [
      "Abra o arquivo baixado.",
      "Se aparecer \"O Windows protegeu o computador\", escolha \"Mais informações\".",
      "Escolha \"Executar assim mesmo\" e siga a instalação.",
    ],
    home: "Voltar para o início",
  },
  downloadAll: {
    "title": "Baixar Danamus · Mac e Windows",
    "description": "Baixe o Danamus grátis para Mac e Windows. iPhone em breve.",
    "heading": "Baixar o Danamus",
    "lead": "Escolha o seu sistema."
  },
};

export default pt;
