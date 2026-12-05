import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { applyConsent, readConsent, saveConsent } from "./consent";
import { lp, useLang } from "./lang";

const CookieBanner = () => {
  const lang = useLang();
  const en = lang === "en";
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const c = readConsent();
    applyConsent(c);
    if (!c) setOpen(true);
    const onOpen = () => {
      const cur = readConsent();
      setAnalytics(!!cur?.analytics);
      setMarketing(!!cur?.marketing);
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener("open-cookie-settings", onOpen);
    return () => window.removeEventListener("open-cookie-settings", onOpen);
  }, []);

  if (!open) return null;
  const done = (a: boolean, m: boolean) => {
    saveConsent(a, m);
    setOpen(false);
    setSettings(false);
  };

  return (
    <div role="dialog" aria-label={en ? "Cookie settings" : "Ustawienia cookies"} className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card-hover)]">
      <p className="text-sm text-foreground">
        {en
          ? "We use necessary cookies to run the site. With your consent we also use analytics (Google Analytics) to understand how the site is used."
          : "Używamy niezbędnych plików cookies do działania strony. Za Twoją zgodą korzystamy też z analityki (Google Analytics), aby rozumieć, jak strona jest używana."}{" "}
        <Link to={lp(lang, "/polityka-cookies")} className="underline">{en ? "Cookie policy" : "Polityka cookies"}</Link>
      </p>
      {settings && (
        <div className="mt-4 space-y-3 text-sm">
          <label className="flex items-center justify-between gap-3"><span>{en ? "Necessary (always on)" : "Niezbędne (zawsze włączone)"}</span><Switch checked disabled /></label>
          <label className="flex items-center justify-between gap-3"><span>{en ? "Analytics" : "Analityczne"}</span><Switch checked={analytics} onCheckedChange={setAnalytics} /></label>
          <label className="flex items-center justify-between gap-3"><span>{en ? "Marketing" : "Marketingowe"}</span><Switch checked={marketing} onCheckedChange={setMarketing} /></label>
        </div>
      )}
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Button onClick={() => done(true, true)} className="rounded-full whitespace-normal">{en ? "Accept all" : "Akceptuję wszystkie"}</Button>
        <Button onClick={() => done(false, false)} variant="outline" className="rounded-full whitespace-normal">{en ? "Reject" : "Odrzucam"}</Button>
        {settings ? (
          <Button onClick={() => done(analytics, marketing)} variant="outline" className="rounded-full whitespace-normal">{en ? "Save choice" : "Zapisz wybór"}</Button>
        ) : (
          <Button onClick={() => setSettings(true)} variant="outline" className="rounded-full whitespace-normal">{en ? "Settings" : "Ustawienia"}</Button>
        )}
      </div>
    </div>
  );
};

export default CookieBanner;
