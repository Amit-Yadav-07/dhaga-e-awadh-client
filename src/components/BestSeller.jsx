import React from 'react'
import Heading from './Heading'
import Slider from 'react-slick';
import { cards } from '../Data';
import { settings } from './settings';

const BestSeller = () => {
    // Enhanced settings for better UX
    const enhancedSettings = {
        ...settings,
        speed: 800,
        cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        pauseOnHover: true,
        swipeToSlide: true,
        touchThreshold: 10,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        dots: true,
        dotsClass: "slick-dots custom-bestseller-dots",
        appendDots: dots => (
            <div className="mt-10">
                <ul className="flex justify-center space-x-2"> {dots} </ul>
            </div>
        ),
    };

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-slate-50 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-32 left-20 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-32 right-20 w-80 h-80 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
            </div>

            <div className="relative z-10">
                <div className="text-center mb-16">
                    <Heading text='BestSeller' />
                    <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
                        Discover our most loved products, handpicked by thousands of satisfied customers
                    </p>
                </div>

                <div className='w-[95%] max-w-7xl mx-auto'>
                    <Slider {...enhancedSettings} className="bestseller-slider">
                        {cards.map((card) => (
                            <div key={card.id} className="px-3">
                                <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden">
                                    {/* Bestseller Badge */}
                                    <div className="absolute top-4 left-4 z-20">
                                        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                                            ⭐ BESTSELLER
                                        </div>
                                    </div>

                                    {/* Image Container */}
                                    <div className="relative overflow-hidden rounded-t-2xl">
                                        <img 
                                            src={card.img} 
                                            alt={card.title}
                                            className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        
                                        {/* Quick View Button */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <button className="bg-white/90 backdrop-blur-sm text-gray-800 px-6 py-2 rounded-full font-medium shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-white">
                                                Quick View
                                            </button>
                                        </div>

                                        {/* Floating Heart Icon */}
                                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors">
                                                <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-6 bg-white">
                                        {/* Title */}
                                        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors line-clamp-2">
                                            {card.title}
                                        </h3>
                                        
                                        {/* Description */}
                                        <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
                                            {card.para}
                                        </p>

                                        {/* Rating */}
                                        <div className="flex items-center mb-4">
                                            <div className="flex text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                                    </svg>
                                                ))}
                                            </div>
                                            <span className="text-gray-500 text-sm ml-2">(4.8)</span>
                                        </div>

                                        {/* Price */}
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-2xl font-bold text-gray-900">₹2,499</span>
                                                <span className="text-sm text-gray-500 line-through">₹3,499</span>
                                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">28% OFF</span>
                                            </div>
                                        </div>

                                        {/* Action Button */}
                                        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                                            {card.btnText}
                                            <svg className="inline-block ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                                                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Decorative Elements */}
                                    <div className="absolute -top-1 -right-1 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-xl"></div>
                                    <div className="absolute -bottom-1 -left-1 w-16 h-16 bg-gradient-to-tr from-pink-400/10 to-yellow-400/10 rounded-full blur-lg"></div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>

            <style jsx>{`
                .bestseller-slider .slick-dots {
                    bottom: -60px;
                }
                
                .bestseller-slider .slick-dots li button:before {
                    font-size: 14px;
                    color: #64748b;
                    opacity: 0.4;
                    transition: all 0.3s ease;
                }
                
                .bestseller-slider .slick-dots li.slick-active button:before {
                    opacity: 1;
                    color: #3B82F6;
                    transform: scale(1.4);
                }
                
                .bestseller-slider .slick-dots li:hover button:before {
                    opacity: 0.7;
                    transform: scale(1.2);
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                
                .animation-delay-4000 {
                    animation-delay: 4s;
                }

                .line-clamp-2 {
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 2;
                }

                .line-clamp-3 {
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 3;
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
                       bg-white shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-full p-4 group
                       border border-gray-100 hover:border-gray-200 hover:bg-gray-50"
            onClick={onClick}
        >
            <svg 
                className="w-6 h-6 text-gray-600 group-hover:text-gray-800 transition-colors" 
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
                       bg-white shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-full p-4 group
                       border border-gray-100 hover:border-gray-200 hover:bg-gray-50"
            onClick={onClick}
        >
            <svg 
                className="w-6 h-6 text-gray-600 group-hover:text-gray-800 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </button>
    );
};

export default BestSeller;