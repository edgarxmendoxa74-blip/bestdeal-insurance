
import { useNavigate } from 'react-router-dom';

export default function PrivacyPolicy() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="max-w-4xl mx-auto px-4 py-8">
                <button
                    onClick={() => navigate('/')}
                    className="text-blue-600 hover:text-blue-800 text-sm mb-6"
                >
                    ← Back to Home
                </button>

                <div className="bg-white rounded-lg shadow-sm p-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
                    <p className="text-sm text-gray-500 mb-8">Last Updated: December 23, 2024</p>

                    <div className="prose prose-blue max-w-none space-y-6">
                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">1. Introduction</h2>
                            <p className="text-gray-700 leading-relaxed">
                                This Privacy Policy explains how we collect, use, disclose, and safeguard your personal
                                information when you use our OR/CR assistance service. We are committed to protecting
                                your privacy and ensuring the security of your personal data in compliance with the
                                Data Privacy Act of 2012 (Republic Act No. 10173) of the Philippines.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">2. Information We Collect</h2>
                            <p className="text-gray-700 mb-2">We collect the following types of information:</p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li><strong>Personal Information:</strong> Full name, email address, mobile number, complete address</li>
                                <li><strong>Vehicle Information:</strong> Plate number, vehicle type, make/model, year, chassis number, engine number, color, fuel type</li>
                                <li><strong>OR/CR Details:</strong> Previous OR/CR documents, LTO expiry date, MV file number</li>
                                <li><strong>Insurance Information:</strong> Insurance type, provider, coverage amount, policy period (if applicable)</li>
                                <li><strong>Documents:</strong> Valid ID, previous OR/CR, deed of sale, authorization letters, payment proof</li>
                                <li><strong>Payment Information:</strong> Payment method, reference numbers, proof of payment</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">3. How We Use Your Information</h2>
                            <p className="text-gray-700 mb-2">Your information is used for the following purposes:</p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Processing your service applications for OR/CR, LTO registration, and insurance</li>
                                <li>Communicating with you regarding your application status and updates</li>
                                <li>Verifying your identity and vehicle ownership</li>
                                <li>Processing payments and maintaining financial records</li>
                                <li>Complying with legal obligations and regulatory requirements</li>
                                <li>Improving our services and customer experience</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">4. Data Storage and Security</h2>
                            <p className="text-gray-700 leading-relaxed">
                                We implement appropriate technical and organizational security measures to protect your
                                personal data against unauthorized access, alteration, disclosure, or destruction. Your
                                data is stored securely on encrypted servers. We use industry-standard SSL/HTTPS encryption
                                for all data transmission.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">5. Data Sharing and Disclosure</h2>
                            <p className="text-gray-700 mb-2">
                                We do not sell, trade, or rent your personal information to third parties. We may share
                                your information only in the following circumstances:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>With government agencies (LTO, insurance providers) as necessary for processing your application</li>
                                <li>With our authorized service providers who assist us in operating our business</li>
                                <li>When required by law or to comply with legal processes</li>
                                <li>To protect our rights, property, or safety, or that of our users</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">6. Data Retention</h2>
                            <p className="text-gray-700 leading-relaxed">
                                We retain your personal information for as long as necessary to fulfill the purposes
                                outlined in this Privacy Policy, unless a longer retention period is required or permitted
                                by law. After your application is completed, we may retain certain information for record-keeping
                                and compliance purposes.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">7. Your Rights</h2>
                            <p className="text-gray-700 mb-2">Under the Data Privacy Act of 2012, you have the following rights:</p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li><strong>Right to Access:</strong> You can request a copy of your personal data we hold</li>
                                <li><strong>Right to Correction:</strong> You can request correction of inaccurate or incomplete data</li>
                                <li><strong>Right to Erasure:</strong> You can request deletion of your data under certain circumstances</li>
                                <li><strong>Right to Object:</strong> You can object to the processing of your personal data</li>
                                <li><strong>Right to Data Portability:</strong> You can request transfer of your data to another service</li>
                                <li><strong>Right to Withdraw Consent:</strong> You can withdraw your consent at any time</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">8. Cookies and Tracking</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Our website may use cookies and similar tracking technologies to enhance user experience.
                                You can control cookie settings through your browser preferences.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">9. Children's Privacy</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Our services are not directed to individuals under the age of 18. We do not knowingly
                                collect personal information from children. If you believe we have collected information
                                from a child, please contact us immediately.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">10. Changes to This Policy</h2>
                            <p className="text-gray-700 leading-relaxed">
                                We may update this Privacy Policy from time to time. We will notify you of any changes
                                by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                                Your continued use of our services after changes constitutes acceptance of the updated policy.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">11. Contact Us</h2>
                            <p className="text-gray-700 mb-2">
                                If you have any questions about this Privacy Policy or wish to exercise your data
                                protection rights, please contact us:
                            </p>
                            <div className="bg-gray-50 rounded-lg p-4 mt-3">
                                <p className="text-gray-700"><strong>Email:</strong> privacy@orcr-services.ph</p>
                                <p className="text-gray-700"><strong>Phone:</strong> +63 917 123 4567</p>
                                <p className="text-gray-700"><strong>Address:</strong> [Your Business Address]</p>
                            </div>
                        </section>

                        <section className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Important Notice</h3>
                            <p className="text-sm text-gray-700">
                                This service is not affiliated with the Land Transportation Office (LTO).
                                We are a private assistance service that helps with documentation and processing.
                                We do not issue OR/CR or any official LTO documents.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
