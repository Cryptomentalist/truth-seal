import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";

const ConfirmPage = () => {
  const en = useLang() === "en";
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const q = useQuery({
    queryKey: ["confirm-inquiry", token],
    enabled: !!token,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("confirm-inquiry", { body: { token } });
      if (error) throw error;
      return data;
    },
  });
  const ok = !!q.data?.ok;
  return (
    <section className="site-section text-center">
      <SiteSEO title={en ? "Email confirmation | Konstelacja.org" : "Potwierdzenie adresu | Konstelacja.org"} description="" noindex />
      <h1 className="text-3xl md:text-4xl">
        {q.isLoading ? (en ? "Confirming…" : "Potwierdzamy…") : ok ? (en ? "Email confirmed. Thank you!" : "Adres potwierdzony. Dziękujemy!") : en ? "This link is invalid or has expired." : "Ten link jest nieprawidłowy lub wygasł."}
      </h1>
    </section>
  );
};
export default ConfirmPage;
