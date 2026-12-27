
-- 1. Create user_credits table
CREATE TABLE public.user_credits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  credits_remaining INTEGER NOT NULL DEFAULT 25,
  credits_used_this_period INTEGER NOT NULL DEFAULT 0,
  monthly_allowance INTEGER NOT NULL DEFAULT 25,
  period_start TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  period_end TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + interval '30 days'),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_credits ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view their own credits"
ON public.user_credits FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own credits"
ON public.user_credits FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all credits"
ON public.user_credits FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can view all credits"
ON public.user_credits FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- 2. Create deduct_credits function (atomic)
CREATE OR REPLACE FUNCTION public.deduct_credits(p_user_id UUID, p_amount INTEGER)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_remaining INTEGER;
  v_allowance INTEGER;
BEGIN
  -- Get current credits
  SELECT credits_remaining, monthly_allowance INTO v_remaining, v_allowance
  FROM public.user_credits
  WHERE user_id = p_user_id
  FOR UPDATE;

  -- If no row found, return false
  IF NOT FOUND THEN
    RETURN FALSE;
  END IF;

  -- Unlimited plan (-1 allowance) always succeeds
  IF v_allowance = -1 THEN
    UPDATE public.user_credits
    SET credits_used_this_period = credits_used_this_period + p_amount,
        updated_at = now()
    WHERE user_id = p_user_id;
    RETURN TRUE;
  END IF;

  -- Check if enough credits
  IF v_remaining < p_amount THEN
    RETURN FALSE;
  END IF;

  -- Deduct
  UPDATE public.user_credits
  SET credits_remaining = credits_remaining - p_amount,
      credits_used_this_period = credits_used_this_period + p_amount,
      updated_at = now()
  WHERE user_id = p_user_id;

  RETURN TRUE;
END;
$$;

-- 3. Update handle_new_user trigger to also create user_credits row
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, avatar_url, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NEW.raw_user_meta_data->>'avatar_url',
    NEW.email
  );
  
  INSERT INTO public.subscriptions (user_id, plan_id, status)
  VALUES (NEW.id, 'free', 'active');
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');

  INSERT INTO public.user_credits (user_id, credits_remaining, credits_used_this_period, monthly_allowance, period_start, period_end)
  VALUES (NEW.id, 25, 0, 25, now(), now() + interval '30 days');
  
  RETURN NEW;
END;
$$;
