import { Suspense, useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SEOHead from "@/components/SEOHead";

const KEY = "archive_token";

/** Old site archive: requires the archive password (checked by the backend). */
const ArchiveGate = () => {
  // The server issues a signed token on a correct password and re-checks it on every visit.
  const [unlocked, setUnlocked] = useState<"checking" | "1" | null>(() => (sessionStorage.getItem(KEY) ? "checking" : null));
  useEffect(() => {
    const token = sessionStorage.getItem(KEY);
    if (!token) return;
    supabase.functions.invoke("verify-archive-password", { body: { token } }).then(({ data, error: err }) => {
      if (err || !data?.ok) { sessionStorage.removeItem(KEY); setUnlocked(null); } else setUnlocked("1");
    });
  }, []);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);


  if (unlocked === "checking") return <p className="p-10 text-center text-muted-foreground">Ładowanie…</p>;
  if (unlocked !== "1") {
    const submit = async (e: React.FormEvent) => {
      e.preventDefault();
      setBusy(true);
      setError(null);
      const { data, error: err } = await supabase.functions.invoke("verify-archive-password", { body: { password } });
      setBusy(false);
      if (err || typeof data?.token !== "string") {
        const d = err instanceof FunctionsHttpError ? await err.context.text() : err?.message;
        console.error("verify-archive-password:", d);
        setError("Nieprawidłowe hasło.");
        return;
      }
      sessionStorage.setItem(KEY, data.token);
      setUnlocked("1");
    };
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <SEOHead title="Archiwum" description="Archiwum administratora" path="/admin/archiwum" noindex />
        <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-border bg-card p-6">
          <h1 className="text-xl font-semibold">Archiwum starej strony</h1>
          <div className="space-y-2">
            <Label htmlFor="arch-pass">Hasło archiwum</Label>
            <Input id="arch-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
          </div>
          {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
          <Button type="submit" disabled={busy} className="w-full">{busy ? "Sprawdzanie…" : "Otwórz archiwum"}</Button>
        </form>
      </main>
    );
  }

  return (
    <>
      <div className="fixed bottom-3 left-3 z-[60] rounded-full border border-border bg-card px-4 py-2 text-xs shadow-lg">
        Archiwum (widoczne tylko dla Ciebie) · <Link to="/admin/archiwum" className="underline">spis stron</Link> · <Link to="/" className="underline">nowa strona</Link>
      </div>
      <Suspense fallback={<p className="p-10 text-center text-muted-foreground">Ładowanie…</p>}>
        <Outlet />
      </Suspense>
    </>
  );
};

export default ArchiveGate;
