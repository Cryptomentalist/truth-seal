import { FileText } from "lucide-react";
import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { DOCS } from "../content";

const DocumentsPage = () => {
  const lang = useLang();
  const en = lang === "en";
  return (
    <section className="site-section">
      <SiteSEO title={en ? "Documents | Konstelacja.org Foundation" : "Dokumenty | Fundacja Konstelacja.org"} description={en ? "Articles, reports and documents of Konstelacja.org Foundation." : "Statut, sprawozdania i dokumenty Fundacji Konstelacja.org."} />
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl md:text-5xl">{en ? "Documents" : "Dokumenty"}</h1>
        <ul className="mt-10 space-y-3">
          {DOCS.map((d) => (
            <li key={d.title.pl} className="site-card flex items-center justify-between gap-4 p-5">
              <span className="flex items-center gap-3"><FileText className="h-5 w-5 text-primary" aria-hidden />{d.title[lang]} <span className="text-xs text-muted-foreground">({d.lang})</span></span>
              {d.url ? <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline">{en ? "Open" : "Otwórz"}</a> : <span className="text-xs text-muted-foreground">[UZUPEŁNIJ]</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
export default DocumentsPage;
