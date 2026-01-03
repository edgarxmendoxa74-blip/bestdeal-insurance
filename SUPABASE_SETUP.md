# Supabase Setup Instructions

This document provides instructions for setting up the Supabase database and storage for the OR/CR service application.

## 1. Run Database Migration

The database migration file is located at:
`supabase/migrations/20250101000000_create_services_schema.sql`

### Option A: Using Supabase CLI (Recommended)
```bash
# Make sure you're in the project directory
cd "c:\Users\Administrator\orcr website\template-web-1"

# Run the migration
supabase db push
```

### Option B: Using Supabase Dashboard
1. Go to your Supabase project dashboard: https://jczgbhgqxjyiqfrraknl.supabase.co
2. Navigate to **SQL Editor**
3. Copy the contents of `supabase/migrations/20250101000000_create_services_schema.sql`
4. Paste and execute the SQL

## 2. Create Storage Buckets

You need to create storage buckets for document uploads.

### Using Supabase Dashboard:
1. Go to **Storage** in your Supabase dashboard
2. Click **New bucket**
3. Create the following buckets:

#### Bucket 1: documents
- **Name**: `documents`
- **Public**: ❌ No (Private)
- **File size limit**: 5 MB
- **Allowed MIME types**: `image/*,application/pdf`

#### Bucket 2: payment-proofs  
- **Name**: `payment-proofs`
- **Public**: ❌ No (Private)
- **File size limit**: 5 MB
- **Allowed MIME types**: `image/*`

### Configure Storage Policies:

After creating the buckets, set up Row Level Security (RLS) policies:

```sql
-- Allow public uploads to documents bucket
CREATE POLICY "Allow public uploads" ON storage.objects
  FOR INSERT TO public
  WITH CHECK (bucket_id = 'documents');

-- Allow public uploads to payment-proofs bucket
CREATE POLICY "Allow public uploads to payment proofs" ON storage.objects
  FOR INSERT TO public
  WITH CHECK (bucket_id = 'payment-proofs');

-- Allow users to read their own documents
CREATE POLICY "Allow public read access" ON storage.objects
  FOR SELECT TO public
  USING (bucket_id IN ('documents', 'payment-proofs'));
```

## 3. Verify Setup

After completing the above steps, verify:

✅ All tables are created:
- `services`
- `insurance_providers`
- `customer_applications`
- `uploaded_documents`

✅ Default data is inserted:
- 6 services
- 5 insurance providers

✅ Storage buckets are created:
- `documents`
- `payment-proofs`

✅ RLS policies are enabled

## 4. Test the Application

1. Start the development server:
```bash
npm run dev
```

2. Visit: http://localhost:5173

3. Test the flow:
   - Browse services
   - Click "Apply Now"
   - Fill out the form
   - Upload documents
   - Submit application

4. Check Supabase Dashboard:
   - Verify application was saved in `customer_applications` table
   - Verify documents were uploaded to storage
   - Verify document records in `uploaded_documents` table

## Troubleshooting

### Storage Upload Fails
- Check that buckets are created
- Verify storage policies are set
- Check file size limits
- Ensure MIME types are allowed

### Database Connection Fails
- Verify `.env` file has correct credentials
- Check Supabase project is active
- Verify API URL and anon key are correct

### Migration Fails
- Check for existing tables (drop them if needed)
- Verify you have proper permissions
- Check SQL syntax errors in migration file

## Notes

- The migration includes RLS policies that allow public read/insert
- For production, you should implement proper authentication
- Admin operations should be protected with authentication
- Consider rate limiting for uploads
- Monitor storage usage in Supabase dashboard
