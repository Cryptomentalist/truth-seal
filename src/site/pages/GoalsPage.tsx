import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import GoalsMap from "../GoalsMap";

const SOURCE_URL = "https://www.berenberg.de/uploads/web/Asset-Management/ESG/SDG_understanding_SDGs_in_sustainable_investing.pdf#page=14";

const GoalsPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO
        title={en ? "17 goals. Find a tool for action | Konstelacja.org" : "17 celów. Znajdź narzędzie do działania | Konstelacja.org"}
        description={
          en
            ? "Choose one of the 17 UN Sustainable Development Goals and see which app helps you act on it."
            : "Wybierz jeden z 17 Celów Zrównoważonego Rozwoju ONZ i sprawdź, która aplikacja pomoże Ci działać."
        }
      />
      <section className="site-section pb-8 md:pb-10">
        <div className="mx-auto max-w-6xl">
          <p className="site-eyebrow">{en ? "17 goals. Find a tool for action" : "17 celów. Znajdź narzędzie do działania"}</p>
          <h1 className="mt-3 break-words text-4xl md:text-5xl">{en ? "Which goal do you want to work on?" : "Który cel chcesz realizować?"}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {en
              ? "Choose one of the 17 UN Sustainable Development Goals. Turn over a card to explore related apps, see who they’re for and choose your first step."
              : "Wybierz jeden z 17 Celów Zrównoważonego Rozwoju ONZ. Odwróć kartę, aby zobaczyć powiązane aplikacje, sprawdzić, komu służą, i wybrać pierwszy krok."}
          </p>
        </div>
      </section>
      <section className="px-5 pb-16 md:pb-24" aria-label={en ? "Map of the goals" : "Mapa celów"}>
        <div className="mx-auto max-w-6xl">
          <GoalsMap />
        </div>
      </section>
      <section className="site-section" aria-labelledby="esg-support-heading">
        <div className="mx-auto max-w-6xl">
          <p className="site-eyebrow">{en ? "ESG in practice" : "ESG w praktyce"}</p>
          <h2 id="esg-support-heading" className="mt-3 break-words text-3xl md:text-4xl">
            {en ? "From a goal to an ESG scenario and a lasting project" : "Od celu do scenariusza ESG i trwałego projektu"}
          </h2>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            {en
              ? "The Konstelacja.org Foundation helps organisations move from a chosen goal to a concrete action plan — from an ESG scenario, through implementation, to project durability."
              : "Fundacja Konstelacja.org pomaga przejść od wybranego celu do konkretnego planu działania — od scenariusza ESG, przez wdrożenie, po trwałość projektu."}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="site-card">
              <h3 className="break-words text-xl">{en ? "ESG scenarios for funding applications" : "Scenariusze ESG pod dofinansowanie"}</h3>
              <p className="mt-3 text-muted-foreground">
                {en
                  ? "We help create ESG scenarios that set out the goal, actions, responsibilities and measurable results. This strengthens a company's position when applying for funding, because the financing institution can see a coherent plan for impact and delivery."
                  : "Pomagamy tworzyć scenariusze ESG, które pokazują cel, działania, odpowiedzialność i mierzalne rezultaty projektu. Wzmacnia to pozycję firmy przy ubieganiu się o dofinansowanie, ponieważ instytucja finansująca widzi spójny plan wpływu i jego realizacji."}
              </p>
            </article>
            <article className="site-card">
              <h3 className="break-words text-xl">{en ? "Ready-made ESG implementation solutions" : "Gotowe rozwiązania realizacji ESG"}</h3>
              <p className="mt-3 text-muted-foreground">
                {en
                  ? "We offer ready-made solutions and projects that can be matched to a goal and an organisation's needs. The 17 goals map helps choose a tool, and the foundation helps incorporate it into a coherent action scenario."
                  : "Oferujemy gotowe rozwiązania i projekty, które można dobrać do celu oraz potrzeb organizacji. Mapa 17 celów pomaga wybrać narzędzie, a fundacja pomaga wkomponować je w spójny scenariusz działania."}
              </p>
            </article>
            <article className="site-card">
              <h3 className="break-words text-xl">{en ? "Support for project durability" : "Wsparcie dla trwałości projektów"}</h3>
              <p className="mt-3 text-muted-foreground">
                {en
                  ? "We support organisations on the path to lasting projects: planning further action, monitoring results and developing solutions beyond the financing period."
                  : "Wspieramy organizacje na drodze do trwałości projektów: w planowaniu dalszych działań, monitorowaniu rezultatów i rozwijaniu rozwiązań także po zakończeniu finansowania."}
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="site-section bg-secondary/50" aria-labelledby="method-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="method-heading" className="text-3xl md:text-4xl">{en ? "About the method" : "O metodzie"}</h2>
          <p className="mt-5 text-lg">
            {en
              ? "Ada Margo Marglewska's model links the 17 UN Sustainable Development Goals with specific tools for action. The starting point is the goal you want to work on. The map suggests which app you can use and shows which other goals the same solution supports. This approach is intended to shorten the path from recognising a need to taking action."
              : "Model Ady Margo Marglewskiej łączy 17 Celów Zrównoważonego Rozwoju ONZ z konkretnymi narzędziami działania. Punktem wyjścia jest cel, który chcesz realizować. Mapa podpowiada, z jakiej aplikacji możesz skorzystać, i pokazuje, jakie inne cele wspiera to samo rozwiązanie. Takie podejście ma skrócić drogę od rozpoznania potrzeby do podjęcia działania."}
          </p>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            Ada Margo Marglewska · {en ? "Konstelacja.org Foundation" : "Fundacja Konstelacja.org"}
          </p>
          <details className="mt-8 rounded-2xl border border-border bg-card p-5">
            <summary className="cursor-pointer font-medium">{en ? "Where does the SDG–ESG link come from?" : "Skąd powiązanie SDG i ESG?"}</summary>
            <p className="mt-4 text-sm text-muted-foreground">
              {en
                ? "In 2018 Berenberg published a map of all 17 goals across the three ESG areas. The Konstelacja.org Foundation model uses the links between SDGs and ESG for a different task: it helps a person interested in a given goal find a tool and choose a first step."
                : "W 2018 roku Berenberg opublikował mapę wszystkich 17 celów w trzech obszarach ESG. Model Fundacji Konstelacja.org wykorzystuje powiązania SDG i ESG do innego zadania: pomaga osobie zainteresowanej danym celem znaleźć narzędzie i wybrać pierwszy krok."}
            </p>
            <p className="mt-3 break-words text-sm">
              {en ? "Source: " : "Źródło: "}
              <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
                {en
                  ? "Berenberg, “Understanding the SDGs in Sustainable Investing”, 2018, p. 14, fig. 13"
                  : "Berenberg, „Understanding the SDGs in Sustainable Investing”, 2018, s. 14, rys. 13"}
                <span className="sr-only">{en ? " (opens in a new tab)" : " (otwiera się w nowej karcie)"}</span>
              </a>
            </p>
          </details>
        </div>
      </section>
    </>
  );
};

export default GoalsPage;
