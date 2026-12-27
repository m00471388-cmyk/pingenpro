
-- Email subscribers table
CREATE TABLE public.email_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  source TEXT DEFAULT 'popup',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.email_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can subscribe" ON public.email_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can manage subscribers" ON public.email_subscribers FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can view subscribers" ON public.email_subscribers FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

-- Lead magnets table
CREATE TABLE public.lead_magnets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL DEFAULT 'Get Your Free Pinterest Guide',
  description TEXT DEFAULT 'Enter your email to receive our exclusive Pinterest Pin Ranking Guide.',
  cta_text TEXT DEFAULT 'Send Me the Guide',
  pdf_url TEXT,
  is_active BOOLEAN DEFAULT false,
  trigger_type TEXT DEFAULT 'scroll',
  frequency TEXT DEFAULT 'once_per_session',
  show_on TEXT DEFAULT 'all',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.lead_magnets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view active lead magnets" ON public.lead_magnets FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage lead magnets" ON public.lead_magnets FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can view lead magnets" ON public.lead_magnets FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));
