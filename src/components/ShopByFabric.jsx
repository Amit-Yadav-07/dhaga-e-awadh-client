import React from 'react'
import Slider from 'react-slick';
import { settings } from './settings';
import { fabrics } from '../Data';
import { Link } from 'react-router-dom'

const ShopByFabric = () => {
    // Enhanced settings for fabric slider
    const fabricSettings = {
        ...settings,
        speed: 600,
        cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        pauseOnHover: true,
        swipeToSlide: true,
        centerMode: true,
        centerPadding: '20px',
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        dots: true,
        dotsClass: "slick-dots fabric-dots",
        appendDots: dots => (
            <div className="mt-8">
                <ul className="flex justify-center space-x-2"> {dots} </ul>
            </div>
        ),
    };

    return (
        <section className="py-16 bg-gradient-to-br from-slate-50 via-white to-gray-50 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-1/4 w-64 h-64 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-3000"></div>
            </div>

            <div className='w-[90%] max-w-7xl mx-auto relative z-10'>
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Shop By
                        <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Fabric</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Discover our premium collection of fabrics, each carefully selected for quality and elegance
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Fabric Slider */}
                <div className="fabric-slider-container">
                    <Slider {...fabricSettings} className="fabric-slider">
                        {fabrics.map((fabric, index) => (
                            <div key={fabric.id || index} className="px-3">
                                <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                    {/* Fabric Card */}
                                    <div className="relative bg-white rounded-2xl overflow-hidden">
                                        {/* Image Container */}
                                        <div className="relative overflow-hidden rounded-t-2xl">
                                            <img
                                                src={fabric.img}
                                                alt={fabric.name || "Premium Fabric"}
                                                className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                                            />

                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                            {/* Floating Badge */}
                                            <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                                <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                                                    Premium Quality
                                                </span>
                                            </div>

                                            {/* Shop Now Button */}
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                                <Link to='/products' className="bg-white/95 backdrop-blur-sm text-gray-800 px-6 py-3 rounded-full font-semibold shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-white">
                                                    Shop Fabric
                                                    <svg className="inline-block ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </Link>
                                            </div>

                                            {/* Decorative Corner Elements */}
                                            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/20 to-transparent rounded-bl-full"></div>
                                            <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-white/10 to-transparent rounded-tr-full"></div>
                                        </div>

                                        {/* Content Section */}
                                        <div className="p-6 bg-gradient-to-br from-white to-gray-50">
                                            {/* Fabric Name */}
                                            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
                                                {fabric.name || "Premium Fabric"}
                                            </h3>

                                            {/* Fabric Properties */}
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                                                    Soft Touch
                                                </span>
                                                <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-xs font-medium">
                                                    Breathable
                                                </span>
                                                <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-xs font-medium">
                                                    Durable
                                                </span>
                                            </div>

                                            {/* Description */}
                                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                                {fabric.description || "Experience luxury and comfort with our premium quality fabric selection"}
                                            </p>

                                            {/* Price Range */}
                                            <div className="flex items-center justify-between">
                                                <div className="text-lg font-bold text-gray-800">
                                                    Start At ₹{fabric.price || "999/-"}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {fabric.items || "50+"} Items
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hover Effect Border */}
                                        <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300"></div>
                                    </div>

                                    {/* Floating Decorative Elements */}
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-tr from-indigo-400/20 to-cyan-400/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>

            <style jsx>{`
                .fabric-slider .slick-dots {
                    bottom: -50px;
                }
                
                .fabric-slider .slick-dots li button:before {
                    font-size: 12px;
                    color: #6366f1;
                    opacity: 0.4;
                    transition: all 0.3s ease;
                }
                
                .fabric-slider .slick-dots li.slick-active button:before {
                    opacity: 1;
                    color: #8b5cf6;
                    transform: scale(1.3);
                }
                
                .fabric-slider .slick-dots li:hover button:before {
                    opacity: 0.7;
                    transform: scale(1.1);
                }

                .animation-delay-3000 {
                    animation-delay: 3s;
                }

                .line-clamp-2 {
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 2;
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
                       bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600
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
                       bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600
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

export default ShopByFabric;