import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/constellation-logo.jpg";
import { NAV, ORG } from "./content";
import { lp, otherLangPath, useLang } from "./lang";
import CookieBanner from "./CookieBanner";
import ProtectedEmail from "./ProtectedEmail";
import { openCookieSettings } from "./consent";

const SiteLayout = () => {
  const lang = useLang();
  const en = lang === "en";
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const links = NAV.map((n) => (
    <NavLink
      key={n.path}
      to={lp(lang, n.path)}
      onClick={() => setOpen(false)}
      className={({ isActive }) => `text-sm transition-colors hover:text-foreground ${isActive ? "text-foreground font-medium" : "text-muted-foreground"}`}
    >
      {n[lang]}
    </NavLink>
  ));

  return (
    <div className="site-light min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to={lp(lang, "/")} className="flex items-center gap-2" aria-label="Konstelacja.org">
            <img src={logo} alt="Logo Fundacji Konstelacja.org" className="h-9 w-9 rounded-full object-cover" />
            <span className="font-semibold tracking-tight">Konstelacja.org</span>
          </Link>
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">{links}</nav>
          <div className="flex items-center gap-3">
            <Link to={otherLangPath(pathname)} hrefLang={en ? "pl" : "en"} className="rounded-full border border-border px-3 py-1 text-xs font-semibold">
              {en ? "PL" : "EN"}
            </Link>
            <button className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={en ? "Menu" : "Menu"} aria-expanded={open}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && <nav className="flex flex-col gap-4 border-t border-border px-5 py-5 lg:hidden">{links}</nav>}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-sm md:grid-cols-3">
          <div>
            <p className="font-semibold">{ORG.name}</p>
            <p className="mt-2 text-muted-foreground">{ORG.address}</p>
            <p className="text-muted-foreground">KRS {ORG.krs}</p>
            <p className="text-muted-foreground">NIP {ORG.nip} · REGON {ORG.regon}</p>
            <p className="mt-2"><ProtectedEmail compact /></p>
          </div>
          <div className="flex flex-col gap-2">
            <Link to={lp(lang, "/portal")} className="hover:underline">{en ? "Women's portal" : "Portal dla kobiet"}</Link>
            <Link to={lp(lang, "/dokumenty")} className="hover:underline">{en ? "Documents" : "Dokumenty"}</Link>
            <Link to="/sklep" className="hover:underline">{en ? "Charity shop" : "Sklep charytatywny"}</Link>
            <a href={ORG.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
          </div>
          <div className="flex flex-col gap-2">
            <Link to={lp(lang, "/polityka-prywatnosci")} className="hover:underline">{en ? "Privacy policy" : "Polityka prywatności"}</Link>
            <Link to={lp(lang, "/polityka-cookies")} className="hover:underline">{en ? "Cookie policy" : "Polityka cookies"}</Link>
            <button onClick={openCookieSettings} className="text-left hover:underline">{en ? "Cookie settings" : "Ustawienia cookies"}</button>
            <Link to="/admin/archiwum" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:underline" aria-label="Admin">🔒 Admin</Link>
          </div>
        </div>
        <p className="pb-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} {ORG.name} · {en ? "Created by" : "Autorka"}: Ada Margo Marglewska</p>
      </footer>
      <CookieBanner />
    </div>
  );
};

export default SiteLayout;
