import React from "react";

const TermsAndConditions = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-3xl mx-auto bg-white shadow rounded-xl p-6">
                <h1 className="text-3xl font-bold text-center mb-6">Terms & Conditions</h1>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">Welcome to Dhaga E Awadh!</h2>
                    <p className="text-gray-700">
                        Thank you for choosing Dhaga E Awadh for your premium clothing and lifestyle products. By accessing and using our website, you agree to comply with the following terms and conditions. Please read them carefully.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">1. Use of Our Website</h2>
                    <p className="text-gray-700">
                        Our website is meant for personal, non-commercial use. You agree not to misuse our website or attempt unauthorized access to any portion of the website or associated systems.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">2. Payment Policy</h2>
                    <p className="text-gray-700">
                        All payments are processed through Razorpay, a trusted payment gateway. Payments are prepaid and must be completed before order confirmation. We do not offer Cash on Delivery (COD) at this time.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">3. Shipping & Delivery</h2>
                    <p className="text-gray-700">
                        We deliver products across India through our logistics partners. Delivery timelines may vary depending on the location. Once shipped, you will receive tracking details via email or on the order confirmation page.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">4. Return & Exchange Policy</h2>
                    <p className="text-gray-700 mb-2">
                        We want you to be happy with your purchase. If you receive a defective or incorrect product, you can request a return or exchange within 7 days of delivery.
                    </p>
                    <ul className="list-disc list-inside text-gray-700">
                        <li>The product must be unused and in its original packaging.</li>
                        <li>Return requests must be submitted within 7 days of delivery.</li>
                        <li>We may require proof such as photographs of the product.</li>
                    </ul>
                    <p className="text-gray-700 mt-2">
                        Refunds, where applicable, will be processed within 7 working days after product return approval.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">5. Privacy Policy</h2>
                    <p className="text-gray-700">
                        We value your privacy. Your personal information such as name, address, and payment details are used only for order processing and customer support. We do not share your information with third parties except for payment and logistics services.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">6. Liability</h2>
                    <p className="text-gray-700">
                        Dhaga E Awadh is not responsible for delays caused by external logistics providers, incorrect address information, or unforeseen circumstances such as natural disasters.
                    </p>
                </section>

                <section className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">7. Contact Us</h2>
                    <p className="text-gray-700">
                        For any questions or concerns regarding orders, payments, returns, or other queries, please contact us at:
                    </p>
                    <p className="text-gray-700 mt-2">
                        📧 dhagaeawadh@gmail.com <br />
                        📞 +91 8840876455
                    </p>
                </section>

                <p className="text-center text-gray-500 text-sm mt-6">
                    © {new Date().getFullYear()} Dhaga E Awadh. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default TermsAndConditions;
