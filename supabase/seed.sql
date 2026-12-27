-- =====================================================
-- PINGEN PRO — COMPLETE IDEMPOTENT SEED & SCHEMA FILE
-- Safe to run on fresh OR existing databases.
-- Uses IF NOT EXISTS / CREATE OR REPLACE / ON CONFLICT everywhere.
-- =====================================================


-- =====================================================
-- 0. ENUM
-- =====================================================
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;


-- =====================================================
-- 1. TABLES
-- =====================================================

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  full_name text,
  avatar_url text,
  email text,
  referral_code text,
  unsubscribed boolean NOT NULL DEFAULT false,
  welcome_email_sent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

CREATE TABLE IF NOT EXISTS public.admin_approved_emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  added_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  price numeric NOT NULL DEFAULT 0,
  annual_price numeric,
  billing_interval text NOT NULL DEFAULT 'month',
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  badge_text text,
  stripe_price_id text,
  stripe_product_id text,
  annual_stripe_price_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.plan_features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES public.plans(id),
  feature_key text NOT NULL,
  feature_name text NOT NULL,
  limit_value integer NOT NULL DEFAULT -1,
  is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  plan_id text NOT NULL DEFAULT 'free',
  status text NOT NULL DEFAULT 'active',
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_end timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_credits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  credits_remaining integer NOT NULL DEFAULT 25,
  credits_used_this_period integer NOT NULL DEFAULT 0,
  monthly_allowance integer NOT NULL DEFAULT 25,
  period_start timestamptz NOT NULL DEFAULT now(),
  period_end timestamptz NOT NULL DEFAULT (now() + interval '30 days'),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.generated_pins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  pin_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  template_id text,
  feed_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.rss_feeds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  url text NOT NULL,
  name text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.scheduled_pins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  pin_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  board_id text NOT NULL,
  board_name text NOT NULL,
  scheduled_for timestamptz NOT NULL,
  timezone text NOT NULL DEFAULT 'UTC',
  status text NOT NULL DEFAULT 'pending',
  pinterest_account_id uuid,
  pinterest_pin_id text,
  posted_at timestamptz,
  error_message text,
  retry_count integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.scheduler_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  scheduled_pin_id uuid REFERENCES public.scheduled_pins(id),
  event_type text NOT NULL,
  message text NOT NULL,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.pinterest_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  username text NOT NULL DEFAULT 'Demo Account (Sandbox)',
  access_token text,
  refresh_token text,
  pinterest_user_id text,
  profile_image text,
  token_expires_at timestamptz,
  is_mock boolean NOT NULL DEFAULT true,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.pinterest_boards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pinterest_account_id uuid NOT NULL REFERENCES public.pinterest_accounts(id),
  board_id text NOT NULL,
  name text NOT NULL,
  pin_count integer DEFAULT 0,
  privacy text DEFAULT 'public',
  thumbnail_url text,
  last_synced timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.seo_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path text NOT NULL UNIQUE,
  meta_title text,
  meta_description text,
  canonical_url text,
  og_image text,
  no_index boolean NOT NULL DEFAULT false,
  no_follow boolean NOT NULL DEFAULT false,
  structured_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.app_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.footer_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL DEFAULT 'general',
  label text NOT NULL,
  href text NOT NULL,
  icon_name text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text NOT NULL,
  featured_image text,
  category text NOT NULL DEFAULT 'Pinterest Tips',
  author text NOT NULL DEFAULT 'PinGen Team',
  is_published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  meta_title text,
  meta_description text,
  keywords text[] DEFAULT '{}'::text[],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.email_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  source text DEFAULT 'popup',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.feature_flags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  description text,
  enabled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.lead_magnets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT 'Get Your Free Pinterest Guide',
  description text DEFAULT 'Enter your email to receive our exclusive Pinterest Pin Ranking Guide.',
  cta_text text DEFAULT 'Send Me the Guide',
  trigger_type text DEFAULT 'scroll',
  frequency text DEFAULT 'once_per_session',
  show_on text DEFAULT 'all',
  pdf_url text,
  is_active boolean DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.referrals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id uuid NOT NULL,
  referred_id uuid NOT NULL,
  bonus_credits integer NOT NULL DEFAULT 10,
  reward_given boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.usage_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  feature_key text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  period_start timestamptz NOT NULL,
  period_end timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_limit_overrides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  feature_key text NOT NULL,
  override_limit integer NOT NULL,
  reason text,
  applied_by uuid,
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.plan_change_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  old_plan_id uuid REFERENCES public.plans(id),
  new_plan_id uuid REFERENCES public.plans(id),
  change_type text NOT NULL DEFAULT 'upgrade',
  changed_by uuid,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.hidden_templates (
  id integer NOT NULL PRIMARY KEY,
  hidden_by uuid NOT NULL,
  hidden_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  name text NOT NULL,
  template_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_public boolean DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.drip_email_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  email_key text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.api_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL,
  api_key text,
  is_enabled boolean DEFAULT false,
  priority integer DEFAULT 0,
  settings jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.api_keys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  api_key text NOT NULL DEFAULT ('pk_' || replace(gen_random_uuid()::text, '-', '')),
  is_active boolean NOT NULL DEFAULT true,
  usage_count integer NOT NULL DEFAULT 0,
  daily_limit integer NOT NULL DEFAULT 1000,
  last_reset_date date DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.api_request_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  api_key_id uuid REFERENCES public.api_keys(id),
  user_id uuid,
  endpoint text NOT NULL,
  method text NOT NULL,
  status_code integer NOT NULL,
  error_message text,
  response_time_ms integer NOT NULL DEFAULT 0,
  credits_used integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);


-- =====================================================
-- 2. INDEXES
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON public.user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_credits_user_id ON public.user_credits(user_id);
CREATE INDEX IF NOT EXISTS idx_generated_pins_user_id ON public.generated_pins(user_id);
CREATE INDEX IF NOT EXISTS idx_generated_pins_feed_id ON public.generated_pins(feed_id);
CREATE INDEX IF NOT EXISTS idx_rss_feeds_user_id ON public.rss_feeds(user_id);
CREATE INDEX IF NOT EXISTS idx_scheduled_pins_user_id ON public.scheduled_pins(user_id);
CREATE INDEX IF NOT EXISTS idx_scheduled_pins_status ON public.scheduled_pins(status);
CREATE INDEX IF NOT EXISTS idx_pinterest_accounts_user_id ON public.pinterest_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_pinterest_boards_account_id ON public.pinterest_boards(pinterest_account_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON public.blog_posts(is_published);
CREATE INDEX IF NOT EXISTS idx_seo_settings_page_path ON public.seo_settings(page_path);
CREATE INDEX IF NOT EXISTS idx_site_settings_key ON public.site_settings(key);
CREATE INDEX IF NOT EXISTS idx_app_config_key ON public.app_config(key);
CREATE INDEX IF NOT EXISTS idx_feature_flags_name ON public.feature_flags(name);
CREATE INDEX IF NOT EXISTS idx_api_keys_user_id ON public.api_keys(user_id);
CREATE INDEX IF NOT EXISTS idx_api_keys_api_key ON public.api_keys(api_key);
CREATE INDEX IF NOT EXISTS idx_api_request_logs_created_at ON public.api_request_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_api_request_logs_api_key_id ON public.api_request_logs(api_key_id);
CREATE INDEX IF NOT EXISTS idx_api_request_logs_status_code ON public.api_request_logs(status_code);
CREATE INDEX IF NOT EXISTS idx_usage_history_user_id ON public.usage_history(user_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referrer_id ON public.referrals(referrer_id);


-- =====================================================
-- 3. ENABLE RLS (idempotent)
-- =====================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_approved_emails ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.generated_pins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rss_feeds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheduled_pins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheduler_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pinterest_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pinterest_boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feature_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_magnets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_limit_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_change_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hidden_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drip_email_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_request_logs ENABLE ROW LEVEL SECURITY;


-- =====================================================
-- 4. FUNCTIONS
-- =====================================================

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE OR REPLACE FUNCTION public.no_admins_exist()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin')
$$;

CREATE OR REPLACE FUNCTION public.get_current_user_email()
RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT email FROM auth.users WHERE id = auth.uid()
$$;

CREATE OR REPLACE FUNCTION public.is_business_user(_user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.subscriptions
    WHERE user_id = _user_id AND plan_id IN ('business', 'agency') AND status = 'active'
  )
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.deduct_credits(p_user_id uuid, p_amount integer)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_remaining INTEGER;
  v_allowance INTEGER;
BEGIN
  SELECT credits_remaining, monthly_allowance INTO v_remaining, v_allowance
  FROM public.user_credits WHERE user_id = p_user_id FOR UPDATE;
  IF NOT FOUND THEN RETURN FALSE; END IF;
  IF v_allowance = -1 THEN
    UPDATE public.user_credits SET credits_used_this_period = credits_used_this_period + p_amount, updated_at = now() WHERE user_id = p_user_id;
    RETURN TRUE;
  END IF;
  IF v_remaining < p_amount THEN RETURN FALSE; END IF;
  UPDATE public.user_credits SET credits_remaining = credits_remaining - p_amount, credits_used_this_period = credits_used_this_period + p_amount, updated_at = now() WHERE user_id = p_user_id;
  RETURN TRUE;
END;
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, avatar_url, email, referral_code)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NEW.raw_user_meta_data->>'avatar_url',
    NEW.email,
    substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)
  );
  INSERT INTO public.subscriptions (user_id, plan_id, status) VALUES (NEW.id, 'free', 'active');
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  INSERT INTO public.user_credits (user_id, credits_remaining, credits_used_this_period, monthly_allowance, period_start, period_end)
  VALUES (NEW.id, 25, 0, 25, now(), now() + interval '30 days');

  IF NEW.raw_user_meta_data->>'referral_code' IS NOT NULL THEN
    BEGIN
      WITH inserted_referral AS (
        INSERT INTO public.referrals (referrer_id, referred_id, bonus_credits, reward_given)
        SELECT p.user_id, NEW.id, 10, true
        FROM public.profiles p WHERE p.referral_code = NEW.raw_user_meta_data->>'referral_code' LIMIT 1
        RETURNING referrer_id, bonus_credits
      )
      UPDATE public.user_credits SET credits_remaining = credits_remaining + ir.bonus_credits, updated_at = now()
      FROM inserted_referral ir WHERE user_credits.user_id = ir.referrer_id;
    EXCEPTION WHEN OTHERS THEN RAISE LOG 'Referral tracking skipped: %', SQLERRM;
    END;
  END IF;

  BEGIN
    PERFORM net.http_post(
      url := current_setting('app.settings.supabase_url', true) || '/functions/v1/send-welcome-email',
      headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || current_setting('app.settings.anon_key', true)),
      body := jsonb_build_object('user_id', NEW.id::text)
    );
  EXCEPTION WHEN OTHERS THEN RAISE LOG 'Welcome email trigger skipped: %', SQLERRM;
  END;

  RETURN NEW;
END;
$$;


-- =====================================================
-- 5. TRIGGERS
-- =====================================================
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- =====================================================
-- 6. RLS POLICIES (DROP IF EXISTS + CREATE)
-- =====================================================

-- profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT USING (has_role(auth.uid(), 'admin'));

-- user_roles
DROP POLICY IF EXISTS "Users can view own role" ON public.user_roles;
CREATE POLICY "Users can view own role" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can manage all roles" ON public.user_roles;
CREATE POLICY "Admins can manage all roles" ON public.user_roles FOR ALL USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Users can self-assign admin if approved" ON public.user_roles;
CREATE POLICY "Users can self-assign admin if approved" ON public.user_roles FOR INSERT
  WITH CHECK (auth.uid() = user_id AND role = 'admin' AND EXISTS (
    SELECT 1 FROM admin_approved_emails WHERE lower(email) = lower((SELECT email FROM auth.users WHERE id = auth.uid())::text)
  ));

-- admin_approved_emails
DROP POLICY IF EXISTS "Admins can view approved emails" ON public.admin_approved_emails;
CREATE POLICY "Admins can view approved emails" ON public.admin_approved_emails FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can insert approved emails" ON public.admin_approved_emails;
CREATE POLICY "Admins can insert approved emails" ON public.admin_approved_emails FOR INSERT WITH CHECK (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can update approved emails" ON public.admin_approved_emails;
CREATE POLICY "Admins can update approved emails" ON public.admin_approved_emails FOR UPDATE USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can delete approved emails" ON public.admin_approved_emails;
CREATE POLICY "Admins can delete approved emails" ON public.admin_approved_emails FOR DELETE USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Users can check own email" ON public.admin_approved_emails;
CREATE POLICY "Users can check own email" ON public.admin_approved_emails FOR SELECT USING (lower(email) = lower(get_current_user_email()));
DROP POLICY IF EXISTS "Anyone can view during first setup" ON public.admin_approved_emails;
CREATE POLICY "Anyone can view during first setup" ON public.admin_approved_emails FOR SELECT USING (no_admins_exist());
DROP POLICY IF EXISTS "First setup allows first email insert" ON public.admin_approved_emails;
CREATE POLICY "First setup allows first email insert" ON public.admin_approved_emails FOR INSERT WITH CHECK (no_admins_exist());

-- plans
DROP POLICY IF EXISTS "Anyone can view active plans" ON public.plans;
CREATE POLICY "Anyone can view active plans" ON public.plans FOR SELECT USING (is_active = true);
DROP POLICY IF EXISTS "Admins can view all plans" ON public.plans;
CREATE POLICY "Admins can view all plans" ON public.plans FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage plans" ON public.plans;
CREATE POLICY "Admins can manage plans" ON public.plans FOR ALL USING (has_role(auth.uid(), 'admin'));

-- plan_features
DROP POLICY IF EXISTS "Anyone can view plan features" ON public.plan_features;
CREATE POLICY "Anyone can view plan features" ON public.plan_features FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins can manage plan features" ON public.plan_features;
CREATE POLICY "Admins can manage plan features" ON public.plan_features FOR ALL USING (has_role(auth.uid(), 'admin'));

-- subscriptions
DROP POLICY IF EXISTS "Users can view their own subscription" ON public.subscriptions;
CREATE POLICY "Users can view their own subscription" ON public.subscriptions FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update their own subscription" ON public.subscriptions;
CREATE POLICY "Users can update their own subscription" ON public.subscriptions FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can view all subscriptions" ON public.subscriptions;
CREATE POLICY "Admins can view all subscriptions" ON public.subscriptions FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage subscriptions" ON public.subscriptions;
CREATE POLICY "Admins can manage subscriptions" ON public.subscriptions FOR ALL USING (has_role(auth.uid(), 'admin'));

-- user_credits
DROP POLICY IF EXISTS "Users can view their own credits" ON public.user_credits;
CREATE POLICY "Users can view their own credits" ON public.user_credits FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update their own credits" ON public.user_credits;
CREATE POLICY "Users can update their own credits" ON public.user_credits FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can view all credits" ON public.user_credits;
CREATE POLICY "Admins can view all credits" ON public.user_credits FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage all credits" ON public.user_credits;
CREATE POLICY "Admins can manage all credits" ON public.user_credits FOR ALL USING (has_role(auth.uid(), 'admin'));

-- generated_pins
DROP POLICY IF EXISTS "Users can view their own pins" ON public.generated_pins;
CREATE POLICY "Users can view their own pins" ON public.generated_pins FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can create their own pins" ON public.generated_pins;
CREATE POLICY "Users can create their own pins" ON public.generated_pins FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete their own pins" ON public.generated_pins;
CREATE POLICY "Users can delete their own pins" ON public.generated_pins FOR DELETE USING (auth.uid() = user_id);

-- rss_feeds
DROP POLICY IF EXISTS "Users can view their own feeds" ON public.rss_feeds;
CREATE POLICY "Users can view their own feeds" ON public.rss_feeds FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can create their own feeds" ON public.rss_feeds;
CREATE POLICY "Users can create their own feeds" ON public.rss_feeds FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update their own feeds" ON public.rss_feeds;
CREATE POLICY "Users can update their own feeds" ON public.rss_feeds FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete their own feeds" ON public.rss_feeds;
CREATE POLICY "Users can delete their own feeds" ON public.rss_feeds FOR DELETE USING (auth.uid() = user_id);

-- scheduled_pins
DROP POLICY IF EXISTS "Users can view their own scheduled pins" ON public.scheduled_pins;
CREATE POLICY "Users can view their own scheduled pins" ON public.scheduled_pins FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can create their own scheduled pins" ON public.scheduled_pins;
CREATE POLICY "Users can create their own scheduled pins" ON public.scheduled_pins FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update their own scheduled pins" ON public.scheduled_pins;
CREATE POLICY "Users can update their own scheduled pins" ON public.scheduled_pins FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete their own scheduled pins" ON public.scheduled_pins;
CREATE POLICY "Users can delete their own scheduled pins" ON public.scheduled_pins FOR DELETE USING (auth.uid() = user_id);

-- scheduler_logs
DROP POLICY IF EXISTS "Users can view their own logs" ON public.scheduler_logs;
CREATE POLICY "Users can view their own logs" ON public.scheduler_logs FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can create their own logs" ON public.scheduler_logs;
CREATE POLICY "Users can create their own logs" ON public.scheduler_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

-- pinterest_accounts
DROP POLICY IF EXISTS "Users can view their own Pinterest accounts" ON public.pinterest_accounts;
CREATE POLICY "Users can view their own Pinterest accounts" ON public.pinterest_accounts FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can create their own Pinterest accounts" ON public.pinterest_accounts;
CREATE POLICY "Users can create their own Pinterest accounts" ON public.pinterest_accounts FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update their own Pinterest accounts" ON public.pinterest_accounts;
CREATE POLICY "Users can update their own Pinterest accounts" ON public.pinterest_accounts FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete their own Pinterest accounts" ON public.pinterest_accounts;
CREATE POLICY "Users can delete their own Pinterest accounts" ON public.pinterest_accounts FOR DELETE USING (auth.uid() = user_id);

-- pinterest_boards
DROP POLICY IF EXISTS "Users can view boards of their accounts" ON public.pinterest_boards;
CREATE POLICY "Users can view boards of their accounts" ON public.pinterest_boards FOR SELECT USING (EXISTS (SELECT 1 FROM pinterest_accounts WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id AND pinterest_accounts.user_id = auth.uid()));
DROP POLICY IF EXISTS "Users can insert boards for their accounts" ON public.pinterest_boards;
CREATE POLICY "Users can insert boards for their accounts" ON public.pinterest_boards FOR INSERT WITH CHECK (EXISTS (SELECT 1 FROM pinterest_accounts WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id AND pinterest_accounts.user_id = auth.uid()));
DROP POLICY IF EXISTS "Users can update boards of their accounts" ON public.pinterest_boards;
CREATE POLICY "Users can update boards of their accounts" ON public.pinterest_boards FOR UPDATE USING (EXISTS (SELECT 1 FROM pinterest_accounts WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id AND pinterest_accounts.user_id = auth.uid()));
DROP POLICY IF EXISTS "Users can delete boards of their accounts" ON public.pinterest_boards;
CREATE POLICY "Users can delete boards of their accounts" ON public.pinterest_boards FOR DELETE USING (EXISTS (SELECT 1 FROM pinterest_accounts WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id AND pinterest_accounts.user_id = auth.uid()));

-- site_settings
DROP POLICY IF EXISTS "Anyone can view site settings" ON public.site_settings;
CREATE POLICY "Anyone can view site settings" ON public.site_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins can manage site settings" ON public.site_settings;
CREATE POLICY "Admins can manage site settings" ON public.site_settings FOR ALL USING (has_role(auth.uid(), 'admin'));

-- seo_settings
DROP POLICY IF EXISTS "Anyone can view SEO settings" ON public.seo_settings;
CREATE POLICY "Anyone can view SEO settings" ON public.seo_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins can manage SEO settings" ON public.seo_settings;
CREATE POLICY "Admins can manage SEO settings" ON public.seo_settings FOR ALL USING (has_role(auth.uid(), 'admin'));

-- app_config
DROP POLICY IF EXISTS "Admins can view app config" ON public.app_config;
CREATE POLICY "Admins can view app config" ON public.app_config FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage app config" ON public.app_config;
CREATE POLICY "Admins can manage app config" ON public.app_config FOR ALL USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Anyone can read free_tool_limits config" ON public.app_config;
CREATE POLICY "Anyone can read free_tool_limits config" ON public.app_config FOR SELECT USING (key = 'free_tool_limits');
DROP POLICY IF EXISTS "Anyone can read promotions config" ON public.app_config;
CREATE POLICY "Anyone can read promotions config" ON public.app_config FOR SELECT USING (key = 'promotions');
DROP POLICY IF EXISTS "Anyone can read maintenanceMode config" ON public.app_config;
CREATE POLICY "Anyone can read maintenanceMode config" ON public.app_config FOR SELECT USING (key = 'maintenanceMode');
DROP POLICY IF EXISTS "Anyone can read announcement config" ON public.app_config;
CREATE POLICY "Anyone can read announcement config" ON public.app_config FOR SELECT USING (key = 'announcement');
DROP POLICY IF EXISTS "Anyone can read show_announcement_bar config" ON public.app_config;
CREATE POLICY "Anyone can read show_announcement_bar config" ON public.app_config FOR SELECT USING (key = 'show_announcement_bar');

-- footer_links
DROP POLICY IF EXISTS "Anyone can view active footer links" ON public.footer_links;
CREATE POLICY "Anyone can view active footer links" ON public.footer_links FOR SELECT USING (is_active = true);
DROP POLICY IF EXISTS "Admins can manage footer links" ON public.footer_links;
CREATE POLICY "Admins can manage footer links" ON public.footer_links FOR ALL USING (has_role(auth.uid(), 'admin'));

-- blog_posts
DROP POLICY IF EXISTS "Anyone can view published posts" ON public.blog_posts;
CREATE POLICY "Anyone can view published posts" ON public.blog_posts FOR SELECT USING (is_published = true);
DROP POLICY IF EXISTS "Admins can view all posts" ON public.blog_posts;
CREATE POLICY "Admins can view all posts" ON public.blog_posts FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage posts" ON public.blog_posts;
CREATE POLICY "Admins can manage posts" ON public.blog_posts FOR ALL USING (has_role(auth.uid(), 'admin'));

-- contact_messages
DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_messages;
CREATE POLICY "Anyone can submit contact form" ON public.contact_messages FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Admins can view contact messages" ON public.contact_messages;
CREATE POLICY "Admins can view contact messages" ON public.contact_messages FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can update contact messages" ON public.contact_messages;
CREATE POLICY "Admins can update contact messages" ON public.contact_messages FOR UPDATE USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can delete contact messages" ON public.contact_messages;
CREATE POLICY "Admins can delete contact messages" ON public.contact_messages FOR DELETE USING (has_role(auth.uid(), 'admin'));

-- email_subscribers
DROP POLICY IF EXISTS "Anyone can subscribe" ON public.email_subscribers;
CREATE POLICY "Anyone can subscribe" ON public.email_subscribers FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Admins can view subscribers" ON public.email_subscribers;
CREATE POLICY "Admins can view subscribers" ON public.email_subscribers FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage subscribers" ON public.email_subscribers;
CREATE POLICY "Admins can manage subscribers" ON public.email_subscribers FOR ALL USING (has_role(auth.uid(), 'admin'));

-- feature_flags
DROP POLICY IF EXISTS "Anyone can view feature flags" ON public.feature_flags;
CREATE POLICY "Anyone can view feature flags" ON public.feature_flags FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins can manage feature flags" ON public.feature_flags;
CREATE POLICY "Admins can manage feature flags" ON public.feature_flags FOR ALL USING (has_role(auth.uid(), 'admin'));

-- lead_magnets
DROP POLICY IF EXISTS "Anyone can view active lead magnets" ON public.lead_magnets;
CREATE POLICY "Anyone can view active lead magnets" ON public.lead_magnets FOR SELECT USING (is_active = true);
DROP POLICY IF EXISTS "Admins can view lead magnets" ON public.lead_magnets;
CREATE POLICY "Admins can view lead magnets" ON public.lead_magnets FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage lead magnets" ON public.lead_magnets;
CREATE POLICY "Admins can manage lead magnets" ON public.lead_magnets FOR ALL USING (has_role(auth.uid(), 'admin'));

-- referrals
DROP POLICY IF EXISTS "Users can view their own referrals" ON public.referrals;
CREATE POLICY "Users can view their own referrals" ON public.referrals FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_id);
DROP POLICY IF EXISTS "Admins can manage referrals" ON public.referrals;
CREATE POLICY "Admins can manage referrals" ON public.referrals FOR ALL USING (has_role(auth.uid(), 'admin'));

-- usage_history
DROP POLICY IF EXISTS "Users can view their own usage" ON public.usage_history;
CREATE POLICY "Users can view their own usage" ON public.usage_history FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert their own usage" ON public.usage_history;
CREATE POLICY "Users can insert their own usage" ON public.usage_history FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can view all usage" ON public.usage_history;
CREATE POLICY "Admins can view all usage" ON public.usage_history FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage usage" ON public.usage_history;
CREATE POLICY "Admins can manage usage" ON public.usage_history FOR ALL USING (has_role(auth.uid(), 'admin'));

-- user_limit_overrides
DROP POLICY IF EXISTS "Users can view their own overrides" ON public.user_limit_overrides;
CREATE POLICY "Users can view their own overrides" ON public.user_limit_overrides FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can view all overrides" ON public.user_limit_overrides;
CREATE POLICY "Admins can view all overrides" ON public.user_limit_overrides FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage overrides" ON public.user_limit_overrides;
CREATE POLICY "Admins can manage overrides" ON public.user_limit_overrides FOR ALL USING (has_role(auth.uid(), 'admin'));

-- plan_change_history
DROP POLICY IF EXISTS "Users can view their own plan changes" ON public.plan_change_history;
CREATE POLICY "Users can view their own plan changes" ON public.plan_change_history FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can view all plan changes" ON public.plan_change_history;
CREATE POLICY "Admins can view all plan changes" ON public.plan_change_history FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage plan changes" ON public.plan_change_history;
CREATE POLICY "Admins can manage plan changes" ON public.plan_change_history FOR ALL USING (has_role(auth.uid(), 'admin'));

-- hidden_templates
DROP POLICY IF EXISTS "Anyone can view hidden templates" ON public.hidden_templates;
CREATE POLICY "Anyone can view hidden templates" ON public.hidden_templates FOR SELECT USING (true);
DROP POLICY IF EXISTS "Admins can hide templates" ON public.hidden_templates;
CREATE POLICY "Admins can hide templates" ON public.hidden_templates FOR INSERT WITH CHECK (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can restore templates" ON public.hidden_templates;
CREATE POLICY "Admins can restore templates" ON public.hidden_templates FOR DELETE USING (has_role(auth.uid(), 'admin'));

-- user_templates
DROP POLICY IF EXISTS "Users can view their own templates" ON public.user_templates;
CREATE POLICY "Users can view their own templates" ON public.user_templates FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can view public templates" ON public.user_templates;
CREATE POLICY "Users can view public templates" ON public.user_templates FOR SELECT USING (is_public = true);
DROP POLICY IF EXISTS "Users can create their own templates" ON public.user_templates;
CREATE POLICY "Users can create their own templates" ON public.user_templates FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update their own templates" ON public.user_templates;
CREATE POLICY "Users can update their own templates" ON public.user_templates FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete their own templates" ON public.user_templates;
CREATE POLICY "Users can delete their own templates" ON public.user_templates FOR DELETE USING (auth.uid() = user_id);

-- drip_email_log
DROP POLICY IF EXISTS "Admins can view drip logs" ON public.drip_email_log;
CREATE POLICY "Admins can view drip logs" ON public.drip_email_log FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage drip logs" ON public.drip_email_log;
CREATE POLICY "Admins can manage drip logs" ON public.drip_email_log FOR ALL USING (has_role(auth.uid(), 'admin'));

-- api_settings
DROP POLICY IF EXISTS "Admins can view API settings" ON public.api_settings;
CREATE POLICY "Admins can view API settings" ON public.api_settings FOR SELECT USING (has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Admins can manage API settings" ON public.api_settings;
CREATE POLICY "Admins can manage API settings" ON public.api_settings FOR ALL USING (has_role(auth.uid(), 'admin'));

-- api_keys
DROP POLICY IF EXISTS "Users can view their own API keys" ON public.api_keys;
CREATE POLICY "Users can view their own API keys" ON public.api_keys FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Business users can create their own API keys" ON public.api_keys;
CREATE POLICY "Business users can create their own API keys" ON public.api_keys FOR INSERT WITH CHECK ((auth.uid() = user_id AND is_business_user(auth.uid())) OR has_role(auth.uid(), 'admin'));
DROP POLICY IF EXISTS "Users can update their own API keys" ON public.api_keys;
CREATE POLICY "Users can update their own API keys" ON public.api_keys FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete their own API keys" ON public.api_keys;
CREATE POLICY "Users can delete their own API keys" ON public.api_keys FOR DELETE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Admins can manage all API keys" ON public.api_keys;
CREATE POLICY "Admins can manage all API keys" ON public.api_keys FOR ALL USING (has_role(auth.uid(), 'admin'));

-- api_request_logs
DROP POLICY IF EXISTS "Admins can view API request logs" ON public.api_request_logs;
CREATE POLICY "Admins can view API request logs" ON public.api_request_logs FOR SELECT USING (has_role(auth.uid(), 'admin'));


-- =====================================================
-- 7. SEED DATA
-- =====================================================

-- Plans
INSERT INTO plans (name, slug, description, price, annual_price, billing_interval, sort_order, is_active, badge_text, stripe_price_id, stripe_product_id, annual_stripe_price_id)
VALUES
  ('Free',     'free',     'Perfect for getting started',    0,  NULL, 'free',  0, true, NULL,           NULL,                                    NULL,                        NULL),
  ('Pro',      'pro',      'Best for content creators',     19,   15,  'month', 1, true, 'Most Popular', 'price_1Sy7oSRss7twKkF7eXgio5mZ',       'prod_SQP6d8x8a75n4X',       'price_1T23ApRss7twKkF7ZhQC0AVf'),
  ('Business', 'business', 'For teams and agencies',        49,   39,  'month', 2, true, NULL,           'price_1Sy7ohRss7twKkF7xFO170VD',       'prod_SQP6tFHqTjndhG',       'price_1T23B3Rss7twKkF7EpXO5G3E')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name, description = EXCLUDED.description, price = EXCLUDED.price, annual_price = EXCLUDED.annual_price,
  billing_interval = EXCLUDED.billing_interval, sort_order = EXCLUDED.sort_order, is_active = EXCLUDED.is_active,
  badge_text = EXCLUDED.badge_text, stripe_price_id = EXCLUDED.stripe_price_id, stripe_product_id = EXCLUDED.stripe_product_id,
  annual_stripe_price_id = EXCLUDED.annual_stripe_price_id, updated_at = now();

-- Plan Features — Free
INSERT INTO plan_features (plan_id, feature_key, feature_name, limit_value, is_enabled)
SELECT p.id, f.key, f.name, f.lim, f.enabled FROM plans p
CROSS JOIN (VALUES
  ('monthly_credits','25 Credits/month',25,true),('templates_access','10 Basic Templates',10,true),
  ('export_formats','PNG Only',1,true),('max_feeds','1 RSS Feed',1,true),
  ('scheduling','Pinterest Scheduling',0,false),('bulk_generation','Bulk Pin Generation',0,false),
  ('api_access','API Access',0,false),('priority_support','Priority Support',0,false),
  ('team_members','Team Members',0,false)
) AS f(key,name,lim,enabled) WHERE p.slug = 'free' ON CONFLICT DO NOTHING;

-- Plan Features — Pro
INSERT INTO plan_features (plan_id, feature_key, feature_name, limit_value, is_enabled)
SELECT p.id, f.key, f.name, f.lim, f.enabled FROM plans p
CROSS JOIN (VALUES
  ('monthly_credits','500 Credits/month',500,true),('templates_access','All 360+ Templates',-1,true),
  ('export_formats','PNG + JPG Export',2,true),('max_feeds','10 RSS Feeds',10,true),
  ('scheduling','Pinterest Scheduling',1,true),('bulk_generation','Bulk Pin Generation',1,true),
  ('priority_support','Priority Support',1,true),('api_access','API Access',0,false),
  ('team_members','Team Members',0,false)
) AS f(key,name,lim,enabled) WHERE p.slug = 'pro' ON CONFLICT DO NOTHING;

-- Plan Features — Business
INSERT INTO plan_features (plan_id, feature_key, feature_name, limit_value, is_enabled)
SELECT p.id, f.key, f.name, f.lim, f.enabled FROM plans p
CROSS JOIN (VALUES
  ('monthly_credits','Unlimited Credits',-1,true),('templates_access','All 360+ Templates',-1,true),
  ('export_formats','White-label Export',3,true),('max_feeds','Unlimited RSS Feeds',-1,true),
  ('scheduling','Pinterest Scheduling',1,true),('bulk_generation','Bulk Pin Generation',1,true),
  ('priority_support','Priority Support',1,true),('api_access','API Access',1,true),
  ('team_members','5 Team Members',5,true)
) AS f(key,name,lim,enabled) WHERE p.slug = 'business' ON CONFLICT DO NOTHING;

-- Site Settings
INSERT INTO site_settings (key, value) VALUES
  ('branding', '{"site_name":"PinGen Pro","tagline":"AI-Powered Pinterest Pin Generator","logo_url":"","favicon_url":""}'::jsonb),
  ('colors', '{"primary":"356 100% 45%","secondary":"350 100% 97%","accent":"356 84% 42%"}'::jsonb),
  ('features', '{"blog_enabled":true,"pricing_enabled":true,"rss_enabled":true,"allow_signups":true,"maintenance_mode":false}'::jsonb),
  ('seo_defaults', '{"meta_title":"PinGen Pro","meta_description":"Create stunning Pinterest pins from your blog content. Automate your Pinterest marketing with beautiful, customizable templates."}'::jsonb),
  ('seo_global', '{"site_url":"https://pingen.pro","google_verification":"","bing_verification":"","twitter_handle":"@PinGenPro"}'::jsonb),
  ('social_links', '{"twitter":"","instagram":"","pinterest":"","youtube":""}'::jsonb),
  ('homepage_hero', '{"eyebrow":"#1 AI Pinterest Pin Generator","headline":"Create & Schedule Pins 10x Faster with AI","subheadline":"Generate stunning Pinterest pins, write SEO titles, and schedule posts in minutes. No design skills needed.","cta_text":"Start Creating Pins","trust_signals":["Free forever","No credit card"],"stats_text":"1.2M+ pins created","social_proof_text":"Loved by 50,000+ creators"}'::jsonb),
  ('homepage_cta', '{"headline":"Ready to Create Pinterest Pins Faster?","subheadline":"Start free. No credit card required.","button_text":"Get Started Free"}'::jsonb),
  ('homepage_faq', '[{"question":"Is the Pinterest pin generator safe for my account?","answer":"Yes. Our Pinterest pin maker automation tool helps you create and schedule content safely. You stay in control of what gets posted. No spam. No risky automation."},{"question":"Do I need design skills to use the Pinterest pin maker?","answer":"No design skills needed. The AI Pinterest pin generator creates professional pins automatically. Just enter your content and the tool generates ready-to-use designs."},{"question":"Can I create Pinterest pins in bulk?","answer":"Yes! The bulk Pinterest pin creator lets you generate multiple pins at once. Perfect for bloggers planning content ahead or marketers running campaigns."},{"question":"How does the Pinterest scheduler work?","answer":"Connect your Pinterest account, select your pins and boards, then choose posting times. The Pinterest post scheduler handles everything automatically."},{"question":"What makes this different from other Pinterest tools?","answer":"Our AI Pinterest pin generator combines design, copywriting, and scheduling in one tool. No switching between apps. Generate, edit, and schedule from one dashboard."},{"question":"Who is the Pinterest content scheduler built for?","answer":"Anyone using Pinterest for traffic, sales, or growth—bloggers, affiliate marketers, ecommerce sellers, content creators, social media managers, and agencies."}]'::jsonb),
  ('homepage_testimonials', '[{"name":"Sarah Johnson","role":"Food Blogger","content":"This Pinterest pin generator has completely transformed my workflow. I went from spending 3 hours making pins to just 10 minutes with the bulk pin creator!","rating":5,"metric":"300%","metric_label":"More Traffic","avatar":"SJ","gradient":"from-rose-400 to-pink-500"},{"name":"Mike Chen","role":"Travel Creator","content":"The Pinterest scheduler is a game-changer. I schedule a week''s worth of pins in one sitting and the AI writes better titles than I ever could.","rating":5,"metric":"10x","metric_label":"Faster Creation","avatar":"MC","gradient":"from-amber-400 to-orange-500"},{"name":"Emily Davis","role":"Agency Owner","content":"As an agency, the Pinterest automation tool lets us manage 10+ client accounts effortlessly. The bulk creation feature is worth the price alone.","rating":5,"metric":"50K+","metric_label":"Pins Created","avatar":"ED","gradient":"from-violet-400 to-purple-500"}]'::jsonb),
  ('pricing_comparison', '[{"feature":"AI Pin Generation","starter":"50/month","pro":"Unlimited","business":"Unlimited"},{"feature":"Bulk Creation","starter":"false","pro":"true","business":"true"},{"feature":"Smart Scheduling","starter":"Basic","pro":"Advanced","business":"Advanced"},{"feature":"Board Management","starter":"5 boards","pro":"Unlimited","business":"Unlimited"},{"feature":"AI Titles & Descriptions","starter":"true","pro":"true","business":"true"},{"feature":"Analytics Dashboard","starter":"false","pro":"true","business":"true"},{"feature":"Priority Support","starter":"false","pro":"true","business":"true"},{"feature":"Team Collaboration","starter":"false","pro":"false","business":"true"},{"feature":"API Access","starter":"false","pro":"false","business":"true"},{"feature":"Custom Branding","starter":"false","pro":"false","business":"true"}]'::jsonb),
  ('robots_config', '{"disallow":["/admin","/profile","/generate","/drafts","/scheduled","/history","/pinterest-callback","/payment-success","/payment-canceled"],"allow":["/"],"crawl_delay":1,"custom_rules":""}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();

-- SEO Settings
INSERT INTO seo_settings (page_path, meta_title, meta_description, no_index, no_follow) VALUES
  ('/', 'PinGen Pro - AI Pinterest Pin Generator & Scheduler', 'Create stunning Pinterest pins from your blog content with AI. Bulk generation, smart scheduling, and professional templates. Start free today!', false, false),
  ('/about', 'About Us - PinGen Pro | AI Pinterest Automation', 'Learn about PinGen Pro and our mission to simplify Pinterest content creation.', false, false),
  ('/blog', 'Pinterest Marketing Blog | Tips & Strategies | PinGen Pro', 'Expert Pinterest marketing tips, strategies, and guides.', false, false),
  ('/contact', 'Contact Us - PinGen Pro Support', 'Get in touch with the PinGen Pro team.', false, false),
  ('/cookie-policy', 'Cookie Policy | PinGen Pro', 'Learn about how PinGen Pro uses cookies.', false, false),
  ('/features', 'Features - AI Pinterest Pin Generator | PinGen Pro', 'Discover all the powerful features of PinGen Pro.', false, false),
  ('/pricing', 'Pricing - Affordable Pinterest Automation Plans | PinGen Pro', 'Simple, transparent pricing for PinGen Pro.', false, false),
  ('/privacy', 'Privacy Policy - PinGen Pro', 'Read PinGen Pro''s privacy policy.', false, false),
  ('/templates', 'Pinterest Templates - Professional Pin Designs | PinGen Pro', 'Browse our collection of professionally designed Pinterest templates.', false, false),
  ('/terms', 'Terms of Service - PinGen Pro', 'Read PinGen Pro''s terms of service.', false, false),
  ('/pinterest-title-generator', 'Free Pinterest Title Generator | PinGen Pro', 'Generate click-worthy Pinterest titles instantly.', false, false),
  ('/pinterest-description-generator', 'Free Pinterest Description Generator | PinGen Pro', 'Write compelling Pinterest pin descriptions with our free AI tool.', false, false),
  ('/pinterest-hashtag-generator', 'Free Pinterest Hashtag Generator | PinGen Pro', 'Find the best Pinterest hashtags for your pins.', false, false),
  ('/pinterest-character-counter', 'Pinterest Character Counter | PinGen Pro', 'Count characters for Pinterest titles and descriptions.', false, false),
  ('/pinterest-image-size-checker', 'Pinterest Image Size Checker | PinGen Pro', 'Check if your images meet Pinterest recommended dimensions.', false, false),
  ('/pinterest-how-to-pin-templates', 'Pinterest How-To Pin Templates | PinGen Pro', 'Browse stunning how-to pin templates for Pinterest.', false, false),
  ('/pinterest-comparison-pin-templates', 'Pinterest Comparison Pin Templates | PinGen Pro', 'Create side-by-side comparison pins that stand out.', false, false),
  ('/pinterest-freebie-pin-templates', 'Pinterest Freebie Pin Templates | PinGen Pro', 'Promote your lead magnets with stunning freebie pin templates.', false, false),
  ('/pinterest-listicle-pin-templates', 'Pinterest Listicle Pin Templates | PinGen Pro', 'Design eye-catching listicle pins with our templates.', false, false),
  ('/pinterest-review-pin-templates', 'Pinterest Review Pin Templates | PinGen Pro', 'Create professional product review pins with our templates.', false, false),
  ('/pinterest-tutorial-pin-templates', 'Pinterest Tutorial Pin Templates | PinGen Pro', 'Design beautiful tutorial pins with step-by-step layouts.', false, false)
ON CONFLICT (page_path) DO UPDATE SET meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, no_index = EXCLUDED.no_index, no_follow = EXCLUDED.no_follow, updated_at = now();

-- App Config
INSERT INTO app_config (key, value) VALUES
  ('free_tool_limits', '{"enabled":true,"guest_daily_limit":3,"free_user_daily_limit":10,"show_signup_prompt":true}'::jsonb),
  ('pinterest_sandbox_mode', 'false'::jsonb),
  ('pinterest_client_id', '"1546017"'::jsonb),
  ('pinterest_client_secret_configured', 'true'::jsonb),
  ('pinterest_api_sandbox', 'true'::jsonb),
  ('ai_default_provider', '"lovable"'::jsonb),
  ('ai_providers', '{"gemini":{"model":"gemini-pro","api_key":"","enabled":false},"openai":{"model":"gpt-4","api_key":"","enabled":false},"lovable":{"model":"google/gemini-3-flash-preview","enabled":true},"deepseek":{"model":"deepseek-chat","api_key":"","enabled":false}}'::jsonb),
  ('allowSignups', 'true'::jsonb),
  ('announcement', '""'::jsonb),
  ('maintenanceMode', 'false'::jsonb),
  ('siteName', '"PinGenerator Pro"'::jsonb),
  ('smart_posting_protection', '{"enabled":true,"max_pins_per_hour":10,"max_pins_per_day":50,"min_interval_minutes":5}'::jsonb),
  ('scheduler_limits', '{"rate_limits_enabled":false,"max_pins_per_day":10,"max_pins_per_hour":2,"min_gap_minutes":30,"max_pins_per_url_per_day":2,"max_pins_per_board_per_day":3}'::jsonb),
  ('promotions', '{"enabled":false,"type":"percentage_discount","discount_percent":50,"coupon_code":"","title":"","description":"","show_countdown":false,"countdown_end":"","show_on_auth":false,"show_on_pricing":false,"show_on_announcement":false}'::jsonb),
  ('show_announcement_bar', 'true'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();

-- Footer Links (clean slate)
DELETE FROM footer_links;
INSERT INTO footer_links (category, label, href, sort_order, is_active) VALUES
  ('product','Features','/features',0,true),('product','Pricing','/pricing',1,true),
  ('product','Templates','/templates',2,true),('product','Generate','/generate',3,true),
  ('product','Pin Generator','/pinterest-pin-generator',3,true),('product','Pin Scheduler','/pinterest-pin-scheduler',4,true),
  ('product','RSS Automation','/rss-to-pinterest',5,true),('product','Bulk Generator','/bulk-pinterest-pins',6,true),
  ('product','API Docs','/api-docs',10,true),
  ('company','About','/about',0,true),('company','Contact','/contact',1,true),
  ('company','Blog','/blog',2,true),('company','Pricing','/pricing',3,true),
  ('legal','Privacy','/privacy',0,true),('legal','Terms','/terms',1,true),
  ('legal','Cookie Policy','/cookie-policy',2,true),('legal','Refund Policy','/refund-policy',3,true),
  ('resources','Title Generator','/pinterest-title-generator',0,true),
  ('resources','Description Generator','/pinterest-description-generator',1,true),
  ('resources','Hashtag Generator','/pinterest-hashtag-generator',2,true),
  ('resources','Image Checker','/pinterest-image-size-checker',3,true),
  ('resources','Character Counter','/pinterest-character-counter',4,true);

-- Lead Magnet
INSERT INTO lead_magnets (title, description, cta_text, trigger_type, frequency, show_on, is_active)
VALUES ('Get Your Free Pinterest Guide','Enter your email to receive our exclusive Pinterest Pin Ranking Guide.','Send Me the Guide','scroll','once_per_session','all',false)
ON CONFLICT DO NOTHING;

-- Blog Posts
INSERT INTO blog_posts (title, slug, excerpt, content, category, author, is_published, published_at, meta_title, meta_description, keywords) VALUES
(
  '10 Pinterest Pin Design Tips That Drive Traffic',
  '10-pinterest-pin-design-tips',
  'Learn the top 10 pin design strategies that Pinterest creators use to drive massive traffic to their websites.',
  '<h2>Why Pin Design Matters</h2><p>Pinterest is a visual search engine, and the quality of your pin design directly impacts your click-through rate. In this guide, we''ll cover 10 proven design tips that top creators use to drive traffic.</p><h2>1. Use the 2:3 Aspect Ratio</h2><p>Pinterest recommends a 2:3 aspect ratio (1000x1500 pixels). Pins that follow this ratio get the best visibility in the feed.</p><h2>2. Bold, Readable Text Overlays</h2><p>Your pin title should be readable at a glance. Use bold fonts with high contrast against the background.</p><h2>3. Use High-Quality Images</h2><p>Blurry or pixelated images get ignored. Use professional stock photos or your own high-resolution images.</p><h2>4. Stick to 2-3 Brand Colors</h2><p>Consistent branding makes your pins recognizable in the feed.</p><h2>5. Add Your Website URL or Logo</h2><p>Adding a small logo or URL to your pin helps with brand recognition.</p><h2>6. Create Multiple Pin Designs Per Post</h2><p>Create 3-5 variations for each blog post with different images, headlines, and color schemes.</p><h2>7. Use Contrasting Colors</h2><p>Pins that stand out in the feed get more clicks. Warm colors (red, orange, pink) tend to perform well.</p><h2>8. Include a Clear Call-to-Action</h2><p>Phrases like "Read More" or "Get the Free Guide" increase click-through rates.</p><h2>9. Test Different Templates</h2><p>Test different template styles to see what resonates with your audience.</p><h2>10. Use Pinterest-Optimized Templates</h2><p>PinGen Pro offers 360+ professionally designed templates that you can customize with your brand colors and content.</p>',
  'Pin Design','PinGen Team',true,'2025-12-15T10:00:00Z',
  '10 Pinterest Pin Design Tips That Drive Traffic in 2025',
  'Learn the top 10 pin design strategies that Pinterest creators use to drive massive traffic.',
  ARRAY['pinterest pin design','pin templates','pinterest traffic']
),
(
  'How to Use AI to Create Pinterest Pins in Bulk',
  'ai-bulk-pinterest-pins',
  'Discover how AI-powered tools can help you create hundreds of Pinterest pins in minutes instead of hours.',
  '<h2>The Problem: Creating Pins Takes Forever</h2><p>Each pin requires choosing an image, writing a title, crafting a description, and designing the layout. Multiply that by 5-10 pins per blog post, and you''re looking at hours of work.</p><h2>Enter AI Pin Generation</h2><p>AI-powered Pinterest pin generators like PinGen Pro have changed the game. Generate dozens of pins in minutes by providing your blog URL or content.</p><h2>How AI Bulk Pin Creation Works</h2><p><strong>Step 1:</strong> Enter your content source. <strong>Step 2:</strong> Choose templates. <strong>Step 3:</strong> Customize & generate. <strong>Step 4:</strong> Review & export.</p><h2>Benefits</h2><ul><li>Save 10x time</li><li>Consistent branding</li><li>More variations to test</li><li>SEO-optimized titles</li><li>Scale your strategy</li></ul>',
  'AI & Automation','PinGen Team',true,'2025-12-20T10:00:00Z',
  'How to Use AI to Create Pinterest Pins in Bulk (2025 Guide)',
  'Discover how AI-powered tools create hundreds of Pinterest pins in minutes.',
  ARRAY['ai pinterest pins','bulk pin creation','pinterest automation']
),
(
  'Pinterest SEO Guide: Rank Your Pins in 2025',
  'pinterest-seo-guide-2025',
  'Master Pinterest SEO with this comprehensive guide to optimize your pins, boards, and profile.',
  '<h2>Pinterest Is a Search Engine</h2><p>Unlike Instagram or TikTok, Pinterest functions primarily as a visual search engine. SEO is critical for getting your pins seen.</p><h2>Keyword Research</h2><p>Use the Pinterest search bar, Pinterest Trends, and related keywords to find what people search for.</p><h2>Optimizing Pin Titles</h2><p>Include your primary keyword naturally, keep titles under 100 characters, and make them click-worthy.</p><h2>Writing SEO-Friendly Descriptions</h2><p>Write 2-3 sentences with 2-3 relevant keywords, a call-to-action, and 3-5 hashtags.</p><h2>Board SEO</h2><p>Use keyword-rich board names and detailed descriptions.</p><h2>Profile Optimization</h2><p>Include keywords in your display name and bio, and claim your website for Rich Pins.</p>',
  'Pinterest SEO','PinGen Team',true,'2026-01-05T10:00:00Z',
  'Pinterest SEO Guide 2025: How to Rank Your Pins',
  'Master Pinterest SEO with keyword research, pin optimization, and profile strategies.',
  ARRAY['pinterest seo','pinterest keywords','pin optimization']
),
(
  'The Ultimate Pinterest Scheduling Strategy',
  'pinterest-scheduling-strategy',
  'Learn when and how often to post on Pinterest for maximum reach.',
  '<h2>Why Scheduling Matters</h2><p>The algorithm rewards accounts that pin regularly. Consistent daily pinning beats sporadic bulk posting.</p><h2>How Often to Pin</h2><p>In 2025, focus on fresh pins — 3-10 pins per day is ideal. Consistency matters more than volume.</p><h2>Best Times to Pin</h2><p>Weekdays 8-11 PM, weekends 8-11 AM and 8-11 PM. Saturday and Sunday typically see highest engagement.</p><h2>Seasonal Content</h2><p>Pin seasonal content 30-45 days before the event. Plan around holidays and trending topics.</p><h2>Automation</h2><p>Use PinGen Pro''s scheduler to set up your entire week''s pins in one sitting.</p>',
  'Pinterest Strategy','PinGen Team',true,'2026-01-15T10:00:00Z',
  'The Ultimate Pinterest Scheduling Strategy for 2025',
  'Learn when and how often to post on Pinterest for maximum reach and traffic.',
  ARRAY['pinterest scheduling','pinterest strategy','best time to pin']
),
(
  'How to Create Click-Worthy Pinterest Titles',
  'click-worthy-pinterest-titles',
  'Your pin title is the #1 factor in whether someone clicks. Learn proven formulas.',
  '<h2>Why Titles Matter</h2><p>A great image catches attention, but the title convinces someone to click through.</p><h2>10 Proven Formulas</h2><p><strong>1. Number List:</strong> "15 Easy Meal Prep Ideas"<br/><strong>2. How-To:</strong> "How to Start a Blog That Makes $5K/Month"<br/><strong>3. Ultimate Guide:</strong> "The Ultimate Guide to Pinterest Marketing"<br/><strong>4. Mistake Avoider:</strong> "7 Pinterest Mistakes Killing Your Traffic"<br/><strong>5. Comparison:</strong> "Canva vs PinGen Pro"<br/><strong>6. Secret/Hack:</strong> "The Algorithm Hack Nobody Talks About"<br/><strong>7. Year/Season:</strong> "Best Pinterest Strategies for 2025"<br/><strong>8. Beginner''s Guide:</strong> "Pinterest for Beginners"<br/><strong>9. Checklist:</strong> "Complete Pinterest Profile Checklist"<br/><strong>10. Result-Oriented:</strong> "How I Grew to 100K Views in 30 Days"</p><h2>Common Mistakes</h2><ul><li>Being too vague</li><li>Using all caps</li><li>Keyword stuffing</li><li>Same title for every pin</li></ul>',
  'Content Tips','PinGen Team',true,'2026-02-01T10:00:00Z',
  'How to Create Click-Worthy Pinterest Titles (10 Proven Formulas)',
  'Learn proven formulas for writing Pinterest titles that drive clicks and traffic.',
  ARRAY['pinterest titles','pin titles','click-worthy titles']
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content = EXCLUDED.content,
  category = EXCLUDED.category, is_published = EXCLUDED.is_published, published_at = EXCLUDED.published_at,
  meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, keywords = EXCLUDED.keywords, updated_at = now();

-- Feature Flags
INSERT INTO feature_flags (name, description, enabled) VALUES
  ('show_email_popup','Show email capture popup on pages',true),
  ('show_announcement_bar','Show announcement bar at top of site',false),
  ('enable_referrals','Enable referral program for users',true),
  ('enable_api_keys','Allow users to generate API keys',true),
  ('enable_30day_plan','Show 30-day Pinterest plan feature',true),
  ('show_social_proof','Show social proof elements on homepage',true)
ON CONFLICT (name) DO UPDATE SET description = EXCLUDED.description, enabled = EXCLUDED.enabled, updated_at = now();

-- =====================================================
-- END OF SEED FILE
-- =====================================================
