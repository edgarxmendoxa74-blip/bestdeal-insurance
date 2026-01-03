
import { useNavigate } from 'react-router-dom';

export default function TermsConditions() {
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
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Terms and Conditions</h1>
                    <p className="text-sm text-gray-500 mb-8">Last Updated: December 23, 2024</p>

                    <div className="prose prose-blue max-w-none space-y-6">
                        <section className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <h2 className="text-xl font-bold text-red-900 mb-2">⚠️ Important Disclaimer</h2>
                            <p className="text-red-800 leading-relaxed">
                                <strong>THIS SERVICE IS NOT AFFILIATED WITH THE LAND TRANSPORTATION OFFICE (LTO).</strong>
                                We are a private assistance service that provides documentation and processing support.
                                We do not issue OR/CR or any official LTO documents. All official documents are issued
                                solely by the LTO.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">1. Acceptance of Terms</h2>
                            <p className="text-gray-700 leading-relaxed">
                                By accessing and using this OR/CR assistance service, you accept and agree to be bound
                                by these Terms and Conditions. If you do not agree to these terms, please do not use
                                our services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">2. Service Description</h2>
                            <p className="text-gray-700 mb-2">
                                We provide the following assistance services:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>LTO registration renewal assistance</li>
                                <li>OR/CR processing assistance</li>
                                <li>CTPL and comprehensive insurance facilitation</li>
                                <li>Change of ownership documentation assistance</li>
                                <li>Lost OR/CR replacement assistance</li>
                                <li>Document preparation and submission to appropriate government agencies</li>
                            </ul>
                            <p className="text-gray-700 mt-3">
                                <strong>We act as intermediaries and facilitators only.</strong> We do not have the
                                authority to issue official government documents.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">3. User Responsibilities</h2>
                            <p className="text-gray-700 mb-2">As a user of our service, you agree to:</p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Provide accurate, complete, and truthful information</li>
                                <li>Submit authentic and unaltered documents</li>
                                <li>Comply with all applicable laws and LTO regulations</li>
                                <li>Make timely payments for services rendered</li>
                                <li>Respond to requests for additional information or documentation</li>
                                <li>Not use our services for any illegal or fraudulent purposes</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">4. Processing Timeline</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Processing times provided are estimates based on normal circumstances and are subject
                                to change depending on:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
                                <li>LTO processing times and schedules</li>
                                <li>Completeness and accuracy of submitted documents</li>
                                <li>Government holidays and unforeseen circumstances</li>
                                <li>Additional requirements that may arise during processing</li>
                            </ul>
                            <p className="text-gray-700 mt-3">
                                We will make reasonable efforts to process your application within the stated timeline,
                                but we cannot guarantee specific completion dates as final processing is done by
                                government agencies.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">5. Fees and Payment</h2>
                            <p className="text-gray-700 mb-2">Service fees include:</p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Professional service fees for documentation and processing assistance</li>
                                <li>Government fees (LTO fees, taxes, registration fees)</li>
                                <li>Third-party fees (insurance premiums, if applicable)</li>
                            </ul>
                            <p className="text-gray-700 mt-3">
                                <strong>Payment Terms:</strong>
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
                                <li>Payment is required upon application or as agreed</li>
                                <li>Accepted payment methods: GCash, Maya, Bank Transfer, Cash</li>
                                <li>Official receipt will be provided upon payment</li>
                                <li>All fees are in Philippine Pesos (₱)</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">6. Refund Policy</h2>
                            <p className="text-gray-700 leading-relaxed">
                                <strong>Service fees are generally non-refundable</strong> once processing has begun.
                                However, refunds may be considered in the following cases:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
                                <li>Application was not processed due to our error or negligence</li>
                                <li>Duplicate payment was made</li>
                                <li>Service was cancelled before processing started</li>
                            </ul>
                            <p className="text-gray-700 mt-3">
                                Government fees and taxes paid to LTO or other agencies are non-refundable as these
                                are remitted to government entities.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">7. Cancellation Policy</h2>
                            <p className="text-gray-700 leading-relaxed">
                                You may cancel your application before we begin processing by contacting us. Once
                                processing has started, cancellations may not be possible, and fees may not be refundable.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">8. Limitation of Liability</h2>
                            <p className="text-gray-700 mb-2">
                                To the fullest extent permitted by law:
                            </p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>We are not responsible for delays or denials caused by government agencies</li>
                                <li>We are not liable for LTO decisions or policy changes</li>
                                <li>We are not responsible for inaccurate information provided by users</li>
                                <li>Our liability is limited to the amount of service fees paid</li>
                                <li>We are not liable for indirect, incidental, or consequential damages</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">9. Data Privacy</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Your personal information is handled in accordance with our Privacy Policy and the
                                Data Privacy Act of 2012. By using our services, you consent to the collection and
                                processing of your personal data as described in our Privacy Policy.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">10. Intellectual Property</h2>
                            <p className="text-gray-700 leading-relaxed">
                                All content on this website, including text, graphics, logos, and software, is our
                                property and protected by intellectual property laws. You may not reproduce, distribute,
                                or use any content without our written permission.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">11. Modifications to Services and Terms</h2>
                            <p className="text-gray-700 leading-relaxed">
                                We reserve the right to modify, suspend, or discontinue any aspect of our services
                                at any time. We may also update these Terms and Conditions. Continued use of our
                                services after changes constitutes acceptance of the modified terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">12. Prohibited Activities</h2>
                            <p className="text-gray-700 mb-2">You are prohibited from:</p>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>Submitting false or fraudulent information</li>
                                <li>Using our services for illegal purposes</li>
                                <li>Attempting to hack or compromise our systems</li>
                                <li>Impersonating others or misrepresenting your identity</li>
                                <li>Violating any applicable laws or regulations</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">13. Governing Law</h2>
                            <p className="text-gray-700 leading-relaxed">
                                These Terms and Conditions are governed by the laws of the Republic of the Philippines.
                                Any disputes shall be subject to the exclusive jurisdiction of the courts of the Philippines.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">14. Contact Information</h2>
                            <p className="text-gray-700 mb-2">
                                For questions about these Terms and Conditions, please contact us:
                            </p>
                            <div className="bg-gray-50 rounded-lg p-4 mt-3">
                                <p className="text-gray-700"><strong>Email:</strong> support@orcr-services.ph</p>
                                <p className="text-gray-700"><strong>Phone:</strong> +63 917 123 4567</p>
                                <p className="text-gray-700"><strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-3">15. Severability</h2>
                            <p className="text-gray-700 leading-relaxed">
                                If any provision of these Terms and Conditions is found to be invalid or unenforceable,
                                the remaining provisions shall continue in full force and effect.
                            </p>
                        </section>

                        <section className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Acknowledgment</h3>
                            <p className="text-sm text-gray-700">
                                BY USING THIS SERVICE, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE
                                TO BE BOUND BY THESE TERMS AND CONDITIONS. YOU ALSO ACKNOWLEDGE THAT THIS SERVICE
                                IS NOT AFFILIATED WITH LTO AND THAT ALL OFFICIAL DOCUMENTS ARE ISSUED SOLELY BY
                                THE APPROPRIATE GOVERNMENT AGENCIES.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
