-- =====================================================
-- PHASE 1: Complete Database Schema for SaaS System
-- =====================================================

-- 1. Plans table - Dynamic plan definitions
CREATE TABLE public.plans (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    slug text NOT NULL UNIQUE,
    description text,
    price numeric(10, 2) NOT NULL DEFAULT 0,
    billing_interval text NOT NULL DEFAULT 'month' CHECK (billing_interval IN ('month', 'year', 'lifetime', 'free')),
    stripe_price_id text,
    stripe_product_id text,
    is_active boolean NOT NULL DEFAULT true,
    sort_order integer NOT NULL DEFAULT 0,
    badge_text text,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- 2. Plan features table - Features and limits per plan
CREATE TABLE public.plan_features (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_id uuid NOT NULL REFERENCES public.plans(id) ON DELETE CASCADE,
    feature_key text NOT NULL,
    feature_name text NOT NULL,
    limit_value integer NOT NULL DEFAULT -1, -- -1 means unlimited
    is_enabled boolean NOT NULL DEFAULT true,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    UNIQUE(plan_id, feature_key)
);

-- 3. User limit overrides - Admin-applied extensions
CREATE TABLE public.user_limit_overrides (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    feature_key text NOT NULL,
    override_limit integer NOT NULL,
    reason text,
    applied_by uuid,
    expires_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    UNIQUE(user_id, feature_key)
);

-- 4. Usage history - Historical tracking
CREATE TABLE public.usage_history (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    feature_key text NOT NULL,
    count integer NOT NULL DEFAULT 0,
    period_start timestamp with time zone NOT NULL,
    period_end timestamp with time zone NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- 5. Plan change history - Audit log
CREATE TABLE public.plan_change_history (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    old_plan_id uuid REFERENCES public.plans(id) ON DELETE SET NULL,
    new_plan_id uuid REFERENCES public.plans(id) ON DELETE SET NULL,
    changed_by uuid,
    change_type text NOT NULL DEFAULT 'upgrade' CHECK (change_type IN ('upgrade', 'downgrade', 'admin_override', 'cancel', 'reactivate')),
    reason text,
    created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- 6. Blog posts table
CREATE TABLE public.blog_posts (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text NOT NULL UNIQUE,
    title text NOT NULL,
    excerpt text,
    content text NOT NULL,
    featured_image text,
    author text NOT NULL DEFAULT 'PinGen Team',
    category text NOT NULL DEFAULT 'Pinterest Tips',
    meta_title text,
    meta_description text,
    keywords text[] DEFAULT '{}',
    is_published boolean NOT NULL DEFAULT false,
    published_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- 7. SEO settings table - Page-level SEO
CREATE TABLE public.seo_settings (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    page_path text NOT NULL UNIQUE,
    meta_title text,
    meta_description text,
    canonical_url text,
    og_image text,
    no_index boolean NOT NULL DEFAULT false,
    no_follow boolean NOT NULL DEFAULT false,
    structured_data jsonb DEFAULT '{}',
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- 8. Site settings table - Global configuration
CREATE TABLE public.site_settings (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    key text NOT NULL UNIQUE,
    value jsonb NOT NULL DEFAULT '{}',
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- =====================================================
-- Enable RLS on all tables
-- =====================================================
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_limit_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_change_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- RLS Policies
-- =====================================================

-- Plans: Public read, admin write
CREATE POLICY "Anyone can view active plans" ON public.plans
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can view all plans" ON public.plans
    FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage plans" ON public.plans
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Plan features: Public read, admin write
CREATE POLICY "Anyone can view plan features" ON public.plan_features
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage plan features" ON public.plan_features
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- User limit overrides: User read own, admin all
CREATE POLICY "Users can view their own overrides" ON public.user_limit_overrides
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all overrides" ON public.user_limit_overrides
    FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage overrides" ON public.user_limit_overrides
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Usage history: User read own, admin all
CREATE POLICY "Users can view their own usage" ON public.usage_history
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own usage" ON public.usage_history
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all usage" ON public.usage_history
    FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage usage" ON public.usage_history
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Plan change history: User read own, admin all
CREATE POLICY "Users can view their own plan changes" ON public.plan_change_history
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all plan changes" ON public.plan_change_history
    FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage plan changes" ON public.plan_change_history
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Blog posts: Public read published, admin write
CREATE POLICY "Anyone can view published posts" ON public.blog_posts
    FOR SELECT USING (is_published = true);

CREATE POLICY "Admins can view all posts" ON public.blog_posts
    FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage posts" ON public.blog_posts
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- SEO settings: Public read, admin write
CREATE POLICY "Anyone can view SEO settings" ON public.seo_settings
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage SEO settings" ON public.seo_settings
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Site settings: Public read, admin write
CREATE POLICY "Anyone can view site settings" ON public.site_settings
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage site settings" ON public.site_settings
    FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- =====================================================
-- Triggers for updated_at
-- =====================================================
CREATE TRIGGER update_plans_updated_at
    BEFORE UPDATE ON public.plans
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON public.blog_posts
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_seo_settings_updated_at
    BEFORE UPDATE ON public.seo_settings
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_site_settings_updated_at
    BEFORE UPDATE ON public.site_settings
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================================================
-- Indexes for performance
-- =====================================================
CREATE INDEX idx_plan_features_plan_id ON public.plan_features(plan_id);
CREATE INDEX idx_plan_features_feature_key ON public.plan_features(feature_key);
CREATE INDEX idx_user_limit_overrides_user_id ON public.user_limit_overrides(user_id);
CREATE INDEX idx_usage_history_user_id ON public.usage_history(user_id);
CREATE INDEX idx_usage_history_feature_key ON public.usage_history(feature_key);
CREATE INDEX idx_plan_change_history_user_id ON public.plan_change_history(user_id);
CREATE INDEX idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON public.blog_posts(category);
CREATE INDEX idx_blog_posts_published ON public.blog_posts(is_published);
CREATE INDEX idx_seo_settings_page_path ON public.seo_settings(page_path);