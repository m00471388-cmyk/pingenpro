
-- Security definer function to check business plan
CREATE OR REPLACE FUNCTION public.is_business_user(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.subscriptions
    WHERE user_id = _user_id
      AND plan_id IN ('business', 'agency')
      AND status = 'active'
  )
$$;

-- Drop old INSERT policy, replace with plan-gated one
DROP POLICY IF EXISTS "Users can create their own API keys" ON public.api_keys;
CREATE POLICY "Business users can create their own API keys"
ON public.api_keys FOR INSERT
TO authenticated
WITH CHECK (
  (auth.uid() = user_id AND is_business_user(auth.uid()))
  OR has_role(auth.uid(), 'admin'::app_role)
);
