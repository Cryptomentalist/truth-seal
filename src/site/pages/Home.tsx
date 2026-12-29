import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { ORG } from "../content";
import { About, ContactBlock, Hero, Impact, MadeInPoland, Offer, PortalTeaser, PressList, Support, WomenOnBoards } from "../Sections";

const Home = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO
        title={en ? "Konstelacja.org Foundation – women's growth & leadership" : "Fundacja Konstelacja.org – rozwój i przywództwo kobiet"}
        description={en ? "We support women in career growth, leadership and wellbeing. WomenOnBoards and entrepreneurship workshops. We pursue SDG 4 and SDG 5." : "Wspieramy kobiety w rozwoju zawodowym, przywództwie i dobrostanie. WomenOnBoards, warsztaty z przedsiębiorczości. Realizujemy SDG 4 i SDG 5."}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "NGO",
          name: ORG.name,
          url: "https://konstelacja.org",
          address: { "@type": "PostalAddress", streetAddress: "ul. Morska 30B/5", postalCode: "84-240", addressLocality: "Reda", addressCountry: "PL" },
          founder: { "@type": "Person", name: "Ada Margo Marglewska" },
          sameAs: [ORG.linkedin],
        }}
      />
      <Hero />
      <Impact />
      <WomenOnBoards />
      <MadeInPoland />
      <Offer />
      <PortalTeaser />
      <About />
      <PressList limit={3} />
      <Support />
      <ContactBlock />
    </>
  );
};
export default Home;
