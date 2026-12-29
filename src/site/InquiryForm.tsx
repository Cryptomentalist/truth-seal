import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { ORG, SERVICES } from "./content";
import { lp, useLang } from "./lang";
import ProtectedEmail from "./ProtectedEmail";

type Kind = "order" | "waitlist" | "contact";

interface Props {
  kind: Kind;
  defaultService?: string;
}

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

const InquiryForm = ({ kind, defaultService }: Props) => {
  const lang = useLang();
  const en = lang === "en";
  const key = useMemo(() => crypto.randomUUID(), []);
  const [service, setService] = useState(defaultService ?? SERVICES[0].id);
  const [audience, setAudience] = useState<"individual" | "partner">("individual");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<null | { confirm: boolean }>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError(en ? "Please enter your name." : "Podaj imię.");
    if (!emailOk(email)) return setError(en ? "Please enter a valid email." : "Podaj poprawny adres e-mail.");
    setBusy(true);
    const { data, error: err } = await supabase.functions.invoke("submit-inquiry", {
      body: { kind, service: kind === "order" ? service : null, audience: kind === "waitlist" ? audience : null, name, email, phone, role, message, newsletter, lang, website, idempotencyKey: key },
    });
    setBusy(false);
    if (err) {
      const details = err instanceof FunctionsHttpError ? await err.context.text() : err.message;
      console.error("submit-inquiry failed:", details);
      let code = "";
      try { code = JSON.parse(details).error; } catch { /* ignore */ }
      return setError(
        code === "rate_limited"
          ? en ? "Too many submissions. Please try again later." : "Zbyt wiele zgłoszeń. Spróbuj ponownie później."
          : en ? "We could not send the form. Please try again or email us." : "Nie udało się wysłać formularza. Spróbuj ponownie lub napisz do nas e-mail.",
      );
    }
    setDone({ confirm: !!data?.confirmationSent });
  };

  if (done) {
    return (
      <div className="site-card" role="status">
        <h3 className="text-xl">{en ? "Thank you!" : "Dziękujemy!"}</h3>
        <p className="mt-2 text-muted-foreground">
          {kind === "waitlist"
            ? en ? "Check your inbox and confirm your email to join the waiting list." : "Sprawdź skrzynkę i potwierdź adres e-mail, aby dołączyć do listy oczekujących."
            : en ? "We received your message and will reply by email." : "Otrzymaliśmy Twoje zgłoszenie i odpowiemy e-mailem."}
          {kind !== "waitlist" && done.confirm && (en ? " To receive the newsletter, confirm your email using the link we sent." : " Aby otrzymywać newsletter, potwierdź adres linkiem z wiadomości.")}
        </p>
      </div>
    );
  }

  const field = "space-y-1.5";
  return (
    <form onSubmit={submit} className="site-card space-y-4" noValidate>
      {kind === "order" && (
        <div className={field}>
          <Label htmlFor="inq-service">{en ? "Service" : "Usługa"}</Label>
          <select id="inq-service" value={service} onChange={(e) => setService(e.target.value)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
            {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.title[lang]}</option>)}
          </select>
        </div>
      )}
      {kind === "waitlist" && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">{en ? "I am signing up as" : "Zapisuję się jako"}</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="flex items-center gap-2"><input type="radio" name="aud" checked={audience === "individual"} onChange={() => setAudience("individual")} />{en ? "Individual" : "Osoba indywidualna"}</label>
            <label className="flex items-center gap-2"><input type="radio" name="aud" checked={audience === "partner"} onChange={() => setAudience("partner")} />{en ? "Partner organisation" : "Organizacja partnerska"}</label>
          </div>
        </fieldset>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={field}>
          <Label htmlFor="inq-name">{en ? "Name" : "Imię"}</Label>
          <Input id="inq-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} required autoComplete="name" />
        </div>
        <div className={field}>
          <Label htmlFor="inq-email">E-mail</Label>
          <Input id="inq-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={255} required autoComplete="email" />
        </div>
      </div>
      {kind !== "waitlist" && (
        <div className={field}>
          <Label htmlFor="inq-phone">{en ? "Phone (optional)" : "Telefon (opcjonalnie)"}</Label>
          <Input id="inq-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} autoComplete="tel" />
        </div>
      )}
      {kind === "waitlist" && (
        <div className={field}>
          <Label htmlFor="inq-role">{audience === "partner" ? (en ? "Organisation" : "Organizacja") : en ? "Role or position (optional)" : "Rola lub stanowisko (opcjonalnie)"}</Label>
          <Input id="inq-role" value={role} onChange={(e) => setRole(e.target.value)} maxLength={120} />
        </div>
      )}
      {kind !== "waitlist" && (
        <div className={field}>
          <Label htmlFor="inq-msg">{en ? "Message" : "Wiadomość"}</Label>
          <Textarea id="inq-msg" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} rows={4} />
        </div>
      )}
      <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" name="website" />
      {kind !== "waitlist" && (
        <label className="flex items-start gap-2 text-sm">
          <Checkbox checked={newsletter} onCheckedChange={(v) => setNewsletter(v === true)} className="mt-0.5" />
          <span>{en ? "I also want to receive the foundation's newsletter (optional, confirmed by email)." : "Chcę też otrzymywać newsletter fundacji (opcjonalnie, z potwierdzeniem e-mailem)."}</span>
        </label>
      )}
      <p className="text-xs leading-relaxed text-muted-foreground">
        {en
          ? `The controller of your data is ${ORG.name}, ${ORG.address}. We process it only to handle this ${kind === "waitlist" ? "waiting-list sign-up" : "request"} (Art. 6(1)(b)/(f) GDPR) and, if you opt in, to send the newsletter (consent, Art. 6(1)(a)). You may access, correct or delete your data and withdraw consent at any time: `
          : `Administratorem danych jest ${ORG.name}, ${ORG.address}. Przetwarzamy je wyłącznie w celu obsługi ${kind === "waitlist" ? "zapisu na listę oczekujących" : "zgłoszenia"} (art. 6 ust. 1 lit. b/f RODO), a po zaznaczeniu zgody — wysyłki newslettera (art. 6 ust. 1 lit. a). Masz prawo dostępu, sprostowania, usunięcia danych i cofnięcia zgody: `}
        <ProtectedEmail compact />. <Link to={lp(lang, "/polityka-prywatnosci")} className="underline">{en ? "Privacy policy" : "Polityka prywatności"}</Link>
      </p>
      {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
      <Button type="submit" disabled={busy} className="w-full rounded-full whitespace-normal sm:w-auto">
        {busy ? (en ? "Sending…" : "Wysyłanie…") : kind === "waitlist" ? (en ? "Join the waiting list" : "Zapisz się na listę oczekujących") : kind === "order" ? (en ? "Send order request" : "Wyślij zamówienie") : en ? "Send message" : "Wyślij wiadomość"}
      </Button>
    </form>
  );
};

export default InquiryForm;
