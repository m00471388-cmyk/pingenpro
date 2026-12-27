-- Create pinterest_accounts table for connected Pinterest accounts (or mock accounts)
CREATE TABLE public.pinterest_accounts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  pinterest_user_id TEXT,
  username TEXT NOT NULL DEFAULT 'Demo Account (Sandbox)',
  access_token TEXT,
  refresh_token TEXT,
  token_expires_at TIMESTAMP WITH TIME ZONE,
  profile_image TEXT,
  is_mock BOOLEAN NOT NULL DEFAULT true,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create scheduled_pins table for the scheduling queue
CREATE TABLE public.scheduled_pins (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  pinterest_account_id UUID REFERENCES public.pinterest_accounts(id) ON DELETE CASCADE,
  board_id TEXT NOT NULL,
  board_name TEXT NOT NULL,
  pin_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  scheduled_for TIMESTAMP WITH TIME ZONE NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'UTC',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'posted', 'failed')),
  posted_at TIMESTAMP WITH TIME ZONE,
  pinterest_pin_id TEXT,
  error_message TEXT,
  retry_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create pinterest_boards table for cached boards
CREATE TABLE public.pinterest_boards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  pinterest_account_id UUID NOT NULL REFERENCES public.pinterest_accounts(id) ON DELETE CASCADE,
  board_id TEXT NOT NULL,
  name TEXT NOT NULL,
  privacy TEXT DEFAULT 'public',
  pin_count INTEGER DEFAULT 0,
  thumbnail_url TEXT,
  last_synced TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(pinterest_account_id, board_id)
);

-- Create scheduler_logs table for tracking success/failure
CREATE TABLE public.scheduler_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  scheduled_pin_id UUID REFERENCES public.scheduled_pins(id) ON DELETE SET NULL,
  user_id UUID NOT NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('scheduled', 'processing', 'posted', 'failed', 'retried', 'cancelled')),
  message TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.pinterest_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheduled_pins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pinterest_boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheduler_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for pinterest_accounts
CREATE POLICY "Users can view their own Pinterest accounts"
  ON public.pinterest_accounts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own Pinterest accounts"
  ON public.pinterest_accounts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own Pinterest accounts"
  ON public.pinterest_accounts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own Pinterest accounts"
  ON public.pinterest_accounts FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for scheduled_pins
CREATE POLICY "Users can view their own scheduled pins"
  ON public.scheduled_pins FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own scheduled pins"
  ON public.scheduled_pins FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own scheduled pins"
  ON public.scheduled_pins FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own scheduled pins"
  ON public.scheduled_pins FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for pinterest_boards
CREATE POLICY "Users can view boards of their accounts"
  ON public.pinterest_boards FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.pinterest_accounts 
    WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id 
    AND pinterest_accounts.user_id = auth.uid()
  ));

CREATE POLICY "Users can manage boards of their accounts"
  ON public.pinterest_boards FOR ALL
  USING (EXISTS (
    SELECT 1 FROM public.pinterest_accounts 
    WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id 
    AND pinterest_accounts.user_id = auth.uid()
  ));

-- RLS Policies for scheduler_logs
CREATE POLICY "Users can view their own logs"
  ON public.scheduler_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own logs"
  ON public.scheduler_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX idx_scheduled_pins_user_id ON public.scheduled_pins(user_id);
CREATE INDEX idx_scheduled_pins_status ON public.scheduled_pins(status);
CREATE INDEX idx_scheduled_pins_scheduled_for ON public.scheduled_pins(scheduled_for);
CREATE INDEX idx_scheduler_logs_user_id ON public.scheduler_logs(user_id);
CREATE INDEX idx_pinterest_accounts_user_id ON public.pinterest_accounts(user_id);

-- Create trigger for updated_at columns
CREATE TRIGGER update_pinterest_accounts_updated_at
  BEFORE UPDATE ON public.pinterest_accounts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_scheduled_pins_updated_at
  BEFORE UPDATE ON public.scheduled_pins
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();