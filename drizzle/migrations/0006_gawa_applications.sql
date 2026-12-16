CREATE SEQUENCE public.gawa_member_no_seq START 1;

CREATE TABLE public.gawa_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','submitted','under_review','interview','invited','approved','waitlist','declined')),
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  lang text NOT NULL DEFAULT 'pl' CHECK (lang IN ('pl','en')),
  member_no text UNIQUE,
  submitted_at timestamptz,
  decided_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX gawa_applications_status_idx ON public.gawa_applications (status, submitted_at DESC);

GRANT SELECT, INSERT, UPDATE ON public.gawa_applications TO authenticated;
GRANT ALL ON public.gawa_applications TO service_role;
ALTER TABLE public.gawa_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Applicants and admins read applications" ON public.gawa_applications
  FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Applicants create own draft" ON public.gawa_applications
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (select auth.uid())
    AND status IN ('draft','submitted')
    AND member_no IS NULL
    AND char_length(answers::text) <= 60000
  );

CREATE POLICY "Applicants edit drafts, admins decide" ON public.gawa_applications
  FOR UPDATE TO authenticated
  USING ((user_id = (select auth.uid()) AND status = 'draft') OR (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (
    (user_id = (select auth.uid()) AND status IN ('draft','submitted') AND member_no IS NULL AND char_length(answers::text) <= 60000)
    OR (select public.has_role((select auth.uid()), 'admin'))
  );

CREATE OR REPLACE FUNCTION public.gawa_application_stamp()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := now();
  IF TG_OP = 'UPDATE' THEN
    NEW.user_id := OLD.user_id;
    NEW.created_at := OLD.created_at;
    IF OLD.member_no IS NOT NULL THEN
      NEW.member_no := OLD.member_no;
    END IF;
  END IF;
  IF NEW.status = 'submitted' AND (TG_OP = 'INSERT' OR OLD.status = 'draft') THEN
    NEW.submitted_at := now();
  END IF;
  IF TG_OP = 'UPDATE' AND NEW.status IS DISTINCT FROM OLD.status
     AND NEW.status IN ('invited','approved','waitlist','declined') THEN
    NEW.decided_at := now();
  END IF;
  IF NEW.status = 'approved' AND NEW.member_no IS NULL THEN
    NEW.member_no := 'GAWA-' || lpad(nextval('public.gawa_member_no_seq')::text, 4, '0');
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.gawa_application_stamp() FROM public, anon, authenticated;

CREATE TRIGGER gawa_application_stamp
  BEFORE INSERT OR UPDATE ON public.gawa_applications
  FOR EACH ROW EXECUTE FUNCTION public.gawa_application_stamp();