DROP POLICY IF EXISTS "Anyone can read product settings" ON public.shop_product_settings;
DROP POLICY IF EXISTS "Anyone can read category settings" ON public.shop_category_settings;
GRANT ALL ON public.shop_product_settings TO service_role;
GRANT ALL ON public.shop_category_settings TO service_role;

CREATE OR REPLACE FUNCTION public.get_public_shop_settings()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'products', coalesce((SELECT jsonb_agg(jsonb_build_object('product_id', product_id, 'price', price, 'visible', visible, 'sold_out', sold_out)) FROM public.shop_product_settings), '[]'::jsonb),
    'categories', coalesce((SELECT jsonb_agg(jsonb_build_object('cat', cat, 'visible', visible)) FROM public.shop_category_settings), '[]'::jsonb)
  );
$$;
REVOKE EXECUTE ON FUNCTION public.get_public_shop_settings() FROM public;
GRANT EXECUTE ON FUNCTION public.get_public_shop_settings() TO anon, authenticated, service_role;