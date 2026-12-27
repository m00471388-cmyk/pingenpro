
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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

  -- Check if referred by someone and award bonus credits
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

  -- Fire welcome email (async via pg_net)
  BEGIN
    PERFORM net.http_post(
      url := current_setting('app.settings.supabase_url', true) || '/functions/v1/send-welcome-email',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer ' || current_setting('app.settings.anon_key', true)
      ),
      body := jsonb_build_object('user_id', NEW.id::text)
    );
  EXCEPTION WHEN OTHERS THEN
    RAISE LOG 'Welcome email trigger skipped: %', SQLERRM;
  END;
  
  RETURN NEW;
END;
$function$;
