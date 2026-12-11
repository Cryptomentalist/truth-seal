import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { Offer } from "../Sections";
import OfferMatcher from "../OfferMatcher";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

const OfferPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO title={en ? "Services – consultations & workshops | Konstelacja.org" : "Oferta – konsultacje i warsztaty | Konstelacja.org"} description={en ? "Business psychology consultations, entrepreneurship workshops for companies and a programme for schools. Order a service." : "Konsultacje z psychologiem biznesu, warsztaty z przedsiębiorczości dla firm i program dla szkół. Zamów usługę w Fundacji Konstelacja.org."} />
      <Offer full withForm />
      <section className="site-section border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="site-eyebrow mb-3 flex items-center gap-2"><ShoppingBag className="h-4 w-4" aria-hidden="true" />{en ? "Shop" : "Sklep"}</p>
            <h2 className="break-words text-3xl font-semibold md:text-4xl">TrendIT.dev</h2>
            <p className="mt-4 text-lg text-muted-foreground">{en ? "Ideas for digital innovation in business" : "Pomysły na innowacje cyfrowe dla biznesu"}</p>
          </div>
          <Button asChild size="lg" className="shrink-0 rounded-full whitespace-normal">
            <a href="https://trendit.dev" target="_blank" rel="noopener noreferrer">{en ? "Visit the shop" : "Przejdź do sklepu"}<ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
          </Button>
        </div>
      </section>
      <OfferMatcher />
    </>
  );
};
export default OfferPage;
