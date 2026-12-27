
-- Allow anyone to read promotions config (needed for frontend badges/banners)
CREATE POLICY "Anyone can read promotions config"
ON public.app_config
FOR SELECT
USING (key = 'promotions');
