import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

// Unlocks the old-site archive: requires a signed-in admin AND the ARCHIVE_PASSWORD secret.
const json = (data: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

const safeEqual = async (a: string, b: string) => {
  const enc = new TextEncoder()
  const [ha, hb] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))])
  const x = new Uint8Array(ha), y = new Uint8Array(hb)
  let diff = 0
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i]
  return diff === 0
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405)
  const url = Deno.env.get('SUPABASE_URL')!
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY')!
  const expected = Deno.env.get('ARCHIVE_PASSWORD')
  if (!expected) return json({ error: 'not_configured' }, 503)

  const authHeader = req.headers.get('Authorization') ?? ''
  if (!authHeader.startsWith('Bearer ')) return json({ error: 'unauthorized' }, 401)
  const userClient = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } } })
  const { data: u, error: uErr } = await userClient.auth.getUser()
  if (uErr || !u?.user) return json({ error: 'unauthorized' }, 401)

  const admin = createClient(url, serviceKey)
  const { data: isAdmin } = await admin.rpc('has_role', { _user_id: u.user.id, _role: 'admin' })
  if (!isAdmin) return json({ error: 'forbidden' }, 403)

  let password = ''
  try { password = String((await req.json())?.password ?? '') } catch { /* empty */ }
  if (!password || password.length > 200 || !(await safeEqual(password, expected))) {
    await new Promise((r) => setTimeout(r, 600))
    return json({ error: 'wrong_password' }, 401)
  }
  return json({ ok: true })
})
