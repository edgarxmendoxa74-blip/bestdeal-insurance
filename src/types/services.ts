export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  processing_time: string;
  requirements: string[];
  active: boolean;
  category: 'registration' | 'orcr' | 'insurance';
  created_at: string;
  updated_at: string;
}

export interface InsuranceProvider {
  id: string;
  name: string;
  active: boolean;
  created_at: string;
}

export interface CustomerApplication {
  id: string;
  service_id: string | null;
  status: 'pending' | 'processing' | 'approved' | 'released';
  
  // Personal Information
  full_name: string;
  mobile_number: string;
  email: string;
  complete_address: string;
  
  // Vehicle Information
  plate_number?: string;
  vehicle_type: 'car' | 'motorcycle' | 'truck' | 'other';
  make_model: string;
  year_model: number;
  chassis_number?: string;
  engine_number?: string;
  color?: string;
  fuel_type?: string;
  
  // OR/CR Details
  lto_expiry_date?: string;
  mv_file_number?: string;
  
  // Insurance Details
  insurance_type?: 'ctpl' | 'comprehensive';
  insurance_provider?: string;
  coverage_amount?: number;
  policy_start_date?: string;
  policy_end_date?: string;
  
  // Payment
  payment_method?: 'gcash' | 'maya' | 'bank_transfer' | 'cash';
  payment_reference?: string;
  payment_amount?: number;
  payment_status: 'pending' | 'paid' | 'verified';
  
  // Metadata
  data_consent: boolean;
  created_at: string;
  updated_at: string;
}

export interface UploadedDocument {
  id: string;
  application_id: string;
  document_type: 'valid_id' | 'previous_orcr' | 'deed_of_sale' | 'authorization_letter' | 'payment_proof';
  file_url: string;
  file_name: string;
  file_size?: number;
  uploaded_at: string;
}

export interface ApplicationFormData {
  service_id: string;
  
  // Personal Information
  full_name: string;
  mobile_number: string;
  email: string;
  complete_address: string;
  
  // Vehicle Information
  plate_number?: string;
  vehicle_type: 'car' | 'motorcycle' | 'truck' | 'other';
  make_model: string;
  year_model: number;
  chassis_number?: string;
  engine_number?: string;
  color?: string;
  fuel_type?: string;
  
  // OR/CR Details
  lto_expiry_date?: string;
  mv_file_number?: string;
  
  // Insurance Details
  insurance_type?: 'ctpl' | 'comprehensive';
  insurance_provider?: string;
  coverage_amount?: number;
  policy_start_date?: string;
  policy_end_date?: string;
  
  // Payment
  payment_method?: 'gcash' | 'maya' | 'bank_transfer' | 'cash';
  payment_reference?: string;
  
  // Metadata
  data_consent: boolean;
}
