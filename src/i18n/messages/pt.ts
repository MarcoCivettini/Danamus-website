import type { Messages } from "./it";

const pt: Messages = {
  meta: {
    title: "Danamus · Assista só ao jogo das suas partidas de tênis de mesa",
    description:
      "Você grava a partida com o celular, o Danamus encontra as trocas de bola e corta as pausas. A análise acontece no seu dispositivo. Beta gratuito para Mac e Windows, iPhone em breve.",
  },
  common: {
    skipToContent: "Ir para o conteúdo",
    comingSoon: "Em breve",
    beta: "Beta",
    space: " ",
  },
  nav: {
    label: "Principal",
    howItWorks: "Como funciona",
    audience: "Para quem é",
    pricing: "Preços",
    download: "Baixar",
    homeTop: "Danamus, voltar ao topo",
    home: "Danamus, página inicial",
  },
  footer: {
    label: "Informações",
    faq: "Perguntas frequentes",
    pricing: "Preços",
    privacy: "Privacidade",
    terms: "Termos",
    language: "Idioma",
  },
  cta: {
    otherVersions: "Outras versões",
    allVersions: "Todas as versões",
    mac: "Baixar para Mac",
    windows: "Baixar para Windows",
    iphone: "Baixar para iPhone",
  },
  hero: {
    headline: ["Assista", "só", "ao", "jogo."],
    nowrapFrom: 2,
    lead: "Coloque o celular no tripé e grave a partida. O Danamus encontra as trocas de bola e corta as pausas, para você rever só os pontos jogados.",
    note: "Beta gratuito para Mac e Windows. iPhone em breve.",
  },
  problem: {
    eyebrow: "Por que o Danamus",
    title: "Vinte minutos de vídeo, cinco de jogo.",
    figures: [
      { value: "20 min", label: "o vídeo de uma partida típica" },
      { value: "5 min", label: "o tempo em que se joga de verdade" },
      { value: "1 hora", label: "mais ou menos, para cortar à mão" },
    ],
    body: "Se assistir é o jeito mais rápido de entender como você joga: onde erra o saque, quando fica longe demais da mesa. O problema é todo o resto. Uma troca de bola dura em média 3 ou 4 segundos, e entre um ponto e outro há bolas para buscar, pausas e trocas de lado. Rever a gravação inteira significa esperar quinze minutos para ver cinco.",
  },
  timeline: {
    duration: (m: number, s: number) => `${m} ${m === 1 ? "minuto" : "minutos"} e ${s} segundos`,
    figure: (match: string, total: string, play: string) =>
      `Uma partida de verdade, ${match}: ${total} de vídeo, ${play} de jogo. O resto são pausas.`,
    recording: "A gravação",
    playOnly: "Só o jogo",
    removed: (time: string) => `−${time} de pausas`,
    rallies: "Trocas de bola",
    pauses: "Pausas",
    replay: "Rever",
    caption: (match: string) => `Uma partida real: ${match}. O jogo é cerca de um quarto do vídeo, como numa partida típica.`,
  },
  how: {
    eyebrow: "Como funciona",
    title: "Do vídeo inteiro só ao jogo.",
    lead: "O Danamus faz quase tudo sozinho. Se você quer um resultado perfeito, ajusta os detalhes no editor.",
    steps: [
      { title: "Escolha o vídeo", text: "Abra a gravação no celular ou no computador. O arquivo fica onde está." },
      { title: "Marque a mesa", text: "Arraste os cantos ao redor da mesa, assim a análise olha só para ela e ignora o resto do ambiente." },
      {
        title: "O Danamus encontra as trocas de bola",
        text: "O modelo segue a bola quadro a quadro e separa o jogo das pausas. Enquanto isso, você pode trabalhar em outros projetos.",
        note: "A análise acontece no seu dispositivo: a velocidade depende da potência dele.",
      },
      { title: "Ajuste à mão", text: "Cada troca de bola é um segmento na linha do tempo. Você o estende se foi cortado cedo demais ou o descarta se for uma pausa. O editor foi pensado para partidas de tênis de mesa." },
      { title: "Exporte", text: "Você salva um vídeo só com as trocas de bola, em Fotos ou no disco, pronto para rever ou mandar para os amigos." },
    ],
    timesButton: "Tempos de análise aproximados",
    timesTitle: "Quanto tempo leva a análise",
    timesNote: "Tempos aproximados: também dependem da duração e da resolução do vídeo.",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "cerca de metade da duração do vídeo" },
    { device: "Mac mini M4", time: "cerca de um terço da duração do vídeo" },
    { device: "PC Windows com NVIDIA GTX 1660 Super", time: "menos da metade da duração do vídeo" },
  ],
  audience: {
    eyebrow: "Para quem é",
    title: "Um celular, um tripé, a partida.",
    groups: [
      { title: "Criadores", text: "Leve o tênis de mesa para as redes sociais com vídeos feitos de trocas de bola, sem passar a noite editando." },
      { title: "Quem treina", text: "Você se grava, revê só os pontos e entende o que mudar antes do próximo treino." },
      { title: "Quem quer se rever", text: "Encontre os melhores pontos da partida com os amigos e mande para eles na mesma noite." },
    ],
  },
  privacy: {
    eyebrow: "No seu dispositivo",
    title: "A partida continua sendo sua.",
    lead: "A análise acontece no seu celular ou no seu computador, também no plano gratuito. O vídeo não passa pelos nossos servidores e só sai do dispositivo quando você decide compartilhá-lo.",
    figure: "Esquema: o vídeo, a análise e o vídeo cortado ficam no seu celular ou computador. Nada é enviado a um servidor.",
    device: "Seu celular ou computador",
    flow: ["Vídeo", "Análise", "Vídeo cortado"],
    server: "Servidor",
    noUpload: "Nenhum upload",
  },
  platforms: {
    title: "No celular ou no computador.",
    lead: "Você pode fazer tudo pelo celular, da gravação à exportação. Se preferir uma tela grande, o Danamus também funciona no Mac e no Windows.",
  },
  comparison: {
    eyebrow: "Comparação",
    title: "Por que analisar no seu dispositivo.",
    caption: "Danamus comparado aos serviços de análise on-line",
    others: "Serviços de análise on-line",
    rows: [
      { label: "Análises", danamus: "Ilimitadas e grátis", others: "Pagas, de acordo com os minutos de vídeo" },
      { label: "Upload", danamus: "Nenhum: o vídeo fica no dispositivo", others: "Você precisa enviar o vídeo inteiro" },
      { label: "Onde acontece a análise", danamus: "No seu celular ou computador", others: "Nos servidores deles" },
      { label: "Espera", danamus: "Começa na hora", others: "Primeiro o upload, depois a fila" },
      { label: "Editor", danamus: "Integrado, pensado para o tênis de mesa", others: "Genérico ou inexistente" },
    ],
  },
  pricingTeaser: {
    eyebrow: "Preços",
    title: "Grátis para rever suas partidas.",
    lead: "Análises ilimitadas, editor e exportação do vídeo completo, tudo grátis. Para quem grava e publica com frequência, vem aí o plano Pro.",
    compare: "Comparar planos",
  },
  faq: {
    eyebrow: "Perguntas frequentes",
    title: "As respostas, em resumo.",
    items: (times: string) => [
      {
        q: "Quanto custa o Danamus?",
        a: "O Danamus é grátis, com análises ilimitadas: você pode analisar, ajustar e exportar quantas partidas quiser. No futuro virá um plano Pro com funções extras; o plano gratuito continua.",
      },
      {
        q: "Quanto tempo leva a análise?",
        a: `A análise acontece no seu dispositivo, então a velocidade depende da potência dele. Tempos aproximados: ${times}.`,
      },
      {
        q: "O app não abre na primeira vez: o que eu faço?",
        a: "O Danamus está em beta e ainda não é assinado pela Apple e pela Microsoft, então o sistema mostra um aviso. No Mac, arraste o Danamus para Aplicativos, abra-o uma vez e depois vá em Ajustes do Sistema → Privacidade e Segurança e escolha \"Abrir Mesmo Assim\". No Windows, no aviso \"O Windows protegeu o computador\", escolha \"Mais informações\" e depois \"Executar assim mesmo\".",
      },
      {
        q: "O Danamus está disponível para iPhone e Android?",
        a: "A versão para iPhone chega em breve. A versão para Android está prevista depois da do iPhone. Por enquanto você pode gravar a partida com qualquer celular e analisá-la no Mac ou no Windows.",
      },
    ],
  },
  finalCta: {
    title: "Sua próxima partida, reveja sem as pausas.",
    lead: "Danamus para Mac e Windows, grátis. iPhone em breve.",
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
  clip: { play: "Reproduzir o vídeo" },
  media: {
    placeholder: "Imagem provisória, aguardando a captura real.",
    alt: {
      "demo-match": "Vídeo da partida Kim Kum Yong contra Christina Kallberg, no editor de demonstração.",
      "demo-poster": "A partida Kim Kum Yong contra Christina Kallberg durante uma troca de bola.",
      "clip-macos-editor": "Vídeo: no editor do Mac a partida passa pela primeira troca de bola e depois a terceira é escolhida na lista de segmentos.",
      "poster-macos-editor": "Danamus no Mac: o editor da partida Kim Kum Yong contra Christina Kallberg, com as 19 trocas de bola na linha do tempo.",
      "ios-editor": "Danamus no iPhone: o editor com o vídeo da partida, a linha do tempo e o segmento 1 de 11.",
      "ios-fullscreen": "Danamus no iPhone: a pré-visualização da partida em tela cheia.",
    },
  },
  pricing: {
    title: "Preços · Danamus",
    description: "O Danamus é grátis: análise, editor e exportação do vídeo completo. O plano Pro chega em breve.",
    eyebrow: "Preços",
    heading: "Escolha seu plano.",
    lead: "O plano Free basta para rever suas partidas. O Pro adiciona ferramentas para quem grava e publica muito.",
    download: "Baixar o Danamus",
    onDevice: "Em todos os planos a análise acontece no seu dispositivo, e a duração depende muito do dispositivo que você usa.",
    vat: "Preços com impostos incluídos.",
    plans: {
      free: {
        intro: null,
        features: [
          "Análises ilimitadas",
          "Detecção automática das trocas de bola",
          "Editor para ajustar cada troca de bola",
          "Exportação do vídeo com todas as trocas de bola",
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
    unsigned: "O Danamus está em beta e ainda não é assinado pela Apple e pela Microsoft, então na primeira vez o sistema mostra um aviso. Ele se abre assim, uma única vez:",
    macSteps: [
      "Abra o arquivo baixado e arraste o Danamus para a pasta Aplicativos.",
      "Abra o Danamus pela pasta Aplicativos. Se o Mac disser que não pode verificar o app, escolha \"OK\".",
      "Abra Ajustes do Sistema → Privacidade e Segurança, role até o final e escolha \"Abrir Mesmo Assim\".",
    ],
    windowsSteps: [
      "Abra o arquivo baixado.",
      "Se aparecer \"O Windows protegeu o computador\", escolha \"Mais informações\".",
      "Escolha \"Executar assim mesmo\" e siga a instalação.",
    ],
    home: "Voltar para o início",
  },
};

export default pt;
