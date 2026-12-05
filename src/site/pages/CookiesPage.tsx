import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { openCookieSettings } from "../consent";
import { Button } from "@/components/ui/button";

const CookiesPage = () => {
  const en = useLang() === "en";
  return (
    <section className="site-section">
      <SiteSEO title={en ? "Cookie policy | Konstelacja.org" : "Polityka cookies | Konstelacja.org"} description={en ? "Which cookies Konstelacja.org uses and how to change your choice." : "Jakich plików cookies używa Konstelacja.org i jak zmienić swój wybór."} />
      <article className="mx-auto max-w-3xl space-y-5 text-muted-foreground [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:text-foreground">
        <h1 className="text-3xl text-foreground md:text-5xl">{en ? "Cookie policy" : "Polityka cookies"}</h1>
        <h2>{en ? "Necessary" : "Niezbędne"}</h2>
        <p>{en ? "Keep the site working: your cookie choice, cart, and sign-in session. Always on." : "Zapewniają działanie strony: zapis wyboru cookies, koszyk i sesja logowania. Zawsze włączone."}</p>
        <h2>{en ? "Analytics" : "Analityczne"}</h2>
        <p>{en ? "Google Analytics 4 (Google Ireland Ltd.) — loaded only after you consent. Google Consent Mode v2 keeps measurement off by default." : "Google Analytics 4 (Google Ireland Ltd.) — wczytywany dopiero po Twojej zgodzie. Google Consent Mode v2 domyślnie blokuje pomiar."}</p>
        <h2>{en ? "Marketing" : "Marketingowe"}</h2>
        <p>{en ? "Currently not used. Off by default." : "Obecnie nieużywane. Domyślnie wyłączone."}</p>
        <Button onClick={openCookieSettings} className="rounded-full">{en ? "Cookie settings" : "Ustawienia cookies"}</Button>
      </article>
    </section>
  );
};
export default CookiesPage;
