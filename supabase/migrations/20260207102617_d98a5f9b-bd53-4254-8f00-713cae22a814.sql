-- Admin approved emails table for admin access whitelist
CREATE TABLE public.admin_approved_emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  added_by uuid REFERENCES auth.users(id),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.admin_approved_emails ENABLE ROW LEVEL SECURITY;

-- Only admins can view/manage approved emails
CREATE POLICY "Admins can view approved emails"
ON public.admin_approved_emails
FOR SELECT
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage approved emails"
ON public.admin_approved_emails
FOR ALL
USING (has_role(auth.uid(), 'admin'));

-- Footer links table for admin-managed footer content
CREATE TABLE public.footer_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL DEFAULT 'general',
  label text NOT NULL,
  href text NOT NULL,
  icon_name text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.footer_links ENABLE ROW LEVEL SECURITY;

-- Anyone can view active footer links
CREATE POLICY "Anyone can view active footer links"
ON public.footer_links
FOR SELECT
USING (is_active = true);

-- Admins can manage footer links
CREATE POLICY "Admins can manage footer links"
ON public.footer_links
FOR ALL
USING (has_role(auth.uid(), 'admin'));

-- Add trigger for updated_at
CREATE TRIGGER update_footer_links_updated_at
BEFORE UPDATE ON public.footer_links
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Seed initial footer links
INSERT INTO public.footer_links (category, label, href, icon_name, sort_order) VALUES
('product', 'Features', '/features', 'Sparkles', 0),
('product', 'Pricing', '/pricing', 'CreditCard', 1),
('product', 'Templates', '/templates', 'Layers', 2),
('product', 'Generate', '/generate', 'Wand2', 3),
('company', 'About', '/about', 'Building2', 0),
('company', 'Contact', '/contact', 'Mail', 1),
('company', 'Blog', '/blog', 'BookOpen', 2),
('legal', 'Privacy', '/privacy', 'Shield', 0),
('legal', 'Terms', '/terms', 'FileCheck', 1);