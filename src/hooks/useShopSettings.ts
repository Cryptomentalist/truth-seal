import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { applyShopSettings, type ProductSetting } from "@/data/shopProducts";

/**
 * Pobiera ustawienia sklepu (ceny, widoczność produktów i kategorii) z bazy
 * i nakłada je na katalog. Zwraca licznik, który wymusza ponowne renderowanie.
 */
export const useShopSettings = () => {
  const [version, setVersion] = useState(0);
  const [hiddenCats, setHiddenCats] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase.rpc("get_public_shop_settings");
      const payload = (data ?? {}) as {
        products?: ProductSetting[];
        categories?: { cat: string; visible: boolean }[];
      };
      const prods = { data: payload.products ?? [] };
      const cats = { data: payload.categories ?? [] };
      if (cancelled) return;
      const catMap: Record<string, boolean> = {};
      (cats.data ?? []).forEach((c) => {
        catMap[c.cat] = c.visible;
      });
      applyShopSettings((prods.data ?? []) as ProductSetting[], catMap);
      setHiddenCats(Object.keys(catMap).filter((k) => catMap[k] === false));
      setVersion((v) => v + 1);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { version, hiddenCats, loading };
};
