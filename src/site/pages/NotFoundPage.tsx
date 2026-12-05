import { Link } from "react-router-dom";
import SiteSEO from "../SiteSEO";
import { lp, useLang } from "../lang";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  const lang = useLang();
  const en = lang === "en";
  return (
    <section className="site-section text-center">
      <SiteSEO title={en ? "Page not found | Konstelacja.org" : "Nie znaleziono strony | Konstelacja.org"} description={en ? "This page does not exist." : "Ta strona nie istnieje."} noindex />
      <p className="site-eyebrow">404</p>
      <h1 className="mt-3 text-3xl md:text-5xl">{en ? "Page not found" : "Nie znaleziono strony"}</h1>
      <Button asChild className="mt-8 rounded-full"><Link to={lp(lang, "/")}>{en ? "Go to home page" : "Przejdź na stronę główną"}</Link></Button>
    </section>
  );
};
export default NotFoundPage;
