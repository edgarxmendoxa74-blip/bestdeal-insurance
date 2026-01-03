import React, { useCallback, useState } from 'react';
import { Upload, X, File, Check } from 'lucide-react';
import { useFileUpload } from '../hooks/useFileUpload';

interface FileUploaderProps {
    label: string;
    documentType: string;
    required?: boolean;
    acceptedTypes?: string;
    onUploadComplete: (fileUrl: string, fileName: string, fileSize: number) => void;
    onRemove?: () => void;
    maxSizeMB?: number;
    bucket?: string;
}

export default function FileUploader({
    label,
    documentType,
    required = false,
    acceptedTypes = 'image/*,.pdf',
    onUploadComplete,
    onRemove,
    maxSizeMB = 5,
    bucket = 'documents'
}: FileUploaderProps) {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [uploaded, setUploaded] = useState(false);
    const { uploadFile, uploading, progress, error } = useFileUpload();

    const handleFileChange = useCallback(async (selectedFile: File | null) => {
        if (!selectedFile) return;

        // Validate file size
        if (selectedFile.size > maxSizeMB * 1024 * 1024) {
            alert(`File size must be less than ${maxSizeMB}MB`);
            return;
        }

        setFile(selectedFile);
        setUploaded(false);

        // Create preview for images
        if (selectedFile.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(selectedFile);
        } else {
            setPreview(null);
        }

        // Upload file
        const fileUrl = await uploadFile(selectedFile, {
            bucket,
            folder: documentType
        });

        if (fileUrl) {
            setUploaded(true);
            onUploadComplete(fileUrl, selectedFile.name, selectedFile.size);
        }
    }, [uploadFile, documentType, onUploadComplete, maxSizeMB]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        const droppedFile = e.dataTransfer.files[0];
        handleFileChange(droppedFile);
    }, [handleFileChange]);

    const handleRemove = () => {
        setFile(null);
        setPreview(null);
        setUploaded(false);
        onRemove?.();
    };

    return (
        <div className="w-full">
            <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">
                {label} {required && <span className="text-red-600 font-black">*</span>}
            </label>

            {!file ? (
                <div
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                    className="border-4 border-dashed border-black rounded-none p-6 text-center hover:bg-yellow-50 transition-all cursor-pointer bg-white"
                >
                    <input
                        type="file"
                        accept={acceptedTypes}
                        onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                        className="hidden"
                        id={`file-${documentType}`}
                    />
                    <label htmlFor={`file-${documentType}`} className="cursor-pointer">
                        <Upload className="w-12 h-12 text-black mx-auto mb-3" />
                        <p className="text-sm text-black font-bold mb-1 uppercase">
                            Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-gray-700 font-medium">
                            {acceptedTypes.includes('image') && 'Images (JPG, PNG) or '}PDF (max {maxSizeMB}MB)
                        </p>
                    </label>
                </div>
            ) : (
                <div className="border-2 border-gray-300 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3 flex-1">
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="w-16 h-16 object-cover rounded"
                                />
                            ) : (
                                <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
                                    <File className="w-8 h-8 text-gray-400" />
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                    {file.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                                {uploading && (
                                    <div className="mt-2">
                                        <div className="w-full bg-gray-200 rounded-none h-3 border-2 border-black overflow-hidden">
                                            <div
                                                className="bg-yellow-400 h-full transition-all"
                                                style={{ width: `${progress}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-xs text-black font-bold mt-1">Uploading... {progress}%</p>
                                    </div>
                                )}
                                {uploaded && (
                                    <div className="flex items-center mt-2 text-black font-bold bg-yellow-400 px-2 py-0.5 inline-flex">
                                        <Check className="w-4 h-4 mr-1" />
                                        <span className="text-xs uppercase">Uploaded successfully</span>
                                    </div>
                                )}
                                {error && (
                                    <p className="text-xs text-red-500 mt-1">{error}</p>
                                )}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={handleRemove}
                            className="ml-3 text-gray-400 hover:text-red-500"
                            disabled={uploading}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
