import React, { useState, useEffect } from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import { customFetch } from '../utils/CustomFetch';
import { useGlobalContext } from '../Context';
import { toast } from 'react-toastify'; // Make sure react-toastify is installed

// Loader
export const SingleProductLoader = async ({ params }) => {
    try {
        const res = await customFetch.get(`/singleProduct/${params.id}`);
        return res?.data;
    } catch (error) {
        console.log(error);
        return null;
    }
};

// Image Carousel Component
const ImageCarousel = ({ images, productTitle }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const processedImages = React.useMemo(() => {
        if (!images || !Array.isArray(images) || images.length === 0) {
            return ['/placeholder-image.jpg'];
        }

        return images.map(img => {
            if (typeof img === 'string') return img;
            if (typeof img === 'object' && img !== null) return img.url || img.src || img.image || img.href || '/placeholder-image.jpg';
            return '/placeholder-image.jpg';
        }).filter(url => url && url.trim() !== '');
    }, [images]);

    const totalImages = processedImages.length;

    const goToNext = () => setCurrentIndex((prev) => (prev + 1) % totalImages);
    const goToPrev = () => setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
    const goToSlide = (index) => setCurrentIndex(index);

    return (
        <div className="space-y-4">
            <div className="relative group">
                <div className="aspect-square bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/20 overflow-hidden">
                    <div className="relative w-full h-full">
                        <img
                            src={processedImages[currentIndex]}
                            alt={`${productTitle} - Image ${currentIndex + 1}`}
                            className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
                            onError={(e) => e.target.src = '/placeholder-image.jpg'}
                        />

                        {totalImages > 1 && (
                            <>
                                <button
                                    onClick={goToPrev}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 z-10"
                                    aria-label="Previous image"
                                >
                                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button
                                    onClick={goToNext}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 z-10"
                                    aria-label="Next image"
                                >
                                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full z-10">
                                    {currentIndex + 1} / {totalImages}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {totalImages > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                    {processedImages.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${index === currentIndex
                                ? 'border-blue-500 ring-2 ring-blue-500/50 scale-105'
                                : 'border-gray-200 hover:border-gray-300 opacity-70 hover:opacity-100'
                                }`}
                        >
                            <img
                                src={image}
                                alt={`${productTitle} thumbnail ${index + 1}`}
                                className="w-full h-full object-cover"
                                onError={(e) => e.target.src = '/placeholder-image.jpg'}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const SingleProduct = () => {
    const { addToCart } = useGlobalContext();
    const { product } = useLoaderData();
    const [selectedSize, setSelectedSize] = useState(null);

    // Determine if product has multiple sizes or should show free size
    const hasMultipleSizes = product?.sizes && Array.isArray(product.sizes) && product.sizes.length > 0;
    const isFreeSizeProduct = !hasMultipleSizes;

    // Set default size on component mount
    useEffect(() => {
        if (isFreeSizeProduct) {
            setSelectedSize("Free Size");
        } else if (hasMultipleSizes) {
            // Optionally set first size as default, or leave null to force selection
            // setSelectedSize(product.sizes[0]);
            setSelectedSize(null); // Force user to select
        }
    }, [product, isFreeSizeProduct, hasMultipleSizes]);

    if (!product) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">😕</div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Product Not Found</h2>
                    <p className="text-gray-600 mb-8">The product you're looking for doesn't exist or has been removed.</p>
                    <Link
                        to="/products"
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                    >
                        Back to Products
                    </Link>
                </div>
            </div>
        )
    }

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

    const handleAddToCart = () => {
        // Only validate size selection for products with multiple sizes
        if (hasMultipleSizes && !selectedSize) {
            toast.error("⚠️ Please select a size before adding to cart");
            return;
        }

        const cartItem = {
            ...product,
            selectedSize: selectedSize || "Free Size"
        };

        addToCart(cartItem);
        // toast.success(`${product.title} ${selectedSize ? `(${selectedSize})` : ''} added to cart!`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8 relative">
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
                    <Link to="/products" className="hover:text-blue-600 transition-colors">Products</Link>
                    <span>/</span>
                    <span className="text-gray-800 font-medium">{product.title || product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Image Carousel */}
                    <div className="relative">
                        <ImageCarousel
                            images={product.images || (product.image ? [product.image] : [])}
                            productTitle={product.title || product.name || 'Product'}
                        />
                        {product.badge && (
                            <div className={`absolute top-10 left-10 px-4 py-2 rounded-full text-white text-sm font-semibold ${getBadgeColor(product.badge)} shadow-lg z-20`}>
                                {product.badge}
                            </div>
                        )}
                    </div>

                    {/* Product Details */}
                    <div className="space-y-8">
                        <h1 className="text-4xl font-bold text-gray-800 leading-tight">
                            {product.title || product.name}
                        </h1>

                        <div className="flex items-center gap-4">
                            <span className="text-3xl font-bold text-gray-800">₹ {product.price}/-</span>
                            {product.originalPrice && <span className="text-xl text-gray-500 line-through">₹ {product.originalPrice}/-</span>}
                            {product.discount && <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">{product.discount}% OFF</span>}
                        </div>

                        {/* Rating */}
                        {(product.rating || product.reviews) && (
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-gray-600">
                                    {product.rating && `${product.rating}`}
                                    {product.reviews && ` (${product.reviews} reviews)`}
                                </span>
                            </div>
                        )}

                        {/* Description */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-gray-800">Description</h3>
                            <p className="text-gray-600 leading-relaxed">{product.description || product.longDescription || "No description available."}</p>
                        </div>

                        {/* Product Info */}
                        <div className="grid grid-cols-2 gap-4 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20">
                            {product.fabric && <div><span className="text-sm text-gray-500 font-medium">Fabric</span><p className="text-gray-800 font-semibold">{product.fabric}</p></div>}
                            {product.category && <div><span className="text-sm text-gray-500 font-medium">Category</span><p className="text-gray-800 font-semibold">{product.category}</p></div>}
                            {product.color && <div><span className="text-sm text-gray-500 font-medium">Color</span><p className="text-gray-800 font-semibold">{product.color}</p></div>}
                            {product.brand && <div><span className="text-sm text-gray-500 font-medium">Brand</span><p className="text-gray-800 font-semibold">{product.brand}</p></div>}
                            {product.sku && <div><span className="text-sm text-gray-500 font-medium">SKU</span><p className="text-gray-800 font-semibold">{product.sku}</p></div>}

                            {/* Size Selection */}
                            <div className="col-span-2">
                                <span className="text-sm text-gray-500 font-medium">Size</span>
                                <div className="flex gap-2 mt-2">
                                    {hasMultipleSizes ? (
                                        // Multiple sizes - show selection buttons
                                        product.sizes.map((size, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setSelectedSize(size)}
                                                className={`px-4 py-2 rounded-lg border font-semibold uppercase transition-all 
                                                ${selectedSize === size
                                                        ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                                                        : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200"
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        ))
                                    ) : (
                                        // Free size - show as selected badge
                                        <div className="flex items-center gap-2">
                                            <div className="px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border border-green-200 rounded-lg font-semibold flex items-center gap-2">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                Free Size
                                            </div>
                                            <span className="text-xs text-gray-500 italic">One size fits all</span>
                                        </div>
                                    )}
                                </div>

                                {/* Size validation message for multi-size products */}
                                {hasMultipleSizes && !selectedSize && (
                                    <p className="text-sm text-amber-600 mt-2 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        Please select a size to add to cart
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Stock */}
                        {product.quantity !== undefined && (
                            <div className="p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20">
                                {product.quantity > 0 ? (
                                    <span className="text-green-600 font-medium flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        In Stock ({product.quantity} available)
                                    </span>
                                ) : (
                                    <span className="text-red-600 font-medium flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                        Out of Stock
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-4 pt-6">
                            <button
                                onClick={handleAddToCart}
                                disabled={product.quantity === 0}
                                className={`flex-1 font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform focus:outline-none focus:ring-4 ${product.quantity === 0
                                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:scale-105 focus:ring-blue-500/50'
                                    }`}
                            >
                                {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                            {/* <button
                                disabled={product.quantity === 0}
                                className={`flex-1 font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform focus:outline-none focus:ring-4 ${product.quantity === 0
                                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white hover:scale-105 focus:ring-emerald-500/50'
                                    }`}
                            >
                                {product.quantity === 0 ? 'Unavailable' : 'Buy Now'}
                            </button> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default SingleProduct;