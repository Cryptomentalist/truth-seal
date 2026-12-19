import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useSubscription } from "@/hooks/useSubscription";
import { getStripeEnvironment, hasPaymentsToken } from "@/lib/stripe";
import SubscriptionPayment from "@/components/shop/SubscriptionPayment";
import SiteSEO from "../SiteSEO";
import { lp, useLang, type Lang } from "../lang";
import GawaShell from "../gawa/Shell";
import { SignIn } from "../gawa/Auth";
import { MemberCard, Signet } from "../gawa/Signet";
import {
  GAWA_APPLY_PATH, GAWA_MEMBER_PATH, GAWA_PATH, GAWA_PLANS, MODULES, TAX_GIFT, STATUS_LABEL, STATUS_NOTE, gawaAccess,
  type Answers, type GawaPriceId, type Status,
} from "../gawa/content";

type Plan = { id: GawaPriceId; amount: number; currency: string; interval: string };

const money = (lang: Lang, amount: number, currency: string) =>
  new Intl.NumberFormat(lang === "en" ? "en-GB" : "pl-PL", { style: "currency", currency, minimumFractionDigits: amount % 100 ? 2 : 0 }).format(amount / 100);

const TaxGift = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  return (
    <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-primary/40 bg-card p-6 text-left" data-testid="gawa-tax-gift">
      <p className="gawa-eyebrow">{en ? "1.5% of your tax" : "1,5% podatku"}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {en
          ? "We also ask every member who files a Polish tax return to give 1.5% of their income tax to the Konstelacja.org Foundation. It costs you nothing extra — you enter it in your annual PIT return:"
          : "Każdego członka prosimy także o przekazanie 1,5% podatku dochodowego na Fundację Konstelacja.org. Nic Cię to dodatkowo nie kosztuje — wpisujesz to w rocznym zeznaniu PIT:"}
      </p>
      <p className="mt-3 text-sm">
        {TAX_GIFT.name}<br />
        KRS <span className="font-mono text-primary">{TAX_GIFT.krs}</span><br />
        {en ? "Specific purpose" : "Cel szczegółowy"}: <span className="font-mono text-primary">{TAX_GIFT.goal}</span>
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{en ? "This KRS belongs to FSMM. The specific purpose directs support to Konstelacja.org." : "Ten KRS należy do FSMM. Cel szczegółowy wskazuje wsparcie dla Konstelacja.org."}</p>
    </div>
  );
};

const Pay = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  const [chosen, setChosen] = useState<GawaPriceId | null>(null);
  const plans = useQuery({
    queryKey: ["gawa-plans", hasPaymentsToken ? getStripeEnvironment() : "none"],
    enabled: hasPaymentsToken,
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("gawa-plans", { body: { environment: getStripeEnvironment() } });
      if (error) throw error;
      return (data?.plans ?? []) as Plan[];
    },
  });

  if (plans.isLoading) return <p className="text-muted-foreground">{en ? "Loading…" : "Ładowanie…"}</p>;

  if (!hasPaymentsToken || plans.error || !plans.data?.length) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8" data-testid="gawa-pay-unavailable">
        <p className="leading-relaxed text-muted-foreground">
          {en
            ? "Your application has been approved. We will write to you with the details of the membership fee."
            : "Twoja aplikacja została zatwierdzona. Napiszemy do Ciebie ze szczegółami opłaty członkowskiej."}
        </p>
        <Link to={lp(lang, "/kontakt")} className="gawa-btn mt-6">{en ? "Contact Us" : "Skontaktuj się z nami"}</Link>
      </div>
    );
  }

  return (
    <div>
      <p className="mx-auto max-w-xl text-muted-foreground">
        {en
          ? "Your application has been approved. Choose how you wish to pay for your membership — the club opens as soon as the payment is confirmed."
          : "Twoja aplikacja została zatwierdzona. Wybierz sposób opłacania członkostwa — klub otworzy się, gdy tylko płatność zostanie potwierdzona."}
      </p>
      {hasPaymentsToken && getStripeEnvironment() === "sandbox" && (
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-primary">{en ? "Test mode — no money is charged" : "Tryb testowy — pieniądze nie są pobierane"}</p>
      )}
      <div className="mx-auto mt-8 max-w-xl space-y-8 text-left" role="radiogroup" aria-label={en ? "Membership plan" : "Plan członkostwa"}>
        {GAWA_PLANS.map((g) => {
          const own = plans.data.filter((p) => p.id.startsWith(`gawa_${g.key}_`));
          if (!own.length) return null;
          return (
            <div key={g.key}>
              <h2 className="text-2xl">{g.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{g.text[lang]}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {own.map((p) => {
                  const period = p.interval === "year" ? (en ? "per year" : "rocznie") : en ? "per month" : "miesięcznie";
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={chosen === p.id}
                      aria-label={`${g.name}: ${money(lang, p.amount, p.currency)} ${period}`}
                      onClick={() => setChosen(p.id)}
                      className={`rounded-3xl border p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${chosen === p.id ? "border-primary bg-card" : "border-border hover:border-primary/60"}`}
                    >
                      <span className="gawa-serif block text-3xl">{money(lang, p.amount, p.currency)}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{period}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <TaxGift lang={lang} />
      <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-muted-foreground">
        {en
          ? "Membership renews automatically. You may cancel at any time — access stays until the end of the period you have paid for."
          : "Członkostwo odnawia się automatycznie. Możesz zrezygnować w dowolnym momencie — dostęp trwa do końca opłaconego okresu."}
      </p>
      {chosen && (
        <div className="mt-8 overflow-hidden rounded-3xl bg-white p-2 text-left" key={chosen}>
          <SubscriptionPayment priceId={chosen} returnUrl={`${window.location.origin}${lp(lang, GAWA_MEMBER_PATH)}?subscribed=1`} />
        </div>
      )}
    </div>
  );
};

const GawaMemberPage = () => {
  const lang = useLang();
  const en = lang === "en";
  const { session, subscription, isActive, loading, refresh } = useSubscription("gawa");
  const [params, setParams] = useSearchParams();
  const justPaid = params.get("subscribed") === "1";
  const [portalError, setPortalError] = useState(false);
  const [portalBusy, setPortalBusy] = useState(false);
  const uid = session?.user.id;

  const app = useQuery({
    queryKey: ["gawa-application", uid],
    enabled: !!uid,
    queryFn: async () => {
      const { data, error } = await supabase.from("gawa_applications").select("id,status,answers,member_no,submitted_at").eq("user_id", uid!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  // After returning from payment the confirmation can take a moment to arrive.
  useEffect(() => {
    if (!justPaid || !uid) return;
    if (isActive) {
      setParams((prev) => { const n = new URLSearchParams(prev); n.delete("subscribed"); return n; }, { replace: true });
      return;
    }
    const t = setInterval(() => void refresh(), 3000);
    const stop = setTimeout(() => clearInterval(t), 60000);
    return () => { clearInterval(t); clearTimeout(stop); };
  }, [justPaid, isActive, uid, refresh, setParams]);

  const openPortal = async () => {
    setPortalError(false);
    setPortalBusy(true);
    const { data, error } = await supabase.functions.invoke("create-portal-session", {
      body: { returnUrl: `${window.location.origin}${lp(lang, GAWA_MEMBER_PATH)}`, environment: getStripeEnvironment() },
    });
    setPortalBusy(false);
    if (error || !data?.url) {
      if (error) console.error("create-portal-session failed:", error instanceof FunctionsHttpError ? await error.context.text() : error.message);
      return setPortalError(true);
    }
    window.open(data.url as string, "_blank", "noopener,noreferrer");
  };

  const status = (app.data?.status ?? null) as Status | null;
  const access = gawaAccess(status, isActive);
  const answers = (app.data?.answers ?? {}) as Answers;
  const until = subscription?.current_period_end ? new Date(subscription.current_period_end).toLocaleDateString(en ? "en-GB" : "pl-PL") : null;
  const ending = subscription?.cancel_at_period_end || subscription?.status === "canceled";

  let body: React.ReactNode;
  if (loading || (uid && app.isLoading)) {
    body = <p className="text-muted-foreground">{en ? "Loading…" : "Ładowanie…"}</p>;
  } else if (!session) {
    body = (
      <div className="mx-auto max-w-md text-left">
        <SignIn lang={lang} note={en ? "Sign in with the account you used for your application." : "Zaloguj się na konto, z którego wysłana została aplikacja."} />
      </div>
    );
  } else if (app.error) {
    body = <p className="text-destructive" role="alert">{en ? "We could not load your membership. Please refresh the page." : "Nie udało się wczytać członkostwa. Odśwież stronę."}</p>;
  } else if (access === "apply") {
    body = (
      <>
        <p className="mx-auto max-w-xl text-muted-foreground">
          {en ? "The club opens to members. Membership begins with an application." : "Klub jest otwarty dla członków. Członkostwo zaczyna się od aplikacji."}
        </p>
        <Link to={lp(lang, GAWA_APPLY_PATH)} className="gawa-btn gawa-btn-solid mt-8">{en ? "Apply for Membership" : "Aplikuj do klubu"}</Link>
      </>
    );
  } else if (access === "waiting") {
    body = (
      <>
        <p className="gawa-eyebrow">{en ? "Application status" : "Status aplikacji"}</p>
        <p className="gawa-serif mt-3 text-3xl">{STATUS_LABEL[status!][lang]}</p>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{STATUS_NOTE[status!][lang]}</p>
      </>
    );
  } else if (access === "pay") {
    body = justPaid ? (
      <p className="text-primary" role="status">{en ? "Thank you. We are confirming your payment — this may take a moment." : "Dziękujemy. Potwierdzamy Twoją płatność — może to chwilę potrwać."}</p>
    ) : <Pay lang={lang} />;
  } else {
    body = (
      <div data-testid="gawa-member-area">
        <MemberCard name={answers.name || session.user.email || ""} memberNo={app.data?.member_no ?? ""} label={en ? "Member" : "Członek klubu"} />
        <p className="mt-8 text-sm text-muted-foreground">
          {until && (ending
            ? (en ? `Your membership is active until ${until} and will not renew.` : `Członkostwo jest aktywne do ${until} i nie zostanie odnowione.`)
            : (en ? `Your membership is active. Next renewal: ${until}.` : `Członkostwo jest aktywne. Najbliższe odnowienie: ${until}.`))}
        </p>
        {subscription?.status === "past_due" && (
          <p className="mt-3 text-sm text-destructive" role="alert">
            {en ? "The last renewal payment did not go through. Please update your payment method." : "Ostatnia płatność odnowieniowa nie powiodła się. Zaktualizuj metodę płatności."}
          </p>
        )}
        <button type="button" onClick={openPortal} disabled={portalBusy} className="gawa-btn mt-6 disabled:opacity-60">
          {en ? "Manage membership" : "Zarządzaj członkostwem"}
        </button>
        {portalError && <p className="mt-3 text-sm text-destructive" role="alert">{en ? "We could not open membership settings. Please try again." : "Nie udało się otworzyć ustawień członkostwa. Spróbuj ponownie."}</p>}
        <TaxGift lang={lang} />
        <div className="gawa-rule my-14" />
        <p className="gawa-eyebrow">{en ? "The rooms of the club" : "Pokoje klubu"}</p>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          {en ? "We are opening the club room by room. As a member you will be the first to enter each of them." : "Otwieramy klub pokój po pokoju. Jako członek wejdziesz do każdego z nich jako pierwsza osoba."}
        </p>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-border bg-border text-left sm:grid-cols-2">
          {MODULES.map((m) => (
            <li key={m.name} className="bg-card p-6 sm:last:odd:col-span-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="break-words text-xl">{m.name}</h2>
                <span className="text-[10px] uppercase tracking-[0.25em] text-primary">Coming Soon</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text[lang]}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <GawaShell>
      <SiteSEO title={en ? "Membership | GAWA Club" : "Członkostwo | GAWA Club"} description={en ? "Your GAWA Club membership." : "Twoje członkostwo w GAWA Club."} noindex />
      <section className="gawa-section max-w-3xl text-center">
        <Link to={lp(lang, GAWA_PATH)} className="inline-block text-primary" aria-label="GAWA Club"><Signet className="mx-auto h-12 w-12" /></Link>
        <p className="gawa-eyebrow mt-6">Membership</p>
        <h1 className="mt-3 break-words text-4xl sm:text-5xl">{access === "member" && session ? (en ? "Welcome to the club" : "Witamy w klubie") : en ? "Enter the Club" : "Wejdź do klubu"}</h1>
        <div className="mt-10">{body}</div>
        {session && (
          <button type="button" onClick={() => supabase.auth.signOut()} className="mt-12 text-sm text-muted-foreground underline-offset-4 hover:underline">
            {en ? "Sign out" : "Wyloguj się"} ({session.user.email})
          </button>
        )}
      </section>
    </GawaShell>
  );
};

export default GawaMemberPage;
