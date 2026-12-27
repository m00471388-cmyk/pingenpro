
-- Create page-images storage bucket (public)
INSERT INTO storage.buckets (id, name, public) VALUES ('page-images', 'page-images', true);

-- Allow public read access
CREATE POLICY "Anyone can view page images"
ON storage.objects FOR SELECT
USING (bucket_id = 'page-images');

-- Allow admins to upload
CREATE POLICY "Admins can upload page images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'page-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to update
CREATE POLICY "Admins can update page images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'page-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to delete
CREATE POLICY "Admins can delete page images"
ON storage.objects FOR DELETE
USING (bucket_id = 'page-images' AND public.has_role(auth.uid(), 'admin'));
