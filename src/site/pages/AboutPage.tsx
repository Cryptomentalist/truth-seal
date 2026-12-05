import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { About } from "../Sections";

const AboutPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO title={en ? "About – mission and founder | Konstelacja.org" : "O fundacji – misja i założycielka | Konstelacja.org"} description={en ? "The mission of Konstelacja.org Foundation from Reda and its founder Ada Margo Marglewska." : "Misja Fundacji Konstelacja.org z Redy i założycielka Ada Margo Marglewska."} />
      <About full />
    </>
  );
};
export default AboutPage;
