import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  const missing = [];
  if (!supabaseUrl) missing.push('VITE_SUPABASE_URL');
  if (!supabaseAnonKey) missing.push('VITE_SUPABASE_ANON_KEY');

  throw new Error(
    `Missing Supabase environment variables: ${missing.join(', ')}. ` +
    'Please ensure these are set in your .env file (local) or Vercel project settings (production).'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      services: {
        Row: {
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
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          price: number;
          processing_time: string;
          requirements: string[];
          active?: boolean;
          category: 'registration' | 'orcr' | 'insurance';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          price?: number;
          processing_time?: string;
          requirements?: string[];
          active?: boolean;
          category?: 'registration' | 'orcr' | 'insurance';
          created_at?: string;
          updated_at?: string;
        };
      };
      insurance_providers: {
        Row: {
          id: string;
          name: string;
          active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          active?: boolean;
          created_at?: string;
        };
      };
      customer_applications: {
        Row: {
          id: string;
          service_id: string | null;
          status: 'pending' | 'processing' | 'approved' | 'released';
          full_name: string;
          mobile_number: string;
          email: string;
          complete_address: string;
          plate_number: string | null;
          vehicle_type: 'car' | 'motorcycle' | 'truck' | 'other';
          make_model: string;
          year_model: number;
          chassis_number: string | null;
          engine_number: string | null;
          color: string | null;
          fuel_type: string | null;
          lto_expiry_date: string | null;
          mv_file_number: string | null;
          insurance_type: 'ctpl' | 'comprehensive' | null;
          insurance_provider: string | null;
          coverage_amount: number | null;
          policy_start_date: string | null;
          policy_end_date: string | null;
          payment_method: 'gcash' | 'maya' | 'bank_transfer' | 'cash' | null;
          payment_reference: string | null;
          payment_amount: number | null;
          payment_status: 'pending' | 'paid' | 'verified';
          data_consent: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          service_id?: string | null;
          status?: 'pending' | 'processing' | 'approved' | 'released';
          full_name: string;
          mobile_number: string;
          email: string;
          complete_address: string;
          plate_number?: string | null;
          vehicle_type: 'car' | 'motorcycle' | 'truck' | 'other';
          make_model: string;
          year_model: number;
          chassis_number?: string | null;
          engine_number?: string | null;
          color?: string | null;
          fuel_type?: string | null;
          lto_expiry_date?: string | null;
          mv_file_number?: string | null;
          insurance_type?: 'ctpl' | 'comprehensive' | null;
          insurance_provider?: string | null;
          coverage_amount?: number | null;
          policy_start_date?: string | null;
          policy_end_date?: string | null;
          payment_method?: 'gcash' | 'maya' | 'bank_transfer' | 'cash' | null;
          payment_reference?: string | null;
          payment_amount?: number | null;
          payment_status?: 'pending' | 'paid' | 'verified';
          data_consent: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          service_id?: string | null;
          status?: 'pending' | 'processing' | 'approved' | 'released';
          full_name?: string;
          mobile_number?: string;
          email?: string;
          complete_address?: string;
          plate_number?: string | null;
          vehicle_type?: 'car' | 'motorcycle' | 'truck' | 'other';
          make_model?: string;
          year_model?: number;
          chassis_number?: string | null;
          engine_number?: string | null;
          color?: string | null;
          fuel_type?: string | null;
          lto_expiry_date?: string | null;
          mv_file_number?: string | null;
          insurance_type?: 'ctpl' | 'comprehensive' | null;
          insurance_provider?: string | null;
          coverage_amount?: number | null;
          policy_start_date?: string | null;
          policy_end_date?: string | null;
          payment_method?: 'gcash' | 'maya' | 'bank_transfer' | 'cash' | null;
          payment_reference?: string | null;
          payment_amount?: number | null;
          payment_status?: 'pending' | 'paid' | 'verified';
          data_consent?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      uploaded_documents: {
        Row: {
          id: string;
          application_id: string;
          document_type: 'valid_id' | 'previous_orcr' | 'deed_of_sale' | 'authorization_letter' | 'payment_proof';
          file_url: string;
          file_name: string;
          file_size: number | null;
          uploaded_at: string;
        };
        Insert: {
          id?: string;
          application_id: string;
          document_type: 'valid_id' | 'previous_orcr' | 'deed_of_sale' | 'authorization_letter' | 'payment_proof';
          file_url: string;
          file_name: string;
          file_size?: number | null;
          uploaded_at?: string;
        };
        Update: {
          id?: string;
          application_id?: string;
          document_type?: 'valid_id' | 'previous_orcr' | 'deed_of_sale' | 'authorization_letter' | 'payment_proof';
          file_url?: string;
          file_name?: string;
          file_size?: number | null;
          uploaded_at?: string;
        };
      };
    };
  };
};