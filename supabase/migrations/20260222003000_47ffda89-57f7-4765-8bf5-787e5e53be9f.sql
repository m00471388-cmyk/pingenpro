
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_supabase_url text := 'https://elkgyipcytryvnajiiaf.supabase.co';
  v_anon_key text := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVsa2d5aXBjeXRyeXZuYWppaWFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2NjE3NDcsImV4cCI6MjA4NzIzNzc0N30.c9fNLKw-ulx-9w_wvRhU1HqMA43kh0KatPQCSe0cI2s';
BEGIN
  INSERT INTO public.profiles (user_id, full_name, avatar_url, email, referral_code)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NEW.raw_user_meta_data->>'avatar_url',
    NEW.email,
    substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)
  );
  
  INSERT INTO public.subscriptions (user_id, plan_id, status)
  VALUES (NEW.id, 'free', 'active');
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');

  INSERT INTO public.user_credits (user_id, credits_remaining, credits_used_this_period, monthly_allowance, period_start, period_end)
  VALUES (NEW.id, 25, 0, 25, now(), now() + interval '30 days');

  -- Referral tracking
  IF NEW.raw_user_meta_data->>'referral_code' IS NOT NULL THEN
    BEGIN
      WITH inserted_referral AS (
        INSERT INTO public.referrals (referrer_id, referred_id, bonus_credits, reward_given)
        SELECT p.user_id, NEW.id, 10, true
        FROM public.profiles p
        WHERE p.referral_code = NEW.raw_user_meta_data->>'referral_code'
        LIMIT 1
        RETURNING referrer_id, bonus_credits
      )
      UPDATE public.user_credits
      SET credits_remaining = credits_remaining + ir.bonus_credits,
          updated_at = now()
      FROM inserted_referral ir
      WHERE user_credits.user_id = ir.referrer_id;
    EXCEPTION WHEN OTHERS THEN
      RAISE LOG 'Referral tracking skipped: %', SQLERRM;
    END;
  END IF;

  -- Send welcome email immediately if user is already confirmed (Google OAuth / auto-confirm)
  IF NEW.email_confirmed_at IS NOT NULL THEN
    BEGIN
      PERFORM net.http_post(
        url := v_supabase_url || '/functions/v1/send-welcome-email',
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'Authorization', 'Bearer ' || v_anon_key
        ),
        body := jsonb_build_object('user_id', NEW.id::text)
      );
    EXCEPTION WHEN OTHERS THEN
      RAISE LOG 'Welcome email trigger skipped: %', SQLERRM;
    END;
  END IF;
  
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.handle_user_confirmed()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_supabase_url text := 'https://elkgyipcytryvnajiiaf.supabase.co';
  v_anon_key text := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVsa2d5aXBjeXRyeXZuYWppaWFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE2NjE3NDcsImV4cCI6MjA4NzIzNzc0N30.c9fNLKw-ulx-9w_wvRhU1HqMA43kh0KatPQCSe0cI2s';
BEGIN
  IF OLD.email_confirmed_at IS NULL AND NEW.email_confirmed_at IS NOT NULL THEN
    BEGIN
      PERFORM net.http_post(
        url := v_supabase_url || '/functions/v1/send-welcome-email',
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'Authorization', 'Bearer ' || v_anon_key
        ),
        body := jsonb_build_object('user_id', NEW.id::text)
      );
    EXCEPTION WHEN OTHERS THEN
      RAISE LOG 'Welcome email after confirmation skipped: %', SQLERRM;
    END;
  END IF;
  RETURN NEW;
END;
$function$;
