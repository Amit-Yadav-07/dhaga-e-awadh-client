import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useGlobalContext } from '../Context'
// import CartItemModal from './CheckoutForm';

const CartPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { cart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, loading } = useGlobalContext();

    console.log(cart);

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    // Calculate total amount
    const totalAmount = (cart || []).reduce((total, item) => total + (item.price * item.quantity), 0);

    // Function to get the first image URL from the images array
    const getProductImage = (item) => {
        // First, try to get from images array
        if (item.images && Array.isArray(item.images) && item.images.length > 0) {
            const firstImage = item.images[0];

            // If it's an object (like from your data structure), try common properties
            if (typeof firstImage === 'object' && firstImage !== null) {
                return firstImage.url || firstImage.src || firstImage.image || firstImage.href || '/placeholder-image.jpg';
            }

            // If it's a string, use it directly
            if (typeof firstImage === 'string' && firstImage.trim() !== '') {
                return firstImage;
            }
        }

        // Fallback to single image property
        if (item.image && typeof item.image === 'string' && item.image.trim() !== '') {
            return item.image;
        }

        // Final fallback
        return '/placeholder-image.jpg';
    };

    if (loading) {
        // console.log(loading);
        return <div>Loading your cart...</div>;
    }

    // Empty cart state
    if (!cart || cart.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">🛒</div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
                    <p className="text-gray-600 mb-8">Start shopping to add items to your cart!</p>
                    <Link
                        to="/products"
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-gradient-to-tr from-emerald-400/10 to-blue-600/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Breadcrumb */}
                <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
                    <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-gray-800 font-medium">Shopping Cart</span>
                </nav>

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">Shopping Cart</h1>
                    <p className="text-gray-600">{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <div key={item._id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                                <div className="flex flex-col sm:flex-row gap-6">
                                    {/* Enhanced Product Image */}
                                    <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 relative group">
                                        <img
                                            src={getProductImage(item)}
                                            alt={item.title || item.name}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                                            onError={(e) => {
                                                e.target.src = '/placeholder-image.jpg';
                                            }}
                                        />

                                        {/* Optional: Show if there are multiple images */}
                                        {item.images && Array.isArray(item.images) && item.images.length > 1 && (
                                            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                                +{item.images.length - 1}
                                            </div>
                                        )}

                                        {/* Hover overlay */}
                                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>

                                    {/* Product Details */}
                                    <div className="flex-1 space-y-3">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title || item.name}</h3>
                                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                                {item.color && (
                                                    <span>Color: <span className="font-medium text-gray-800">{item.color}</span></span>
                                                )}
                                                {item.fabric && (
                                                    <span>Fabric: <span className="font-medium text-gray-800">{item.fabric}</span></span>
                                                )}
                                                {item.category && (
                                                    <span>Category: <span className="font-medium text-gray-800">{item.category}</span></span>
                                                )}
                                                {item.size && Array.isArray(item.size) && (
                                                    <span>Size: <span className="font-medium text-gray-800">{item.size.join(', ').toUpperCase()}</span></span>
                                                )}
                                                {item.size && !Array.isArray(item.size) && (
                                                    <span>Size: <span className="font-medium text-gray-800">{item.size.toUpperCase()}</span></span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm text-gray-600">Quantity:</span>
                                                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                                    <button
                                                        onClick={() => { decreaseQuantity(item.productId) }}
                                                        className="px-3 py-2 hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-800"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                        </svg>
                                                    </button>
                                                    <span className="px-4 py-2 bg-gray-50 min-w-[3rem] text-center font-medium">{item.quantity}</span>
                                                    <button
                                                        onClick={() => increaseQuantity(item.productId)}
                                                        className="px-3 py-2 hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-800"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Price and Remove */}
                                            <div className="flex items-center justify-between sm:justify-end gap-4">
                                                <div className="text-right">
                                                    <p className="text-lg font-bold text-gray-800">₹ {(item.price * item.quantity).toLocaleString()}/-</p>
                                                    <p className="text-sm text-gray-500">₹ {item.price.toLocaleString()}/- each</p>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.productId)}
                                                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                                                    title="Remove item"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Clear Cart Button */}
                        <div className="pt-4">
                            <button
                                onClick={clearCart}
                                className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors flex items-center gap-2 hover:gap-3"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Clear All Items
                            </button>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 sticky top-8">
                            <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal ({totalItems} items)</span>
                                    <span>₹ {totalAmount.toLocaleString()}/-</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax</span>
                                    <span>₹ 0/-</span>
                                </div>
                                <div className="border-t border-gray-200 pt-4">
                                    <div className="flex justify-between text-lg font-bold text-gray-800">
                                        <span>Total</span>
                                        <span>₹ {totalAmount.toLocaleString()}/-</span>
                                    </div>
                                </div>
                            </div>

                            {/* Checkout Button */}
                            <Link
                                to='/create-order'
                                className="block text-center w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/50 mb-4"
                                onClick={() => { setIsModalOpen(true) }}
                            >
                                Proceed to Checkout
                            </Link>

                            {/* Continue Shopping */}
                            <Link
                                to="/products"
                                className="block w-full text-center border border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-xl transition-all duration-300"
                            >
                                Continue Shopping
                            </Link>

                            {/* Security Badge */}
                            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.40A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                <span>Secure Checkout</span>
                            </div>

                            {/* Trust indicators */}
                            <div className="mt-4 text-center">
                                <div className="flex justify-center items-center gap-4 text-xs text-gray-400">
                                    <span>SSL Secure</span>
                                    <span>•</span>
                                    <span>Money Back Guarantee</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;