-- Update CMS Pages to support featured images
ALTER TABLE cms_pages ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Update Subscription Plans to support icons/images
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Instructions for Supabase Storage (Execute in SQL Editor if needed, but bucket creation is usually via UI/API)
-- Note: Ensure you create a public bucket named 'media' in your Supabase Storage dashboard.
-- Ensure RLS policies for storage allow public read and authenticated upload.
