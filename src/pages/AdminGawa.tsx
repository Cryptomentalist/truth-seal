import { Link, Navigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import SEOHead from "@/components/SEOHead";
import { ALL_FIELDS, STATUSES, STATUS_LABEL, type Answers, type Status } from "@/site/gawa/content";

const AdminGawa = () => {
  const { session, isAdmin, loading } = useAdminAuth();
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin-gawa-applications"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("gawa_applications")
        .select("id,status,answers,member_no,lang,submitted_at,decided_at")
        .neq("status", "draft")
        .order("submitted_at", { ascending: false })
        .order("id")
        .limit(200);
      if (error) throw error;
      return data;
    },
  });
  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Status }) => {
      const { error } = await supabase.from("gawa_applications").update({ status }).eq("id", id).select("id").single();
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-gawa-applications"] }),
  });

  if (loading) return <p className="p-10 text-center">Ładowanie…</p>;
  if (!session) return <Navigate to="/admin?next=/admin/gawa" replace />;
  if (!isAdmin) return <p className="p-10 text-center">Brak uprawnień administratora.</p>;

  return (
    <main className="min-h-screen bg-background px-5 py-12">
      <SEOHead title="GAWA Club — aplikacje" description="Aplikacje do GAWA Club" path="/admin/gawa" noindex />
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">GAWA Club — aplikacje</h1>
          <div className="flex gap-4 text-sm"><Link to="/admin/zgloszenia" className="underline">Zgłoszenia</Link><Link to="/admin/emaile" className="underline">E-maile</Link></div>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Decyzję podejmujesz Ty. Po wybraniu statusu „Zatwierdzona” numer członkowski nadaje się sam.</p>
        {q.isLoading && <p className="mt-6">Ładowanie…</p>}
        {q.error && <p className="mt-6 text-destructive">Nie udało się wczytać aplikacji.</p>}
        {setStatus.error && <p className="mt-6 text-destructive" role="alert">Nie udało się zmienić statusu.</p>}
        {q.data?.length === 0 && <p className="mt-6 text-muted-foreground">Brak wysłanych aplikacji.</p>}
        <ul className="mt-6 space-y-3">
          {q.data?.map((r) => {
            const a = (r.answers ?? {}) as Answers;
            return (
              <li key={r.id} className="rounded-xl border border-border bg-card p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{a.name || "—"}{r.member_no ? ` · ${r.member_no}` : ""}</p>
                    <p className="text-muted-foreground">
                      {a.email && <a className="underline" href={`mailto:${a.email}`}>{a.email}</a>}{a.location ? ` · ${a.location}` : ""}
                      {r.submitted_at ? ` · ${new Date(r.submitted_at).toLocaleDateString("pl-PL")}` : ""}
                    </p>
                  </div>
                  <label className="flex items-center gap-2">
                    <span className="text-muted-foreground">Status</span>
                    <select
                      value={r.status}
                      disabled={setStatus.isPending}
                      onChange={(e) => setStatus.mutate({ id: r.id, status: e.target.value as Status })}
                      className="h-9 rounded-md border border-input bg-background px-2"
                    >
                      {STATUSES.filter((s) => s !== "draft").map((s) => <option key={s} value={s}>{STATUS_LABEL[s].pl}</option>)}
                    </select>
                  </label>
                </div>
                <details className="mt-3">
                  <summary className="cursor-pointer text-muted-foreground">Odpowiedzi</summary>
                  <dl className="mt-3 space-y-3">
                    {ALL_FIELDS.filter((f) => a[f.key]).map((f) => (
                      <div key={f.key}>
                        <dt className="text-xs text-muted-foreground">{f.label.pl}</dt>
                        <dd className="whitespace-pre-wrap break-words">{a[f.key]}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
};

export default AdminGawa;
