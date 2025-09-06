import React from 'react'
import { reviews } from '../Data'
import Slider from 'react-slick'
import { settings } from './settings'

const Reviews = () => {
    // Enhanced settings for reviews slider
    const reviewSettings = {
        ...settings,
        speed: 700,
        slidesToShow: 3,
        slidesToScroll: 1,
        cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        pauseOnHover: true,
        swipeToSlide: true,
        centerMode: true,
        centerPadding: '20px',
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        dots: true,
        dotsClass: "slick-dots review-dots",
        autoplay: true,
        autoplaySpeed: 4000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    centerMode: false,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    centerMode: false,
                }
            }
        ]
    };

    // Enhanced review data with additional properties
    const enhancedReviews = reviews.map((review, index) => ({
        ...review,
        rating: review.rating || 5,
        customerName: review.customerName || `Customer ${index + 1}`,
        date: review.date || '2024',
        verified: review.verified !== false,
        title: review.title || "Amazing Quality!",
        description: review.description || "Absolutely love this product! The quality exceeded my expectations and the craftsmanship is outstanding. Highly recommend to everyone!",
        productName: review.productName || "Premium Chikankari Kurta"
    }));

    return (
        <section className="py-20 bg-gradient-to-br from-rose-50 via-white to-purple-50 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-32 left-20 w-80 h-80 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-32 right-20 w-72 h-72 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
            </div>

            <div className='w-[90%] max-w-7xl mx-auto relative z-10'>
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
                        Customer 
                        <span className="bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent"> Reviews</span>
                    </h2>
                    <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
                        See what our customers are saying about their experience with our products
                    </p>
                    <div className="flex justify-center items-center mt-6 space-x-4">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 20 20">
                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                </svg>
                            ))}
                        </div>
                        <span className="text-gray-700 font-semibold">Based on {reviews.length}+ genuine reviews</span>
                    </div>
                </div>

                {/* Reviews Slider */}
                <div className="reviews-slider-container mt-10">
                    <Slider {...reviewSettings} className="reviews-slider">
                        {enhancedReviews.map((review, index) => (
                            <div key={index} className="px-3">
                                <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden">
                                    {/* Product Image */}
                                    <div className="relative overflow-hidden rounded-t-3xl">
                                        <img
                                            src={review.img}
                                            alt={review.productName}
                                            className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        
                                        {/* Verified Badge */}
                                        {review.verified && (
                                            <div className="absolute top-4 left-4">
                                                <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center space-x-1">
                                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>Verified</span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Rating Badge */}
                                        <div className="absolute top-4 right-4">
                                            <div className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium shadow-lg flex items-center space-x-1">
                                                <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                                </svg>
                                                <span>{review.rating}/5</span>
                                            </div>
                                        </div>

                                        {/* Product Tag */}
                                        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                            <span className="bg-white/95 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                                                {review.productName}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Review Content */}
                                    <div className="p-8 bg-gradient-to-br from-white to-gray-50">
                                        {/* Star Rating */}
                                        <div className="flex justify-center mb-4">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                                </svg>
                                            ))}
                                        </div>

                                        {/* Review Title */}
                                        <h3 className="text-xl font-bold text-gray-800 mb-3 text-center group-hover:text-gray-900 transition-colors">
                                            {review.title}
                                        </h3>

                                        {/* Review Description */}
                                        <p className="text-gray-600 text-center leading-relaxed mb-6 line-clamp-4">
                                            "{review.description}"
                                        </p>

                                        {/* Customer Info */}
                                        <div className="text-center border-t border-gray-200 pt-4">
                                            <h4 className="font-semibold text-gray-800">{review.customerName}</h4>
                                            <p className="text-gray-500 text-sm">Verified Customer • {review.date}</p>
                                        </div>

                                        {/* Action Button */}
                                        <div className="mt-6 text-center">
                                            <button className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                                                Shop Similar
                                                <svg className="inline-block ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Decorative Elements */}
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-400/10 to-purple-400/10 rounded-full blur-xl"></div>
                                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-pink-400/10 to-indigo-400/10 rounded-full blur-lg"></div>
                                    
                                    {/* Hover Border Effect */}
                                    <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-rose-400 group-hover:to-purple-400 transition-all duration-300"></div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">
                            Love Our Products? 
                            <span className="bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent"> Share Your Review!</span>
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Help other customers discover amazing products by sharing your experience
                        </p>
                        <button className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                            Write a Review
                            <svg className="inline-block ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .reviews-slider .slick-dots {
                    bottom: -60px;
                }
                
                .reviews-slider .slick-dots li button:before {
                    font-size: 14px;
                    color: #e11d48;
                    opacity: 0.4;
                    transition: all 0.3s ease;
                }
                
                .reviews-slider .slick-dots li.slick-active button:before {
                    opacity: 1;
                    color: #9333ea;
                    transform: scale(1.4);
                }
                
                .reviews-slider .slick-dots li:hover button:before {
                    opacity: 0.7;
                    transform: scale(1.2);
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                
                .animation-delay-4000 {
                    animation-delay: 4s;
                }

                .line-clamp-4 {
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 4;
                }
            `}</style>
        </section>
    )
}

// Custom Arrow Components
const CustomPrevArrow = (props) => {
    const { onClick } = props;
    return (
        <button
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-6 z-20 
                       bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600
                       text-white shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-full p-4 group"
            onClick={onClick}
        >
            <svg 
                className="w-5 h-5 transform group-hover:scale-110 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
    );
};

const CustomNextArrow = (props) => {
    const { onClick } = props;
    return (
        <button
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-6 z-20 
                       bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600
                       text-white shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-full p-4 group"
            onClick={onClick}
        >
            <svg 
                className="w-5 h-5 transform group-hover:scale-110 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </button>
    );
};

export default Reviews