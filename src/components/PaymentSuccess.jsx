import React, { useEffect, useState } from 'react';
import { CheckCircle, Package, Truck, Mail, ArrowRight, Home, ShoppingBag, Download, Share2 } from 'lucide-react';

// Demo component showing the modern design
const PaymentSuccess = () => {
    const [isClearing, setIsClearing] = useState(true);
    const referenceNo = "TXN123456789";

    useEffect(() => {
        // Simulate cart clearing process
        setTimeout(() => setIsClearing(false), 1500);
    }, []);

    const handleShareOrder = () => {
        if (navigator.share) {
            navigator.share({
                title: 'Order Successful!',
                text: `My order has been successfully placed! Reference: ${referenceNo}`,
                url: window.location.href
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(`Order successful! Reference: ${referenceNo} - ${window.location.href}`);
            alert('Order details copied to clipboard!');
        }
    };

    if (isClearing) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Processing your order...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12">
            <div className="max-w-4xl mx-auto px-4">
                {/* Success Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-bounce">
                        <CheckCircle className="w-12 h-12 text-green-600" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Payment Successful! 🎉
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Thank you for your purchase with Dhaga E awadh! Your order has been confirmed and will be processed shortly.
                    </p>
                </div>

                {/* Order Details Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-semibold text-gray-900">Order Confirmation</h2>
                        <button
                            onClick={handleShareOrder}
                            className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                            <Share2 className="w-4 h-4 mr-2" />
                            Share
                        </button>
                    </div>

                    <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-6 text-white mb-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-green-100 mb-1">Reference Number</p>
                                <p className="text-2xl font-bold">{referenceNo}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-green-100 mb-1">Status</p>
                                <div className="flex items-center">
                                    <CheckCircle className="w-5 h-5 mr-2" />
                                    <span className="font-semibold">Confirmed</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* What's Next Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="text-center p-6 bg-blue-50 rounded-xl">
                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Order Confirmation</h3>
                            <p className="text-sm text-gray-600">
                                You'll receive an email confirmation with your order details shortly.
                            </p>
                        </div>

                        <div className="text-center p-6 bg-purple-50 rounded-xl">
                            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Package className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Order Processing</h3>
                            <p className="text-sm text-gray-600">
                                We'll start preparing your order and notify you when it's ready to ship.
                            </p>
                        </div>

                        <div className="text-center p-6 bg-green-50 rounded-xl">
                            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Truck className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Fast Delivery</h3>
                            <p className="text-sm text-gray-600">
                                Your order will be delivered within 3-5 business days to your address.
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                            <Download className="w-5 h-5 mr-2" />
                            Download Receipt
                        </button>

                        <button
                            onClick={() => window.location.href = '/products'}
                            className="flex items-center justify-center px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                        >
                            <ShoppingBag className="w-5 h-5 mr-2" />
                            Continue Shopping
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </button>
                    </div>
                </div>

                {/* Additional Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Customer Support */}
                    <div className="bg-white rounded-2xl shadow-sm p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
                        <div className="space-y-3">
                            <div className="flex items-center text-gray-600">
                                <Mail className="w-4 h-4 mr-3 text-blue-600" />
                                <span className="text-sm">support@yourstore.com</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                                <Package className="w-4 h-4 mr-3 text-green-600" />
                                <span className="text-sm">Track your order anytime</span>
                            </div>
                        </div>
                        <button className="mt-4 w-full py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium">
                            Contact Support
                        </button>
                    </div>

                    {/* Return to Home */}
                    <div className="bg-white rounded-2xl shadow-sm p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Explore More</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Discover more amazing products and deals in our store.
                        </p>
                        <button
                            onClick={() => window.location.href = '/'}
                            className="flex items-center justify-center w-full py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                        >
                            <Home className="w-4 h-4 mr-2" />
                            Back to Home
                        </button>
                    </div>
                </div>

                {/* Thank You Message */}
                <div className="text-center mt-12 p-8 bg-white rounded-2xl shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Thank You for Your Trust! 💙</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We're excited to fulfill your order and deliver an amazing shopping experience.
                        Your support means everything to us!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;