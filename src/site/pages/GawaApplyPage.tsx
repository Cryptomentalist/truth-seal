import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SiteSEO from "../SiteSEO";
import { lp, useLang, type Lang } from "../lang";
import GawaShell from "../gawa/Shell";
import { MemberCard, Signet } from "../gawa/Signet";
import {
  ALL_FIELDS, FIELDS, GAWA_PATH, KEY_FIELDS, MAX_ANSWER, STATUS_LABEL, STATUS_NOTE, STEPS, missingRequired,
  type Answers, type Field, type Status,
} from "../gawa/content";

const useSession = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data: d }) => {
      setSession(d.session);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return { session, ready };
};

const SignIn = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  const { pathname } = useLocation();
  const back = `${window.location.origin}${pathname}`;
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 8) return setError(en ? "The password needs at least 8 characters." : "Hasło musi mieć co najmniej 8 znaków.");
    setBusy(true);
    if (mode === "signup") {
      const { data, error: err } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: back } });
      setBusy(false);
      if (err) return setError(en ? "We could not create the account. Please check the email address or sign in." : "Nie udało się założyć konta. Sprawdź adres e-mail albo zaloguj się.");
      if (!data.session) setSent(true);
      return;
    }
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (err) setError(en ? "Sign-in failed. Check your email and password, and confirm your email if you have just registered." : "Nie udało się zalogować. Sprawdź e-mail i hasło, a po rejestracji potwierdź adres e-mail.");
  };

  const google = async () => {
    setError(null);
    const { error: err } = await lovable.auth.signInWithOAuth("google", { redirect_uri: back });
    if (err) setError(en ? "Google sign-in failed." : "Nie udało się zalogować przez Google.");
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 text-center" role="status">
        <h2 className="text-3xl">{en ? "Check your inbox" : "Sprawdź skrzynkę"}</h2>
        <p className="mt-3 text-muted-foreground">
          {en ? "We sent you a confirmation link. Open it to return here and begin your application." : "Wysłaliśmy link potwierdzający. Otwórz go, aby wrócić tutaj i rozpocząć aplikację."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-7 sm:p-9">
      <h2 className="text-3xl">{mode === "signup" ? (en ? "Create your account" : "Załóż konto") : en ? "Sign in" : "Zaloguj się"}</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {en ? "Your draft is kept on your account, so you can return to it from any device." : "Wersja robocza zapisuje się na Twoim koncie — możesz do niej wrócić z każdego urządzenia."}
      </p>
      <button type="button" onClick={google} className="gawa-btn mt-6 w-full">{en ? "Continue with Google" : "Kontynuuj z Google"}</button>
      <p className="my-5 text-center text-xs text-muted-foreground">{en ? "or with email" : "albo e-mailem"}</p>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="gawa-auth-email">E-mail</Label>
          <Input id="gawa-auth-email" type="email" autoComplete="email" required maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="gawa-auth-pass">{en ? "Password" : "Hasło"}</Label>
          <Input id="gawa-auth-pass" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} required minLength={8} maxLength={72} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
        <button type="submit" disabled={busy} className="gawa-btn gawa-btn-solid w-full disabled:opacity-60">
          {busy ? "…" : mode === "signup" ? (en ? "Create account" : "Załóż konto") : en ? "Sign in" : "Zaloguj się"}
        </button>
      </form>
      <button type="button" className="mt-5 w-full text-center text-sm text-primary underline-offset-4 hover:underline" onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setError(null); }}>
        {mode === "signup" ? (en ? "I already have an account" : "Mam już konto") : en ? "I need an account" : "Nie mam jeszcze konta"}
      </button>
    </div>
  );
};

const FieldRow = ({ f, lang, value, invalid, onChange }: { f: Field; lang: Lang; value: string; invalid: boolean; onChange: (v: string) => void }) => {
  const id = `gawa-${f.key}`;
  const common = { id, value, maxLength: MAX_ANSWER, "aria-invalid": invalid || undefined, "aria-required": f.required || undefined };
  return (
    <div className={`space-y-1.5 ${f.long ? "sm:col-span-2" : ""}`}>
      <Label htmlFor={id} className="leading-snug">
        {f.label[lang]}{f.required && <span className="text-primary"> *</span>}
      </Label>
      {f.long
        ? <Textarea {...common} rows={4} onChange={(e) => onChange(e.target.value)} className={invalid ? "border-destructive" : ""} />
        : <Input {...common} type={f.type ?? "text"} onChange={(e) => onChange(e.target.value)} className={invalid ? "border-destructive" : ""} />}
    </div>
  );
};

const Application = ({ session, lang }: { session: Session; lang: Lang }) => {
  const en = lang === "en";
  const uid = session.user.id;
  const qc = useQueryClient();
  const [answers, setAnswers] = useState<Answers>({});
  const [missing, setMissing] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const loaded = useRef(false);

  const q = useQuery({
    queryKey: ["gawa-application", uid],
    queryFn: async () => {
      const { data, error } = await supabase.from("gawa_applications").select("id,status,answers,member_no,submitted_at").eq("user_id", uid).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (!q.isSuccess || loaded.current) return;
    loaded.current = true;
    setAnswers({ email: session.user.email ?? "", ...((q.data?.answers ?? {}) as Answers) });
  }, [q.isSuccess, q.data, session.user.email]);

  const save = useMutation({
    mutationFn: async (status: "draft" | "submitted") => {
      const clean = Object.fromEntries(ALL_FIELDS.map((f) => [f.key, (answers[f.key] ?? "").slice(0, MAX_ANSWER)]));
      if (q.data) {
        const { error } = await supabase.from("gawa_applications").update({ answers: clean, status, lang }).eq("id", q.data.id).select("id").single();
        if (error) throw error;
      } else {
        const { error } = await supabase.from("gawa_applications").insert({ user_id: uid, answers: clean, status, lang });
        if (error) throw error;
      }
      return status;
    },
    onSuccess: async (status) => {
      await qc.invalidateQueries({ queryKey: ["gawa-application", uid] });
      setNotice(status === "draft" ? (en ? "Draft saved. You can return to it at any time." : "Wersja robocza zapisana. Możesz do niej wrócić w dowolnym momencie.") : null);
    },
    onError: (e) => {
      console.error("gawa application save failed:", e);
      setNotice(en ? "We could not save your application. Please try again." : "Nie udało się zapisać aplikacji. Spróbuj ponownie.");
    },
  });

  const signOut = (
    <button type="button" onClick={() => supabase.auth.signOut()} className="mt-10 text-sm text-muted-foreground underline-offset-4 hover:underline">
      {en ? "Sign out" : "Wyloguj się"} ({session.user.email})
    </button>
  );

  if (q.isLoading) return <p className="text-center text-muted-foreground">{en ? "Loading…" : "Ładowanie…"}</p>;
  if (q.error) return <p className="text-center text-destructive" role="alert">{en ? "We could not load your application. Please refresh the page." : "Nie udało się wczytać aplikacji. Odśwież stronę."}</p>;

  const status = (q.data?.status ?? "draft") as Status;

  if (status !== "draft") {
    const a = (q.data?.answers ?? {}) as Answers;
    return (
      <div className="text-center">
        <p className="gawa-eyebrow">{en ? "Application status" : "Status aplikacji"}</p>
        <h2 className="mt-3 text-4xl" data-testid="gawa-status">{STATUS_LABEL[status][lang]}</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{STATUS_NOTE[status][lang]}</p>
        {status === "approved" && q.data?.member_no && (
          <div className="mt-10">
            <MemberCard name={a.name || session.user.email || ""} memberNo={q.data.member_no} label={en ? "Member" : "Członek klubu"} />
            <p className="mx-auto mt-8 max-w-xl text-sm text-muted-foreground">{STEPS[3].text[lang]}</p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-primary">Coming Soon</p>
          </div>
        )}
        {signOut}
      </div>
    );
  }

  const set = (k: string) => (v: string) => {
    setAnswers((p) => ({ ...p, [k]: v }));
    if (missing.includes(k)) setMissing((m) => m.filter((x) => x !== k));
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const m = missingRequired(answers);
    setMissing(m);
    if (m.length) {
      setNotice(en ? "Please complete the fields marked with an asterisk." : "Uzupełnij pola oznaczone gwiazdką.");
      document.getElementById(`gawa-${m[0]}`)?.focus();
      return;
    }
    save.mutate("submitted");
  };

  return (
    <form onSubmit={send} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((f) => <FieldRow key={f.key} f={f} lang={lang} value={answers[f.key] ?? ""} invalid={missing.includes(f.key)} onChange={set(f.key)} />)}
      </div>
      <div className="mt-10 rounded-3xl border border-primary/40 bg-card p-6 sm:p-8">
        <p className="gawa-eyebrow">{en ? "Two questions that matter most" : "Dwa najważniejsze pytania"}</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {KEY_FIELDS.map((f) => <FieldRow key={f.key} f={f} lang={lang} value={answers[f.key] ?? ""} invalid={missing.includes(f.key)} onChange={set(f.key)} />)}
        </div>
      </div>
      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        {en
          ? "Your answers are read only by the club’s team for the purpose of this application. Admission is always decided by a person. "
          : "Twoje odpowiedzi czyta wyłącznie zespół klubu, w celu rozpatrzenia aplikacji. O przyjęciu zawsze decyduje człowiek. "}
        <Link to={lp(lang, "/polityka-prywatnosci")} className="underline">{en ? "Privacy policy" : "Polityka prywatności"}</Link>
      </p>
      {notice && <p className="mt-4 text-sm text-primary" role="status">{notice}</p>}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="button" disabled={save.isPending} onClick={() => save.mutate("draft")} className="gawa-btn disabled:opacity-60">{en ? "Save draft" : "Zapisz wersję roboczą"}</button>
        <button type="submit" disabled={save.isPending} className="gawa-btn gawa-btn-solid disabled:opacity-60">{en ? "Submit application" : "Wyślij aplikację"}</button>
      </div>
      {signOut}
    </form>
  );
};

const GawaApplyPage = () => {
  const lang = useLang();
  const en = lang === "en";
  const { session, ready } = useSession();
  return (
    <GawaShell>
      <SiteSEO
        title={en ? "Apply for Membership | GAWA Club" : "Aplikuj do klubu | GAWA Club"}
        description={en ? "Apply for membership of GAWA Club." : "Aplikuj o członkostwo w GAWA Club."}
        noindex
      />
      <section className="gawa-section max-w-3xl">
        <div className="text-center">
          <Link to={lp(lang, GAWA_PATH)} className="inline-block text-primary" aria-label="GAWA Club"><Signet className="mx-auto h-12 w-12" /></Link>
          <p className="gawa-eyebrow mt-6">Membership</p>
          <h1 className="mt-3 break-words text-4xl sm:text-5xl">{en ? "Apply for Membership" : "Aplikuj do klubu"}</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {en ? "Tell us about the experience you carry. Take your time — you can save a draft and return." : "Opowiedz nam o doświadczeniu, które nosisz. Nie spiesz się — możesz zapisać wersję roboczą i wrócić."}
          </p>
        </div>
        <div className="mt-12">
          {!ready ? <p className="text-center text-muted-foreground">{en ? "Loading…" : "Ładowanie…"}</p> : session ? <Application session={session} lang={lang} /> : <div className="mx-auto max-w-md"><SignIn lang={lang} /></div>}
        </div>
      </section>
    </GawaShell>
  );
};

export default GawaApplyPage;
