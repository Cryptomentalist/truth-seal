// Public site copy (PL default, EN under /en). Items marked [UZUPEŁNIJ] await confirmation by the foundation.
export const ORG = {
  name: "Fundacja Konstelacja.org",
  address: "ul. Morska 30B/5, 84-240 Reda",
  krs: "0000974966",
  nip: "5882481701",
  regon: "522216641",
  email: "fundacja@konstelacja.org",
  founderEmail: "ada@ada-margo.com",
  linkedin: "https://www.linkedin.com/in/ada-margo-marglewska-31699a251/",
  wob: "https://womenonboards.app",
};

// FSMM receives PIT allocations and partner donations; this is not Konstelacja’s own account.
export const FSMM = {
  name: "Fundacja Studencka „Młodzi-Młodym”",
  krs: "0000270261",
  bank: "35 2030 0045 1110 0000 0382 5640",
  taxGoal: "KONSTELACJA ORG 24177",
};

export const NAV = [
  { path: "/womenonboards", pl: "WomenOnBoards", en: "WomenOnBoards" },
  { path: "/oferta", pl: "Oferta", en: "Services" },
  { path: "/projekty", pl: "Projekty", en: "Projects" },
  { path: "/17-celow", pl: "17 celów", en: "17 Goals" },
  { path: "/gawa-club", pl: "GAWA Club", en: "GAWA Club" },
  { path: "/o-fundacji", pl: "O fundacji", en: "About" },
  { path: "/pisza-o-nas", pl: "Piszą o nas", en: "In the Media" },
  { path: "/kontakt", pl: "Kontakt", en: "Contact" },
];

export const PROJECT_LINKS = [
  { name: "Superko.pl", url: "https://superko.pl" },
  { name: "WomenOnBoards.app", url: "https://womenonboards.app" },
  { name: "Chronologic.life", url: "https://chronologic.life" },
  { name: "Genobiz.biz", url: "https://genobiz.biz" },
  { name: "Fractal88.com", url: "https://fractal88.com" },
  { name: "Bison-fellowship.com", url: "https://bison-fellowship.com" },
  { name: "Bjorg-tech.com", url: "https://bjorg-tech.com" },
  { name: "Homopredictus.com", url: "https://homopredictus.com" },
  { name: "17Goals.app", url: "https://17goals.app" },
  { name: "Feelantrop.com", url: "https://feelantrop.com" },
];

export const SERVICES = [
  {
    id: "konsultacja",
    title: { pl: "Konsultacja z psychologiem biznesu", en: "Business psychology consultation" },
    who: { pl: "Dla kobiet w biznesie, liderek i osób wracających na rynek pracy.", en: "For women in business, leaders and people returning to work." },
    scope: { pl: "Indywidualna rozmowa o rozwoju zawodowym, przywództwie i dobrostanie.", en: "One-to-one session on career growth, leadership and wellbeing." },
  },
  {
    id: "warsztaty-firmy",
    title: { pl: "Warsztaty z przedsiębiorczości dla firm", en: "Entrepreneurship workshops for companies" },
    who: { pl: "Dla dyrektorów, menedżerów i zespołów.", en: "For directors, managers and teams." },
    scope: { pl: "Wdrażanie narzędzi biznesowych, case studies przedsiębiorczości, strategie antykryzysowe.", en: "Business tools in practice, entrepreneurship case studies, crisis strategies." },
  },
  {
    id: "program-szkoly",
    title: { pl: "Program dla szkół", en: "Programme for schools" },
    who: { pl: "Dla szkół, nauczycieli i uczniów.", en: "For schools, teachers and students." },
    scope: { pl: "Zajęcia rozwijające przedsiębiorczość i kompetencje przyszłości.", en: "Classes building entrepreneurship and future skills." },
  },
];

export const PRESS = [
  {
    source: "Squash Player Magazine",
    title: "Squash In A Capsule?",
    date: "2025",
    srcLang: "EN",
    summary: {
      pl: "Ada Margo Marglewska rozwija Capsule Piezoelectric Courts — korty do squasha, które wytwarzają energię z ruchu graczy.",
      en: "Ada Margo Marglewska is developing Capsule Piezoelectric Courts — squash courts that generate energy from every movement of the players.",
    },
    image: "/images/squash-capsule-hero.jpg",
    url: "https://squashplayermag.com/blogs/news/squash-in-a-capsule",
  },
  {
    source: "MIT Sloan Management Review",
    title: "Case Study — Ada Margo Marglewska",
    date: "2024",
    srcLang: "EN",
    summary: {
      pl: "Analiza ekosystemu innowacji i modelu biznesowego założycielki fundacji.",
      en: "An analysis of the founder's innovation ecosystem and business model.",
    },
    image: null as string | null,
    url: "/documents/mit-sloan-case-study.pdf",
  },
];

export const DOCS = [
  { title: { pl: "Statut fundacji", en: "Articles of the foundation" }, url: null as string | null, lang: "PL" },
  { title: { pl: "Sprawozdania finansowe i merytoryczne", en: "Financial and activity reports" }, url: null as string | null, lang: "PL" },
  { title: { pl: "Fundusze UE 2026 — przewodnik", en: "EU funds 2026 — guide" }, url: "/documents/EU2026.pdf", lang: "PL" },
  { title: { pl: "MIT Sloan — case study", en: "MIT Sloan — case study" }, url: "/documents/mit-sloan-case-study.pdf", lang: "EN" },
];
