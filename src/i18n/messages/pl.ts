import type { Messages } from "./it";

const pl: Messages = {
  meta: {
    title: "Danamus · Oglądaj tylko grę ze swoich meczów tenisa stołowego",
    description:
      "Nagrywasz mecz telefonem, a Danamus znajduje wymiany i wycina przerwy. Analiza odbywa się na twoim urządzeniu. Darmowa beta na Maca i Windows, iPhone wkrótce.",
  },
  common: {
    skipToContent: "Przejdź do treści",
    comingSoon: "Wkrótce",
    beta: "Beta",
    space: " ",
  },
  nav: {
    label: "Główna",
    howItWorks: "Jak to działa",
    audience: "Dla kogo",
    pricing: "Cennik",
    download: "Pobierz",
    homeTop: "Danamus, wróć na górę",
    home: "Danamus, strona główna",
  },
  footer: {
    label: "Informacje",
    faq: "Najczęstsze pytania",
    pricing: "Cennik",
    privacy: "Prywatność",
    terms: "Regulamin",
    language: "Język",
  },
  cta: {
    otherVersions: "Inne wersje",
    allVersions: "Wszystkie wersje",
    mac: "Pobierz na Maca",
    windows: "Pobierz na Windows",
    iphone: "Pobierz na iPhone'a",
  },
  hero: {
    headline: ["Oglądaj", "tylko", "samą", "grę."],
    nowrapFrom: 2,
    lead: "Postaw telefon na statywie i nagraj mecz. Danamus znajduje wymiany i wycina przerwy, więc oglądasz tylko rozegrane punkty.",
    note: "Darmowa beta na Maca i Windows. iPhone wkrótce.",
  },
  problem: {
    eyebrow: "Dlaczego Danamus",
    title: "Dwadzieścia minut nagrania, pięć minut gry.",
    figures: [
      { value: "20 min", label: "nagranie typowego meczu" },
      { value: "5 min", label: "czas faktycznej gry" },
      { value: "1 godz.", label: "mniej więcej, żeby je przyciąć ręcznie" },
    ],
    body: "Oglądanie siebie to najszybszy sposób, żeby zrozumieć, jak grasz: gdzie psujesz serwis, kiedy stoisz za daleko od stołu. Problemem jest cała reszta. Wymiana trwa średnio 3 lub 4 sekundy, a między punktami trzeba zbierać piłeczki, są przerwy i zmiany stron. Oglądanie całego nagrania oznacza czekanie piętnastu minut, żeby zobaczyć pięć.",
  },
  timeline: {
    duration: (m: number, s: number) =>
      `${m} ${m === 1 ? "minuta" : m % 10 >= 2 && m % 10 <= 4 && (m % 100 < 12 || m % 100 > 14) ? "minuty" : "minut"} i ${s} s`,
    figure: (match: string, total: string, play: string) =>
      `Prawdziwy mecz, ${match}: ${total} nagrania, ${play} gry. Reszta to przerwy.`,
    recording: "Nagranie",
    playOnly: "Tylko gra",
    removed: (time: string) => `−${time} przerw`,
    rallies: "Wymiany",
    pauses: "Przerwy",
    replay: "Odtwórz ponownie",
    caption: (match: string) => `Prawdziwy mecz: ${match}. Gra to około jednej czwartej nagrania, jak w typowym meczu.`,
  },
  how: {
    eyebrow: "Jak to działa",
    title: "Od całego nagrania do samej gry.",
    lead: "Danamus robi prawie wszystko sam. Jeśli chcesz idealnego efektu, dopracowujesz szczegóły w edytorze.",
    steps: [
      { title: "Wybierz nagranie", text: "Otwórz nagranie na telefonie lub komputerze. Plik zostaje tam, gdzie jest." },
      { title: "Zaznacz stół", text: "Przeciągasz narożniki wokół stołu, dzięki czemu analiza patrzy tylko tam i pomija resztę sali." },
      {
        title: "Danamus znajduje wymiany",
        text: "Model śledzi piłeczkę klatka po klatce i oddziela grę od przerw. W tym czasie możesz pracować nad innymi projektami.",
        note: "Analiza odbywa się na twoim urządzeniu: jej szybkość zależy od jego mocy.",
      },
      { title: "Popraw ręcznie", text: "Każda wymiana to segment na osi czasu. Wydłużasz go, jeśli został ucięty za wcześnie, albo odrzucasz, jeśli to przerwa. Edytor jest stworzony z myślą o meczach tenisa stołowego." },
      { title: "Eksportuj", text: "Zapisujesz nagranie z samymi wymianami, w Zdjęciach lub na dysku, gotowe do obejrzenia albo wysłania znajomym." },
    ],
    timesButton: "Orientacyjne czasy analizy",
    timesTitle: "Ile trwa analiza",
    timesNote: "Czasy orientacyjne: zależą też od długości i rozdzielczości nagrania.",
  },
  analysisTimes: [
    { device: "iPhone 13", time: "około połowy długości nagrania" },
    { device: "Mac mini M4", time: "około jednej trzeciej długości nagrania" },
    { device: "PC z Windows i NVIDIA GTX 1660 Super", time: "mniej niż połowa długości nagrania" },
  ],
  audience: {
    eyebrow: "Dla kogo",
    title: "Telefon, statyw i mecz.",
    groups: [
      { title: "Twórcy", text: "Pokazujesz tenis stołowy w mediach społecznościowych nagraniami złożonymi z wymian, bez spędzania wieczoru na montażu." },
      { title: "Trenujący", text: "Nagrywasz się, oglądasz tylko punkty i wiesz, co zmienić przed następnym treningiem." },
      { title: "Ci, którzy chcą się obejrzeć", text: "Znajdujesz najlepsze punkty meczu ze znajomymi i wysyłasz im je jeszcze tego samego wieczoru." },
    ],
  },
  privacy: {
    eyebrow: "Na twoim urządzeniu",
    title: "Mecz zostaje twój.",
    lead: "Analiza odbywa się na twoim telefonie lub komputerze, także w darmowym planie. Nagranie nie przechodzi przez nasze serwery i opuszcza urządzenie tylko wtedy, gdy zdecydujesz się je udostępnić.",
    figure: "Schemat: nagranie, analiza i przycięte nagranie zostają na twoim telefonie lub komputerze. Nic nie jest wysyłane na serwer.",
    device: "Twój telefon lub komputer",
    flow: ["Nagranie", "Analiza", "Przycięte nagranie"],
    server: "Serwer",
    noUpload: "Bez wysyłania",
  },
  platforms: {
    title: "Na telefonie lub na komputerze.",
    lead: "Wszystko zrobisz na telefonie, od nagrania po eksport. Jeśli wolisz duży ekran, Danamus działa też na Macu i Windows.",
  },
  comparison: {
    eyebrow: "Porównanie",
    title: "Dlaczego analizować na swoim urządzeniu.",
    caption: "Danamus w porównaniu z usługami analizy online",
    others: "Usługi analizy online",
    rows: [
      { label: "Analizy", danamus: "Bez limitu i za darmo", others: "Płatne, zależnie od minut nagrania" },
      { label: "Wysyłanie", danamus: "Żadnego: nagranie zostaje na urządzeniu", others: "Musisz wysłać całe nagranie" },
      { label: "Gdzie odbywa się analiza", danamus: "Na twoim telefonie lub komputerze", others: "Na ich serwerach" },
      { label: "Czekanie", danamus: "Startuje od razu", others: "Najpierw wysyłanie, potem kolejka" },
      { label: "Edytor", danamus: "Wbudowany, stworzony dla tenisa stołowego", others: "Ogólny albo brak" },
    ],
  },
  pricingTeaser: {
    eyebrow: "Cennik",
    title: "Za darmo, żeby oglądać swoje mecze.",
    lead: "Analizy bez limitu, edytor i eksport całego nagrania, wszystko za darmo. Dla tych, którzy często nagrywają i publikują, pojawi się plan Pro.",
    compare: "Porównaj plany",
  },
  faq: {
    eyebrow: "Najczęstsze pytania",
    title: "Odpowiedzi w skrócie.",
    items: (times: string) => [
      {
        q: "Ile kosztuje Danamus?",
        a: "Danamus jest darmowy, z analizami bez limitu: możesz analizować, poprawiać i eksportować dowolnie wiele meczów. W przyszłości pojawi się plan Pro z dodatkowymi funkcjami, a darmowy plan zostanie.",
      },
      {
        q: "Ile trwa analiza?",
        a: `Analiza odbywa się na twoim urządzeniu, więc jej szybkość zależy od jego mocy. Czasy orientacyjne: ${times}.`,
      },
      {
        q: "Aplikacja nie otwiera się przy pierwszym uruchomieniu: co robić?",
        a: "Danamus jest w becie i nie jest jeszcze podpisany przez Apple i Microsoft, więc system wyświetla ostrzeżenie. Na Macu przeciągnij Danamus do folderu Aplikacje, otwórz go raz, a potem przejdź do Ustawień systemowych → Prywatność i ochrona i wybierz „Otwórz mimo to”. W Windows, przy ostrzeżeniu „System Windows ochronił ten komputer”, wybierz „Więcej informacji”, a potem „Uruchom mimo to”.",
      },
      {
        q: "Czy Danamus jest dostępny na iPhone'a i Androida?",
        a: "Wersja na iPhone'a pojawi się wkrótce. Wersja na Androida jest planowana po iPhonie. Na razie możesz nagrać mecz dowolnym telefonem i przeanalizować go na Macu lub Windows.",
      },
    ],
  },
  finalCta: {
    title: "Następny mecz obejrzyj bez przerw.",
    lead: "Danamus na Maca i Windows, za darmo. iPhone wkrótce.",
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
  clip: { play: "Odtwórz nagranie" },
  media: {
    placeholder: "Obraz zastępczy, do czasu prawdziwego zrzutu.",
    alt: {
      "demo-match": "Nagranie meczu Kim Kum Yong kontra Christina Kallberg w demonstracyjnym edytorze.",
      "demo-poster": "Mecz Kim Kum Yong kontra Christina Kallberg podczas wymiany.",
      "clip-macos-editor": "Nagranie: w edytorze na Macu mecz przewija się przez pierwszą wymianę, a potem z listy segmentów wybierana jest trzecia.",
      "poster-macos-editor": "Danamus na Macu: edytor meczu Kim Kum Yong kontra Christina Kallberg z 19 wymianami na osi czasu.",
      "ios-editor": "Danamus na iPhonie: edytor z nagraniem meczu, osią czasu i segmentem 1 z 11.",
      "ios-fullscreen": "Danamus na iPhonie: podgląd meczu na pełnym ekranie.",
    },
  },
  pricing: {
    title: "Cennik · Danamus",
    description: "Danamus jest darmowy: analiza, edytor i eksport całego nagrania. Plan Pro pojawi się wkrótce.",
    eyebrow: "Cennik",
    heading: "Wybierz plan.",
    lead: "Plan Free wystarczy, żeby oglądać swoje mecze. Pro dodaje narzędzia dla tych, którzy dużo nagrywają i publikują.",
    download: "Pobierz Danamus",
    onDevice: "We wszystkich planach analiza odbywa się na twoim urządzeniu, a czas jej trwania mocno zależy od urządzenia, którego używasz.",
    vat: "Ceny zawierają VAT.",
    plans: {
      free: {
        intro: null,
        features: [
          "Analizy bez limitu",
          "Automatyczne wykrywanie wymian",
          "Edytor do dopracowania każdej wymiany",
          "Eksport nagrania ze wszystkimi wymianami",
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
    unsigned: "Danamus jest w becie i nie jest jeszcze podpisany przez Apple i Microsoft, więc przy pierwszym uruchomieniu system wyświetla ostrzeżenie. Otwiera się go tak, tylko raz:",
    macSteps: [
      "Otwórz pobrany plik i przeciągnij Danamus do folderu Aplikacje.",
      "Otwórz Danamus z folderu Aplikacje. Jeśli Mac poinformuje, że nie może zweryfikować aplikacji, wybierz „Gotowe”.",
      "Otwórz Ustawienia systemowe → Prywatność i ochrona, przewiń na sam dół i wybierz „Otwórz mimo to”.",
    ],
    windowsSteps: [
      "Otwórz pobrany plik.",
      "Jeśli pojawi się „System Windows ochronił ten komputer”, wybierz „Więcej informacji”.",
      "Wybierz „Uruchom mimo to” i postępuj zgodnie z instalatorem.",
    ],
    home: "Wróć na stronę główną",
  },
};

export default pl;
