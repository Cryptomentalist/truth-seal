import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

// Public form endpoint (orders, waiting list, contact). Validates input, blocks bots and floods,
// stores the inquiry, notifies the foundation and sends a double opt-in email when needed.
const json = (data: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

const NOTIFY_TO = 'ada@ada-margo.com'
const SERVICES = ['konsultacja', 'warsztaty-firmy', 'program-szkoly']
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 255

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405)
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return json({ error: 'invalid_json' }, 400) }

  if (str(b.website, 200)) return json({ ok: true }) // honeypot: pretend success

  const kind = str(b.kind, 20)
  if (!['order', 'waitlist', 'contact'].includes(kind)) return json({ error: 'invalid_kind' }, 400)
  const name = str(b.name, 100)
  const email = str(b.email, 255).toLowerCase()
  const key = str(b.idempotencyKey, 80)
  if (name.length < 2) return json({ error: 'invalid_name' }, 400)
  if (!emailOk(email)) return json({ error: 'invalid_email' }, 400)
  if (key.length < 8) return json({ error: 'invalid_key' }, 400)
  const service = kind === 'order' ? str(b.service, 40) : null
  if (kind === 'order' && !SERVICES.includes(service!)) return json({ error: 'invalid_service' }, 400)
  const audience = kind === 'waitlist' ? (str(b.audience, 20) === 'partner' ? 'partner' : 'individual') : null
  const lang = str(b.lang, 2) === 'en' ? 'en' : 'pl'
  const newsletter = kind !== 'waitlist' && b.newsletter === true
  const needsConfirm = kind === 'waitlist' || newsletter

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

  const { count: dup } = await db.from('inquiries').select('id', { count: 'exact', head: true }).eq('idempotency_key', key)
  if ((dup ?? 0) > 0) return json({ ok: true, notified: true, confirmationSent: needsConfirm })

  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString()
  const { count } = await db.from('inquiries').select('id', { count: 'exact', head: true }).eq('email', email).gte('created_at', since)
  if ((count ?? 0) >= 5) return json({ error: 'rate_limited' }, 429)

  const confirmToken = needsConfirm ? crypto.randomUUID() + crypto.randomUUID().replaceAll('-', '') : null
  const row = {
    kind, service, audience, name, email, lang, newsletter,
    phone: str(b.phone, 30) || null,
    role: str(b.role, 120) || null,
    message: str(b.message, 2000) || null,
    idempotency_key: key,
    confirm_token: confirmToken,
  }
  const { data: ins, error: insErr } = await db.from('inquiries').insert(row).select('id').single()
  if (insErr) {
    if (insErr.code === '23505') return json({ ok: true, notified: true, confirmationSent: needsConfirm })
    console.error('insert failed', insErr)
    return json({ error: 'save_failed' }, 500)
  }

  const sendEmail = async (body: Record<string, unknown>) => {
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/send-transactional-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, apikey: key },
      body: JSON.stringify(body),
    })
    if (res.ok) return { error: null }
    return { error: { message: `[${res.status}] ${(await res.text()).slice(0, 300)}` } }
  }
  const site = Deno.env.get('SITE_URL') ?? 'https://konstelacja.org'
  const { error: nErr } = await sendEmail({ templateName: 'inquiry-notification', recipientEmail: NOTIFY_TO, idempotencyKey: `inquiry-notify-${ins.id}`, templateData: { ...row, confirm_token: undefined } })
  await db.from('inquiries').update(nErr ? { notify_error: String(nErr.message ?? nErr).slice(0, 500) } : { notified_at: new Date().toISOString() }).eq('id', ins.id)
  if (nErr) console.error('notify failed', nErr)

  let confirmationSent = false
  if (confirmToken) {
    const confirmUrl = `${site}${lang === 'en' ? '/en' : ''}/potwierdz?token=${confirmToken}`
    const { error: cErr } = await sendEmail({ templateName: 'inquiry-confirm', recipientEmail: email, idempotencyKey: `inquiry-confirm-${ins.id}`, templateData: { name, lang, kind, confirmUrl } })
    if (cErr) console.error('confirm email failed', cErr)
    confirmationSent = !cErr
  }
  return json({ ok: true, notified: !nErr, confirmationSent })
})
