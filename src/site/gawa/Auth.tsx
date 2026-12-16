import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Lang } from "../lang";

export const useSession = () => {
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

export const SignIn = ({ lang, note }: { lang: Lang; note?: string }) => {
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
        {note ?? (en ? "Your draft is kept on your account, so you can return to it from any device." : "Wersja robocza zapisuje się na Twoim koncie — możesz do niej wrócić z każdego urządzenia.")}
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
