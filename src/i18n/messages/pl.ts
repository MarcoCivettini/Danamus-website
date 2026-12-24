import type { Messages } from "./it";

const pl: Messages = {
  meta: {
    "title": "Danamus · Za darmo wytnij przerwy z nagrań tenisa stołowego",
    "description": "Danamus znajduje wymiany w nagraniu meczu tenisa stołowego (ping ponga) i usuwa przerwy. Darmowa analiza na twoim urządzeniu, bez wysyłania. Na Maca i Windows."
  },
  common: {
    skipToContent: "Przejdź do treści",
    comingSoon: "Wkrótce",
    beta: "Beta",
    space: " ",
  },
  nav: {
    "label": "Główna",
    "howItWorks": "Jak to działa",
    "features": "Co możesz zrobić",
    "faq": "Pytania",
    "pricing": "Cennik",
    "homeTop": "Danamus, wróć na górę",
    "home": "Danamus, strona główna"
  },
  footer: {
    "label": "Informacje",
    "download": "Pobierz",
    "faq": "Najczęstsze pytania",
    "pricing": "Cennik",
    "privacy": "Prywatność",
    "terms": "Regulamin",
    "language": "Język",
    "footage": "Nagranie, przycięte i wykadrowane:"
  },
  cta: {
    "short": "Pobierz",
    "generic": "Pobierz za darmo",
    "mac": "Pobierz za darmo na Maca",
    "windows": "Pobierz za darmo na Windows",
    "macNote": "Mac z układem Apple",
    "other": "Inne platformy",
    "send": "Wyślij link na komputer",
    "copied": "Link skopiowany"
  },
  hero: {
    title: "Sama gra. Zero przerw.",
    lead: "Twój ping pong montowany automatycznie. Za darmo, na twoim urządzeniu.",
    try: "Wypróbuj: przesuń oś czasu.",
  },
  how: {
    "title": "Trzy kroki, bez montażu.",
    "steps": [
      {
        "title": "Wybierz nagranie",
        "text": "To nagrane telefonem."
      },
      {
        "title": "Danamus znajduje wymiany",
        "text": "Zaznaczasz stół, resztę robi analiza."
      },
      {
        "title": "Popraw i wyeksportuj",
        "text": "Film z samą grą, gotowy do obejrzenia."
      }
    ],
    "shots": "Ekrany aplikacji na iPhonie, wkrótce.",
    "timesButton": "Orientacyjne czasy analizy",
    "timesTitle": "Ile trwa analiza",
    "timesNote": "Czasy orientacyjne: zależą też od długości i rozdzielczości nagrania."
  },
  analysisTimes: [
    { device: "iPhone 13", time: "około połowy długości nagrania" },
    { device: "Mac mini M4", time: "około jednej trzeciej długości nagrania" },
    { device: "PC z Windows i NVIDIA GTX 1660 Super", time: "mniej niż połowa długości nagrania" },
  ],
  features: {
    "title": "Zachowaj najlepsze punkty, pokaż to, co najlepsze.",
    "freeInBeta": "Za darmo w becie",
    "favorites": {
      "title": "Zapisuj ulubione",
      "text": "Gwiazdka przy dobrych wymianach i masz je wszystkie na jednej stronie.",
      "rally": "Wymiana",
      "star": "Ulubiona, wymiana"
    },
    "vertical": {
      "title": "Pionowe filmy do social mediów",
      "text": "Format 9:16 podąża za graczami, gotowy do publikacji.",
      "example": "Przykład pionowego eksportu."
    },
    "more": [
      "Poprawiasz każdą wymianę",
      "Płynne przejścia",
      "Korzystasz z aplikacji podczas eksportu",
      "Jasny i ciemny motyw"
    ]
  },
  free: {
    "title": "Za darmo. A nagranie zostaje u ciebie.",
    "points": [
      {
        "title": "Darmowa analiza",
        "text": "W becie tyle meczów, ile chcesz, bez kupowania minut."
      },
      {
        "title": "Bez wysyłania",
        "text": "Nagranie nie przechodzi przez nasze serwery."
      },
      {
        "title": "Na twoim urządzeniu",
        "text": "Na Macu i Windows. iPhone wkrótce."
      }
    ],
    "plans": "Porównaj plany"
  },
  comparison: {
    "title": "Danamus czy usługa online?",
    "caption": "Danamus w porównaniu z usługami analizy online",
    "others": "Usługi online",
    "rows": [
      {
        "label": "Koszt analizy",
        "danamus": "W becie za darmo i bez limitów",
        "others": "Płatna, często za minuty"
      },
      {
        "label": "Twoje nagranie",
        "danamus": "Zostaje na urządzeniu",
        "others": "Trzeba je wysłać"
      },
      {
        "label": "Gdzie jest analiza",
        "danamus": "Na telefonie lub komputerze",
        "others": "Na ich serwerach"
      },
      {
        "label": "Zanim ruszy",
        "danamus": "Bez wysyłania",
        "others": "Czekasz na wysłanie"
      }
    ]
  },
  faq: {
    title: "Częste pytania",
    items: (times: string) => [
      {
        q: "Ile kosztuje Danamus?",
        a: "W okresie beta analiza jest darmowa i bez limitów. W przyszłości pojawi się plan Pro: darmowy zostaje, ale może mieć limity.",
      },
      {
        q: "Czy moje nagranie trafia do sieci?",
        a: "Nie. Analiza odbywa się na twoim urządzeniu, a nagranie opuszcza je tylko, gdy je udostępnisz.",
      },
      {
        q: "Na jakich urządzeniach działa?",
        a: "Mac z układem Apple i Windows. iPhone wkrótce, Android planowany później. Nagrywać możesz dowolnym telefonem.",
      },
      {
        q: "Ile trwa analiza?",
        a: "Zależy od urządzenia. Orientacyjnie: {times}.".replace("{times}", times),
      },
      {
        q: "Windows pokazuje ostrzeżenie: co robić?",
        a: "Beta dla Windows nie jest jeszcze podpisana. Wybierz „Więcej informacji”, a potem „Uruchom mimo to”.",
      },
    ],
  },
  finalCta: {
    "title": "Obejrzyj następny mecz bez przerw.",
    "lead": "Za darmo na Maca i Windows."
  },
  editorDemo: {
    label: "Demo edytora Danamus: prawdziwy mecz ze znalezionymi wymianami zaznaczonymi na zielono. Możesz zatrzymać odtwarzanie i przewijać oś czasu.",
    status: "Dziś · Gotowe",
    play: "Odtwórz",
    pause: "Pauza",
    export: "Eksportuj",
    segment: "Segment {i} z {n}",
    segmentInText: "segment {i} z {n}",
    pauseInText: "przerwa",
    timeline: "Oś czasu meczu",
    position: "{time} z {length}, {where}",
    startHere: "Zacznij tutaj",
    endHere: "Zakończ tutaj",
  },
  clip: { play: "Odtwórz nagranie", pause: "Wstrzymaj nagranie" },
  media: {
    placeholder: "Obraz zastępczy, do czasu prawdziwego zrzutu.",
    alt: {
      "match": "Nagranie meczu tenisa stołowego bez przerw między wymianami.",
      "how": "Danamus na iPhonie: od wyboru nagrania do wymian.",
      "how-poster": "Danamus na iPhonie: od wyboru nagrania do wymian.",
      "match-poster": "Wymiana w meczu tenisa stołowego.",
    },
  },
  pricing: {
    title: "Cennik · Danamus",
    description: "W okresie beta Danamus jest darmowy: analiza, edytor i eksport całego nagrania. Plan Pro pojawi się wkrótce.",
    heading: "Wybierz plan.",
    lead: "Plan Free wystarczy, żeby oglądać swoje mecze. Pro dodaje narzędzia dla tych, którzy dużo nagrywają i publikują.",
    download: "Pobierz Danamus",
    onDevice: "We wszystkich planach analiza odbywa się na twoim urządzeniu, a czas jej trwania mocno zależy od urządzenia, którego używasz.",
    vat: "Ceny zawierają VAT.",
    plans: {
      free: {
        intro: null,
        features: [
          "Analizy bez limitu w becie",
          "Automatyczne wykrywanie wymian",
          "Edytor do dopracowania każdej wymiany",
          "Eksport nagrania ze wszystkimi wymianami",
          "Ulubione i pionowy eksport, za darmo w becie",
        ],
      },
      pro: {
        intro: "Wszystko, co w Free, a do tego:",
        features: [
          "Eksport pojedynczych wymian jako osobnych klipów",
          "Analiza Pro, dokładniejsza",
          "Kolejka analiz: dodaj kilka nagrań, a Danamus przetworzy je jedno po drugim",
          "Automatyczne wysyłanie na YouTube",
        ],
      },
    },
  },
  legal: {
    draft: "Wersja robocza: ten tekst nie jest jeszcze ostateczny i zostanie poprawiony przed publikacją.",
    updated: "Ostatnia aktualizacja:",
    translationNotice: "To tłumaczenie udostępnione dla wygody. Wiążąca jest wersja włoska:",
    translationLink: "przeczytaj po włosku",
    privacyTitle: "Polityka prywatności · Danamus",
    privacyDescription:
      "Jak strona i aplikacja Danamus przetwarzają dane osobowe: analiza nagrań odbywa się na twoim urządzeniu, strona nie używa plików cookie, a statystyki użytkowania aplikacji są dobrowolne.",
    privacyHeading: "Polityka prywatności",
    termsTitle: "Regulamin · Danamus",
    termsDescription: "Warunki korzystania ze strony i aplikacji Danamus.",
    termsHeading: "Regulamin",
  },
  download: {
    title: (name: string) => `Pobieranie na ${name} · Danamus`,
    description: (name: string) => `Pobieranie Danamus na ${name}.`,
    heading: "Pobieranie się rozpoczęło",
    started: (name: string) => `Pobierasz Danamus na ${name}. Jeśli pobieranie się nie rozpocznie,`,
    retry: "pobierz tutaj",
    unsigned: "Danamus jest w becie i nie jest jeszcze podpisany przez Microsoft, więc przy pierwszym uruchomieniu Windows wyświetla ostrzeżenie. Otwiera się go tak, tylko raz:",
    windowsSteps: [
      "Otwórz pobrany plik.",
      "Jeśli pojawi się „System Windows ochronił ten komputer”, wybierz „Więcej informacji”.",
      "Wybierz „Uruchom mimo to” i postępuj zgodnie z instalatorem.",
    ],
    home: "Wróć na stronę główną",
  },
  downloadAll: {
    "title": "Pobierz Danamus · Mac i Windows",
    "description": "Pobierz Danamus za darmo na Maca i Windows. iPhone wkrótce.",
    "heading": "Pobierz Danamus",
    "lead": "Wybierz swój system."
  },
};

export default pl;
