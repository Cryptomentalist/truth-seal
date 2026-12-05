import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

// Double opt-in: confirms a waiting-list / newsletter email by its one-time token (valid 7 days).
const json = (data: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })
  let token = ''
  try { token = String((await req.json())?.token ?? '') } catch { /* empty */ }
  if (!/^[0-9a-f-]{40,100}$/i.test(token)) return json({ error: 'invalid_token' }, 400)
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString()
  const { data } = await db.from('inquiries').update({ confirmed_at: new Date().toISOString(), confirm_token: null })
    .eq('confirm_token', token).gte('created_at', since).select('id').maybeSingle()
  if (!data) return json({ error: 'invalid_or_expired' }, 404)
  return json({ ok: true })
})
