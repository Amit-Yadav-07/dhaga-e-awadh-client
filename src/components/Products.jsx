import React, { useState } from 'react'
import Heading from './Heading'
import { Link, useLoaderData } from 'react-router-dom';
import { customFetch } from '../utils/CustomFetch';

export const ProductLoader = async () => {
    try {
        const res = await customFetch.get('/allProducts')
        return res?.data
    } catch (error) {
        console.log(error);
        return [];
    }
}

// Simple Image Display Component (First Image Only)
const ProductImage = ({ images, productTitle }) => {
    // Get the first image URL, handling both array of objects and array of strings
    const getFirstImageUrl = () => {
        if (!images || !Array.isArray(images) || images.length === 0) {
            return '/placeholder-image.jpg';
        }

        const firstImage = images[0];

        // If it's an object (like from your data structure), try common properties
        if (typeof firstImage === 'object' && firstImage !== null) {
            return firstImage.url || firstImage.src || firstImage.image || '/placeholder-image.jpg';
        }

        // If it's a string, use it directly
        if (typeof firstImage === 'string' && firstImage.trim() !== '') {
            return firstImage;
        }

        return '/placeholder-image.jpg';
    };

    return (
        <div className="relative group/image">
            <div className="relative h-64 overflow-hidden rounded-2xl bg-gray-100">
                <img
                    src={getFirstImageUrl()}
                    alt={`${productTitle} - Main Image`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    onError={(e) => {
                        e.target.src = '/placeholder-image.jpg';
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Optional: Show image count if there are multiple images */}
                {images && Array.isArray(images) && images.length > 1 && (
                    <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                        +{images.length - 1} more
                    </div>
                )}
            </div>
        </div>
    );
};

const Products = () => {
    const data = useLoaderData()
    console.log(data);

    const getBadgeColor = (badge) => {
        const colors = {
            "Best Seller": "bg-gradient-to-r from-orange-500 to-red-500",
            "New": "bg-gradient-to-r from-green-500 to-emerald-500",
            "Limited": "bg-gradient-to-r from-purple-500 to-pink-500",
            "Eco-Friendly": "bg-gradient-to-r from-green-600 to-teal-600",
            "Gaming": "bg-gradient-to-r from-blue-600 to-purple-600",
            "Trending": "bg-gradient-to-r from-pink-500 to-rose-500"
        };
        return colors[badge] || "bg-gradient-to-r from-gray-500 to-gray-600";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="text-center mb-16">
                    <Heading text='Our Products' />
                    <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto leading-relaxed">
                        Discover our carefully curated collection of premium products designed to enhance your lifestyle and exceed your expectations.
                    </p>
                </div>

                {/* Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-gradient-to-tr from-emerald-400/10 to-blue-600/10 rounded-full blur-3xl"></div>
                </div>

                {/* Products Grid */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">


                    {data?.map((product) => (

                        <div
                            key={product.id || product._id}
                            className="group relative bg-white/80  backdrop-blur-sm rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20"
                        >
                            {/* Product Badge */}
                            {product.badge && (
                                <div className={`absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-white text-xs font-semibold ${getBadgeColor(product.badge)}`}>
                                    {product.badge}
                                </div>
                            )}

                            {/* Wishlist Button */}
                            <button className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 group-hover:scale-110">
                                <svg className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>

                            {/* Product Image - First Image Only */}
                            <div className="mb-6">
                                <ProductImage
                                    images={product.images || (product.image ? [product.image] : [])}
                                    productTitle={product.title || product.name || 'Product'}
                                />
                            </div>

                            {/* Product Info */}
                            <div className="space-y-4">
                                {/* Product Name */}
                                <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                                    {product.title || product.name}
                                </h3>

                                {/* Product Details */}
                                <div className="space-y-2">
                                    {product.fabric && (
                                        <div className="">
                                            <span className="text-sm text-gray-700 font-bold">{product.fabric}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Rating */}
                                {(product.rating || product.reviews) && (
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-600">
                                            {product.rating && `${product.rating}`}
                                            {product.reviews && ` (${product.reviews} reviews)`}
                                        </span>
                                    </div>
                                )}

                                {/* Pricing */}
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl font-bold text-gray-800">
                                        ₹ {product.price}/-
                                    </span>
                                    {product.originalPrice && (
                                        <span className="text-lg text-gray-500 line-through">
                                            {product.originalPrice}
                                        </span>
                                    )}
                                </div>

                                {/* Stock Status */}
                                {product.quantity !== undefined && (
                                    <div className="text-sm">
                                        {product.quantity > 0 ? (
                                            <span className="text-green-600 font-medium">
                                                In Stock ({product.quantity} available)
                                            </span>
                                        ) : (
                                            <span className="text-red-600 font-medium">
                                                Out of Stock
                                            </span>
                                        )}
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-4">
                                    <Link
                                        to={product.link || `/singleProduct/${product.id || product._id}`}
                                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/50 text-center"
                                    >
                                        Details
                                    </Link>
                                    <button className="p-3 border-2 border-gray-200 hover:border-blue-500 rounded-xl transition-all duration-300 hover:bg-blue-50 group-hover:scale-105">
                                        <svg className="w-5 h-5 text-gray-600 hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Hover Overlay Effect */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {(!data || data.length === 0) && (
                    <div className="text-center py-16">
                        <div className="text-6xl mb-4">📦</div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">No Products Found</h3>
                        <p className="text-gray-600">
                            We couldn't find any products at the moment. Please check back later.
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Products