
CREATE TABLE public.drip_email_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  email_key text NOT NULL,
  sent_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX idx_drip_email_log_user_key ON public.drip_email_log (user_id, email_key);

ALTER TABLE public.drip_email_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view drip logs"
ON public.drip_email_log FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage drip logs"
ON public.drip_email_log FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));
