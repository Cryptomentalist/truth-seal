import { Link } from "react-router-dom";
import SiteSEO from "../SiteSEO";
import { lp, useLang } from "../lang";
import GawaShell from "../gawa/Shell";
import { Signet } from "../gawa/Signet";
import { GAWA_APPLY_PATH } from "../gawa/content";

const GawaMentoringPage = () => {
  const lang = useLang();
  const en = lang === "en";
  const values = [
    ["Gentlemen’s Agreement", en ? "honour, credibility, trust and responsibility for one’s word." : "honor, wiarygodność, zaufanie i odpowiedzialność za dane słowo."],
    ["Women’s Alliance", en ? "solidarity, cooperation, influence and women’s agency." : "solidarność, współpraca, wpływ i kobieca sprawczość."],
    ["Wisdom", en ? "wisdom arising from human experience." : "mądrość wynikająca z ludzkich doświadczeń."],
    ["Awareness", en ? "awareness of interdependence and the consequences of our decisions." : "świadomość współzależności i konsekwencji naszych decyzji."],
  ];

  return (
    <GawaShell>
      <SiteSEO title={`${en ? "Collective mentoring" : "Mentoring zbiorowy"} | GAWA Club`} description={en ? "Shared mentoring with a female moderator. Trust, complementary resources and intergenerational experience." : "Wspólne mentorowanie z moderatorką. Zaufanie, komplementarność zasobów i międzypokoleniowe doświadczenia."} />
      <article className="gawa-section max-w-3xl break-words">
        <header className="text-center">
          <Signet className="mx-auto h-16 w-16 text-primary" />
          <p className="gawa-eyebrow mt-8">{en ? "Collective mentoring" : "Mentoring zbiorowy"}</p>
          <h1 className="mt-4 text-4xl sm:text-6xl">GAWA CLUB</h1>
          <p className="gawa-serif mt-8 text-2xl text-primary">Gentlemen’s Agreement. Women’s Alliance.</p>
          <p className="mt-2 text-muted-foreground">Dżentelmeńska umowa. Kobiecy sojusz.</p>
          <p className="gawa-serif mt-6 text-2xl">Global Alliance for Wisdom &amp; Awareness</p>
          <p className="mt-2 text-muted-foreground">Globalny sojusz na rzecz mądrości i świadomości.</p>
        </header>

        <div className="gawa-rule my-12" />
        <h2 className="text-3xl sm:text-4xl">{en ? "Shared mentoring with a female moderator" : "Wspólne mentorowanie z moderatorką"}</h2>
        <p className="gawa-serif mt-6 text-xl text-primary">{en ? "GAWA, a night-owl brand with exceptional depth:" : "GAWA nocna marka z wyjątkową głębią:"}</p>
        <ul className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
          {values.map(([name, text]) => <li key={name}><strong className="font-medium text-foreground">{name}</strong> — {text}</li>)}
        </ul>
        <p className="mt-8 leading-relaxed text-muted-foreground">{en ? "Our shared foundation is the complementarity of entrepreneurial women’s resources, building intergenerational bridges, and developing competencies and experience." : "Wspólnym fundamentem jest komplementarność zasobów przedsiębiorczych kobiet , budowanie mostów międzypokoleniowych pokoleń, podnoszenie kompetencji i doświadczeń."}</p>

        <div className="gawa-rule my-12" />
        <section className="text-center" aria-label={en ? "GAWA Club manifesto" : "Manifest GAWA Club"}>
          <h2 className="text-4xl">GAWA CLUB</h2>
          <p className="gawa-serif mt-6 text-2xl text-primary">Gentlemen’s Agreement. Women’s Alliance.</p>
          <p className="gawa-serif mt-8 text-2xl">Collective Intelligence. Collective Consciousness. Human Legacy.</p>
          <p className="mt-3 text-muted-foreground">Zbiorowa inteligencja. Zbiorowa świadomość. Ludzkie dziedzictwo.</p>
          <p className="gawa-serif mt-8 text-2xl text-primary">United by trust. Empowered by wisdom. Connected by consciousness.</p>
          <p className="mt-3 text-muted-foreground">Połączeni zaufaniem. Wzmocnieni mądrością. Zjednoczeni świadomością.</p>
          <p className="gawa-serif mt-10 text-2xl italic leading-relaxed">{en ? "Join GAWA Club and let’s learn from one another with sincere intentions — relaxed and in luxury." : "Dołącz do GAWA Club i uczmy sie od siebie ze szczerymi intencjami i na luzie i w luxie."}</p>
          <Link to={lp(lang, GAWA_APPLY_PATH)} className="gawa-btn gawa-btn-solid mt-8">{en ? "Join GAWA Club" : "Dołącz do GAWA Club"}</Link>
          <p className="mt-12 text-xs text-muted-foreground">© 2026 Ada S. Margo Marglewska · Founder &amp; Concept Author</p>
        </section>
      </article>
    </GawaShell>
  );
};

export default GawaMentoringPage;