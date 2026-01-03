import { useState } from 'react';
import { supabase } from '../lib/supabase';
import type { CustomerApplication, ApplicationFormData } from '../types/services';

export function useApplications() {
    const [applications, setApplications] = useState<CustomerApplication[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError(null);

            const { data, error: fetchError } = await supabase
                .from('customer_applications')
                .select('*')
                .order('created_at', { ascending: false });

            if (fetchError) throw fetchError;

            setApplications(data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch applications');
            console.error('Error fetching applications:', err);
        } finally {
            setLoading(false);
        }
    };

    const submitApplication = async (
        formData: ApplicationFormData
    ): Promise<string | null> => {
        try {
            setLoading(true);
            setError(null);

            const { data, error: insertError } = await supabase
                .from('customer_applications')
                .insert([{
                    ...formData,
                    payment_status: 'pending'
                }])
                .select()
                .single();

            if (insertError) throw insertError;

            return data.id;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to submit application');
            console.error('Error submitting application:', err);
            return null;
        } finally {
            setLoading(false);
        }
    };

    const updateApplicationStatus = async (
        id: string,
        status: CustomerApplication['status']
    ): Promise<boolean> => {
        try {
            setError(null);

            const { error: updateError } = await supabase
                .from('customer_applications')
                .update({ status, updated_at: new Date().toISOString() })
                .eq('id', id);

            if (updateError) throw updateError;

            // Update local state
            setApplications(prev =>
                prev.map(app => app.id === id ? { ...app, status } : app)
            );

            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update status');
            console.error('Error updating application status:', err);
            return false;
        }
    };

    const saveDocument = async (
        applicationId: string,
        documentType: string,
        fileUrl: string,
        fileName: string,
        fileSize: number
    ): Promise<boolean> => {
        try {
            const { error: insertError } = await supabase
                .from('uploaded_documents')
                .insert([{
                    application_id: applicationId,
                    document_type: documentType,
                    file_url: fileUrl,
                    file_name: fileName,
                    file_size: fileSize
                }]);

            if (insertError) throw insertError;

            return true;
        } catch (err) {
            console.error('Error saving document:', err);
            return false;
        }
    };

    return {
        applications,
        loading,
        error,
        fetchApplications,
        submitApplication,
        updateApplicationStatus,
        saveDocument
    };
}
