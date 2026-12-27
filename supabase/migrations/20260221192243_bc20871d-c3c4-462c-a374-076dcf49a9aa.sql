
-- Allow public read of maintenanceMode (needed by MaintenanceGuard for non-logged-in users)
CREATE POLICY "Anyone can read maintenanceMode config"
ON public.app_config FOR SELECT
USING (key = 'maintenanceMode');

-- Allow public read of announcement (needed by AnnouncementBar for non-logged-in users)
CREATE POLICY "Anyone can read announcement config"
ON public.app_config FOR SELECT
USING (key = 'announcement');

-- Allow public read of show_announcement_bar
CREATE POLICY "Anyone can read show_announcement_bar config"
ON public.app_config FOR SELECT
USING (key = 'show_announcement_bar');
