
-- Create hidden_templates table
CREATE TABLE public.hidden_templates (
  id integer PRIMARY KEY,
  hidden_at timestamptz NOT NULL DEFAULT now(),
  hidden_by uuid NOT NULL
);

-- Enable RLS
ALTER TABLE public.hidden_templates ENABLE ROW LEVEL SECURITY;

-- Anyone can read (so app knows which to filter)
CREATE POLICY "Anyone can view hidden templates"
ON public.hidden_templates FOR SELECT
USING (true);

-- Only admins can insert
CREATE POLICY "Admins can hide templates"
ON public.hidden_templates FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Only admins can delete (restore)
CREATE POLICY "Admins can restore templates"
ON public.hidden_templates FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));
