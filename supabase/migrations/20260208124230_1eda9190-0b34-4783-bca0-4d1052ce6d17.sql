-- Create pin-images bucket for rendered pin images
INSERT INTO storage.buckets (id, name, public)
VALUES ('pin-images', 'pin-images', true)
ON CONFLICT (id) DO NOTHING;

-- Policy: authenticated users can upload pin images
CREATE POLICY "authenticated_upload_pin_images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'pin-images');

-- Policy: public read access for pin images
CREATE POLICY "public_read_pin_images" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'pin-images');

-- Policy: users can delete their own pin images
CREATE POLICY "delete_own_pin_images" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'pin-images' AND (storage.foldername(name))[1] = auth.uid()::text);