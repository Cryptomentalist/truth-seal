import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { streamResponse, GatewayError } from 'npm:@lovable.dev/ai-gateway@0.1.22'
import type {} from '../_shared/ai-gateway/models.d.ts'

// Public "find your offer" helper: visitor describes needs, model picks the best-fitting foundation service.
const SERVICES = [
  { id: 'konsultacja', pl: 'Konsultacja z psychologiem biznesu — dla kobiet w biznesie, liderek i osób wracających na rynek pracy; rozwój zawodowy, przywództwo, dobrostan.' },
  { id: 'warsztaty-firmy', pl: 'Warsztaty z przedsiębiorczości dla firm — dla dyrektorów, menedżerów i zespołów; narzędzia biznesowe, case studies, strategie antykryzysowe.' },
  { id: 'program-szkoly', pl: 'Program dla szkół — dla szkół, nauczycieli i uczniów; przedsiębiorczość i kompetencje przyszłości.' },
]
const json = (d: unknown, status = 200) =>
  new Response(JSON.stringify(d), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405)
  let b: Record<string, unknown>
  try { b = await req.json() } catch { return json({ error: 'invalid_json' }, 400) }
  const needs = typeof b.needs === 'string' ? b.needs.trim() : ''
  const lang = b.lang === 'en' ? 'en' : 'pl'
  if (needs.length < 10 || needs.length > 1500) return json({ error: 'invalid_needs' }, 400)

  const instructions = `Jesteś doradcą Fundacji Konstelacja.org. Na podstawie opisu potrzeb edukacyjnych lub społecznych wybierz JEDNĄ najlepiej dopasowaną ofertę z listy i krótko (2–4 zdania) uzasadnij wybór, zwracając się do osoby bezpośrednio. Jeśli żadna oferta nie pasuje dobrze, wybierz najbliższą i ustaw fit na "low". Odpowiadaj w języku: ${lang === 'en' ? 'English' : 'polski'}. Nie wymyślaj cen ani ofert spoza listy.\n\nOferty:\n${SERVICES.map((s) => `- ${s.id}: ${s.pl}`).join('\n')}`

  try {
    const stream = await streamResponse({
      model: 'openai/gpt-6-astra',
      instructions,
      input: [{ role: 'user', content: needs }],
      text: {
        format: {
          type: 'json_schema', name: 'offer_match', strict: true,
          schema: {
            type: 'object', additionalProperties: false,
            required: ['serviceId', 'fit', 'reason'],
            properties: {
              serviceId: { type: 'string', enum: SERVICES.map((s) => s.id) },
              fit: { type: 'string', enum: ['high', 'medium', 'low'] },
              reason: { type: 'string' },
            },
          },
        },
      },
    })
    let text = ''
    for await (const ev of stream) {
      if (ev.type === 'response.output_text.delta') text += ev.delta
    }
    const out = JSON.parse(text)
    if (!SERVICES.some((s) => s.id === out.serviceId)) return json({ error: 'bad_model_output' }, 502)
    return json(out)
  } catch (e) {
    if (e instanceof GatewayError) {
      console.error('gateway', e.code, e.httpStatus, e.ids)
      const status = e.httpStatus === 429 ? 429 : e.httpStatus === 402 ? 402 : 502
      return json({ error: e.code ?? 'gateway_error' }, status)
    }
    console.error(e)
    return json({ error: 'internal' }, 500)
  }
})
