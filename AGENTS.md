
- New public site lives in src/site/ (layout, sections, pages); routes PL at /<slug>, EN at /en/<slug>. Why: one component per page serves both languages.
- Old site pages stay in src/pages and render only under /admin/archiwum/* behind ArchiveGate (password only, checked by verify-archive-password; owner chose no login). Why: owner-only archive.
- GA4 loads only after analytics consent (src/site/consent.ts, Consent Mode v2 default denied in index.html). Why: GDPR.
- Public forms post to the submit-inquiry function (service role insert, honeypot, per-email rate limit, idempotency key); inquiries table is admin-read only. Why: no anon table writes.
- send-transactional-email has verify_jwt=false and checks the caller's bearer equals the service key (or a service_role JWT). Why: new non-JWT service keys were rejected by the gateway.
- AI offer finder: src/site/OfferMatcher.tsx calls the public match-offer function (AI Gateway SDK, structured output, service list duplicated server-side). Why: prompts and key stay server-side; model can only pick real services.
- Payment return URLs must pass supabase/functions/_shared/return-url.ts allow-list. Why: block redirects to foreign sites.
- send-transactional-email trusts only a bearer equal to the service key, never decoded JWT claims. Why: unsigned tokens could be forged.
- Archive unlock = server-signed 12h token re-checked on every visit; archive pages are lazy-loaded. Why: client flags alone were bypassable.
