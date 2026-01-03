import React, { useState, useEffect } from 'react';
import {
    Plus, Edit, Trash2, Save, X, ArrowLeft,
    TrendingUp, Package, Users, Lock,
    FolderOpen, CreditCard, Settings, Eye,
    CheckCircle, Clock, AlertCircle, FileText,
    Search, Filter, ChevronRight, Download
} from 'lucide-react';
import { useServices } from '../hooks/useServices';
import { useApplications } from '../hooks/useApplications';
import { supabase } from '../lib/supabase';
import type { Service, CustomerApplication } from '../types/services';

const AdminDashboard: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('bestdeal_admin_auth') === 'true';
    });
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    const { services, loading: servicesLoading, refetch: refetchServices } = useServices();
    const { applications, loading: appsLoading, fetchApplications, updateApplicationStatus } = useApplications();

    const [currentView, setCurrentView] = useState<'dashboard' | 'applications' | 'services' | 'edit-service' | 'view-application'>('dashboard');
    const [selectedApp, setSelectedApp] = useState<CustomerApplication | null>(null);
    const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            fetchApplications();
        }
    }, [isAuthenticated]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'ClickEats@Admin!2025') {
            setIsAuthenticated(true);
            localStorage.setItem('bestdeal_admin_auth', 'true');
            setLoginError('');
        } else {
            setLoginError('Invalid password');
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem('bestdeal_admin_auth');
        setPassword('');
        setCurrentView('dashboard');
    };

    const handleStatusUpdate = async (id: string, newStatus: CustomerApplication['status']) => {
        setIsProcessing(true);
        await updateApplicationStatus(id, newStatus);
        setIsProcessing(false);
    };

    const stats = {
        totalApplications: applications.length,
        pendingApplications: applications.filter(a => a.status === 'pending').length,
        completedApplications: applications.filter(a => a.status === 'completed').length,
        totalServices: services.length,
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <div className="bg-white rounded-none border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="mx-auto w-16 h-16 bg-yellow-400 border-4 border-black flex items-center justify-center mb-4">
                            <Lock className="h-8 w-8 text-black" />
                        </div>
                        <h1 className="text-3xl font-bold text-black uppercase tracking-tighter">Admin Access</h1>
                        <p className="text-gray-600 mt-2 font-semibold">BestDeal Insurance Management</p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="mb-6">
                            <label className="block text-sm font-bold text-black uppercase mb-2">Security Key</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border-4 border-black focus:ring-4 focus:ring-yellow-400 focus:outline-none font-bold"
                                placeholder="••••••••"
                                required
                            />
                            {loginError && (
                                <p className="text-red-600 font-bold text-sm mt-2 flex items-center">
                                    <AlertCircle className="w-4 h-4 mr-1" /> {loginError}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-yellow-400 text-black py-4 border-4 border-black font-black uppercase hover:bg-yellow-500 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                        >
                            Unlock Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // Helper component for badges
    const StatusBadge = ({ status }: { status: CustomerApplication['status'] }) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-400',
            processing: 'bg-blue-100 text-blue-800 border-blue-400',
            completed: 'bg-green-100 text-green-800 border-green-400',
            cancelled: 'bg-red-100 text-red-800 border-red-400'
        };
        return (
            <span className={`px-3 py-1 border-2 font-bold text-xs uppercase ${colors[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-black text-white flex flex-col hidden md:flex">
                <div className="p-6 border-b border-gray-800">
                    <h2 className="text-xl font-black uppercase text-yellow-400">BestDeal</h2>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Insurance Admin</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => setCurrentView('dashboard')}
                        className={`w-full flex items-center space-x-3 p-3 font-bold uppercase text-sm transition-colors ${currentView === 'dashboard' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-900 text-gray-400'}`}
                    >
                        <TrendingUp size={20} />
                        <span>Overview</span>
                    </button>
                    <button
                        onClick={() => setCurrentView('applications')}
                        className={`w-full flex items-center space-x-3 p-3 font-bold uppercase text-sm transition-colors ${currentView === 'applications' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-900 text-gray-400'}`}
                    >
                        <FileText size={20} />
                        <span>Applications</span>
                    </button>
                    <button
                        onClick={() => setCurrentView('services')}
                        className={`w-full flex items-center space-x-3 p-3 font-bold uppercase text-sm transition-colors ${currentView === 'services' ? 'bg-yellow-400 text-black' : 'hover:bg-gray-900 text-gray-400'}`}
                    >
                        <Package size={20} />
                        <span>Services</span>
                    </button>
                </nav>
                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 p-3 font-bold uppercase text-sm text-gray-400 hover:text-red-400 transition-colors"
                    >
                        <X size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Top Header */}
                <header className="bg-white border-b-4 border-black h-16 flex items-center justify-between px-8 shrink-0">
                    <h2 className="text-2xl font-black uppercase tracking-tight">
                        {currentView.replace('-', ' ')}
                    </h2>
                    <div className="flex items-center space-x-4">
                        <a href="/" className="text-sm font-bold uppercase hover:text-yellow-600">View Site</a>
                        <div className="w-10 h-10 bg-black text-yellow-400 flex items-center justify-center font-black">AD</div>
                    </div>
                </header>

                {/* View Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    {currentView === 'dashboard' && (
                        <div className="space-y-8">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                {[
                                    { label: 'Total Apps', val: stats.totalApplications, icon: FileText, color: 'bg-white' },
                                    { label: 'Pending', val: stats.pendingApplications, icon: Clock, color: 'bg-yellow-400' },
                                    { label: 'Completed', val: stats.completedApplications, icon: CheckCircle, color: 'bg-green-400' },
                                    { label: 'Active Services', val: stats.totalServices, icon: Package, color: 'bg-white' },
                                ].map((stat, i) => (
                                    <div key={i} className={`${stat.color} border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-sm font-black uppercase text-gray-600">{stat.label}</p>
                                                <p className="text-3xl font-black">{stat.val}</p>
                                            </div>
                                            <stat.icon className="w-8 h-8 text-black" />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Applications Preview */}
                            <div className="bg-white border-4 border-black p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-black uppercase">Recent Applications</h3>
                                    <button onClick={() => setCurrentView('applications')} className="text-sm font-bold uppercase underline">See all</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b-4 border-black">
                                                <th className="py-2 font-black uppercase text-xs">Customer</th>
                                                <th className="py-2 font-black uppercase text-xs">Service</th>
                                                <th className="py-2 font-black uppercase text-xs">Date</th>
                                                <th className="py-2 font-black uppercase text-xs">Status</th>
                                                <th className="py-2 font-black uppercase text-xs">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {applications.slice(0, 5).map(app => (
                                                <tr key={app.id}>
                                                    <td className="py-4">
                                                        <p className="font-bold text-sm">{app.full_name}</p>
                                                        <p className="text-xs text-gray-500">{app.email}</p>
                                                    </td>
                                                    <td className="py-4">
                                                        <p className="text-xs font-bold uppercase">{app.service_id}</p>
                                                    </td>
                                                    <td className="py-4 text-xs font-semibold">
                                                        {new Date(app.created_at).toLocaleDateString()}
                                                    </td>
                                                    <td className="py-4">
                                                        <StatusBadge status={app.status} />
                                                    </td>
                                                    <td className="py-4">
                                                        <button
                                                            onClick={() => { setSelectedApp(app); setCurrentView('view-application'); }}
                                                            className="p-2 border-2 border-black hover:bg-yellow-400"
                                                        >
                                                            <Eye size={16} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentView === 'applications' && (
                        <div className="bg-white border-4 border-black">
                            <div className="p-6 border-b-4 border-black flex justify-between items-center">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search customers..."
                                        className="pl-10 pr-4 py-2 border-2 border-black focus:outline-none focus:ring-2 focus:ring-yellow-400 font-bold"
                                    />
                                </div>
                                <div className="flex space-x-2">
                                    <button className="flex items-center space-x-2 border-2 border-black px-4 py-2 font-bold uppercase text-xs hover:bg-gray-100">
                                        <Filter size={14} /> <span>Filter</span>
                                    </button>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-100">
                                        <tr className="border-b-4 border-black">
                                            <th className="px-6 py-4 font-black uppercase text-xs">Date</th>
                                            <th className="px-6 py-4 font-black uppercase text-xs">Customer info</th>
                                            <th className="px-6 py-4 font-black uppercase text-xs">Vehicle</th>
                                            <th className="px-6 py-4 font-black uppercase text-xs">Status</th>
                                            <th className="px-6 py-4 font-black uppercase text-xs">Payment</th>
                                            <th className="px-6 py-4 font-black uppercase text-xs">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y-2 divide-black">
                                        {applications.map(app => (
                                            <tr key={app.id} className="hover:bg-yellow-50">
                                                <td className="px-6 py-4 text-xs font-bold">
                                                    {new Date(app.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <p className="font-bold">{app.full_name}</p>
                                                    <p className="text-xs text-gray-500">{app.mobile_number}</p>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <p className="text-xs font-bold uppercase">{app.plate_number}</p>
                                                    <p className="text-[10px] uppercase text-gray-500">{app.vehicle_make} {app.vehicle_model}</p>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <StatusBadge status={app.status} />
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`text-xs font-black uppercase ${app.payment_status === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                                                        {app.payment_status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button
                                                        onClick={() => { setSelectedApp(app); setCurrentView('view-application'); }}
                                                        className="flex items-center space-x-1 font-black text-xs uppercase hover:underline"
                                                    >
                                                        <span>Manage</span> <ChevronRight size={14} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {currentView === 'view-application' && selectedApp && (
                        <div className="space-y-6 max-w-5xl mx-auto">
                            <button
                                onClick={() => setCurrentView('applications')}
                                className="flex items-center space-x-2 font-bold uppercase text-sm hover:underline"
                            >
                                <ArrowLeft size={18} /> <span>Back to list</span>
                            </button>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* Main Info */}
                                <div className="lg:col-span-2 space-y-6">
                                    {/* Status Card */}
                                    <div className="bg-white border-4 border-black p-6 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs font-black uppercase text-gray-500 mb-1">Current Status</p>
                                            <StatusBadge status={selectedApp.status} />
                                        </div>
                                        <div className="flex space-x-2">
                                            {['pending', 'processing', 'completed', 'cancelled'].map(s => (
                                                <button
                                                    key={s}
                                                    disabled={selectedApp.status === s}
                                                    onClick={() => handleStatusUpdate(selectedApp.id, s as any)}
                                                    className={`px-3 py-1 border-2 border-black font-bold text-[10px] uppercase transition-colors ${selectedApp.status === s ? 'bg-black text-white' : 'hover:bg-yellow-400'}`}
                                                >
                                                    Set {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Customer & Vehicle Details */}
                                    <div className="bg-white border-4 border-black overflow-hidden">
                                        <div className="p-4 bg-black text-white font-black uppercase text-sm">Application Details</div>
                                        <div className="p-6 grid grid-cols-2 gap-8">
                                            <div>
                                                <h4 className="font-black text-xs uppercase text-gray-400 mb-4 border-b-2 border-gray-100">Customer Info</h4>
                                                <div className="space-y-3">
                                                    <DetailRow label="Name" value={selectedApp.full_name} />
                                                    <DetailRow label="Email" value={selectedApp.email} />
                                                    <DetailRow label="Mobile" value={selectedApp.mobile_number} />
                                                    <DetailRow label="Address" value={selectedApp.complete_address} />
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="font-black text-xs uppercase text-gray-400 mb-4 border-b-2 border-gray-100">Vehicle Info</h4>
                                                <div className="space-y-3">
                                                    <DetailRow label="Plate #" value={selectedApp.plate_number} />
                                                    <DetailRow label="Make/Model" value={`${selectedApp.vehicle_make} ${selectedApp.vehicle_model}`} />
                                                    <DetailRow label="Year" value={selectedApp.vehicle_year?.toString() || 'N/A'} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Documents Column */}
                                <div className="space-y-6">
                                    <div className="bg-white border-4 border-black p-6">
                                        <h3 className="text-lg font-black uppercase mb-4 flex items-center">
                                            <FileText className="mr-2" /> Documents
                                        </h3>
                                        <div className="space-y-3">
                                            {/* This is a placeholder as uploaded_documents needs to be fetched separately if not joined */}
                                            <p className="text-xs font-bold text-gray-500 uppercase">Uploaded Files:</p>
                                            <div className="p-3 border-2 border-gray-100 flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-8 h-8 bg-black flex items-center justify-center text-yellow-400 text-xs font-black">IMG</div>
                                                    <span className="text-xs font-bold">Proof of Payment</span>
                                                </div>
                                                <button className="text-black hover:text-yellow-600"><Download size={14} /></button>
                                            </div>
                                            <p className="text-[10px] text-gray-400 italic mt-4">Note: Document fetching integration is in progress.</p>
                                        </div>
                                    </div>

                                    <div className="bg-yellow-400 border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                        <h3 className="text-lg font-black uppercase mb-2">Internal Note</h3>
                                        <textarea
                                            placeholder="Add a private note regarding this application..."
                                            className="w-full bg-white border-2 border-black p-3 text-xs font-bold focus:outline-none"
                                            rows={4}
                                        />
                                        <button className="mt-2 w-full bg-black text-white py-2 font-bold uppercase text-xs">Save Note</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentView === 'services' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-black uppercase">Active Services</h3>
                                <button className="bg-black text-white px-6 py-2 border-4 border-white font-black uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center space-x-2">
                                    <Plus size={18} /> <span>Add New Service</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {services.map(service => (
                                    <div key={service.id} className="bg-white border-4 border-black p-6 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-gray-100 border-2 border-black">
                                                <Package className="w-6 h-6" />
                                            </div>
                                            <div className="flex space-x-1">
                                                <button className="p-2 border-2 border-black hover:bg-yellow-400 transition-colors"><Edit size={14} /></button>
                                                <button className="p-2 border-2 border-black hover:bg-red-400 transition-colors"><Trash2 size={14} /></button>
                                            </div>
                                        </div>
                                        <h4 className="text-lg font-black uppercase mb-1">{service.name}</h4>
                                        <p className="text-xs font-bold text-gray-500 uppercase mb-4">{service.category}</p>
                                        <p className="text-sm text-gray-600 mb-6 line-clamp-2">{service.description}</p>
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <p className="text-[10px] font-black uppercase text-gray-400">Processing</p>
                                                <p className="font-bold text-sm">{service.processing_time}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[10px] font-black uppercase text-gray-400">Fixed Fee</p>
                                                <p className="text-xl font-black">₱{service.price.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

// Helper row for details
const DetailRow = ({ label, value }: { label: string, value: string }) => (
    <div className="flex flex-col">
        <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-1">{label}</span>
        <span className="text-sm font-bold border-l-4 border-yellow-400 pl-2">{value || 'N/A'}</span>
    </div>
);

export default AdminDashboard;
