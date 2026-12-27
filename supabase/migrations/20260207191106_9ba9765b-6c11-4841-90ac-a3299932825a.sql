-- Fix the overly permissive ALL policy for pinterest_boards
-- Replace with specific INSERT, UPDATE, DELETE policies

DROP POLICY IF EXISTS "Users can manage boards of their accounts" ON public.pinterest_boards;

CREATE POLICY "Users can insert boards for their accounts"
  ON public.pinterest_boards FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.pinterest_accounts 
    WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id 
    AND pinterest_accounts.user_id = auth.uid()
  ));

CREATE POLICY "Users can update boards of their accounts"
  ON public.pinterest_boards FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM public.pinterest_accounts 
    WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id 
    AND pinterest_accounts.user_id = auth.uid()
  ));

CREATE POLICY "Users can delete boards of their accounts"
  ON public.pinterest_boards FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM public.pinterest_accounts 
    WHERE pinterest_accounts.id = pinterest_boards.pinterest_account_id 
    AND pinterest_accounts.user_id = auth.uid()
  ));