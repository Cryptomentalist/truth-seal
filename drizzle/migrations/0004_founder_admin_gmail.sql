CREATE OR REPLACE FUNCTION public.grant_founder_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF lower(NEW.email) IN ('ada@ada-margo.com','adriana.marglewska@gmail.com') AND NEW.email_confirmed_at IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.grant_founder_admin() FROM public, anon, authenticated;
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE lower(email) IN ('ada@ada-margo.com','adriana.marglewska@gmail.com') AND email_confirmed_at IS NOT NULL
ON CONFLICT (user_id, role) DO NOTHING;