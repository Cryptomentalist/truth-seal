CREATE TABLE public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('order','waitlist','contact')),
  service text,
  audience text,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  role text,
  message text,
  lang text NOT NULL DEFAULT 'pl',
  newsletter boolean NOT NULL DEFAULT false,
  idempotency_key text UNIQUE NOT NULL,
  confirm_token text UNIQUE,
  confirmed_at timestamptz,
  notified_at timestamptz,
  notify_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE, DELETE ON public.inquiries TO authenticated;
GRANT ALL ON public.inquiries TO service_role;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read inquiries" ON public.inquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update inquiries" ON public.inquiries FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete inquiries" ON public.inquiries FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE INDEX inquiries_email_created_idx ON public.inquiries (email, created_at DESC);