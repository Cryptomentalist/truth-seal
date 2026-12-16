import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.23.8";
import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";

// Public price list for GAWA Club membership, read from the payment provider so the page
// always shows the amount that will really be charged.
const PRICE_IDS = ["gawa_member_monthly", "gawa_member_yearly", "gawa_circle_monthly", "gawa_circle_yearly", "gawa_patron_monthly", "gawa_patron_yearly", "gawa_legacy_monthly", "gawa_legacy_yearly"];
const BodySchema = z.object({ environment: z.enum(["sandbox", "live"]) });

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);

  try {
    const stripe = createStripeClient(parsed.data.environment as StripeEnv);
    const prices = await stripe.prices.list({ lookup_keys: PRICE_IDS, active: true, limit: 10 });
    const plans = PRICE_IDS.flatMap((id) => {
      const p = prices.data.find((x) => x.lookup_key === id);
      if (!p || p.unit_amount == null || !p.recurring) return [];
      return [{ id, amount: p.unit_amount, currency: p.currency.toUpperCase(), interval: p.recurring.interval }];
    });
    return json({ plans });
  } catch (e) {
    console.error("gawa-plans failed:", e);
    return json({ error: "plans_unavailable" }, 500);
  }
});
