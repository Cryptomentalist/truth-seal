import { Link, Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import SEOHead from "@/components/SEOHead";

const KIND: Record<string, string> = { order: "Zamówienie", waitlist: "Lista oczekujących", contact: "Kontakt" };

const AdminInquiries = () => {
  const { session, isAdmin, loading } = useAdminAuth();
  const q = useQuery({
    queryKey: ["admin-inquiries"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      return data;
    },
  });
  if (loading) return <p className="p-10 text-center">Ładowanie…</p>;
  if (!session) return <Navigate to="/admin" replace />;
  if (!isAdmin) return <p className="p-10 text-center">Brak uprawnień administratora.</p>;
  return (
    <main className="min-h-screen bg-background px-5 py-12">
      <SEOHead title="Zgłoszenia" description="Zgłoszenia z formularzy" path="/admin/zgloszenia" noindex />
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Zgłoszenia z formularzy</h1>
          <div className="flex gap-4 text-sm"><Link to="/admin/archiwum" className="underline">Archiwum starej strony</Link><Link to="/admin/gawa" className="underline">GAWA Club</Link><Link to="/admin/emaile" className="underline">E-maile</Link></div>
        </div>
        {q.isLoading && <p className="mt-6">Ładowanie…</p>}
        {q.error && <p className="mt-6 text-destructive">Nie udało się wczytać zgłoszeń.</p>}
        {q.data?.length === 0 && <p className="mt-6 text-muted-foreground">Brak zgłoszeń.</p>}
        <ul className="mt-6 space-y-3">
          {q.data?.map((r) => (
            <li key={r.id} className="rounded-xl border border-border bg-card p-4 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold">{KIND[r.kind] ?? r.kind}{r.service ? ` · ${r.service}` : ""}{r.audience ? ` · ${r.audience}` : ""}</span>
                <span className="text-muted-foreground">{new Date(r.created_at).toLocaleString("pl-PL")}</span>
              </div>
              <p className="mt-1">{r.name} · <a className="underline" href={`mailto:${r.email}`}>{r.email}</a>{r.phone ? ` · ${r.phone}` : ""}{r.role ? ` · ${r.role}` : ""}</p>
              {r.message && <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{r.message}</p>}
              <p className="mt-2 text-xs text-muted-foreground">
                Powiadomienie: {r.notified_at ? "wysłane" : r.notify_error ? `błąd (${r.notify_error})` : "brak"}
                {(r.kind === "waitlist" || r.newsletter) && ` · Potwierdzenie e-mail: ${r.confirmed_at ? "tak" : "oczekuje"}`}
                {r.newsletter && " · newsletter"}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};
export default AdminInquiries;
