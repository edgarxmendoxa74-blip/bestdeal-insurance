import { useState } from 'react';
import { supabase } from '../lib/supabase';

interface UploadOptions {
    bucket: string;
    folder?: string;
    onProgress?: (progress: number) => void;
}

export function useFileUpload() {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);

    const uploadFile = async (
        file: File,
        options: UploadOptions
    ): Promise<string | null> => {
        try {
            setUploading(true);
            setError(null);
            setProgress(0);

            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
            const filePath = options.folder ? `${options.folder}/${fileName}` : fileName;

            const { data, error: uploadError } = await supabase.storage
                .from(options.bucket)
                .upload(filePath, file, {
                    cacheControl: '3600',
                    upsert: false
                });

            if (uploadError) throw uploadError;

            // Get public URL
            const { data: publicUrlData } = supabase.storage
                .from(options.bucket)
                .getPublicUrl(data.path);

            setProgress(100);
            return publicUrlData.publicUrl;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Upload failed');
            console.error('Error uploading file:', err);
            return null;
        } finally {
            setUploading(false);
        }
    };

    const deleteFile = async (bucket: string, filePath: string): Promise<boolean> => {
        try {
            const { error: deleteError } = await supabase.storage
                .from(bucket)
                .remove([filePath]);

            if (deleteError) throw deleteError;

            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Delete failed');
            console.error('Error deleting file:', err);
            return false;
        }
    };

    return {
        uploadFile,
        deleteFile,
        uploading,
        progress,
        error
    };
}
