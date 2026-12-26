// Map "17 goals. Find a tool for action" — implementation concept by Ada Margo Marglewska.
// A tool is ONE record listing the goals it supports; every goal card derives its tools from TOOLS.
import type { Lang } from "./lang";

type Text = Record<Lang, string>;
export type Esg = "E" | "S" | "G";

export const ESG_LABEL: Record<Esg, Text> = {
  E: { pl: "wpływ środowiskowy", en: "environmental impact" },
  S: { pl: "wpływ społeczny", en: "social impact" },
  G: { pl: "ład organizacyjny", en: "governance" },
};

// Official UN SDG colours and names.
export const GOALS: { no: number; color: string; name: Text }[] = [
  { no: 1, color: "#E5243B", name: { pl: "Koniec z ubóstwem", en: "No Poverty" } },
  { no: 2, color: "#DDA63A", name: { pl: "Zero głodu", en: "Zero Hunger" } },
  { no: 3, color: "#4C9F38", name: { pl: "Dobre zdrowie i jakość życia", en: "Good Health and Well-being" } },
  { no: 4, color: "#C5192D", name: { pl: "Dobra jakość edukacji", en: "Quality Education" } },
  { no: 5, color: "#FF3A21", name: { pl: "Równość płci", en: "Gender Equality" } },
  { no: 6, color: "#26BDE2", name: { pl: "Czysta woda i warunki sanitarne", en: "Clean Water and Sanitation" } },
  { no: 7, color: "#FCC30B", name: { pl: "Czysta i dostępna energia", en: "Affordable and Clean Energy" } },
  { no: 8, color: "#A21942", name: { pl: "Wzrost gospodarczy i godna praca", en: "Decent Work and Economic Growth" } },
  { no: 9, color: "#FD6925", name: { pl: "Innowacyjność, przemysł, infrastruktura", en: "Industry, Innovation and Infrastructure" } },
  { no: 10, color: "#DD1367", name: { pl: "Mniej nierówności", en: "Reduced Inequalities" } },
  { no: 11, color: "#FD9D24", name: { pl: "Zrównoważone miasta i społeczności", en: "Sustainable Cities and Communities" } },
  { no: 12, color: "#BF8B2E", name: { pl: "Odpowiedzialna konsumpcja i produkcja", en: "Responsible Consumption and Production" } },
  { no: 13, color: "#3F7E44", name: { pl: "Działania w dziedzinie klimatu", en: "Climate Action" } },
  { no: 14, color: "#0A97D9", name: { pl: "Życie pod wodą", en: "Life Below Water" } },
  { no: 15, color: "#56C02B", name: { pl: "Życie na lądzie", en: "Life on Land" } },
  { no: 16, color: "#00689D", name: { pl: "Pokój, sprawiedliwość i silne instytucje", en: "Peace, Justice and Strong Institutions" } },
  { no: 17, color: "#19486A", name: { pl: "Partnerstwa na rzecz celów", en: "Partnerships for the Goals" } },
];

export type Tool = {
  id: string;
  name: string;
  domain: string;
  url: string;
  goals: number[];
  primary: { area: Esg; why: Text };
  secondary?: { area: Esg; why: Text };
  action: Text;
  cta: Text;
};

// Only real tools confirmed by the foundation. ESG areas are assigned per tool, from what it does.
export const TOOLS: Tool[] = [
  {
    id: "women-on-boards",
    name: "Women on Boards",
    domain: "womenonboards.app",
    url: "https://womenonboards.app",
    goals: [4, 5, 17],
    primary: { area: "S", why: { pl: "rozwój kompetencji kobiet i ich dostępu do ról decyzyjnych.", en: "developing women's skills and their access to decision-making roles." } },
    secondary: { area: "G", why: { pl: "przygotowanie do pełnienia funkcji w radach nadzorczych.", en: "preparation for serving on supervisory boards." } },
    action: {
      pl: "Chcesz zasiadać w radzie nadzorczej? Poznaj kompetencje potrzebne w tej roli i zaplanuj swoje przygotowanie.",
      en: "Want to sit on a supervisory board? Learn the skills this role requires and plan your preparation.",
    },
    cta: { pl: "Poznaj Women on Boards", en: "Explore Women on Boards" },
  },
  {
    id: "homopredictus",
    name: "HomoPredictus",
    domain: "homopredictus.com",
    url: "https://homopredictus.com",
    goals: [4, 8, 9],
    primary: { area: "S", why: { pl: "rozwój kompetencji przewidywania skutków i odpowiedzialnego działania.", en: "developing the ability to anticipate consequences and act responsibly." } },
    secondary: { area: "G", why: { pl: "myślenie systemowe wspiera jakość decyzji i odpowiedzialność za ich skutki.", en: "systems thinking supports decision quality and accountability for their consequences." } },
    action: {
      pl: "Poznaj koncepcję myślenia predykcyjnego i sprawdź, jak łączyć technologię, odpowiedzialność i planowanie przyszłości.",
      en: "Explore predictive thinking and how it connects technology, responsibility and planning for the future.",
    },
    cta: { pl: "Poznaj HomoPredictus", en: "Explore HomoPredictus" },
  },
  {
    id: "made-in-poland",
    name: "Made in Poland",
    domain: "madeinpoland.info",
    url: "https://madeinpoland.info",
    goals: [8, 12, 17],
    primary: { area: "S", why: { pl: "promocja polskich twórców, producentów i lokalnej jakości.", en: "promoting Polish creators, producers and local quality." } },
    secondary: { area: "G", why: { pl: "pokazywanie pochodzenia, jakości oraz ludzi stojących za produktami i usługami.", en: "showing the origin, quality and people behind products and services." } },
    action: {
      pl: "Odkrywaj polskie produkty, usługi i osobistości oraz pomagaj pokazać światu jakość powstającą w Polsce.",
      en: "Discover Polish products, services and people, and help show the world the quality created in Poland.",
    },
    cta: { pl: "Poznaj Made in Poland", en: "Explore Made in Poland" },
  },
  {
    id: "esg-legal",
    name: "ESG.legal",
    domain: "esg.legal",
    url: "https://esg.legal",
    goals: [8, 12, 13, 16],
    primary: { area: "G", why: { pl: "audyty, raportowanie CSRD i uporządkowanie odpowiedzialności organizacji.", en: "audits, CSRD reporting and clear organisational accountability." } },
    secondary: { area: "E", why: { pl: "strategie ESG i monitoring wskaźników środowiskowych.", en: "ESG strategies and monitoring of environmental indicators." } },
    action: {
      pl: "Sprawdź, jak uporządkować ESG, przygotować raportowanie i zaplanować działania związane z finansowaniem.",
      en: "See how to organise ESG work, prepare reporting and plan actions connected with funding.",
    },
    cta: { pl: "Poznaj ESG.legal", en: "Explore ESG.legal" },
  },
  {
    id: "starsa",
    name: "StarS.A.",
    domain: "starsa.org",
    url: "https://starsa.org",
    goals: [8, 9, 17],
    primary: { area: "G", why: { pl: "transformacja organizacji, orkiestracja zasobów i odpowiedzialne wdrażanie AI.", en: "organisational transformation, resource orchestration and responsible AI implementation." } },
    secondary: { area: "S", why: { pl: "rozwój kompetencji oraz współpracy ludzi z cyfrowymi pracownikami.", en: "developing skills and cooperation between people and digital workers." } },
    action: {
      pl: "Poznaj model transformacji organizacji i sprawdź, jak łączyć zasoby, AI i współpracę w jeden ekosystem.",
      en: "Explore the organisational transformation model and how it connects resources, AI and cooperation in one ecosystem.",
    },
    cta: { pl: "Poznaj StarS.A.", en: "Explore StarS.A." },
  },
  {
    id: "bison-fellowship",
    name: "Bison Fellowship",
    domain: "bison-fellowship.com",
    url: "https://bison-fellowship.com",
    goals: [4, 9, 17],
    primary: { area: "S", why: { pl: "mentoring i rozwój młodych talentów technologicznych.", en: "mentoring and developing young technology talent." } },
    secondary: { area: "G", why: { pl: "odpowiedzialność, jakość i etyka w rozwoju technologii.", en: "responsibility, quality and ethics in technology development." } },
    action: {
      pl: "Poznaj program łączący młodych twórców z mentorami i praktycznymi wyzwaniami technologicznymi.",
      en: "Explore the programme connecting young creators with mentors and practical technology challenges.",
    },
    cta: { pl: "Poznaj Bison Fellowship", en: "Explore Bison Fellowship" },
  },
  {
    id: "ada-margo",
    name: "Ada Margo",
    domain: "ada-margo.com",
    url: "https://ada-margo.com",
    goals: [4, 8, 10],
    primary: { area: "S", why: { pl: "edukacja przedsiębiorcza oraz wspieranie neurozróżnicowanych dzieci i rozwoju talentów.", en: "entrepreneurship education and support for neurodiverse children and talent development." } },
    secondary: { area: "G", why: { pl: "projektowanie odpowiedzialnych modeli łączących biznes, naukę i technologię.", en: "designing responsible models that connect business, science and technology." } },
    action: {
      pl: "Poznaj doświadczenie, warsztaty i koncepcje łączące edukację, przedsiębiorczość i innowacje.",
      en: "Explore experience, workshops and concepts connecting education, entrepreneurship and innovation.",
    },
    cta: { pl: "Poznaj Ada Margo", en: "Explore Ada Margo" },
  },
  {
    id: "bjorg-tech",
    name: "Bjorg Tech",
    domain: "bjorg-tech.com",
    url: "https://bjorg-tech.com",
    goals: [7, 9, 11, 13],
    primary: { area: "E", why: { pl: "fotowoltaika zintegrowana z budynkami i rozwój materiałów do pozyskiwania energii słonecznej.", en: "building-integrated photovoltaics and materials for harvesting solar energy." } },
    secondary: { area: "G", why: { pl: "badania, rozwój i ochrona własności intelektualnej technologii.", en: "research, development and protection of the technology's intellectual property." } },
    action: {
      pl: "Poznaj elastyczny kompozyt QD-MFC™ i sprawdź, jak technologia BIPV może łączyć architekturę z energią słoneczną.",
      en: "Explore the flexible QD-MFC™ composite and how BIPV technology can combine architecture with solar energy.",
    },
    cta: { pl: "Poznaj Bjorg Tech", en: "Explore Bjorg Tech" },
  },
  {
    id: "sawada",
    name: "Sawada®",
    domain: "sawada.love",
    url: "https://sawada.love",
    goals: [3, 17],
    primary: { area: "S", why: { pl: "dobrostan, relacje i wspólna pamięć par.", en: "wellbeing, relationships and couples' shared memory." } },
    secondary: { area: "G", why: { pl: "prywatność i świadome zasady korzystania ze wspólnej przestrzeni.", en: "privacy and conscious rules for using a shared space." } },
    action: {
      pl: "Stwórz prywatną przestrzeń dla dwojga, zapisujcie wspomnienia i budujcie wspólne rytuały.",
      en: "Create a private space for two, record memories and build shared rituals.",
    },
    cta: { pl: "Poznaj Sawada", en: "Explore Sawada" },
  },
  {
    id: "tqm-info",
    name: "TQM.info",
    domain: "tqm.info",
    url: "https://tqm.info",
    goals: [4, 8, 12],
    primary: { area: "G", why: { pl: "zarządzanie jakością, finansowaniem, monitorowaniem i mierzalnym wpływem projektów.", en: "quality management, funding, monitoring and measurable project impact." } },
    secondary: { area: "S", why: { pl: "dopasowanie modelu biznesowego do potencjału człowieka i wsparcie jego rozwoju.", en: "matching a business model to a person's potential and supporting their development." } },
    action: {
      pl: "Poznaj metodę łączącą potencjał człowieka, model biznesowy, edukację, finansowanie i pomiar efektów.",
      en: "Explore a method connecting human potential, business models, education, funding and impact measurement.",
    },
    cta: { pl: "Poznaj TQM.info", en: "Explore TQM.info" },
  },
  {
    id: "fractal88",
    name: "Fractal88",
    domain: "fractal88.com",
    url: "https://fractal88.com",
    goals: [8, 9, 12],
    primary: { area: "G", why: { pl: "symulacje, procedury jakości i sprawdzanie decyzji przed wdrożeniem.", en: "simulations, quality procedures and testing decisions before implementation." } },
    secondary: { area: "E", why: { pl: "cykliczność, odporność i odpowiedzialne gospodarowanie zasobami.", en: "circularity, resilience and responsible resource management." } },
    action: {
      pl: "Poznaj ekosystem, który wykorzystuje symulacje i cyfrowego bliźniaka do testowania decyzji przed wdrożeniem.",
      en: "Explore an ecosystem using simulations and a digital twin to test decisions before implementation.",
    },
    cta: { pl: "Poznaj Fractal88", en: "Explore Fractal88" },
  },
  {
    id: "teleport-transport",
    name: "Teleport Transport",
    domain: "teleport-transport.com",
    url: "https://teleport-transport.com",
    goals: [8, 9, 11],
    primary: { area: "G", why: { pl: "jedno źródło danych, controlling, compliance i przejrzyste procesy zarządcze.", en: "one source of data, controlling, compliance and transparent management processes." } },
    secondary: { area: "E", why: { pl: "dane o trasach i operacjach mogą wspierać bardziej odpowiedzialne planowanie zasobów.", en: "route and operations data can support more responsible resource planning." } },
    action: {
      pl: "Sprawdź, jak połączyć ERP, CRM, TMS, WMS, BI i AI w jeden system zarządzania firmą transportową.",
      en: "See how ERP, CRM, TMS, WMS, BI and AI can work together in one transport company management system.",
    },
    cta: { pl: "Poznaj Teleport Transport", en: "Explore Teleport Transport" },
  },
];

export const toolsForGoal = (no: number) => TOOLS.filter((t) => t.goals.includes(no));

/** Black or white text, whichever reads better on the given SDG colour. */
export const inkOn = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (l + 0.05) >= (l + 0.05) / 0.05 ? "#FFFFFF" : "#111111";
};

export const toolCount = (n: number, lang: Lang) => {
  if (lang === "en") return `${n} ${n === 1 ? "tool" : "tools"}`;
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
  return `${n} ${n === 1 ? "narzędzie" : few ? "narzędzia" : "narzędzi"}`;
};
