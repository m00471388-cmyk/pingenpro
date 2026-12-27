-- Allow first admin to be set up when no admins exist
CREATE OR REPLACE FUNCTION public.no_admins_exist()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (
    SELECT 1 FROM public.user_roles WHERE role = 'admin'
  )
$$;

-- Add policy for first-time admin setup
CREATE POLICY "First time setup allows insert" 
ON public.admin_approved_emails 
FOR INSERT 
TO authenticated
WITH CHECK (
  no_admins_exist() 
  AND NOT EXISTS (SELECT 1 FROM public.admin_approved_emails)
);