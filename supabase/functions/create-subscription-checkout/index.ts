import { isAllowedReturnUrl } from "../_shared/return-url.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3.23.8";
import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";

const BodySchema = z.object({
  // gawa_<plan>_<period>: a plan becomes buyable once its price exists at the payment provider.
  priceId: z.enum(["klub_monthly", "klub_yearly", "gawa_member_monthly", "gawa_member_yearly", "gawa_circle_monthly", "gawa_circle_yearly", "gawa_patron_monthly", "gawa_patron_yearly", "gawa_legacy_monthly", "gawa_legacy_yearly"]),
  returnUrl: z.string().url().max(500).refine(isAllowedReturnUrl, "returnUrl_not_allowed"),
  environment: z.enum(["sandbox", "live"]),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

/** Znajduje lub tworzy klienta u dostawcy płatności, z powiązaniem do konta użytkownika. */
async function resolveCustomer(
  stripe: ReturnType<typeof createStripeClient>,
  opts: { email?: string; userId: string },
): Promise<string> {
  if (!/^[a-zA-Z0-9_-]+$/.test(opts.userId)) throw new Error("Invalid userId");

  const found = await stripe.customers.search({
    query: `metadata['userId']:'${opts.userId}'`,
    limit: 1,
  });
  if (found.data.length) return found.data[0].id;

  if (opts.email) {
    const existing = await stripe.customers.list({ email: opts.email, limit: 1 });
    if (existing.data.length) {
      const c = existing.data[0];
      if (c.metadata?.userId !== opts.userId) {
        await stripe.customers.update(c.id, { metadata: { ...c.metadata, userId: opts.userId } });
      }
      return c.id;
    }
  }

  const created = await stripe.customers.create({
    ...(opts.email && { email: opts.email }),
    metadata: { userId: opts.userId },
  });
  return created.id;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false } },
  );
  const { data: claimsData, error: authError } = await supabase.auth.getClaims(
    authHeader.replace("Bearer ", ""),
  );
  const claims = claimsData?.claims;
  if (authError || !claims?.sub) return json({ error: "Unauthorized" }, 401);

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
  const { priceId, returnUrl, environment } = parsed.data;

  const userId = String(claims.sub);
  const family = priceId.startsWith("gawa_") ? "gawa" : "klub";
  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false } },
  );

  // GAWA Club: only an applicant approved by a person may pay for membership.
  if (family === "gawa") {
    const { data: app, error: appErr } = await admin
      .from("gawa_applications").select("status").eq("user_id", userId).maybeSingle();
    if (appErr) {
      console.error("gawa application lookup failed:", appErr.message);
      return json({ error: "checkout_failed" }, 500);
    }
    if (app?.status !== "approved") return json({ error: "not_approved" }, 403);
  }

  // An active member cannot buy the same membership twice; changes go through the billing portal.
  const { data: subs, error: subsErr } = await admin
    .from("subscriptions")
    .select("status, current_period_end")
    .eq("user_id", userId)
    .eq("environment", environment)
    .like("price_id", `${family}_%`);
  if (subsErr) {
    console.error("subscription lookup failed:", subsErr.message);
    return json({ error: "checkout_failed" }, 500);
  }
  const now = Date.now();
  const alreadyActive = (subs ?? []).some((r) => {
    const end = r.current_period_end ? new Date(r.current_period_end).getTime() : null;
    if (["active", "trialing", "past_due"].includes(r.status)) return end === null || end > now;
    return r.status === "canceled" && end !== null && end > now;
  });
  if (alreadyActive) return json({ error: "already_subscribed" }, 409);

  try {
    const stripe = createStripeClient(environment as StripeEnv);

    const prices = await stripe.prices.list({ lookup_keys: [priceId], limit: 1 });
    if (!prices.data.length) return json({ error: "price_not_found" }, 404);
    const price = prices.data[0];

    const email = typeof claims.email === "string" ? claims.email : undefined;
    const customerId = await resolveCustomer(stripe, { email, userId });

    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: price.id, quantity: 1 }],
      mode: "subscription",
      ui_mode: "embedded_page",
      return_url: returnUrl,
      customer: customerId,
      metadata: { userId },
      subscription_data: { metadata: { userId } },
    });

    return json({ clientSecret: session.client_secret });
  } catch (e) {
    console.error("create-subscription-checkout failed:", e);
    return json({ error: "checkout_failed" }, 500);
  }
});
