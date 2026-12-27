-- First, create a SECURITY DEFINER function to safely get current user's email
CREATE OR REPLACE FUNCTION public.get_current_user_email()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT email FROM auth.users WHERE id = auth.uid()
$$;

-- Drop the problematic policies
DROP POLICY IF EXISTS "Users can check their own email" ON public.admin_approved_emails;
DROP POLICY IF EXISTS "Admins can manage approved emails" ON public.admin_approved_emails;
DROP POLICY IF EXISTS "First time setup allows insert" ON public.admin_approved_emails;

-- Create new policies that don't cause recursion

-- 1. Allow anyone to view emails during first-time setup (no admins exist)
CREATE POLICY "Anyone can view during first setup"
ON public.admin_approved_emails
FOR SELECT
USING (public.no_admins_exist());

-- 2. Admins can view all approved emails
CREATE POLICY "Admins can view approved emails"
ON public.admin_approved_emails
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- 3. Users can check if their own email is in the list (using security definer)
CREATE POLICY "Users can check own email"
ON public.admin_approved_emails
FOR SELECT
USING (lower(email) = lower(public.get_current_user_email()));

-- 4. First-time setup: anyone can insert the first email when no admins exist
CREATE POLICY "First setup allows first email insert"
ON public.admin_approved_emails
FOR INSERT
WITH CHECK (
  public.no_admins_exist()
);

-- 5. Admins can insert new approved emails
CREATE POLICY "Admins can insert approved emails"
ON public.admin_approved_emails
FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 6. Admins can update approved emails
CREATE POLICY "Admins can update approved emails"
ON public.admin_approved_emails
FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- 7. Admins can delete approved emails
CREATE POLICY "Admins can delete approved emails"
ON public.admin_approved_emails
FOR DELETE
USING (public.has_role(auth.uid(), 'admin'));