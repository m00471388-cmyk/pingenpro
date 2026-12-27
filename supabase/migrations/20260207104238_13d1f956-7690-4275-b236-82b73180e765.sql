-- Fix admin_approved_emails RLS policies - change to PERMISSIVE for admins
-- First drop the restrictive policies
DROP POLICY IF EXISTS "Admins can manage approved emails" ON public.admin_approved_emails;
DROP POLICY IF EXISTS "Admins can view approved emails" ON public.admin_approved_emails;

-- Create PERMISSIVE policies instead
CREATE POLICY "Admins can manage approved emails" 
ON public.admin_approved_emails 
FOR ALL 
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Allow authenticated users to check if their own email is approved (for auto-assignment)
CREATE POLICY "Users can check their own email" 
ON public.admin_approved_emails 
FOR SELECT 
TO authenticated
USING (lower(email) = lower((SELECT email FROM auth.users WHERE id = auth.uid())));

-- Seed initial admin email (you can change this)
INSERT INTO public.admin_approved_emails (email, added_by) 
VALUES ('admin@pingen.com', NULL)
ON CONFLICT DO NOTHING;

-- Fix user_roles table to allow users to insert their own role when approved
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;

-- PERMISSIVE policies for user_roles
CREATE POLICY "Admins can manage all roles" 
ON public.user_roles 
FOR ALL 
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can view own role" 
ON public.user_roles 
FOR SELECT 
TO authenticated
USING (auth.uid() = user_id);

-- Allow users to insert their own admin role if their email is approved
CREATE POLICY "Users can self-assign admin if approved" 
ON public.user_roles 
FOR INSERT 
TO authenticated
WITH CHECK (
  auth.uid() = user_id 
  AND role = 'admin'::app_role
  AND EXISTS (
    SELECT 1 FROM public.admin_approved_emails 
    WHERE lower(email) = lower((SELECT email FROM auth.users WHERE id = auth.uid()))
  )
);