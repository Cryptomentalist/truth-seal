import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ExternalLink, GraduationCap, Scale, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import ada from "@/assets/ada-margo.jpg";
import logo from "@/assets/constellation-logo.jpg";
import { FSMM, ORG, PRESS, SERVICES } from "./content";
import { lp, useLang } from "./lang";
import InquiryForm from "./InquiryForm";
import ProtectedEmail from "./ProtectedEmail";

const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <section className={`site-section ${className}`}><div className="mx-auto max-w-6xl">{children}</div></section>
);

export const Hero = () => {
  const lang = useLang();
  const en = lang === "en";
  return (
    <Wrap className="pt-14 md:pt-24">
      <div className="mx-auto max-w-3xl text-center">
        <img src={logo} alt="Logo Fundacji Konstelacja.org" className="mx-auto h-20 w-20 rounded-full object-cover shadow-[var(--shadow-card)]" />
        <p className="site-eyebrow mt-6">{en ? "Konstelacja.org Foundation · Reda, Poland" : "Fundacja Konstelacja.org · Reda"}</p>
        <h1 className="mt-4 break-words text-4xl leading-tight md:text-6xl">
          {en ? "We support women in growth, leadership and wellbeing" : "Wspieramy kobiety w rozwoju, przywództwie i dobrostanie"}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          {en
            ? "Training, mentoring and workshops that open access to quality education (SDG 4) and strengthen gender equality in business (SDG 5)."
            : "Szkolenia, mentoring i warsztaty, które poszerzają dostęp do dobrej edukacji (SDG 4) i wzmacniają równość płci w biznesie (SDG 5)."}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full whitespace-normal">
              <a href={ORG.wob} target="_blank" rel="noopener noreferrer">{en ? "Join WomenOnBoards" : "Dołącz do WomenOnBoards"}</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full whitespace-normal">
              <Link to={lp(lang, "/oferta")}>{en ? "See our services" : "Zobacz ofertę"}</Link>
            </Button>
          </div>
          <Button asChild size="lg" variant="outline" className="rounded-full whitespace-normal">
            <Link to={lp(lang, "/projekty")}>{en ? "Our projects" : "Nasze projekty"}</Link>
          </Button>
        </div>
      </div>
    </Wrap>
  );
};

export const Impact = () => {
  const lang = useLang();
  const en = lang === "en";
  const items = [
    { icon: Users, t: en ? "Women on boards" : "Kobiety w zarządach", d: en ? "Preparing women for management and supervisory board roles." : "Przygotowanie kobiet do pracy w zarządach i radach nadzorczych." },
    { icon: GraduationCap, t: en ? "Entrepreneurship education" : "Edukacja przedsiębiorczości", d: en ? "Workshops for companies and programmes for schools." : "Warsztaty dla firm i programy dla szkół." },
    { icon: Scale, t: en ? "Wellbeing at work" : "Dobrostan w pracy", d: en ? "Consultations with a business psychologist." : "Konsultacje z psychologiem biznesu." },
  ];
  return (
    <Wrap className="bg-secondary/50">
      <p className="site-eyebrow">S-Impact</p>
      <h2 className="mt-3 text-3xl md:text-4xl">{en ? "Our impact" : "Nasz wpływ"}</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        {en
          ? "S-Impact is the social impact — the “S” in ESG — that the foundation intends to measure. We link every activity to two UN Sustainable Development Goals."
          : "S-Impact to wpływ społeczny — litera „S” w ESG — który fundacja chce mierzyć. Każde działanie łączymy z dwoma Celami Zrównoważonego Rozwoju ONZ."}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="rounded-full bg-card px-4 py-2 text-sm font-medium shadow-[var(--shadow-card)]">SDG 4 · {en ? "Quality education" : "Dobra jakość edukacji"}</span>
        <span className="rounded-full bg-card px-4 py-2 text-sm font-medium shadow-[var(--shadow-card)]">SDG 5 · {en ? "Gender equality" : "Równość płci"}</span>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map(({ icon: Icon, t, d }) => (
          <div key={t} className="site-card">
            <Icon className="h-6 w-6 text-primary" aria-hidden />
            <h3 className="mt-4 text-xl">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </Wrap>
  );
};

export const WomenOnBoards = ({ full = false }: { full?: boolean }) => {
  const lang = useLang();
  const en = lang === "en";
  const Heading = full ? "h1" : "h2";
  return (
    <Wrap>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="site-eyebrow">WomenOnBoards.app</p>
          <Heading className="mt-3 break-words text-3xl md:text-5xl">{en ? "Ready for the boardroom" : "Gotowe do zarządów"}</Heading>
          <p className="mt-5 text-muted-foreground">
            {en
              ? "For women who want to join management and supervisory boards. Training prepares you for the board-member exam, mentoring connects you with experienced leaders, and the community helps you stay the course."
              : "Dla kobiet, które chcą zasiadać w zarządach i radach nadzorczych. Szkolenia przygotowują do egzaminu dla członkiń rad nadzorczych, mentoring łączy z doświadczonymi liderkami, a społeczność pomaga wytrwać w drodze."}
          </p>
          <Button asChild size="lg" className="mt-7 rounded-full whitespace-normal">
            <a href={ORG.wob} target="_blank" rel="noopener noreferrer">{en ? "Join WomenOnBoards" : "Dołącz do WomenOnBoards"} <ExternalLink className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>
        <ul className="grid gap-4">
          {[
            [en ? "Training" : "Szkolenia", en ? "Exam preparation for supervisory board members." : "Przygotowanie do egzaminu na członkinię rady nadzorczej."],
            [en ? "Collective mentoring" : "Mentoring zbiorowy", en ? "Shared mentoring with a female moderator · GAWA Club." : "Wspólne mentorowanie z moderatorką · GAWA Club.", lp(lang, "/gawa-club/mentoring-zbiorowy")],
            [en ? "Community" : "Społeczność", en ? "A network of women who change business." : "Sieć kobiet, które zmieniają biznes."],
          ].map(([t, d, path]) => (
            <li key={t}>
              {path ? (
                <Link to={path} className="site-card block transition-shadow hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <h3 className="flex items-center justify-between gap-3 text-lg">{t}<ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden /></h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </Link>
              ) : (
                <div className="site-card"><h3 className="text-lg">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Wrap>
  );
};

export const MadeInPoland = () => {
  const lang = useLang();
  const en = lang === "en";
  return (
    <Wrap className="bg-secondary/50">
      <div className="site-card flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="site-eyebrow">madeinpoland.info</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Made in Poland</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            {en
              ? "Discover Polish products, services and people, and help show the world the quality created in Poland."
              : "Odkrywaj polskie produkty, usługi i osobistości oraz pomagaj pokazać światu jakość powstającą w Polsce."}
          </p>
        </div>
        <Button asChild size="lg" variant="outline" className="rounded-full whitespace-normal">
          <a
            href="https://madeinpoland.info"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={en ? "Explore Made in Poland (opens in a new tab)" : "Poznaj Made in Poland (otwiera się w nowej karcie)"}
          >
            {en ? "Explore Made in Poland" : "Poznaj Made in Poland"}
            <ExternalLink className="ml-2 h-4 w-4" aria-hidden />
          </a>
        </Button>
      </div>
    </Wrap>
  );
};

export const Offer = ({ withForm = false, full = false }: { withForm?: boolean; full?: boolean }) => {
  const lang = useLang();
  const en = lang === "en";
  const Heading = full ? "h1" : "h2";
  return (
    <Wrap className={full ? "" : "bg-secondary/50"}>
      <p className="site-eyebrow">{en ? "Services" : "Oferta"}</p>
      <Heading className="mt-3 text-3xl md:text-5xl">{en ? "How we can work together" : "Jak możemy współpracować"}</Heading>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {SERVICES.map((s) => (
          <article key={s.id} className="site-card flex flex-col">
            <h3 className="text-xl">{s.title[lang]}</h3>
            <p className="mt-3 text-sm"><span className="font-medium">{en ? "For: " : "Dla kogo: "}</span><span className="text-muted-foreground">{s.who[lang]}</span></p>
            <p className="mt-2 text-sm text-muted-foreground">{s.scope[lang]}</p>
            <p className="mt-4 text-sm font-semibold">{en ? "Price on request" : "Cena na zapytanie"}</p>
            <Button asChild variant="outline" className="mt-5 rounded-full">
              <Link to={`${lp(lang, "/oferta")}?usluga=${s.id}#zamow`}>{en ? "Order" : "Zamów"}</Link>
            </Button>
          </article>
        ))}
      </div>
      {withForm && <OrderForm />}
    </Wrap>
  );
};

const OrderForm = () => {
  const lang = useLang();
  const [params] = useSearchParams();
  const svc = params.get("usluga") ?? undefined;
  return (
    <div id="zamow" className="mx-auto mt-14 max-w-2xl scroll-mt-24">
      <h2 className="mb-5 text-2xl">{lang === "en" ? "Order a service" : "Zamów usługę"}</h2>
      <InquiryForm key={svc} kind="order" defaultService={svc} />
    </div>
  );
};

export const PortalTeaser = ({ withForm = false, full = false }: { withForm?: boolean; full?: boolean }) => {
  const lang = useLang();
  const en = lang === "en";
  const Heading = full ? "h1" : "h2";
  return (
    <Wrap>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="site-eyebrow">{en ? "Coming soon" : "W przygotowaniu"}</p>
          <Heading className="mt-3 break-words text-3xl md:text-5xl">{en ? "A portal with tools for women" : "Portal z narzędziami dla kobiet"}</Heading>
          <p className="mt-5 text-muted-foreground">
            {en
              ? "We are building a place with practical tools for career planning, leadership and wellbeing. Organisations that support women's wellbeing will be able to offer their programmes there."
              : "Budujemy miejsce z praktycznymi narzędziami do planowania kariery, przywództwa i dbania o dobrostan. Organizacje wspierające dobrostan kobiet będą mogły udostępniać tam swoje programy."}
          </p>
          {!withForm && (
            <Button asChild variant="outline" className="mt-7 rounded-full whitespace-normal">
              <Link to={lp(lang, "/portal")}>{en ? "Join the waiting list" : "Zapisz się na listę oczekujących"} <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          )}
        </div>
        {withForm && <InquiryForm kind="waitlist" />}
      </div>
    </Wrap>
  );
};

export const About = ({ full = false }: { full?: boolean }) => {
  const lang = useLang();
  const en = lang === "en";
  const Heading = full ? "h1" : "h2";
  return (
    <Wrap className="bg-secondary/50">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.2fr]">
        <img src={ada} alt="Ada Margo Marglewska, założycielka fundacji" className="aspect-[4/5] w-full max-w-sm rounded-3xl object-cover shadow-[var(--shadow-card-hover)]" loading="lazy" />
        <div>
          <p className="site-eyebrow">{en ? "About the foundation" : "O fundacji"}</p>
          <Heading className="mt-3 text-3xl md:text-5xl">{en ? "Our mission" : "Nasza misja"}</Heading>
          <p className="mt-5 text-muted-foreground">
            {en
              ? "Konstelacja.org Foundation from Reda helps women grow professionally, take on leadership roles and look after their wellbeing — through education, mentoring and community."
              : "Fundacja Konstelacja.org z Redy pomaga kobietom rozwijać się zawodowo, obejmować role przywódcze i dbać o dobrostan — przez edukację, mentoring i społeczność."}
          </p>
          <h3 className="mt-8 text-xl">Ada Margo Marglewska</h3>
          <p className="mt-2 text-muted-foreground">
            {en
              ? "Founder of the foundation. Intrapreneur, interim manager and coach with 20 years of experience, educator and entrepreneurship teacher. Writer and columnist."
              : "Założycielka fundacji. Intrapreneurka, interim managerka i coach z 20-letnim doświadczeniem, pedagożka i nauczycielka przedsiębiorczości. Z zamiłowania pisarka i publicystka."}
          </p>
          <a href={ORG.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center text-sm font-medium text-primary underline-offset-4 hover:underline">LinkedIn <ExternalLink className="ml-1 h-3.5 w-3.5" /></a>
        </div>
      </div>
    </Wrap>
  );
};

export const PressList = ({ limit, full = false }: { limit?: number; full?: boolean }) => {
  const lang = useLang();
  const en = lang === "en";
  const items = limit ? PRESS.slice(0, limit) : PRESS;
  const Heading = full ? "h1" : "h2";
  return (
    <Wrap>
      <p className="site-eyebrow">{en ? "Press" : "Media"}</p>
      <Heading className="mt-3 text-3xl md:text-5xl">{en ? "In the Media" : "Piszą o nas"}</Heading>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((p) => (
          <article key={p.url} className="site-card flex flex-col overflow-hidden p-0">
            {p.image && <img src={p.image} alt="" className="aspect-video w-full object-cover" loading="lazy" />}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs text-muted-foreground">{p.source} · {p.date} · {en ? "language" : "język"}: {p.srcLang}</p>
              <h3 className="mt-2 text-lg">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.summary[lang]}</p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline">
                {en ? "Read the source" : "Czytaj źródło"} <ExternalLink className="ml-1 h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
      {limit && (
        <Button asChild variant="outline" className="mt-8 rounded-full">
          <Link to={lp(lang, "/pisza-o-nas")}>{en ? "See all publications" : "Zobacz wszystkie publikacje"}</Link>
        </Button>
      )}
    </Wrap>
  );
};

export const Support = () => {
  const lang = useLang();
  const en = lang === "en";
  return (
    <Wrap className="bg-secondary/50">
      <h2 className="text-3xl md:text-4xl">{en ? "Support us" : "Wesprzyj nas"}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="site-card">
          <h3 className="text-xl">{en ? "Donation via FSMM" : "Darowizna przez FSMM"}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{en ? "Recipient: " : "Odbiorca: "}{FSMM.name}</p>
          <p className="mt-3 break-words font-mono text-sm">{FSMM.bank}</p>
        </div>
        <div className="site-card">
          <h3 className="text-xl">{en ? "1.5% of your tax (Poland)" : "1,5% podatku"}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{en ? "In your PIT form enter:" : "W zeznaniu PIT wpisz:"}</p>
          <p className="mt-3 text-sm">{FSMM.name}</p>
          <p className="text-sm">KRS: <span className="font-mono">{FSMM.krs}</span></p>
          <p className="text-sm">{en ? "Specific purpose: " : "Cel szczegółowy: "}<span className="font-mono">{FSMM.taxGoal}</span></p>
          <p className="mt-3 text-sm text-muted-foreground">{en ? "This is FSMM’s KRS, not Konstelacja.org’s. The specific purpose directs support to Konstelacja.org." : "To KRS FSMM, a nie Fundacji Konstelacja.org. Cel szczegółowy wskazuje wsparcie dla Konstelacja.org."}</p>
        </div>
      </div>
    </Wrap>
  );
};

export const ContactBlock = ({ full = false }: { full?: boolean }) => {
  const lang = useLang();
  const en = lang === "en";
  const Heading = full ? "h1" : "h2";
  return (
    <Wrap>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <Heading className="text-3xl md:text-5xl">{en ? "Contact" : "Kontakt"}</Heading>
          <div className="mt-6 space-y-1 text-muted-foreground">
            <p className="font-medium text-foreground">{ORG.name}</p>
            <p>{ORG.address}</p>
            <p>KRS {ORG.krs} · NIP {ORG.nip} · REGON {ORG.regon}</p>
            <p className="pt-3"><ProtectedEmail /></p>
            <p className="pt-2 text-xs leading-relaxed">
              {en
                ? "For your safety, do not open suspicious attachments or send sensitive data in a regular email."
                : "Dla bezpieczeństwa nie otwieraj podejrzanych załączników i nie przesyłaj wrażliwych danych w zwykłym e-mailu."}
            </p>
            <p><a className="underline" href={ORG.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn — Ada Margo Marglewska</a></p>
          </div>
        </div>
        <InquiryForm kind="contact" />
      </div>
    </Wrap>
  );
};
