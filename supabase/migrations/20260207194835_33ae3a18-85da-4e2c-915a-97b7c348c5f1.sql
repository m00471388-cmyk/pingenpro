-- Create API settings table for stock image and AI providers
CREATE TABLE public.api_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider TEXT NOT NULL UNIQUE,
  api_key TEXT,
  is_enabled BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 0,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.api_settings ENABLE ROW LEVEL SECURITY;

-- Create RLS policies - only admins can manage
CREATE POLICY "Admins can manage API settings"
  ON public.api_settings
  FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can view API settings"
  ON public.api_settings
  FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Insert default stock image providers
INSERT INTO public.api_settings (provider, is_enabled, priority, settings) VALUES
  ('pixabay', false, 1, '{"type": "stock_image"}'),
  ('pexels', false, 2, '{"type": "stock_image"}'),
  ('unsplash', false, 3, '{"type": "stock_image"}');

-- Add AI configuration to app_config table
INSERT INTO public.app_config (key, value) VALUES
  ('ai_default_provider', '"lovable"'),
  ('ai_providers', '{"lovable": {"enabled": true, "model": "google/gemini-3-flash-preview"}, "openai": {"enabled": false, "api_key": "", "model": "gpt-4"}, "deepseek": {"enabled": false, "api_key": "", "model": "deepseek-chat"}, "gemini": {"enabled": false, "api_key": "", "model": "gemini-pro"}}')
ON CONFLICT (key) DO NOTHING;

-- Create trigger for updated_at
CREATE TRIGGER update_api_settings_updated_at
  BEFORE UPDATE ON public.api_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();