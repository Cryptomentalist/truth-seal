import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { Offer } from "../Sections";
import OfferMatcher from "../OfferMatcher";

const OfferPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO title={en ? "Services – consultations & workshops | Konstelacja.org" : "Oferta – konsultacje i warsztaty | Konstelacja.org"} description={en ? "Business psychology consultations, entrepreneurship workshops for companies and a programme for schools. Order a service." : "Konsultacje z psychologiem biznesu, warsztaty z przedsiębiorczości dla firm i program dla szkół. Zamów usługę w Fundacji Konstelacja.org."} />
      <Offer full withForm />
      <OfferMatcher />
    </>
  );
};
export default OfferPage;
