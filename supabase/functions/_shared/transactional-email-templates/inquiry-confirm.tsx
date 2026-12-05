import * as React from 'npm:react@18.3.1'
import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'
import { ConsentFooter } from './consent-footer.tsx'

interface Props { name?: string; lang?: string; kind?: string; confirmUrl?: string }

const Email = ({ name, lang, kind, confirmUrl }: Props) => {
  const en = (lang || 'pl').startsWith('en')
  const what = kind === 'waitlist' ? (en ? 'the waiting list for the women\'s portal' : 'listę oczekujących na portal dla kobiet') : (en ? 'the foundation newsletter' : 'newsletter fundacji')
  return (
    <Html lang={en ? 'en' : 'pl'} dir="ltr">
      <Head />
      <Preview>{en ? 'Confirm your email' : 'Potwierdź adres e-mail'}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Text style={brand}>Konstelacja.org</Text>
          <Heading style={h1}>{en ? 'Confirm your email' : 'Potwierdź adres e-mail'}</Heading>
          <Text style={text}>{name ? (en ? `Hi ${name},` : `Cześć ${name},`) : en ? 'Hi,' : 'Cześć,'}</Text>
          <Text style={text}>{en ? `Please confirm that you want to join ${what}. Without confirmation we will not add you.` : `Potwierdź, że chcesz dołączyć na ${what}. Bez potwierdzenia nie dodamy Twojego adresu.`}</Text>
          {confirmUrl ? (
            <Section style={{ textAlign: 'center' as const, margin: '20px 0' }}>
              <Button href={confirmUrl} style={button}>{en ? 'Confirm email' : 'Potwierdzam'}</Button>
            </Section>
          ) : null}
          <Text style={muted}>{en ? 'The link is valid for 7 days. If you did not sign up, ignore this message.' : 'Link jest ważny 7 dni. Jeśli to nie Ty, zignoruj tę wiadomość.'}</Text>
          <ConsentFooter en={en} reason={en ? 'You received this message because this email was entered in a form on konstelacja.org.' : 'Otrzymujesz tę wiadomość, ponieważ ten adres wpisano w formularzu na konstelacja.org.'} />
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: Email,
  subject: (d: Props) => ((d?.lang || 'pl').startsWith('en') ? 'Confirm your email — Konstelacja.org' : 'Potwierdź adres e-mail — Konstelacja.org'),
  displayName: 'Potwierdzenie zapisu (double opt-in)',
  previewData: { name: 'Anna', lang: 'pl', kind: 'waitlist', confirmUrl: 'https://konstelacja.org/potwierdz?token=x' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { padding: '24px 28px', maxWidth: '600px' }
const brand = { fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' as const, color: '#15803d', margin: '0 0 8px' }
const h1 = { fontSize: '22px', color: '#0f172a', margin: '0 0 12px' }
const text = { fontSize: '15px', lineHeight: '24px', color: '#1e293b', margin: '0 0 10px' }
const muted = { fontSize: '13px', color: '#64748b', margin: '6px 0 0' }
const button = { backgroundColor: '#15803d', color: '#ffffff', borderRadius: '999px', padding: '12px 22px', fontSize: '15px', fontWeight: 700, textDecoration: 'none' }
