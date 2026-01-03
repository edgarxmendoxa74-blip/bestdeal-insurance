
import { useNavigate } from 'react-router-dom';
import { useServices } from '../hooks/useServices';
import { FileText, Clock, CheckCircle, Car, Bike, Truck } from 'lucide-react';

export default function ServicesPage() {
    const navigate = useNavigate();
    const { services, loading, error } = useServices();

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'registration':
                return <FileText className="w-8 h-8 text-yellow-600" />;
            case 'orcr':
                return <FileText className="w-8 h-8 text-amber-600" />;
            case 'insurance':
                return <CheckCircle className="w-8 h-8 text-yellow-700" />;
            default:
                return <FileText className="w-8 h-8 text-slate-600" />;
        }
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'registration':
                return 'bg-yellow-50 text-yellow-700 border-yellow-100';
            case 'orcr':
                return 'bg-amber-50 text-amber-700 border-amber-100';
            case 'insurance':
                return 'bg-yellow-100/50 text-yellow-800 border-yellow-200';
            default:
                return 'bg-slate-50 text-slate-700 border-slate-100';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="sticky top-0 z-50 glass">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                            <h1 className="text-3xl brand-logo text-slate-900 leading-none flex items-baseline">
                                bestdeal
                                <span className="text-lg font-bold uppercase tracking-[0.2em] bg-yellow-400 text-black px-3 py-1 ml-2 rounded-sm shadow-yellow-400/20 shadow-lg font-sans">
                                    insurance
                                </span>
                            </h1>
                            <p className="mt-1 text-[10px] text-slate-500 font-bold uppercase tracking-[0.25em]">
                                Premium OR/CR, LTO & Insurance Services
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="bg-hero-yellow text-slate-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-5xl sm:text-7xl font-black mb-8 uppercase tracking-tighter leading-tight">
                        The <span className="text-black">Best Deal</span> for<br />
                        Your Vehicle Needs
                    </h2>
                    <p className="text-lg sm:text-xl mb-12 text-slate-800 font-bold max-w-2xl mx-auto uppercase tracking-widest leading-relaxed">
                        Professional OR/CR, LTO & Insurance Excellence. Fast, Reliable, and Hassle-Free.
                    </p>



                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="group p-6 rounded-3xl bg-white/40 backdrop-blur-md border border-white/40 hover:bg-white/60 transition-all duration-300 shadow-lg">
                            <Car className="w-10 h-10 mx-auto mb-4 text-black group-hover:scale-110 transition-transform" />
                            <h3 className="text-sm font-black uppercase tracking-widest">Cars</h3>
                        </div>
                        <div className="group p-6 rounded-3xl bg-white/40 backdrop-blur-md border border-white/40 hover:bg-white/60 transition-all duration-300 shadow-lg">
                            <Bike className="w-10 h-10 mx-auto mb-4 text-black group-hover:scale-110 transition-transform" />
                            <h3 className="text-sm font-black uppercase tracking-widest">Motorcycles</h3>
                        </div>
                        <div className="group p-6 rounded-3xl bg-white/40 backdrop-blur-md border border-white/40 hover:bg-white/60 transition-all duration-300 shadow-lg" >
                            <Truck className="w-10 h-10 mx-auto mb-4 text-black group-hover:scale-110 transition-transform" />
                            <h3 className="text-sm font-black uppercase tracking-widest">Trucks</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Our Services</h3>

                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
                        <p className="mt-4 text-gray-600">Loading services...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                        <p>Error loading services: {error}</p>
                    </div>
                )}

                {!loading && !error && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className={`group bg-white rounded-3xl p-8 shadow-premium shadow-premium-hover border border-slate-100 flex flex-col`}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <div className={`inline-flex p-3 rounded-2xl ${getCategoryColor(service.category)} mb-4`}>
                                            {getCategoryIcon(service.category)}
                                        </div>
                                        <h4 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tighter">
                                            {service.name}
                                        </h4>
                                    </div>
                                </div>

                                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                                    {service.description}
                                </p>

                                <div className="space-y-4 mb-6 pt-4 border-t border-slate-50">
                                    <div className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-widest">
                                        <Clock className="w-4 h-4 mr-2 text-yellow-500" />
                                        <span>{service.processing_time}</span>
                                    </div>
                                    <div className="text-4xl font-black text-slate-900 tracking-tighter">
                                        ₱{service.price.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="text-xs font-semibold text-gray-700 mb-2">Requirements:</p>
                                    <ul className="text-xs text-gray-600 space-y-1">
                                        {service.requirements.slice(0, 3).map((req, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <span className="mr-2">•</span>
                                                <span>{req}</span>
                                            </li>
                                        ))}
                                        {service.requirements.length > 3 && (
                                            <li className="text-gray-500">+ more...</li>
                                        )}
                                    </ul>
                                </div>

                                <button
                                    onClick={() => navigate(`/apply/${service.id}`)}
                                    className="btn-primary w-full text-sm py-4 rounded-xl"
                                >
                                    Apply for Service
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* How It Works Section */}
            <section className="bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">How It Works</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-black">1</span>
                            </div>
                            <h4 className="text-lg font-semibold mb-2">Choose Service</h4>
                            <p className="text-gray-600 text-sm">Select the service you need and fill out the application form</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-black">2</span>
                            </div>
                            <h4 className="text-lg font-semibold mb-2">Submit Requirements</h4>
                            <p className="text-gray-600 text-sm">Upload necessary documents and complete payment</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-black">3</span>
                            </div>
                            <h4 className="text-lg font-semibold mb-2">Get Assisted</h4>
                            <p className="text-gray-600 text-sm">We process your application and keep you updated</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h5 className="font-semibold mb-3">BestDeal Insurance</h5>
                            <p className="text-sm text-gray-400">
                                Your trusted partner for fast and reliable OR/CR, LTO registration, and insurance services in Quezon City, Philippines.
                            </p>
                        </div>
                        <div>
                            <h5 className="font-semibold mb-3">Quick Links</h5>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><button onClick={() => navigate('/privacy-policy')} className="hover:text-white">Privacy Policy</button></li>
                                <li><button onClick={() => navigate('/terms-conditions')} className="hover:text-white">Terms & Conditions</button></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-semibold mb-3">Contact</h5>
                            <p className="text-sm text-gray-400">Quezon City, Philippines</p>
                            <p className="text-sm text-gray-400 mt-1">Facebook: @Bestdealinsuranceph</p>
                            <p className="text-sm text-gray-400 mt-2">
                                <strong>Reminder:</strong> Not affiliated with LTO
                            </p>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
                        <p>&copy; 2024 BestDeal Insurance. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
