-- Allow anyone to read the free_tool_limits config (needed by the hook for all users including guests)
CREATE POLICY "Anyone can read free_tool_limits config"
ON public.app_config
FOR SELECT
USING (key = 'free_tool_limits');