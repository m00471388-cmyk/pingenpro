-- Create the missing trigger for handle_new_user
-- This trigger creates profiles, subscriptions, and user_roles when a user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Also, let's backfill profiles for any existing users who don't have profiles
-- We need to use a DO block to handle this safely
DO $$
DECLARE
  user_record RECORD;
BEGIN
  FOR user_record IN 
    SELECT au.id, au.raw_user_meta_data->>'full_name' as full_name, au.raw_user_meta_data->>'avatar_url' as avatar_url
    FROM auth.users au
    LEFT JOIN public.profiles p ON p.user_id = au.id
    WHERE p.id IS NULL
  LOOP
    -- Insert missing profile
    INSERT INTO public.profiles (user_id, full_name, avatar_url)
    VALUES (user_record.id, user_record.full_name, user_record.avatar_url)
    ON CONFLICT DO NOTHING;
    
    -- Insert missing subscription
    INSERT INTO public.subscriptions (user_id, plan_id, status)
    VALUES (user_record.id, 'free', 'active')
    ON CONFLICT DO NOTHING;
    
    -- Insert missing user role (skip if already exists)
    INSERT INTO public.user_roles (user_id, role)
    VALUES (user_record.id, 'user')
    ON CONFLICT DO NOTHING;
  END LOOP;
END $$;