import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Preview, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  kind?: string; service?: string | null; audience?: string | null; name?: string; email?: string
  phone?: string | null; role?: string | null; message?: string | null; lang?: string; newsletter?: boolean
}
const KIND: Record<string, string> = { order: 'Zamówienie usługi', waitlist: 'Lista oczekujących (portal)', contact: 'Wiadomość kontaktowa' }

const Email = (p: Props) => (
  <Html lang="pl" dir="ltr">
    <Head />
    <Preview>{`${KIND[p.kind ?? ''] ?? 'Zgłoszenie'} — ${p.name ?? ''}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>Konstelacja.org</Text>
        <Heading style={h1}>{KIND[p.kind ?? ''] ?? 'Nowe zgłoszenie'}</Heading>
        {[
          ['Imię', p.name], ['E-mail', p.email], ['Telefon', p.phone], ['Usługa', p.service],
          ['Typ zapisu', p.audience], ['Rola / organizacja', p.role], ['Język', p.lang],
          ['Newsletter', p.newsletter ? 'tak (czeka na potwierdzenie)' : 'nie'], ['Wiadomość', p.message],
        ].filter(([, v]) => v).map(([k, v]) => (
          <Text key={k as string} style={text}><strong>{k}:</strong> {String(v)}</Text>
        ))}
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (d: Props) => `Nowe zgłoszenie: ${KIND[d?.kind ?? ''] ?? 'formularz'} — ${d?.name ?? ''}`,
  displayName: 'Powiadomienie o zgłoszeniu',
  to: 'ada@ada-margo.com',
  previewData: { kind: 'order', service: 'konsultacja', name: 'Anna', email: 'anna@example.com', message: 'Dzień dobry…', lang: 'pl' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '600px' }
const brand = { fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' as const, color: '#15803d', margin: '0 0 8px' }
const h1 = { fontSize: '22px', color: '#0f172a', margin: '0 0 12px' }
const text = { fontSize: '15px', lineHeight: '24px', color: '#1e293b', margin: '0 0 6px' }
