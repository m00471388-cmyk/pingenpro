
-- Add unsubscribed flag to profiles for marketing email opt-out
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS unsubscribed boolean NOT NULL DEFAULT false;

-- Add welcome_email_sent flag to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS welcome_email_sent boolean NOT NULL DEFAULT false;
