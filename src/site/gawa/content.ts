// GAWA Club copy (PL/EN). Concept and wording by Ada S. Margo Marglewska.
// Further languages (NO, DE, FR) plug in by adding a key next to pl/en.
import { FSMM } from "../content";

export type L = { pl: string; en: string };

export const GAWA_PATH = "/gawa-club";
export const GAWA_APPLY_PATH = "/gawa-club/aplikacja";
export const GAWA_MEMBER_PATH = "/gawa-club/czlonkostwo";

export const LETTERS = [
  { letter: "G", first: "Gentlemen’s", second: "Global" },
  { letter: "A", first: "Agreement", second: "Alliance" },
  { letter: "W", first: "Women’s", second: "Wisdom" },
  { letter: "A", first: "Alliance", second: "Awareness" },
];

export const MEANINGS: { tag: L; title: string; sub: L; points: L[] }[] = [
  {
    tag: { pl: "Pierwsze znaczenie — tożsamość", en: "First meaning — identity" },
    title: "Gentlemen’s Agreement. Women’s Alliance.",
    sub: { pl: "Dżentelmeńska umowa. Kobiecy sojusz.", en: "A word given. An alliance formed." },
    points: [
      {
        pl: "Gentlemen’s Agreement to honor, zaufanie, wiarygodność, kultura współpracy i odpowiedzialność za dane słowo.",
        en: "Gentlemen’s Agreement stands for honour, trust, credibility, a culture of cooperation and responsibility for one’s word.",
      },
      {
        pl: "Women’s Alliance to solidarność, sprawczość, współdecydowanie, kobiece przywództwo i siła współpracy.",
        en: "Women’s Alliance stands for solidarity, agency, shared decisions, women’s leadership and the strength of cooperation.",
      },
      {
        pl: "Fundamentem jest równoprawna współpraca kobiet i mężczyzn. Wszystkie wartości klubu dotyczą każdego członka.",
        en: "The foundation is equal cooperation between women and men. Every value of the club applies to every member.",
      },
    ],
  },
  {
    tag: { pl: "Drugie znaczenie — misja", en: "Second meaning — mission" },
    title: "Global Alliance for Wisdom & Awareness.",
    sub: { pl: "Globalny sojusz na rzecz mądrości i świadomości.", en: "A global alliance for wisdom and awareness." },
    points: [
      {
        pl: "Wisdom to mądrość wynikająca z doświadczeń, refleksji i konsekwencji podejmowanych decyzji.",
        en: "Wisdom grows from experience, reflection and the consequences of the decisions we make.",
      },
      {
        pl: "Awareness to świadomość współzależności, wpływu własnych działań i odpowiedzialności wobec innych ludzi i przyszłych pokoleń.",
        en: "Awareness is knowing how we depend on each other, what our actions cause and what we owe to others and to future generations.",
      },
      {
        pl: "Każdy członek jest jednocześnie dawcą i biorcą wartości.",
        en: "Every member both gives and receives value.",
      },
    ],
  },
];

export const CREED: L[] = [
  { pl: "Kapitałem jest doświadczenie.", en: "Experience is our capital." },
  { pl: "Walutą jest zaufanie.", en: "Trust is our currency." },
  { pl: "Dziedzictwem jest mądrość.", en: "Wisdom is our legacy." },
];

export const MANIFESTO: L[] = [
  { pl: "Każdy człowiek doświadcza jedynie fragmentu rzeczywistości.", en: "Each of us experiences only a fragment of reality." },
  { pl: "Każdy posiada unikatowy zestaw zasobów, kompetencji, przeżyć i perspektyw.", en: "Each of us holds a unique set of resources, skills, experiences and perspectives." },
  { pl: "Dzięki komplementarności możemy zobaczyć więcej, zrozumieć głębiej i podejmować bardziej świadome decyzje.", en: "By complementing one another we see more, understand more deeply and decide more consciously." },
  { pl: "Wierzymy, że dzielenie się doświadczeniem jest formą filantropii intelektualnej, a największym dziedzictwem człowieka jest mądrość, którą pozostawia innym.", en: "We believe that sharing experience is a form of intellectual philanthropy, and that the greatest legacy a person leaves is wisdom." },
  { pl: "Zbiorowa inteligencja pozwala nam układać puzzle. Zbiorowa świadomość pozwala nam dostrzec, co przedstawia cały obraz.", en: "Collective intelligence lets us put the puzzle together. Collective consciousness lets us see what the whole picture shows." },
];

export const TRIAD: L[] = [
  { pl: "Indywidualnie doświadczamy.", en: "Individually, we experience." },
  { pl: "Zbiorowo rozumiemy.", en: "Collectively, we understand." },
  { pl: "Wspólnie ewoluujemy.", en: "Together, we evolve." },
];

export const MOTTO: L[] = [
  { pl: "Połączeni zaufaniem.", en: "United by trust." },
  { pl: "Wzmocnieni mądrością.", en: "Empowered by wisdom." },
  { pl: "Zjednoczeni świadomością.", en: "Connected by consciousness." },
];

/** Short thoughts shown over the hero constellation. */
export const THOUGHTS: L[] = [...CREED, ...TRIAD, ...MOTTO, { pl: "Jedno życie. Tysiąc doświadczeń.", en: "One life. A thousand experiences." }];

export const PILLARS: { no: string; name: L; alt: L; text: L; story: L; inClub: L[] }[] = [
  {
    no: "01",
    name: { pl: "Zbiorowa inteligencja", en: "Collective Intelligence" },
    alt: { pl: "Collective Intelligence", en: "Zbiorowa inteligencja" },
    text: {
      pl: "Wspólna zdolność rozwiązywania problemów dzięki różnorodności i komplementarności kompetencji.",
      en: "A shared ability to solve problems through diverse and complementary skills.",
    },
    story: {
      pl: "Wynalazczyni szuka drogi na rynek. Inwestor, prawniczka i sukcesor rodzinnej firmy patrzą na jej pomysł z trzech stron — i razem widzą rozwiązanie, którego nikt nie widział osobno.",
      en: "An inventor looks for a route to market. An investor, a lawyer and a family-business successor each see her idea from a different side — and together find what none saw alone.",
    },
    inClub: [
      { pl: "Dopasowanie ludzi według komplementarności", en: "Matching people by complementarity" },
      { pl: "Wspólna praca nad realnymi wyzwaniami członków", en: "Working together on members’ real challenges" },
    ],
  },
  {
    no: "02",
    name: { pl: "Zbiorowa świadomość", en: "Collective Consciousness" },
    alt: { pl: "Collective Consciousness", en: "Zbiorowa świadomość" },
    text: {
      pl: "Rozumienie współzależności oraz konsekwencji naszych decyzji dla innych ludzi i przyszłych pokoleń.",
      en: "Understanding how we depend on one another and what our decisions mean for others and for future generations.",
    },
    story: {
      pl: "Przed ważną decyzją przedsiębiorca słyszy, jak podobny wybór wpłynął kiedyś na czyjąś rodzinę, zespół i miasto.",
      en: "Before a major decision, an entrepreneur hears how a similar choice once affected someone’s family, team and town.",
    },
    inClub: [
      { pl: "Rozmowy o skutkach decyzji, nie tylko o wynikach", en: "Conversations about consequences, not only results" },
      { pl: "Perspektywy różnych pokoleń przy jednym stole", en: "Perspectives of different generations at one table" },
    ],
  },
  {
    no: "03",
    name: { pl: "Zbiorowa mądrość", en: "Collective Wisdom" },
    alt: { pl: "Collective Wisdom", en: "Zbiorowa mądrość" },
    text: {
      pl: "Wiedza powstająca poprzez doświadczenia, refleksję i wymianę perspektyw.",
      en: "Knowledge that emerges from experience, reflection and the exchange of perspectives.",
    },
    story: {
      pl: "Lekcja, która jednej osobie zajęła dziesięć lat, drugiej oszczędza czasu, pieniędzy i cierpienia.",
      en: "A lesson that took one person ten years saves another time, money and pain.",
    },
    inClub: [
      { pl: "Wymiana doświadczeń i wzajemny mentoring", en: "Experience exchange and mutual mentoring" },
      { pl: "Każdy jest dawcą i biorcą wartości", en: "Everyone both gives and receives" },
    ],
  },
  {
    no: "04",
    name: { pl: "Zbiorowa pamięć", en: "Collective Memory" },
    alt: { pl: "Collective Memory", en: "Zbiorowa pamięć" },
    text: {
      pl: "Cyfrowe repozytorium ludzkich doświadczeń wspierane przez AI.",
      en: "A digital repository of human experience, supported by AI.",
    },
    story: {
      pl: "Doświadczenie opowiedziane raz nie znika — można do niego wrócić wtedy, gdy ktoś stanie przed tym samym pytaniem.",
      en: "An experience told once does not vanish — it can be found again when someone faces the same question.",
    },
    inClub: [
      { pl: "Bank mądrości: zapis doświadczeń członków", en: "The Wisdom Bank: a record of members’ experience" },
      { pl: "AI pomaga odnaleźć właściwą historię", en: "AI helps find the right story" },
    ],
  },
  {
    no: "05",
    name: { pl: "Zbiorowe dziedzictwo", en: "Collective Legacy" },
    alt: { pl: "Collective Legacy", en: "Zbiorowe dziedzictwo" },
    text: {
      pl: "Przekazywanie wiedzy, wartości i doświadczeń kolejnym pokoleniom.",
      en: "Passing knowledge, values and experience on to the next generations.",
    },
    story: {
      pl: "Założyciel firmy zostawia następcom nie tylko udziały, ale i to, czego nauczyły go najtrudniejsze lata.",
      en: "A founder leaves successors not only shares, but what the hardest years taught him.",
    },
    inClub: [
      { pl: "Międzypokoleniowy transfer wiedzy", en: "Knowledge transfer between generations" },
      { pl: "Cyfrowe dziedzictwo każdego członka", en: "Each member’s digital legacy" },
    ],
  },
];

export const STEPS: { title: L; text: L }[] = [
  { title: { pl: "Aplikacja", en: "Application" }, text: { pl: "Opowiadasz o swoim doświadczeniu. Formularz możesz zapisać jako wersję roboczą i wrócić do niego później.", en: "You tell us about your experience. You can save the form as a draft and come back to it later." } },
  { title: { pl: "Decyzja człowieka", en: "A human decision" }, text: { pl: "Każdą aplikację czyta zespół klubu. O przyjęciu zawsze decyduje człowiek, nie algorytm.", en: "Every application is read by the club’s team. Admission is always decided by a person, not an algorithm." } },
  { title: { pl: "Numer i karta", en: "Number and card" }, text: { pl: "Po zatwierdzeniu otrzymujesz indywidualny numer członkowski i cyfrową kartę klubową.", en: "Once approved you receive a personal membership number and a digital club card." } },
  { title: { pl: "Wprowadzenie", en: "Onboarding" }, text: { pl: "Krok po kroku: profil, pierwsza deklaracja doświadczenia i wybór sposobu uczestnictwa.", en: "Step by step: your profile, a first experience statement and how you wish to take part." } },
];

export type Field = { key: string; label: L; long?: boolean; required?: boolean; type?: string };

export const FIELDS: Field[] = [
  { key: "name", label: { pl: "Imię i nazwisko", en: "Full name" }, required: true },
  { key: "email", label: { pl: "E-mail do kontaktu", en: "Contact email" }, required: true, type: "email" },
  { key: "location", label: { pl: "Kraj i miasto", en: "Country and city" }, required: true },
  { key: "languages", label: { pl: "Języki", en: "Languages" } },
  { key: "experience", label: { pl: "Doświadczenie zawodowe", en: "Professional experience" }, long: true },
  { key: "industries", label: { pl: "Branże", en: "Industries" } },
  { key: "skills", label: { pl: "Kompetencje", en: "Skills" } },
  { key: "interests", label: { pl: "Zainteresowania", en: "Interests" } },
  { key: "challenges", label: { pl: "Aktualne wyzwania", en: "Current challenges" }, long: true },
  { key: "values", label: { pl: "Wartości osobiste", en: "Personal values" } },
  { key: "share", label: { pl: "Doświadczenia, którymi chcę się podzielić", en: "Experiences I want to share" }, long: true },
  { key: "needs", label: { pl: "Obszary, w których potrzebuję wsparcia", en: "Areas where I need support" }, long: true },
  { key: "lesson", label: { pl: "Najważniejsza lekcja życiowa", en: "My most important life lesson" }, long: true },
  { key: "success", label: { pl: "Największy sukces", en: "My greatest success" }, long: true },
  { key: "turning", label: { pl: "Doświadczenie, które zmieniło mój sposób myślenia", en: "An experience that changed how I think" }, long: true },
  { key: "philanthropy", label: { pl: "Działania filantropijne", en: "Philanthropic activity" }, long: true },
  { key: "participation", label: { pl: "Preferowany sposób uczestnictwa", en: "Preferred way of taking part" } },
  { key: "availability", label: { pl: "Dostępność", en: "Availability" } },
  { key: "linkedin", label: { pl: "Profil LinkedIn (opcjonalnie)", en: "LinkedIn profile (optional)" } },
  { key: "referral", label: { pl: "Rekomendacja członka (jeśli jest)", en: "Member referral (if any)" } },
];

/** The two questions the club treats as the heart of an application. */
export const KEY_FIELDS: Field[] = [
  {
    key: "gift",
    required: true,
    long: true,
    label: {
      pl: "Jakie doświadczenie możesz przekazać innym, aby oszczędzić im czasu, pieniędzy lub cierpienia?",
      en: "What experience can you pass on to spare others time, money or suffering?",
    },
  },
  {
    key: "hindsight",
    required: true,
    long: true,
    label: {
      pl: "Jaką decyzję podjęłabyś lub podjąłbyś inaczej, posiadając dzisiejszą wiedzę?",
      en: "Which decision would you make differently, knowing what you know today?",
    },
  },
];

export const ALL_FIELDS = [...FIELDS, ...KEY_FIELDS];
export const MAX_ANSWER = 2000;

export type Answers = Record<string, string>;

/** Keys of required answers that are still empty or invalid; an application can be sent only when this is empty. */
export const missingRequired = (a: Answers): string[] =>
  ALL_FIELDS.filter((f) => {
    if (!f.required) return false;
    const v = (a[f.key] ?? "").trim();
    if (!v) return true;
    return f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }).map((f) => f.key);

export const STATUSES = ["draft", "submitted", "under_review", "interview", "invited", "approved", "waitlist", "declined"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, L> = {
  draft: { pl: "Wersja robocza", en: "Draft" },
  submitted: { pl: "Wysłana", en: "Submitted" },
  under_review: { pl: "W ocenie", en: "Under review" },
  interview: { pl: "Rozmowa", en: "Interview" },
  invited: { pl: "Zaproszenie", en: "Invited" },
  approved: { pl: "Zatwierdzona", en: "Approved" },
  waitlist: { pl: "Lista oczekujących", en: "Waitlist" },
  declined: { pl: "Odrzucona", en: "Declined" },
};

export const STATUS_NOTE: Record<Status, L> = {
  draft: { pl: "", en: "" },
  submitted: { pl: "Otrzymaliśmy Twoją aplikację. Przeczyta ją zespół klubu.", en: "We have received your application. The club’s team will read it." },
  under_review: { pl: "Czytamy Twoją aplikację.", en: "We are reading your application." },
  interview: { pl: "Chcemy Cię poznać — odezwiemy się, aby umówić rozmowę.", en: "We would like to meet you — we will be in touch to arrange a conversation." },
  invited: { pl: "Masz zaproszenie do klubu. Skontaktujemy się w sprawie kolejnych kroków.", en: "You have been invited to the club. We will contact you about the next steps." },
  approved: { pl: "Witamy w GAWA Club.", en: "Welcome to GAWA Club." },
  waitlist: { pl: "Jesteś na liście oczekujących. Damy znać, gdy pojawi się miejsce.", en: "You are on the waitlist. We will let you know when a place opens." },
  declined: { pl: "Dziękujemy za aplikację. Tym razem nie możemy zaproponować członkostwa.", en: "Thank you for applying. We are unable to offer membership this time." },
};

export const SEO = {
  title: "GAWA Club | Global Alliance for Wisdom & Awareness",
  description: {
    pl: "Prywatny klub łączący ludzkie doświadczenia, zbiorową inteligencję, świadome przywództwo i filantropię intelektualną dzięki wymianie wiedzy wspieranej przez AI.",
    en: "A private members’ club connecting human experience, collective intelligence, conscious leadership and intellectual philanthropy through AI-powered knowledge exchange.",
  },
};

/** Parts of the club that are designed but not open yet; shown with a Coming Soon label. */
export const MODULES: { name: string; text: L }[] = [
  { name: "The Experience Exchange", text: { pl: "Ktoś już był tam, dokąd zmierzasz. Łączymy tych, którzy coś przeżyli, z tymi, którzy właśnie przed tym stoją.", en: "Someone has already been where you are going. We connect those who have lived it with those about to face it." } },
  { name: "Private Circles", text: { pl: "Kameralne kręgi od 5 do 12 osób, oparte na szczerości i poufności.", en: "Small circles of 5 to 12 people, built on candour and confidentiality." } },
  { name: "The Wisdom Bank", text: { pl: "Biblioteka ludzkich doświadczeń, którą przeszukujesz własnymi słowami.", en: "A library of human experience you search in your own words." } },
  { name: "Ask GAWA", text: { pl: "Wirtualna rada doradcza, która odpowiada na podstawie doświadczeń członków i pokazuje źródła.", en: "A virtual advisory board that answers from members’ experience and shows its sources." } },
  { name: "SOPHIA by GAWA", text: { pl: "Kustosz zbiorowej mądrości: porządkuje rozmowy i wydobywa z nich złote myśli — zawsze za zgodą uczestników.", en: "Your collective wisdom curator: she orders conversations and draws out golden thoughts — always with participants’ consent." } },
  { name: "Golden Thoughts", text: { pl: "Kolekcja najcenniejszych refleksji w formie numerowanych kart.", en: "A collection of the most valuable reflections as numbered cards." } },
  { name: "Intellectual Philanthropy", text: { pl: "Twoje doświadczenie. Czyjś przełom.", en: "Your experience. Someone else’s breakthrough." } },
  { name: "Digital Legacy", text: { pl: "Prywatna księga życia: lekcje, decyzje, wartości i przesłanie dla przyszłych pokoleń.", en: "A private book of life: lessons, decisions, values and a message to future generations." } },
  { name: "GAWA Venture Discovery", text: { pl: "Od rozmowy do powstania przedsiębiorstwa: prywatne propozycje współpracy wynikające z rozmów klubowych — tylko za zgodą uczestników.", en: "From conversation to creation: private proposals for cooperation that grow out of club conversations — only with participants’ consent." } },
];

/** The owner's ecosystem model (16 Dec 2026): how GAWA Club feeds the LOVE AI Venture Integrator. */
export const ECOSYSTEM = {
  lead: {
    pl: "GAWA Club to społeczny i intelektualny fundament LOVE AI Venture Integrator — miejsce, w którym zaufanie i wymiana doświadczeń stają się początkiem wspólnych przedsięwzięć.",
    en: "GAWA Club is the social and intellectual foundation of the LOVE AI Venture Integrator — the place where trust and shared experience become the beginning of joint ventures.",
  },
  branches: [
    { name: "GAWA Club", gives: [{ pl: "Zbiorowa inteligencja", en: "Collective intelligence" }, { pl: "Zbiorowa świadomość", en: "Collective consciousness" }] },
    { name: "GenoBiz™", gives: [{ pl: "Komplementarność zasobów", en: "Complementary resources" }] },
    { name: "MetaPortfolio", gives: [{ pl: "Kapitał i technologie", en: "Capital and technologies" }] },
  ] as { name: string; gives: L[] }[],
  flow: [
    { pl: "Synergy Lab", en: "Synergy Lab" },
    { pl: "Nowe przedsięwzięcia", en: "New ventures" },
    { pl: "Resilience & Self-Sufficiency", en: "Resilience & Self-Sufficiency" },
    { pl: "Dziedzictwo i filantropia", en: "Legacy and philanthropy" },
  ] as L[],
  loop: { pl: "Dziedzictwo wraca do GAWA Club i zaczyna kolejny obieg.", en: "Legacy returns to GAWA Club and begins the next cycle." },
  members: [
    { who: { pl: "Wynalazczyni", en: "Inventor" }, brings: { pl: "Technologia", en: "Technology" } },
    { who: { pl: "Inwestor", en: "Investor" }, brings: { pl: "Kapitał", en: "Capital" } },
    { who: { pl: "Przedsiębiorca", en: "Entrepreneur" }, brings: { pl: "Infrastruktura produkcyjna", en: "Production infrastructure" } },
    { who: { pl: "Naukowiec", en: "Scientist" }, brings: { pl: "Zaplecze badawcze", en: "Research facilities" } },
    { who: { pl: "Dystrybutor", en: "Distributor" }, brings: { pl: "Dostęp do rynku", en: "Access to the market" } },
    { who: { pl: "Intraprzedsiębiorczyni", en: "Intrapreneur" }, brings: { pl: "Model biznesowy i komercjalizacja", en: "Business model and commercialisation" } },
  ] as { who: L; brings: L }[],
  mechanism: [
    { name: "GenoBiz™", text: { pl: "rozpoznaje komplementarność ich zasobów.", en: "recognises how their resources complement one another." } },
    { name: "GAWA Club", text: { pl: "umożliwia budowanie zaufania i wymianę doświadczeń.", en: "makes it possible to build trust and exchange experience." } },
    { name: "SOPHIA", text: { pl: "identyfikuje, za zgodą uczestników, potencjalne synergie wynikające z rozmów.", en: "identifies, with participants’ consent, potential synergies arising from conversations." } },
    { name: "AI Venture Integrator", text: { pl: "proponuje stworzenie wspólnego przedsięwzięcia.", en: "proposes creating a joint venture." } },
    { name: "Synergy Lab", text: { pl: "opracowuje scenariusze współpracy.", en: "develops scenarios for cooperation." } },
    { name: "MetaPortfolio", text: { pl: "monitoruje rozwój przedsięwzięcia i jego wpływ na cały ekosystem.", en: "follows the venture’s growth and its effect on the whole ecosystem." } },
  ] as { name: string; text: L }[],
  discovery: {
    intro: {
      pl: "Podczas zatwierdzonej analizy rozmów klubowych AI mogłaby identyfikować:",
      en: "During an approved analysis of club conversations, AI could identify:",
    },
    finds: [
      { pl: "niezaspokojone potrzeby rynkowe", en: "unmet market needs" },
      { pl: "niewykorzystane zasoby", en: "unused resources" },
      { pl: "możliwości komercjalizacji wynalazków", en: "ways to commercialise inventions" },
      { pl: "komplementarne technologie", en: "complementary technologies" },
      { pl: "potencjalne zespoły założycielskie", en: "potential founding teams" },
      { pl: "możliwości wspólnych projektów B+R", en: "opportunities for joint R&D projects" },
      { pl: "możliwości finansowania", en: "funding opportunities" },
      { pl: "nowe modele biznesowe", en: "new business models" },
      { pl: "potencjalne przedsięwzięcia typu joint venture", en: "potential joint ventures" },
    ] as L[],
    consent: {
      pl: "System przedstawiałby uczestnikom prywatną propozycję współpracy. Dopiero po uzyskaniu ich zgody projekt trafiałby do AI Venture Integrator.",
      en: "The system would present participants with a private proposal for cooperation. Only with their consent would the project move on to the AI Venture Integrator.",
    },
  },
  economies: [
    { level: "GAWA Club", economy: { pl: "Wisdom Economy — ekonomia mądrości", en: "Wisdom Economy" } },
    { level: "GenoBiz™", economy: { pl: "Ekonomia komplementarności", en: "The economy of complementarity" } },
    { level: "AI Venture Integrator", economy: { pl: "Ekonomia synergii", en: "The economy of synergy" } },
    { level: "Resilience Holding", economy: { pl: "Ekonomia odporności i samowystarczalności", en: "The economy of resilience and self-sufficiency" } },
    { level: "Feelantrop", economy: { pl: "Ekonomia dziedzictwa", en: "The economy of legacy" } },
  ] as { level: string; economy: L }[],
  principle: {
    pl: "Każdy człowiek posiada zasoby, które w odpowiedniej konfiguracji mogą stać się częścią rozwiązania problemu innego człowieka.",
    en: "Every person holds resources which, in the right configuration, can become part of the solution to another person’s problem.",
  },
  closing: [
    { pl: "GAWA łączy ludzi.", en: "GAWA connects people." },
    { pl: "GenoBiz rozpoznaje komplementarność.", en: "GenoBiz recognises complementarity." },
    { pl: "AI Venture Integrator łączy zasoby.", en: "AI Venture Integrator connects resources." },
    { pl: "Constellation.love integruje cały ekosystem.", en: "Constellation.love integrates the whole ecosystem." },
  ] as L[],
  architect: {
    pl: "Architektką tego mechanizmu jest Ada S. Margo Marglewska.",
    en: "The architect of this mechanism is Ada S. Margo Marglewska.",
  },
};

export const CYCLE: L[] = [
  { pl: "Doświadczenie", en: "Experience" },
  { pl: "Refleksja", en: "Reflection" },
  { pl: "Zrozumienie", en: "Understanding" },
  { pl: "Dzielenie się", en: "Sharing" },
  { pl: "Decyzja", en: "Decision" },
  { pl: "Działanie", en: "Action" },
  { pl: "Konsekwencja", en: "Consequence" },
  { pl: "Nowe doświadczenie", en: "New experience" },
  { pl: "Zbiorowa mądrość", en: "Collective wisdom" },
];

export const SAMPLE_THOUGHT: L = {
  pl: "Każdy człowiek jest fragmentem większego obrazu. Zbiorowa inteligencja pozwala nam układać puzzle. Zbiorowa świadomość pozwala nam dostrzec, co przedstawia cały obraz.",
  en: "Every person is a fragment of a larger picture. Collective intelligence lets us put the puzzle together. Collective consciousness lets us see what the whole picture shows.",
};

export const FOUNDER = {
  name: "Ada S. Margo Marglewska",
  role: "Founder & Concept Author of GAWA Club",
  titles: {
    pl: "Psycholożka biznesu, ekonomistka, architektka innowacji, intraprzedsiębiorczyni, wynalazczyni i futurolog.",
    en: "Business Psychologist. Economist. Innovation Architect. Intrapreneur. Inventor. Futurist.",
  } as L,
  bio: [
    {
      pl: "Jej zainteresowania koncentrują się wokół komplementarności ludzkich zasobów, projektowania innowacyjnych modeli biznesowych, odporności, samowystarczalności, filantropii intelektualnej oraz międzypokoleniowego transferu wiedzy.",
      en: "Her work centres on the complementarity of human resources, the design of innovative business models, resilience, self-sufficiency, intellectual philanthropy and the transfer of knowledge between generations.",
    },
    {
      pl: "Autorka koncepcji Complementarity Intelligence i twórczyni projektów łączących psychologię biznesu, technologię, sztuczną inteligencję, przedsiębiorczość oraz odpowiedzialność społeczną. Twórczyni GAWA Club i założycielka Fundacji Konstelacja.org.",
      en: "Author of the Complementarity Intelligence concept and creator of projects joining business psychology, technology, artificial intelligence, entrepreneurship and social responsibility. Creator of GAWA Club and founder of the Konstelacja.org Foundation.",
    },
  ] as L[],
  site: "https://ada-margo.com",
  linkedin: "https://www.linkedin.com/in/ada-margo-31699a251",
};

export const FINALE = {
  lead: {
    pl: "To, czego uczyłaś się przez całe życie, ktoś może zrozumieć w jednej chwili.",
    en: "What took you a lifetime to learn may take someone a moment to understand.",
  } as L,
  lines: [
    { pl: "Podziel się mądrością.", en: "Share your wisdom." },
    { pl: "Kształtuj zbiorową świadomość.", en: "Shape our collective consciousness." },
    { pl: "Pozostaw po sobie dziedzictwo.", en: "Leave a legacy." },
  ] as L[],
};

/** Paid plans; a plan is offered once its prices exist at the payment provider. */
export const GAWA_PLANS: { key: "member" | "circle" | "patron" | "legacy"; name: string; text: L }[] = [
  { key: "member", name: "Member", text: { pl: "Pełne członkostwo w klubie.", en: "Full membership of the club." } },
  { key: "circle", name: "Private Circle", text: { pl: "Członkostwo z udziałem w moderowanych kręgach doradczych.", en: "Membership with a place in moderated advisory circles." } },
  { key: "patron", name: "Patron", text: { pl: "Członkostwo połączone ze wspieraniem filantropii intelektualnej.", en: "Membership that also supports intellectual philanthropy." } },
  { key: "legacy", name: "Legacy", text: { pl: "Członkostwo z rozszerzonym cyfrowym dziedzictwem.", en: "Membership with extended digital legacy." } },
];
export type GawaPriceId = `gawa_${(typeof GAWA_PLANS)[number]["key"]}_${"monthly" | "yearly"}`;

/** Members are asked — not charged — to give 1.5% of their income tax to the foundation. */
export const TAX_GIFT = { name: FSMM.name, krs: FSMM.krs, goal: FSMM.taxGoal };

export type GawaAccess = "apply" | "waiting" | "pay" | "member";

/** The club opens only to a person who was approved by the team and whose membership is paid. */
export const gawaAccess = (status: Status | null, paid: boolean): GawaAccess =>
  !status || status === "draft" ? "apply" : status !== "approved" ? "waiting" : paid ? "member" : "pay";
