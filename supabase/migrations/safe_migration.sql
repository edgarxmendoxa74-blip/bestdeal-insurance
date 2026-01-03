-- Safe migration that can be run multiple times
-- Drops existing objects before recreating them

-- Drop existing policies first
DROP POLICY IF EXISTS "Allow public read access to services" ON services;
DROP POLICY IF EXISTS "Allow public read access to insurance providers" ON insurance_providers;
DROP POLICY IF EXISTS "Allow public insert to customer applications" ON customer_applications;
DROP POLICY IF EXISTS "Allow public insert to uploaded documents" ON uploaded_documents;

-- Drop existing tables (cascade to remove dependencies)
DROP TABLE IF EXISTS uploaded_documents CASCADE;
DROP TABLE IF EXISTS customer_applications CASCADE;
DROP TABLE IF EXISTS insurance_providers CASCADE;
DROP TABLE IF EXISTS services CASCADE;

-- Create services table
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  processing_time TEXT NOT NULL,
  requirements TEXT[] NOT NULL,
  active BOOLEAN DEFAULT true,
  category TEXT NOT NULL CHECK (category IN ('registration', 'orcr', 'insurance')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create insurance providers table
CREATE TABLE insurance_providers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create customer applications table
CREATE TABLE customer_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id UUID REFERENCES services(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'approved', 'released')),
  
  -- Personal Information
  full_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT NOT NULL,
  complete_address TEXT NOT NULL,
  
  -- Vehicle Information
  plate_number TEXT,
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('car', 'motorcycle', 'truck', 'other')),
  make_model TEXT NOT NULL,
  year_model INTEGER NOT NULL,
  chassis_number TEXT,
  engine_number TEXT,
  color TEXT,
  fuel_type TEXT,
  
  -- OR/CR Details
  lto_expiry_date DATE,
  mv_file_number TEXT,
  
  -- Insurance Details
  insurance_type TEXT CHECK (insurance_type IN ('ctpl', 'comprehensive')),
  insurance_provider TEXT,
  coverage_amount DECIMAL(10,2),
  policy_start_date DATE,
  policy_end_date DATE,
  
  -- Payment
  payment_method TEXT CHECK (payment_method IN ('gcash', 'maya', 'bank_transfer', 'cash')),
  payment_reference TEXT,
  payment_amount DECIMAL(10,2),
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'verified')),
  
  -- Metadata
  data_consent BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create uploaded documents table
CREATE TABLE uploaded_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID REFERENCES customer_applications(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL CHECK (document_type IN ('valid_id', 'previous_orcr', 'deed_of_sale', 'authorization_letter', 'payment_proof')),
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_services_active ON services(active);
CREATE INDEX idx_applications_status ON customer_applications(status);
CREATE INDEX idx_applications_service_id ON customer_applications(service_id);
CREATE INDEX idx_documents_application_id ON uploaded_documents(application_id);

-- Insert default services
INSERT INTO services (name, description, price, processing_time, requirements, category) VALUES
('LTO Registration Renewal', 'Renewal of your vehicle registration with LTO assistance', 1500.00, '3-5 business days', ARRAY['Valid ID', 'Previous OR/CR', 'Vehicle Information'], 'registration'),
('OR/CR Assistance', 'Complete assistance for Official Receipt and Certificate of Registration processing', 2000.00, '5-7 business days', ARRAY['Valid ID', 'Vehicle Information', 'Proof of Ownership'], 'orcr'),
('CTPL Insurance', 'Compulsory Third Party Liability Insurance', 800.00, '1-2 business days', ARRAY['Valid ID', 'OR/CR Copy', 'Vehicle Information'], 'insurance'),
('Comprehensive Insurance', 'Full coverage vehicle insurance', 5000.00, '2-3 business days', ARRAY['Valid ID', 'OR/CR Copy', 'Vehicle Information'], 'insurance'),
('Change Ownership', 'Transfer of vehicle ownership processing', 3500.00, '7-10 business days', ARRAY['Valid ID', 'Deed of Sale', 'Previous OR/CR', 'Affidavit'], 'orcr'),
('Lost OR/CR Assistance', 'Assistance for lost OR/CR replacement', 2500.00, '10-14 business days', ARRAY['Valid ID', 'Affidavit of Loss', 'Police Report', 'Vehicle Information'], 'orcr');

-- Insert default insurance providers
INSERT INTO insurance_providers (name) VALUES
('CTPL Insurance Corporation'),
('Philippine American Life and General Insurance Company'),
('Malayan Insurance Co., Inc.'),
('BPI/MS Insurance Corporation'),
('Stronghold Insurance Company, Inc.');

-- Enable Row Level Security (RLS)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE insurance_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE uploaded_documents ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access to services and insurance providers
CREATE POLICY "Allow public read access to services" ON services
  FOR SELECT USING (active = true);

CREATE POLICY "Allow public read access to insurance providers" ON insurance_providers
  FOR SELECT USING (active = true);

-- Create policies for customer applications (users can insert their own)
CREATE POLICY "Allow public insert to customer applications" ON customer_applications
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert to uploaded documents" ON uploaded_documents
  FOR INSERT WITH CHECK (true);
