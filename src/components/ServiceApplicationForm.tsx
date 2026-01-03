import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useServices } from '../hooks/useServices';
import { useApplications } from '../hooks/useApplications';
import FileUploader from './FileUploader';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import type { ApplicationFormData } from '../types/services';

interface UploadedFile {
    url: string;
    name: string;
    size: number;
}

export default function ServiceApplicationForm() {
    const { serviceId } = useParams<{ serviceId: string }>();
    const navigate = useNavigate();
    const { getServiceById } = useServices();
    const { submitApplication, saveDocument, loading } = useApplications();

    const service = getServiceById(serviceId || '');
    const [submitted, setSubmitted] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState<Record<string, UploadedFile>>({});

    const [formData, setFormData] = useState<Partial<ApplicationFormData>>({
        service_id: serviceId,
        data_consent: false,
        vehicle_type: 'car'
    });

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFileUpload = (documentType: string, fileUrl: string, fileName: string, fileSize: number) => {
        setUploadedFiles(prev => ({
            ...prev,
            [documentType]: { url: fileUrl, name: fileName, size: fileSize }
        }));
    };

    const handleFileRemove = (documentType: string) => {
        setUploadedFiles(prev => {
            const updated = { ...prev };
            delete updated[documentType];
            return updated;
        });
    };

    const validateForm = (): boolean => {
        // Required fields validation
        if (!formData.full_name || !formData.email || !formData.mobile_number || !formData.complete_address) {
            alert('Please fill in all required personal information fields');
            return false;
        }

        if (!formData.vehicle_type || !formData.make_model || !formData.year_model) {
            alert('Please fill in all required vehicle information fields');
            return false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address');
            return false;
        }

        // Mobile number validation (PH format)
        const mobileRegex = /^(09|\+639)\d{9}$/;
        if (!mobileRegex.test(formData.mobile_number.replace(/\s/g, ''))) {
            alert('Please enter a valid Philippine mobile number (e.g., 09171234567)');
            return false;
        }

        // Year model validation
        const currentYear = new Date().getFullYear();
        if (formData.year_model && (formData.year_model < 1900 || formData.year_model > currentYear + 1)) {
            alert('Please enter a valid year model');
            return false;
        }

        // File uploads validation
        if (!uploadedFiles.valid_id) {
            alert('Please upload a valid ID');
            return false;
        }

        // Data consent validation
        if (!formData.data_consent) {
            alert('Please accept the privacy policy and terms to continue');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        // Submit application
        const applicationId = await submitApplication(formData as ApplicationFormData);

        if (applicationId) {
            // Save all uploaded documents
            for (const [docType, file] of Object.entries(uploadedFiles)) {
                await saveDocument(applicationId, docType, file.url, file.name, file.size);
            }

            setSubmitted(true);

            // Scroll to top to show success message
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            alert('Failed to submit application. Please try again.');
        }
    };

    if (!service) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600">Service not found</p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-4 text-yellow-600 hover:text-yellow-600"
                    >
                        Back to Services
                    </button>
                </div>
            </div>
        );
    }

    if (submitted) {
        return (
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-3xl mx-auto px-4 py-12">
                    <div className="bg-white rounded-none shadow-lg p-8 text-center">
                        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            Application Submitted Successfully!
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Thank you for submitting your application for <strong>{service.name}</strong>.
                            We have received your request and will process it shortly.
                        </p>
                        <div className="bg-yellow-100 border-2 border-yellow-400 rounded-none p-4 mb-6">
                            <p className="text-sm text-yellow-900">
                                <strong>What's Next?</strong><br />
                                Our team will review your application and contact you via email or phone
                                within 24-48 hours with further instructions.
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-black hover:bg-gray-900 text-yellow-500 font-bold py-3 px-6 rounded-none uppercase tracking-wider thick-border-yellow"
                        >
                            Back to Services
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="bg-mesh-yellow rounded-3xl p-8 mb-8 shadow-premium relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/5 mix-blend-overlay" />
                    <div className="relative z-10 flex justify-between items-start mb-8">
                        <div className="flex flex-col">
                            <h1 className="text-3xl brand-logo text-black/90 leading-none flex items-baseline">
                                bestdeal
                                <span className="text-lg font-bold uppercase tracking-[0.2em] bg-yellow-400 text-black px-3 py-1 ml-2 rounded-sm shadow-yellow-400/20 shadow-lg font-sans">
                                    insurance
                                </span>
                            </h1>
                            <p className="mt-2 text-[10px] text-yellow-100 font-bold uppercase tracking-[0.3em]">
                                Premium OR/CR, LTO & Insurance Excellence
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all backdrop-blur-sm border border-white/10"
                        >
                            ← Back Home
                        </button>
                    </div>

                    <div className="relative z-10 pt-6 border-t border-white/10">
                        <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter italic">
                            Application Form
                        </h2>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <p className="text-yellow-100 font-medium uppercase tracking-widest text-xs">
                                Applying for: <span className="text-white font-black">{service.name}</span>
                            </p>
                            <span className="text-3xl font-black text-black bg-yellow-400 px-6 py-2 rounded-2xl shadow-xl shadow-yellow-400/30">
                                ₱{service.price.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="bg-white rounded-3xl shadow-premium border border-slate-100 p-8">
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center uppercase tracking-tighter italic">
                            <span className="bg-yellow-400 text-black w-10 h-10 rounded-2xl flex items-center justify-center mr-4 text-sm font-black shadow-lg shadow-yellow-400/20">
                                01
                            </span>
                            Personal Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="full_name"
                                    value={formData.full_name || ''}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="Juan Dela Cruz"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email Address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email || ''}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="juan@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Mobile Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    name="mobile_number"
                                    value={formData.mobile_number || ''}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="09171234567"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Complete Address <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    name="complete_address"
                                    value={formData.complete_address || ''}
                                    onChange={handleInputChange}
                                    required
                                    rows={2}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="House No., Street, Barangay, City, Province"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Vehicle Information */}
                    <div className="bg-white rounded-3xl shadow-premium border border-slate-100 p-8">
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center uppercase tracking-tighter italic">
                            <span className="bg-yellow-400 text-black w-10 h-10 rounded-2xl flex items-center justify-center mr-4 text-sm font-black shadow-lg shadow-yellow-400/20">
                                02
                            </span>
                            Vehicle Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Vehicle Type <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="vehicle_type"
                                    title="Vehicle Type"
                                    value={formData.vehicle_type || 'car'}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                >
                                    <option value="car">Car</option>
                                    <option value="motorcycle">Motorcycle</option>
                                    <option value="truck">Truck</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Plate Number
                                </label>
                                <input
                                    type="text"
                                    name="plate_number"
                                    title="Plate Number"
                                    value={formData.plate_number || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="ABC1234"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Make & Model <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="make_model"
                                    title="Make & Model"
                                    value={formData.make_model || ''}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="Toyota Vios"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Year Model <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="year_model"
                                    title="Year Model"
                                    value={formData.year_model || ''}
                                    onChange={handleInputChange}
                                    required
                                    min="1900"
                                    max={new Date().getFullYear() + 1}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="2020"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Chassis Number
                                </label>
                                <input
                                    type="text"
                                    name="chassis_number"
                                    title="Chassis Number"
                                    value={formData.chassis_number || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="Optional"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Engine Number
                                </label>
                                <input
                                    type="text"
                                    name="engine_number"
                                    title="Engine Number"
                                    value={formData.engine_number || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="Optional"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Color
                                </label>
                                <input
                                    type="text"
                                    name="color"
                                    title="Color"
                                    value={formData.color || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="White"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                                    Fuel Type
                                </label>
                                <select
                                    name="fuel_type"
                                    title="Fuel Type"
                                    value={formData.fuel_type || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                >
                                    <option value="">Select...</option>
                                    <option value="Gasoline">Gasoline</option>
                                    <option value="Diesel">Diesel</option>
                                    <option value="Electric">Electric</option>
                                    <option value="Hybrid">Hybrid</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* OR/CR Details */}
                    <div className="bg-white rounded-3xl shadow-premium border border-slate-100 p-8">
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center uppercase tracking-tighter italic">
                            <span className="bg-yellow-400 text-black w-10 h-10 rounded-2xl flex items-center justify-center mr-4 text-sm font-black shadow-lg shadow-yellow-400/20">
                                03
                            </span>
                            OR/CR Details
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    LTO Registration Expiry Date
                                </label>
                                <input
                                    type="date"
                                    name="lto_expiry_date"
                                    title="LTO Registration Expiry Date"
                                    value={formData.lto_expiry_date || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    MV File Number
                                </label>
                                <input
                                    type="text"
                                    name="mv_file_number"
                                    title="MV File Number"
                                    value={formData.mv_file_number || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    placeholder="Optional"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Insurance Details - Show only for insurance services */}
                    {service.category === 'insurance' && (
                        <div className="bg-white rounded-3xl shadow-premium border border-slate-100 p-8">
                            <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center uppercase tracking-tighter italic">
                                <span className="bg-yellow-400 text-black w-10 h-10 rounded-2xl flex items-center justify-center mr-4 text-sm font-black shadow-lg shadow-yellow-400/20">
                                    04
                                </span>
                                Insurance Details
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Insurance Type
                                    </label>
                                    <select
                                        name="insurance_type"
                                        title="Insurance Type"
                                        value={formData.insurance_type || ''}
                                        onChange={handleInputChange}
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    >
                                        <option value="">Select...</option>
                                        <option value="ctpl">CTPL</option>
                                        <option value="comprehensive">Comprehensive</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Insurance Provider
                                    </label>
                                    <input
                                        type="text"
                                        name="insurance_provider"
                                        title="Insurance Provider"
                                        value={formData.insurance_provider || ''}
                                        onChange={handleInputChange}
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                        placeholder="e.g., CTPL Insurance Corp"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Coverage Amount (₱)
                                    </label>
                                    <input
                                        type="number"
                                        name="coverage_amount"
                                        title="Coverage Amount"
                                        value={formData.coverage_amount || ''}
                                        onChange={handleInputChange}
                                        step="0.01"
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                        placeholder="100000.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Policy Start Date
                                    </label>
                                    <input
                                        type="date"
                                        name="policy_start_date"
                                        title="Policy Start Date"
                                        value={formData.policy_start_date || ''}
                                        onChange={handleInputChange}
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Policy End Date
                                    </label>
                                    <input
                                        type="date"
                                        name="policy_end_date"
                                        value={formData.policy_end_date || ''}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* File Uploads */}
                    <div className="bg-white rounded-3xl shadow-premium border border-slate-100 p-8">
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center uppercase tracking-tighter italic">
                            <span className="bg-yellow-400 text-black w-10 h-10 rounded-2xl flex items-center justify-center mr-4 text-sm font-black shadow-lg shadow-yellow-400/20">
                                {service.category === 'insurance' ? '05' : '04'}
                            </span>
                            Upload Documents
                        </h2>
                        <div className="space-y-4">
                            <FileUploader
                                label="Valid ID (Government-issued)"
                                documentType="valid_id"
                                required
                                onUploadComplete={(url, name, size) => handleFileUpload('valid_id', url, name, size)}
                                onRemove={() => handleFileRemove('valid_id')}
                            />
                            <FileUploader
                                label="Previous OR/CR"
                                documentType="previous_orcr"
                                onUploadComplete={(url, name, size) => handleFileUpload('previous_orcr', url, name, size)}
                                onRemove={() => handleFileRemove('previous_orcr')}
                            />
                            <FileUploader
                                label="Deed of Sale (if applicable)"
                                documentType="deed_of_sale"
                                onUploadComplete={(url, name, size) => handleFileUpload('deed_of_sale', url, name, size)}
                                onRemove={() => handleFileRemove('deed_of_sale')}
                            />
                            <FileUploader
                                label="Authorization Letter (if processed by 3rd party)"
                                documentType="authorization_letter"
                                onUploadComplete={(url, name, size) => handleFileUpload('authorization_letter', url, name, size)}
                                onRemove={() => handleFileRemove('authorization_letter')}
                            />
                        </div>
                    </div>

                    {/* Payment Details */}
                    <div className="bg-white rounded-3xl shadow-premium border border-slate-100 p-8">
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center uppercase tracking-tighter italic">
                            <span className="bg-yellow-400 text-black w-10 h-10 rounded-2xl flex items-center justify-center mr-4 text-sm font-black shadow-lg shadow-yellow-400/20">
                                {service.category === 'insurance' ? '06' : '05'}
                            </span>
                            Payment Information
                        </h2>
                        <div className="bg-black rounded-3xl p-6 mb-8 shadow-xl shadow-black/5 relative overflow-hidden">
                            <div className="absolute inset-0 bg-yellow-400/5 mix-blend-overlay" />
                            <p className="relative z-10 text-sm text-slate-400 uppercase tracking-widest font-bold mb-1">
                                Total Amount Due
                            </p>
                            <p className="relative z-10 text-4xl font-black text-yellow-400 tracking-tighter">
                                ₱{service.price.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Payment Method
                                </label>
                                <select
                                    name="payment_method"
                                    title="Payment Method"
                                    value={formData.payment_method || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-yellow-400/10 focus:border-yellow-400 outline-none transition-all font-medium"
                                >
                                    <option value="">Select...</option>
                                    <option value="gcash">GCash</option>
                                    <option value="maya">Maya</option>
                                    <option value="bank_transfer">Bank Transfer</option>
                                    <option value="cash">Cash (Pay at Office)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Reference Number
                                </label>
                                <input
                                    type="text"
                                    name="payment_reference"
                                    value={formData.payment_reference || ''}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                                    placeholder="Payment reference (if applicable)"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <FileUploader
                                    label="Proof of Payment (Screenshot)"
                                    documentType="payment_proof"
                                    bucket="payment-proofs"
                                    acceptedTypes="image/*"
                                    onUploadComplete={(url, name, size) => handleFileUpload('payment_proof', url, name, size)}
                                    onRemove={() => handleFileRemove('payment_proof')}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Consent & Terms */}
                    <div className="bg-white rounded-3xl shadow-premium border border-slate-100 p-8">
                        <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center uppercase tracking-tighter italic">
                            <span className="bg-yellow-400 text-black w-10 h-10 rounded-2xl flex items-center justify-center mr-4 text-sm font-black shadow-lg shadow-yellow-400/20">
                                {service.category === 'insurance' ? '07' : '06'}
                            </span>
                            Consent & Agreement
                        </h2>

                        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 mb-8">
                            <div className="flex items-start">
                                <AlertCircle className="w-6 h-6 text-amber-600 mr-4 flex-shrink-0" />
                                <div className="text-sm text-amber-900">
                                    <p className="font-black uppercase tracking-widest text-[10px] mb-2">Important Disclaimer</p>
                                    <p className="font-medium">
                                        This service is not affiliated with the Land Transportation Office (LTO).
                                        We provide documentation and processing assistance only. We do not issue
                                        OR/CR or any official LTO documents.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="flex items-start">
                                <input
                                    type="checkbox"
                                    name="data_consent"
                                    checked={formData.data_consent || false}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 mr-3 w-4 h-4 text-yellow-600 border-gray-300 rounded focus:ring-yellow-400"
                                />
                                <span className="text-sm text-gray-700">
                                    I have read and agree to the{' '}
                                    <button
                                        type="button"
                                        onClick={() => window.open('/privacy-policy', '_blank')}
                                        className="text-yellow-600 hover:text-yellow-600 underline"
                                    >
                                        Privacy Policy
                                    </button>
                                    {' '}and{' '}
                                    <button
                                        type="button"
                                        onClick={() => window.open('/terms-conditions', '_blank')}
                                        className="text-yellow-600 hover:text-yellow-600 underline"
                                    >
                                        Terms & Conditions
                                    </button>
                                    . I consent to the collection and processing of my personal data for the purpose
                                    of this service application. <span className="text-red-500">*</span>
                                </span>
                            </label>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="py-8">
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-6 rounded-3xl text-lg"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-6 w-6 mr-3 text-black" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Processing Application...
                                </>
                            ) : (
                                'Submit Application'
                            )}
                        </button>
                        <p className="text-[10px] text-slate-400 text-center mt-4 font-bold uppercase tracking-widest">
                            Official Secure Submission Portal
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
