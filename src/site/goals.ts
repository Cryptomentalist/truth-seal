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
