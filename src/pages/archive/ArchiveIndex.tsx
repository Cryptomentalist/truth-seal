import { Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";

export const ARCHIVE_PAGES = [
  ["", "Strona główna (stara)"],
  ["projekty", "Projekty"],
  ["oferta", "Oferta"],
  ["innowacje", "Innowacje"],
  ["pisza-o-nas", "Piszą o nas"],
  ["ekosystem", "Ekosystem"],
  ["faq", "FAQ"],
  ["dotacje", "Dotacje i ulgi"],
  ["misja", "Misja"],
  ["platforma-erp-ai", "Platforma ERP AI"],
  ["polishassets", "PolishAssets"],
  ["ciekawostki", "Ciekawostki"],
] as const;

const ArchiveIndex = () => (
  <main className="min-h-screen bg-background px-5 py-16">
    <SEOHead title="Archiwum" description="Archiwum administratora" path="/admin/archiwum" noindex />
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Archiwum starej strony</h1>
      <p className="mt-2 text-muted-foreground">Dawna wersja serwisu, widoczna tylko dla administratora.</p>
      <ul className="mt-8 grid gap-2">
        {ARCHIVE_PAGES.map(([slug, label]) => (
          <li key={slug}>
            <Link to={`/admin/archiwum/strona/${slug}`} className="block rounded-xl border border-border bg-card px-4 py-3 hover:border-primary">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  </main>
);
export default ArchiveIndex;
