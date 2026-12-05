import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { PortalTeaser } from "../Sections";

const PortalPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO title={en ? "Women's portal – waiting list | Konstelacja.org" : "Portal dla kobiet – lista oczekujących | Konstelacja.org"} description={en ? "A portal with tools for women is coming soon. Join the waiting list as an individual or partner organisation." : "Portal z narzędziami dla kobiet w przygotowaniu. Zapisz się na listę oczekujących jako osoba lub organizacja partnerska."} />
      <PortalTeaser full withForm />
    </>
  );
};
export default PortalPage;
