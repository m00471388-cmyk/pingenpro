-- Add annual pricing columns to plans
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS annual_price numeric DEFAULT NULL;
ALTER TABLE public.plans ADD COLUMN IF NOT EXISTS annual_stripe_price_id text DEFAULT NULL;