import { useState } from "react";
import { Link, Navigate, Outlet } from "react-router-dom";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SEOHead from "@/components/SEOHead";

const KEY = "archive_unlocked_for";

/** Old site archive: requires a signed-in admin AND the archive password (checked by the backend). */
const ArchiveGate = () => {
  const { session, isAdmin, loading } = useAdminAuth();
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(KEY));
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (loading) return <p className="p-10 text-center text-muted-foreground">Ładowanie…</p>;
  if (!session) return <Navigate to="/admin?next=/admin/archiwum" replace />;
  if (!isAdmin) return <p className="p-10 text-center">Brak uprawnień administratora.</p>;

  if (unlocked !== session.user.id) {
    const submit = async (e: React.FormEvent) => {
      e.preventDefault();
      setBusy(true);
      setError(null);
      const { error: err } = await supabase.functions.invoke("verify-archive-password", { body: { password } });
      setBusy(false);
      if (err) {
        const d = err instanceof FunctionsHttpError ? await err.context.text() : err.message;
        console.error("verify-archive-password:", d);
        setError("Nieprawidłowe hasło.");
        return;
      }
      sessionStorage.setItem(KEY, session.user.id);
      setUnlocked(session.user.id);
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
      <Outlet />
    </>
  );
};

export default ArchiveGate;
