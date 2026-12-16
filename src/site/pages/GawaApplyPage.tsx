import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { SignIn, useSession } from "../gawa/Auth";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SiteSEO from "../SiteSEO";
import { lp, useLang, type Lang } from "../lang";
import GawaShell from "../gawa/Shell";
import { Signet } from "../gawa/Signet";
import {
  ALL_FIELDS, FIELDS, GAWA_MEMBER_PATH, GAWA_PATH, KEY_FIELDS, MAX_ANSWER, STATUS_LABEL, STATUS_NOTE, missingRequired,
  type Answers, type Field, type Status,
} from "../gawa/content";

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
            <Link to={lp(lang, GAWA_MEMBER_PATH)} className="gawa-btn gawa-btn-solid">{en ? "Continue to membership" : "Przejdź do członkostwa"}</Link>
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
