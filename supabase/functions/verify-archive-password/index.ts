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

  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode('archive-token:' + expected), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sign = async (exp: string) => Array.from(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(exp)))).map((b) => b.toString(16).padStart(2, '0')).join('')

  let body: { password?: unknown; token?: unknown } = {}
  try { body = (await req.json()) ?? {} } catch { /* empty */ }

  // Re-check of an earlier unlock: token = "<expiry ms>.<hmac>", valid 12 hours.
  if (typeof body.token === 'string' && body.token.length < 200) {
    const [exp, mac] = body.token.split('.')
    if (exp && mac && Number(exp) > Date.now() && (await safeEqual(mac, await sign(exp)))) return json({ ok: true })
    return json({ error: 'invalid_token' }, 401)
  }

  const password = String(body.password ?? '')
  if (!password || password.length > 200 || !(await safeEqual(password, expected))) {
    await new Promise((r) => setTimeout(r, 600))
    return json({ error: 'wrong_password' }, 401)
  }
  const exp = String(Date.now() + 12 * 60 * 60 * 1000)
  return json({ ok: true, token: `${exp}.${await sign(exp)}` })
})
