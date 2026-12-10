import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

// Unlocks the old-site archive: password-only check against the ARCHIVE_PASSWORD secret (owner's choice).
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
  const expected = Deno.env.get('ARCHIVE_PASSWORD')
  if (!expected) return json({ error: 'not_configured' }, 503)

  let password = ''
  try { password = String((await req.json())?.password ?? '') } catch { /* empty */ }
  if (!password || password.length > 200 || !(await safeEqual(password, expected))) {
    await new Promise((r) => setTimeout(r, 600))
    return json({ error: 'wrong_password' }, 401)
  }
  return json({ ok: true })
})
