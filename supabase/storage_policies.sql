-- Storage Policies for OR/CR Service Documents
-- Run this AFTER creating the storage buckets: 'documents' and 'payment-proofs'

-- Policy 1: Allow public uploads to documents bucket
CREATE POLICY "Allow public uploads to documents"
ON storage.objects
FOR INSERT
TO public
WITH CHECK (bucket_id = 'documents');

-- Policy 2: Allow public uploads to payment-proofs bucket
CREATE POLICY "Allow public uploads to payment proofs"
ON storage.objects
FOR INSERT
TO public
WITH CHECK (bucket_id = 'payment-proofs');

-- Policy 3: Allow public read access to documents
CREATE POLICY "Allow public read access to documents"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id IN ('documents', 'payment-proofs'));

-- Policy 4: Allow public delete (for removing uploaded files)
CREATE POLICY "Allow public delete"
ON storage.objects
FOR DELETE
TO public
USING (bucket_id IN ('documents', 'payment-proofs'));
