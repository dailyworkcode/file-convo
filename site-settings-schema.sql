-- Run this in your Supabase SQL Editor
CREATE TABLE IF NOT EXISTS site_settings (
    id BIGINT PRIMARY KEY DEFAULT 1,
    site_name TEXT NOT NULL DEFAULT 'FileMorph',
    site_logo TEXT,
    site_favicon TEXT,
    meta_title_default TEXT DEFAULT 'FileMorph | Ultimate File Converter',
    meta_description_default TEXT DEFAULT 'Convert PDF, Images, Excel and more accurately and quickly.',
    og_image_default TEXT,
    contact_email TEXT DEFAULT 'support@filemorph.com',
    social_links JSONB DEFAULT '{"github": "https://github.com", "twitter": "#", "linkedin": "#"}'::jsonb,
    is_maintenance_mode BOOLEAN DEFAULT false,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT single_row CHECK (id = 1)
);

-- Insert default settings
INSERT INTO site_settings (id, site_name) 
VALUES (1, 'FileMorph')
ON CONFLICT (id) DO NOTHING;

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public can read settings
DROP POLICY IF EXISTS "Site settings are viewable by everyone" ON site_settings;
CREATE POLICY "Site settings are viewable by everyone" 
ON site_settings FOR SELECT USING (true);

-- Authenticated admins can update settings
DROP POLICY IF EXISTS "Authenticated admins can update site settings" ON site_settings;
CREATE POLICY "Authenticated admins can update site settings" 
ON site_settings FOR UPDATE TO authenticated USING (true);
